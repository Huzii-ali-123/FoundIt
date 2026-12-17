function showHomeCounts() {
    var reports = JSON.parse(localStorage.getItem("founditReports"));
    var lost = 0, found = 0, recovered = 0;
    for (var i = 0; i < reports.length; i++) {
        if (reports[i].type == "Lost") { lost++; }
        if (reports[i].type == "Found") { found++; }
        if (reports[i].status == "Recovered") { recovered++; }
    }
    $("#totalCount").text(reports.length); $("#lostCount").text(lost); $("#foundCount").text(found); $("#recoveredCount").text(recovered);
}

function showRecentReports() {
    var reports = JSON.parse(localStorage.getItem("founditReports"));
    var rows = "";
    for (var i = reports.length - 1; i >= 0 && i >= reports.length - 3; i--) {
        rows += "<tr><td>" + reports[i].id + "</td><td>" + reports[i].type + "</td><td>" + reports[i].name + "</td><td>" + reports[i].location + "</td><td>" + reports[i].date + "</td></tr>";
    }
    if (rows == "") { rows = "<tr><td colspan='5'>No reports have been posted yet. <a href='report.html'>Create the first report</a>.</td></tr>"; }
    document.getElementById("recentReports").innerHTML = rows;
}

function saveHomeSearch() {
    localStorage.setItem("browseKeyword", $("#homeSearch").val());
}
showHomeCounts();
showRecentReports();
