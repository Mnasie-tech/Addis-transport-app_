// SHOW MODAL
function showModal(title, text) {
    document.getElementById("modal-title").innerText = title;
    document.getElementById("modal-text").innerText = text;
    document.getElementById("modal").style.display = "block";
}

function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("show");
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}

// BOOK RIDE
function bookRide() {
    let pickup = document.getElementById("pickup").value;
    let destination = document.getElementById("destination").value;

    if (pickup === "" && destination === "") {
        const rStatus = document.getElementById("ride-status");
        rStatus.innerText = "Please choose both locations.";
        rStatus.style.color = "red";
        return;
    }

    if (pickup === "") {
        const pStatus = document.getElementById("ride-status");
        pStatus.innerText = "please choose pickup location!";
        pStatus.style.color = "red";
        return;
    }

    if (destination === "") {
        const dStatus = document.getElementById("ride-status");
        dStatus.innerText = "please choose destination location!";
        dStatus.style.color = "red";
        return;
    }


    let ride = {
        type: "Ride",
        pickup,
        destination
    };

    saveOrder(ride);

    showModal("Ride Booked",
        `Your ride from ${pickup} to ${destination} is confirmed. Driver is on the way!`
    );
}

// SEND DELIVERY
function sendDelivery() {
    let pickup = document.getElementById("delivery-pickup").value;
    let destination = document.getElementById("delivery-drop").value;
    let packageDetails = document.getElementById("package").value;

    if (pickup === "" || destination === "") {
        const status = document.getElementById("delivery-status");
        status.innerText = "Please fill All fields.";
        status.style.color = "red";

        return;
    }

    let delivery = {
        type: "Delivery",
        pickup,
        destination,
        packageDetails
    };

    saveOrder(delivery);

    showModal("Delivery Created",
        `Package will go from ${pickup} to ${destination}.`
    );
}

// SAVE ORDER FOR DRIVER
function saveOrder(order) {
    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    orders.push(order);
    localStorage.setItem("orders", JSON.stringify(orders));
}

// DRIVER PAGE ORDER LIST
if (window.location.pathname.includes("driver.html")) {
    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    let container = document.getElementById("orders");

    if (orders.length === 0) {
        container.innerHTML = "<p>No orders yet.</p>";
    } else {
        orders.forEach(order => {
            container.innerHTML += `
                <div class="section">
                    <h3>${order.type}</h3>
                    <p><strong>Pickup:</strong> ${order.pickup}</p>
                    <p><strong>Destination:</strong> ${order.destination}</p>
                    ${order.type === "Delivery" ? `<p><strong>Package:</strong> ${order.packageDetails}</p>` : ""}
                </div>
            `;
        });
    }
}
