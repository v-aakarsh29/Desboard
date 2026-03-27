// Data
let properties = 12;
let tenants = [
  { name: "Rahul Kumar", unit: 101, status: "Paid" },
  { name: "Aman Singh", unit: 202, status: "Pending" }
];

let collected = 80000;
let pending = 20000;

// Load Page
window.onload = function () {
  loadTenants();
  loadActivity();
  drawChart();
};

// Load Tenants
function loadTenants() {
  const table = document.getElementById("tenantTable");
  table.innerHTML = "";

  tenants.forEach(t => {
    let row = `
      <tr>
        <td>${t.name}</td>
        <td>${t.unit}</td>
        <td class="${t.status === 'Paid' ? 'status-paid' : 'status-pending'}">${t.status}</td>
      </tr>
    `;
    table.innerHTML += row;
  });
}

// Activity
function addActivity(text) {
  const list = document.getElementById("activityList");
  let li = document.createElement("li");
  li.innerText = text;
  list.appendChild(li);
}

function loadActivity() {
  addActivity("✔ Rent received (Flat 101)");
  addActivity("➕ New tenant added");
  addActivity("🔧 Maintenance request");
}

// Add Property
function addProperty() {
  properties++;
  document.getElementById("properties").innerText = properties;
  addActivity("🏠 New property added");
}

// Add Tenant
function addTenant() {
  let name = prompt("Enter tenant name:");
  let unit = prompt("Enter unit number:");

  if (name && unit) {
    tenants.push({ name, unit, status: "Pending" });
    document.getElementById("tenants").innerText = tenants.length;
    loadTenants();
    addActivity(`👤 ${name} added (Unit ${unit})`);
  }
}

// Maintenance
function addMaintenance() {
  let issue = prompt("Enter issue:");
  if (issue) {
    addActivity("🔧 " + issue);
  }
}

// Chart
function drawChart() {
  const canvas = document.getElementById("chart");
  const ctx = canvas.getContext("2d");

  canvas.width = 300;
  canvas.height = 150;

  let total = collected + pending;
  let collectedWidth = (collected / total) * canvas.width;

  ctx.fillStyle = "green";
  ctx.fillRect(0, 0, collectedWidth, 40);

  ctx.fillStyle = "orange";
  ctx.fillRect(collectedWidth, 0, canvas.width - collectedWidth, 40);

  ctx.fillStyle = "black";
  ctx.fillText("Collected: ₹" + collected, 10, 70);
  ctx.fillText("Pending: ₹" + pending, 10, 90);
}