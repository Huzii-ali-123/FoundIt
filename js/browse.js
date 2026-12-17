var reverseReports = false;

function useHomeSearch() {
    var word = localStorage.getItem("browseKeyword");
    if (word != null && word != "") { $("#searchBox").val(word); localStorage.setItem("browseKeyword", ""); }
}

function showLocations() {
    var reports = JSON.parse(localStorage.getItem("founditReports")), options = "<option>All</option>";
    for (var i = 0; i < reports.length; i++) { options += "<option>" + reports[i].location + "</option>"; }
    document.getElementById("locationBox").innerHTML = options;
}

function showReports() {
    var reports = JSON.parse(localStorage.getItem("founditReports"));
    var word = $("#searchBox").val().toLowerCase(), category = $("#categoryBox").val(), place = $("#locationBox").val(), rows = "";
    for (var step = 0; step < reports.length; step++) {
        var i = step;
        if (reverseReports == true) { i = reports.length - 1 - step; }
        if ((reports[i].name.toLowerCase().indexOf(word) > -1 || reports[i].description.toLowerCase().indexOf(word) > -1) && (category == "All" || reports[i].category == category) && (place == "All" || reports[i].location == place)) {
            var photo = "No photo";
            var claimStatus = reports[i].claimStatus;
            if (claimStatus == null) { claimStatus = "None"; }
            if (reports[i].image != null && reports[i].image != "") { photo = "<img class='item-thumb' src='" + reports[i].image + "' alt='Item photo'>"; }
            rows += "<tr><td>" + photo + "</td><td>" + reports[i].id + "</td><td><span class='badge'>" + reports[i].type + "</span></td><td>" + reports[i].name + "</td><td>" + reports[i].category + "</td><td>" + reports[i].location + "</td><td>" + reports[i].date + "</td><td>" + reports[i].status + "</td><td>" + claimStatus + "</td><td><button class='btn' onclick='toggleDetails(" + i + ")'>Details</button></td></tr>";
        }
    }
    if (rows == "") { rows = "<tr><td colspan='10'>No reports match those filters. Try another word or add a report.</td></tr>"; }
    document.getElementById("reportRows").innerHTML = rows;
}

function newestFirst() { reverseReports = false; showReports(); }

function oldestFirst() { reverseReports = true; showReports(); }

function toggleDetails(number) {
    var reports = JSON.parse(localStorage.getItem("founditReports"));
    if (reports[number].image != null && reports[number].image != "") {
        document.getElementById("detailImage").src = reports[number].image;
        document.getElementById("detailImage").style.display = "block";
    } else { document.getElementById("detailImage").style.display = "none"; }
    $("#detailTitle").text(reports[number].name);
    $("#detailDescription").text(reports[number].description);
    $("#detailLocation").text(reports[number].location);
    $("#detailDate").text(reports[number].date);
    var contactInfo = reports[number].contactInfo;
    var claimStatus = reports[number].claimStatus;
    if (contactInfo == null) { contactInfo = ""; }
    if (claimStatus == null) { claimStatus = "None"; }
    $("#detailContact").text(reports[number].contact + " " + contactInfo);
    $("#detailStatus").text(reports[number].status + " / " + claimStatus);
    $("#detailModal").fadeIn("fast");
}

function closeDetails() { $("#detailModal").hide(); }
useHomeSearch();
showLocations();
showReports();
