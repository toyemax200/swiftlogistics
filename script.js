const shipments = {
    "SWIFT001": {
        FingNumber: "SWIFT001",
        sender: "John Smith",
        receiver: "Michael James",
        origin: "Lagos, Nigeria",
        destination: "Abuja, Nigeria",
        status: "In Transit",
        steps: [
            {
                title: "Order Received",
                description: "Shipment information has been registered.",
                date: "December 1, 2026"
            },
            {
                title: "Package Picked Up",
                description: "Package collected from the sender.",
                date: "December 1, 2026"
            },
            {
                title: "In Transit",
                description: "Package is moving towards its destination.",
                date: "December 2, 2026"
            },
            {
                title: "Out for Delivery",
                description: "Package will be delivered to the receiver.",
                date: "Pending"
            },
            {
                title: "Delivered",
                description: "Package successfully delivered.",
                date: "Pending"
            }
        ],
        currentStep: 2
    },

    "SWIFT002": {
        trackingNumber: "SWIFT002",
        sender: "David Brown",
        receiver: "Sarah Williams",
        origin: "Port Harcourt, Nigeria",
        destination: "Warri, Nigeria",
        status: "Delivered",
        steps: [
            {
                title: "Order Received",
                description: "Shipment information registered.",
                date: "November 28, 2026"
            },
            {
                title: "Package Picked Up",
                description: "Package collected from the sender.",
                date: "November 28, 2026"
            },
            {
                title: "In Transit",
                description: "Package transported to destination city.",
                date: "November 29, 2026"
            },
            {
                title: "Out for Delivery",
                description: "Courier went out to deliver the package.",
                date: "November 30, 2026"
            },
            {
                title: "Delivered",
                description: "Package successfully delivered.",
                date: "November 30, 2026"
            }
        ],
        currentStep: 4
    }
};

const trackingForm = document.getElementById("trackingForm");
const trackingInput = document.getElementById("trackingInput");
const trackingResult = document.getElementById("trackingResult");

trackingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const trackingNumber = trackingInput.value
        .trim()
        .toUpperCase();

    const shipment = shipments[trackingNumber];

    if (!shipment) {
        trackingResult.innerHTML = `
            <div class="error-message">
                <h3>Shipment Not Found</h3>
                <p>Please check your tracking number and try again.</p>
            </div>
        `;
        return;
    }

    displayShipment(shipment);
});

function displayShipment(shipment) {

    let timelineHTML = "";

    shipment.steps.forEach(function(step, index) {

        let statusClass = "";

        if (index < shipment.currentStep) {
            statusClass = "completed";
        } else if (index === shipment.currentStep) {
            statusClass = "current";
        }

        timelineHTML += `
            <div class="timeline-item ${statusClass}">
                <h4>${step.title}</h4>
                <p>${step.description}</p>
                <p><strong>${step.date}</strong></p>
            </div>
        `;
    });

    trackingResult.innerHTML = `
        <div class="result-card">

            <div class="result-top">
                <div>
                    <h3>Shipment Details</h3>
                    <p>Tracking ID: ${shipment.trackingNumber}</p>
                </div>

                <span class="status-badge">
                    ${shipment.status}
                </span>
            </div>

            <div class="shipment-details">

                <div>
                    <p>SENDER</p>
                    <strong>${shipment.sender}</strong>
                </div>

                <div>
                    <p>RECEIVER</p>
                    <strong>${shipment.receiver}</strong>
                </div>

                <div>
                    <p>ORIGIN</p>
                    <strong>${shipment.origin}</strong>
                </div>

                <div>
                    <p>DESTINATION</p>
                    <strong>${shipment.destination}</strong>
                </div>

            </div>

            <h3 class="timeline-title">
                Delivery Progress
            </h3>

            <div class="timeline">
                ${timelineHTML}
            </div>

        </div>
    `;

    trackingResult.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}
const STORAGE_KEY = "swiftLogisticsShipments";

