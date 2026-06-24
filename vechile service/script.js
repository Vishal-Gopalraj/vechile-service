let customer = {};
let vehicle = {};
let serviceHistory = [];
let serviceStatus = "Pending";

function registerCustomer() {
    customer.name = document.getElementById("customerName").value;
    customer.email = document.getElementById("customerEmail").value;

    alert("Customer Registered Successfully!");

    localStorage.setItem("customer", JSON.stringify(customer));
}

function addVehicle() {
    vehicle.number = document.getElementById("vehicleNumber").value;
    vehicle.model = document.getElementById("vehicleModel").value;

    alert("Vehicle Added Successfully!");

    localStorage.setItem("vehicle", JSON.stringify(vehicle));
}

function bookAppointment() {
    const date = document.getElementById("serviceDate").value;

    const appointment = {
        date: date,
        status: serviceStatus
    };

    serviceHistory.push(appointment);

    localStorage.setItem("history", JSON.stringify(serviceHistory));

    alert("Service Appointment Booked!");
}

function updateStatus(status) {
    serviceStatus = status;
    document.getElementById("status").innerText =
        "Current Status: " + status;
}

function showStatus() {
    document.getElementById("status").innerText =
        "Current Status: " + serviceStatus;
}

function viewHistory() {

    const history =
        JSON.parse(localStorage.getItem("history")) || [];

    const list = document.getElementById("historyList");

    list.innerHTML = "";

    history.forEach(item => {
        let li = document.createElement("li");
        li.textContent =
            `Date: ${item.date} | Status: ${item.status}`;
        list.appendChild(li);
    });
}

function generateReport() {

    const reportDiv = document.getElementById("report");

    reportDiv.innerHTML = `
        <h3>Service Report</h3>
        <p><strong>Customer:</strong> ${customer.name || "N/A"}</p>
        <p><strong>Email:</strong> ${customer.email || "N/A"}</p>
        <p><strong>Vehicle Number:</strong> ${vehicle.number || "N/A"}</p>
        <p><strong>Vehicle Model:</strong> ${vehicle.model || "N/A"}</p>
        <p><strong>Current Status:</strong> ${serviceStatus}</p>
    `;
}