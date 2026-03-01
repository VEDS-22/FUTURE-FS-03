function displayLeads() {
    const leadContainer = document.getElementById("lead-container");
    const leads = getLeads();

    leadContainer.innerHTML = "";

    leads.forEach((lead, index) => {
        leadContainer.innerHTML += `
            <div class="lead-card">
                <h3>${lead.name}</h3>
                <p>Email: ${lead.email}</p>
                <p>Source: ${lead.source}</p>
                <p class="status">Status: ${lead.status}</p>
                <div class="card-buttons">
                    <button onclick="deleteLead(${index})">Delete</button>
                </div>
            </div>
        `;
    });
}

function deleteLead(index) {
    const leads = getLeads();
    leads.splice(index, 1);
    saveLeads(leads);
    displayLeads();
}

function goToAddLead() {
    window.location.href = "add-lead.html";
}