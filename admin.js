const STORAGE_KEY = "swiftLogisticsShipments";

const steps = [
    "Order Received",
    "Package Picked Up",
    "In Transit",
    "Out for Delivery",
    "Delivered"
];

function loadShipments() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
}

function saveShipments(shipments) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(shipments));
}

function today() {
    return new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric"
    });
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(character) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        }[character];
    });
}

// Generate a unique tracking number
function generateTrackingNumber() {
    let shipments = loadShipments();
    let number;

    do {
        number = "SWIFT" + Math.floor(10000 + Math.random() * 90000);
    } while (shipments[number]);

    return number;
}

// Register a new shipment
document.getElementById("shipmentForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const sender = document.getElementById("sender").value.trim();
    const receiver = document.getElementById("receiver").value.trim();
    const itemName = document.getElementById("itemName").value.trim();
    const origin = document.getElementById("origin").value.trim();
    const destination = document.getElementById("destination").value.trim();

    const shipments = loadShipments();

    const trackingNumber = generateTrackingNumber();

    const shipment = {
        trackingNumber: trackingNumber,
        sender: sender,
        receiver: receiver,
        itemName: itemName,
        origin: origin,
        destination: destination,
        status: steps[0],
        currentStep: 0,
        steps: steps.map(function(step, index) {
            return {
                title: step,
                description: index === 0
                    ? "Shipment information has been registered."
                    : "Awaiting shipment progress.",
                date: index === 0 ? today() : "Pending"
            };
        })
    };

    shipments[trackingNumber] = shipment;

    saveShipments(shipments);

    document.getElementById("formMessage").innerHTML =
        "Shipment registered successfully! Tracking number: <strong>" +
        escapeHTML(trackingNumber) + "</strong>";

    document.getElementById("formMessage").className =
        "admin-message success";

    this.reset();

    refreshDashboard();
});

// Update shipment status
document.getElementById("updateForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const trackingNumber =
        document.getElementById("shipmentSelect").value;

    const newStep = Number(
        document.getElementById("newStatus").value
    );

    const shipments = loadShipments();
    const shipment = shipments[trackingNumber];

    if (!shipment || !Number.isInteger(newStep) ||
        newStep < 0 || newStep >= steps.length) {

        showUpdateMessage("Please select a valid shipment and status.", true);
        return;
    }

    shipment.currentStep = newStep;
    shipment.status = steps[newStep];

    shipment.steps.forEach(function(step, index) {

        if (index <= newStep) {
            step.date = step.date === "Pending" ? today() : step.date;

            step.description = [
                "Shipment information has been registered.",
                "Package collected from the sender.",
                "Package is moving towards its destination.",
                "Package is out for delivery.",
                "Package successfully delivered."
            ][index];
        } else {
            step.date = "Pending";
            step.description = "Awaiting shipment progress.";
        }
    });

    saveShipments(shipments);

    showUpdateMessage(
        "Shipment " + trackingNumber +
        " updated to " + steps[newStep] + ".",
        false
    );

    refreshDashboard();
});

function showUpdateMessage(message, isError) {
    const element = document.getElementById("updateMessage");

    element.textContent = message;
    element.className = isError
        ? "admin-message error"
        : "admin-message success";
}

// Refresh statistics, shipment selector and table
function refreshDashboard() {

    const shipments = loadShipments();
    const shipmentList = Object.values(shipments);

    document.getElementById("totalShipments").textContent =
        shipmentList.length;

    document.getElementById("inTransit").textContent =
        shipmentList.filter(function(item) {
            return item.status !== "Delivered";
        }).length;

    document.getElementById("delivered").textContent =
        shipmentList.filter(function(item) {
            return item.status === "Delivered";
        }).length;

    const select = document.getElementById("shipmentSelect");
    const previousSelection = select.value;

    select.innerHTML =
        '<option value="">Choose a tracking number</option>';

    shipmentList.forEach(function(shipment) {

        const option = document.createElement("option");

        option.value = shipment.trackingNumber;
        option.textContent =
            shipment.trackingNumber + " - " + shipment.receiver;

        select.appendChild(option);
    });

    if (shipments[previousSelection]) {
        select.value = previousSelection;
    }

    const table = document.getElementById("shipmentTableBody");

    if (shipmentList.length === 0) {
        table.innerHTML =
            '<tr><td colspan="5">No shipments registered yet.</td></tr>';
        return;
    }

    table.innerHTML = shipmentList.map(function(shipment) {

        return `
            <tr>
                <td>${escapeHTML(shipment.trackingNumber)}</td>
                <td>${escapeHTML(shipment.sender)}</td>
                <td>${escapeHTML(shipment.receiver)}</td>
                <td>${escapeHTML(shipment.destination)}</td>
                <td>${escapeHTML(shipment.status)}</td>
            </tr>
        `;

    }).join("");
}

// Load the dashboard when the page opens
refreshDashboard();