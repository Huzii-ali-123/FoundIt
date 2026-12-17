function showReportCounts(currentUser) {
    var reports = JSON.parse(localStorage.getItem("founditReports")), total = 0, lost = 0, found = 0;
    for (var i = 0; i < reports.length; i++) {
        if (reports[i].owner == currentUser) { total++; if (reports[i].type == "Lost") { lost++; } if (reports[i].type == "Found") { found++; } }
    }
    $("#dashTotal").text(total); $("#dashLost").text(lost); $("#dashFound").text(found);
}

function showPendingCount(currentUser) {
    var claims = JSON.parse(localStorage.getItem("founditClaims")), pending = 0;
    for (var i = 0; i < claims.length; i++) { if (claims[i].owner == currentUser && claims[i].status == "Pending") { pending++; } }
    $("#pendingCount").text(pending);
}

function showStatusButtons(currentUser) {
    var reports = JSON.parse(localStorage.getItem("founditReports")), buttons = "";
    for (var i = 0; i < reports.length; i++) {
        if (reports[i].owner == currentUser) { buttons += "<div class='col-md-4'><div class='card'><p class='eyebrow'>" + reports[i].id + "</p><h3>" + reports[i].name + "</h3><p>Current status: <span class='status-text'>" + reports[i].status + "</span></p><button class='btn' onclick='setStatus(\"" + reports[i].id + "\", \"Recovered\")'>Recovered</button><button class='btn btn-outline' onclick='setStatus(\"" + reports[i].id + "\", \"Open\")'>Open</button></div></div>"; }
    }
    if (buttons == "") { buttons = "<div class='col-12'><div class='info-card'><h3>No reports yet</h3><p>Create a Lost or Found report and it will appear here for this account.</p><a href='report.html'>Create your first report →</a></div></div>"; }
    document.getElementById("statusButtons").innerHTML = buttons;
}

function showDashboard() {
    var currentUser = localStorage.getItem("founditCurrentUser"), users = JSON.parse(localStorage.getItem("founditUsers")), name = "";
    if (currentUser == null || currentUser == "") { $("#dashboardUser").text("No account signed in"); $("#dashboardMessage").show(); $("#dashboardContent").hide(); return; }
    for (var i = 0; i < users.length; i++) { if (users[i].email == currentUser) { name = users[i].name; } }
    $("#dashboardUser").text("Signed in as " + name + " (" + currentUser + ")"); $("#dashboardMessage").hide(); $("#dashboardContent").show();
    showReportCounts(currentUser); showPendingCount(currentUser); showStatusButtons(currentUser);
}

function setStatus(reportId, newStatus) {
    var currentUser = localStorage.getItem("founditCurrentUser"), reports = JSON.parse(localStorage.getItem("founditReports"));
    for (var i = 0; i < reports.length; i++) { if (reports[i].id == reportId && reports[i].owner == currentUser) { reports[i].status = newStatus; } }
    localStorage.setItem("founditReports", JSON.stringify(reports)); showDashboard();
}

function resetMyData() {
    var currentUser = localStorage.getItem("founditCurrentUser"), reports = JSON.parse(localStorage.getItem("founditReports")), claims = JSON.parse(localStorage.getItem("founditClaims"));
    var savedReports = [], savedClaims = [];
    for (var i = 0; i < reports.length; i++) { if (reports[i].owner != currentUser) { savedReports.push(reports[i]); } }
    for (var j = 0; j < claims.length; j++) { if (claims[j].owner != currentUser) { savedClaims.push(claims[j]); } }
    localStorage.setItem("founditReports", JSON.stringify(savedReports)); localStorage.setItem("founditClaims", JSON.stringify(savedClaims)); showDashboard();
}

showDashboard();
