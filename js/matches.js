var reasonText = "";

function getScore(lost, found) {
    var score = 0; reasonText = "";
    if (lost.category == found.category) { score += 30; reasonText += "Same category (30). "; }
    if (lost.name.toLowerCase().indexOf(found.name.toLowerCase()) > -1 || found.name.toLowerCase().indexOf(lost.name.toLowerCase()) > -1) { score += 30; reasonText += "Similar name (30). "; }
    if (lost.location == found.location) { score += 25; reasonText += "Same location (25). "; }
    if (lost.date == found.date) { score += 15; reasonText += "Same date (15). "; }
    return score;
}

function showLostOptions() {
    var reports = JSON.parse(localStorage.getItem("founditReports")), choices = "<option value=''>Choose a lost report</option>";
    for (var i = 0; i < reports.length; i++) { if (reports[i].type == "Lost") { choices += "<option value='" + i + "'>" + reports[i].id + " - " + reports[i].name + "</option>"; } }
    if ($("#lostChoice").val() == null) { document.getElementById("lostChoice").innerHTML = choices; }
}

function getLostReport() {
    var reports = JSON.parse(localStorage.getItem("founditReports")), selected = $("#lostChoice").val();
    for (var i = 0; i < reports.length; i++) { if (i == selected) { return reports[i]; } }
    return null;
}

function showMatchCard(lost, found) {
    var score = getScore(lost, found), label = "Below match threshold";
    var photo = "";
    if (score >= 60) { label = "Potential match"; }
    if (found.image != null && found.image != "") { photo = "<img class='match-image' src='" + found.image + "' alt='Found item'>"; }
    return "<div class='col-md-6'><div class='card'><p class='eyebrow'>" + found.id + " · " + found.category + "</p>" + photo + "<h3>" + found.name + "</h3><p class='stat-number'>" + score + " <small>/100</small></p><div class='score-meter'><div style='width:" + score + "%'></div></div><p>" + reasonText + "</p><span class='badge'>" + label + "</span></div></div>";
}

function showMatches() {
    showLostOptions();
    var reports = JSON.parse(localStorage.getItem("founditReports")), lost = getLostReport(), output = "";
    if (lost == null) { $("#selectedLost").text("No lost reports are available yet."); document.getElementById("matchList").innerHTML = "<div class='col-12'><div class='info-card'><p>Post a lost report to see possible matches.</p><a href='report.html'>Create a lost report</a></div></div>"; return; }
    $("#selectedLost").text("Comparing with: " + lost.name + " · " + lost.location);
    for (var i = 0; i < reports.length; i++) { if (reports[i].type == "Found") { output += showMatchCard(lost, reports[i]); } }
    if (output == "") { output = "<div class='col-12'><div class='info-card'><p>No found reports are available to compare yet.</p><a href='report.html'>Post a found item</a></div></div>"; }
    document.getElementById("matchList").innerHTML = output;
}
showMatches();
