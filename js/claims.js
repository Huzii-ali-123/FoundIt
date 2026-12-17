function showFoundOptions() {
    var reports = JSON.parse(localStorage.getItem("founditReports")), options = "<option value=''>Choose a found item</option>";
    for (var i = 0; i < reports.length; i++) { if (reports[i].type == "Found") { options += "<option value='" + reports[i].id + "'>" + reports[i].id + " - " + reports[i].name + "</option>"; } }
    document.getElementById("claimReport").innerHTML = options;
}

function saveClaim() {
    var currentUser = localStorage.getItem("founditCurrentUser");
    if (currentUser == null || currentUser == "") { $("#claimMessage").text("Log in or create an account before sending a claim."); }
    else if ($("#claimReport").val() == "") { $("#claimMessage").text("There are no found items to claim yet."); }
    else if ($("#claimName").val() == "" || $("#claimContact").val() == "") { $("#claimMessage").text("Enter your name and contact info."); }
    else {
        var claims = JSON.parse(localStorage.getItem("founditClaims"));
        claims.push({ reportId: $("#claimReport").val(), owner: currentUser, name: $("#claimName").val(), contact: $("#claimContact").val(), status: "Pending" });
        var reports = JSON.parse(localStorage.getItem("founditReports"));
        for (var i = 0; i < reports.length; i++) { if (reports[i].id == $("#claimReport").val()) { reports[i].claimStatus = "Pending"; } }
        localStorage.setItem("founditReports", JSON.stringify(reports)); localStorage.setItem("founditClaims", JSON.stringify(claims)); $("#claimMessage").text("Claim saved as Pending."); showClaims();
    }
}

function showClaims() {
    var claims = JSON.parse(localStorage.getItem("founditClaims")), currentUser = localStorage.getItem("founditCurrentUser"), rows = "";
    for (var i = 0; i < claims.length; i++) { if (claims[i].owner == currentUser) { rows += "<div class='card'><p class='eyebrow'>Item " + claims[i].reportId + "</p><h3>Claim by " + claims[i].name + "</h3><p>Contact: " + claims[i].contact + "</p><span class='badge'>" + claims[i].status + "</span><p class='mt-3 mb-1'>Update review:</p><button class='btn' onclick='updateClaim(" + i + ", \"Approved\")'>Approve</button><button class='btn btn-outline' onclick='updateClaim(" + i + ", \"Rejected\")'>Reject</button><button class='btn btn-outline' onclick='updateClaim(" + i + ", \"Recovered\")'>Recovered</button></div>"; } }
    if (rows == "") { rows = "<div class='info-card'><h3>No claims from this account yet</h3><p>Send a claim for a found item and its review will appear here.</p></div>"; }
    document.getElementById("claimList").innerHTML = rows;
}

function updateClaim(number, newStatus) {
    var claims = JSON.parse(localStorage.getItem("founditClaims")), reports = JSON.parse(localStorage.getItem("founditReports")), currentUser = localStorage.getItem("founditCurrentUser");
    if (claims[number].owner != currentUser) { return; }
    claims[number].status = newStatus;
    for (var i = 0; i < reports.length; i++) {
        if (reports[i].id == claims[number].reportId) { reports[i].claimStatus = newStatus; }
        if (newStatus == "Recovered" && reports[i].id == claims[number].reportId) { reports[i].status = "Recovered"; }
    }
    localStorage.setItem("founditClaims", JSON.stringify(claims)); localStorage.setItem("founditReports", JSON.stringify(reports)); showClaims();
}
showFoundOptions();
showClaims();
