function setProfileIcon() {
    var currentUser = localStorage.getItem("founditCurrentUser"), users = JSON.parse(localStorage.getItem("founditUsers"));
    var initial = "?", page = "login.html";
    for (var i = 0; i < users.length; i++) {
        if (users[i].email == currentUser) { initial = users[i].name[0].toUpperCase(); page = "profile.html"; }
    }
    document.getElementById("profileInitial").innerHTML = initial;
    document.getElementById("profileLink").href = page;
}
setProfileIcon();
