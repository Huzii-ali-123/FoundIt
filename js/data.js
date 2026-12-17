if (localStorage.getItem("founditReports") == null) {
    localStorage.setItem("founditReports", JSON.stringify([]));
}
if (localStorage.getItem("founditClaims") == null) {
    localStorage.setItem("founditClaims", JSON.stringify([]));
}
if (localStorage.getItem("founditUsers") == null) {
    localStorage.setItem("founditUsers", JSON.stringify([]));
}

var oldReports = JSON.parse(localStorage.getItem("founditReports"));
var savedReports = [];
for (var i = 0; i < oldReports.length; i++) {
    if (oldReports[i].owner != null && oldReports[i].owner != "") { savedReports.push(oldReports[i]); }
}
if (savedReports.length != oldReports.length) {
    localStorage.setItem("founditReports", JSON.stringify(savedReports));
}

var oldClaims = JSON.parse(localStorage.getItem("founditClaims"));
var savedClaims = [];
for (var j = 0; j < oldClaims.length; j++) {
    if (oldClaims[j].owner != null && oldClaims[j].owner != "") { savedClaims.push(oldClaims[j]); }
}
if (savedClaims.length != oldClaims.length) {
    localStorage.setItem("founditClaims", JSON.stringify(savedClaims));
}
