function initDashboard() {
    checkLogin();
    renderLeads();
    updateStats();
}

function getCurrentUser() {
    return localStorage.getItem("currentUser");
}

function getLeads() {
    const user = getCurrentUser();
    return JSON.parse(localStorage.getItem("leads_" + user)) || [];
}

function saveLeads(leads) {
    const user = getCurrentUser();
    localStorage.setItem("leads_" + user, JSON.stringify(leads));
}

function addLead() {
    const name = document.getElementById("leadName").value;
    const email = document.getElementById("leadEmail").value;
    const status = document.getElementById("leadStatus").value;

    if (!name || !email) {
        alert("Please fill all fields");
        return;
    }

    const leads = getLeads();

    leads.push({
        id: Date.now(),
        name: name,
        email: email,
        status: status
    });

    saveLeads(leads);

    document.getElementById("leadName").value = "";
    document.getElementById("leadEmail").value = "";
    document.getElementById("leadStatus").value = "New";

    renderLeads();
    updateStats();
}

function deleteLead(id) {
    let leads = getLeads();
    leads = leads.filter(lead => lead.id !== id);
    saveLeads(leads);
    renderLeads();
    updateStats();
}

function renderLeads() {
    const leads = getLeads();
    const table = document.getElementById("leadsTable");
    table.innerHTML = "";

    leads.forEach(lead => {
        table.innerHTML += `
            <tr>
                <td>${lead.name}</td>
                <td>${lead.email}</td>
                <td>${lead.status}</td>
                <td><button onclick="deleteLead(${lead.id})">Delete</button></td>
            </tr>
        `;
    });
}

function updateStats() {
    const leads = getLeads();

    document.getElementById("totalLeads").innerText = leads.length;
    document.getElementById("newLeads").innerText =
        leads.filter(l => l.status === "New").length;
    document.getElementById("contactedLeads").innerText =
        leads.filter(l => l.status === "Contacted").length;
    document.getElementById("closedLeads").innerText =
        leads.filter(l => l.status === "Closed").length;
}