const demoShipments = {
    "SWIFT001": {
        trackingNumber: "SWIFT001",
        sender: "John Smith",
        receiver: "Michael James",
        origin: "Lagos, Nigeria",
        destination: "Abuja, Nigeria",
        status: "In Transit",
        currentStep: 2,
        steps: [
            {
                title: "Order Received",
                description: "Shipment information registered.",
                date: "December 1, 2026"
            },
            {
                title: "Package Picked Up",
                description: "Package collected from sender.",
                date: "December 1, 2026"
            },
            {
                title: "In Transit",
                description: "Package is moving towards its destination.",
                date: "December 2, 2026"
            },
            {
                title: "Out for Delivery",
                description: "Awaiting delivery.",
                date: "Pending"
            },
            {
                title: "Delivered",
                description: "Awaiting delivery.",
                date: "Pending"
            }
        ]
    },

    "SWIFT002": {
        trackingNumber: "SWIFT002",
        sender: "David Brown",
        receiver: "Sarah Williams",
        origin: "Port Harcourt, Nigeria",
        destination: "Warri, Nigeria",
        status: "Delivered",
        currentStep: 4,
        steps: [
            {
                title: "Order Received",
                description: "Shipment information registered.",
                date: "November 28, 2026"
            },
            {
                title: "Package Picked Up",
                description: "Package collected from sender.",
                date: "November 28, 2026"
            },
            {
                title: "In Transit",
                description: "Package transported to destination.",
                date: "November 29, 2026"
            },
            {
                title: "Out for Delivery",
                description: "Courier went out to deliver the package.",
                date: "November 30, 2026"
            },
            {
                title: "Delivered",
                description: "Package successfully delivered.",
                date: "November 30, 2026"
            }
        ]
    }
};

// Load demo shipments and admin shipments
function getShipments() {

    const saved = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "{}"
    );

    return {
        ...demoShipments,
        ...saved
    };
}



trackingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const trackingNumber = trackingInput.value
        .trim()
        .toUpperCase();

    const shipments = getShipments();
    const shipment = shipments[trackingNumber];

    if (!shipment) {
        trackingResult.innerHTML = `
            <div class="error-message">
                <h3>Shipment Not Found</h3>
                <p>Please check your tracking number and try again.</p>
            </div>
        `;
        return;
    }

    displayShipment(shipment);
});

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

function displayShipment(shipment) {

    let timelineHTML = "";

    shipment.steps.forEach(function(step, index) {

        let statusClass = "";

        if (index < shipment.currentStep) {
            statusClass = "completed";
        } else if (index === shipment.currentStep) {
            statusClass = "current";
        }

        timelineHTML += `
            <div class="timeline-item ${statusClass}">
                <h4>${escapeHTML(step.title)}</h4>
                <p>${escapeHTML(step.description)}</p>
                <p><strong>${escapeHTML(step.date)}</strong></p>
            </div>
        `;
    });

    trackingResult.innerHTML = `
        <div class="result-card">

            <div class="result-top">
                <div>
                    <h3>Shipment Details</h3>
                    <p>Tracking ID: ${escapeHTML(shipment.trackingNumber)}</p>
                    <p><strong>Item Name:</strong> ${escapeHTML(shipment.itemName || "Not specified")}</p>
                </div>

                <span class="status-badge">
                    ${escapeHTML(shipment.status)}
                </span>
            </div>

            <div class="shipment-details">

                <div>
                    <p>SENDER</p>
                    <strong>${escapeHTML(shipment.sender)}</strong>
                </div>

                <div>
                    <p>RECEIVER</p>
                    <strong>${escapeHTML(shipment.receiver)}</strong>
                </div>

                <div>
                    <p>ORIGIN</p>
                    <strong>${escapeHTML(shipment.origin)}</strong>
                </div>

                <div>
                    <p>DESTINATION</p>
                    <strong>${escapeHTML(shipment.destination)}</strong>
                </div>

            </div>

            <h3 class="timeline-title">Delivery Progress</h3>

            <div class="timeline">
                ${timelineHTML}
            </div>

        </div>
    `;

    trackingResult.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}
