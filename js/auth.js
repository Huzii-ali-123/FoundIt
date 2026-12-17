function signup() {
    var name = $("#signupName").val(), email = $("#signupEmail").val().toLowerCase(), password = $("#signupPassword").val();
    if (name == "" || email == "" || password == "") { $("#authMessage").text("Fill in your name, email, and password first.").show(); }
    else {
        var users = JSON.parse(localStorage.getItem("founditUsers")), exists = false;
        for (var i = 0; i < users.length; i++) { if (users[i].email == email) { exists = true; } }
        if (exists == true) { $("#authMessage").text("That email already has an account. Log in instead.").show(); }
        else { users.push({ name: name, email: email, password: password }); localStorage.setItem("founditUsers", JSON.stringify(users)); localStorage.setItem("founditCurrentUser", email); window.location.href = "dashboard.html"; }
    }
}

function showSignup() {
    $("#loginForm").hide(); $("#signupForm").show(); $("#accountTitle").text("Create account"); $("#authMessage").text("").hide();
}

function showLogin() {
    $("#signupForm").hide(); $("#loginForm").show(); $("#accountTitle").text("Log in"); $("#authMessage").text("").hide();
}

function login() {
    var email = $("#loginEmail").val().toLowerCase(), password = $("#loginPassword").val(), users = JSON.parse(localStorage.getItem("founditUsers"));
    var found = false;
    for (var i = 0; i < users.length; i++) { if (users[i].email == email && users[i].password == password) { found = true; } }
    if (found == true) { localStorage.setItem("founditCurrentUser", email); window.location.href = "dashboard.html"; }
    else { $("#authMessage").text("Email or password was not found. Check it or sign up first.").show(); }
}

function logout() {
    localStorage.setItem("founditCurrentUser", "");
    window.location.href = "login.html";
}

function showProfile() {
    var currentUser = localStorage.getItem("founditCurrentUser"), users = JSON.parse(localStorage.getItem("founditUsers"));
    if (currentUser == null || currentUser == "") { $("#profileForm").hide(); $("#profileLogin").show(); return; }
    $("#profileForm").show(); $("#profileLogin").hide();
    for (var i = 0; i < users.length; i++) {
        if (users[i].email == currentUser) { $("#profileName").val(users[i].name); $("#profileEmail").text(users[i].email); $("#profilePassword").val(users[i].password); }
    }
}

function saveProfile() {
    var currentUser = localStorage.getItem("founditCurrentUser"), users = JSON.parse(localStorage.getItem("founditUsers"));
    if ($("#profileName").val() == "" || $("#profilePassword").val() == "") { $("#profileMessage").text("Name and password cannot be empty."); }
    else {
        for (var i = 0; i < users.length; i++) {
            if (users[i].email == currentUser) { users[i].name = $("#profileName").val(); users[i].password = $("#profilePassword").val(); }
        }
        localStorage.setItem("founditUsers", JSON.stringify(users)); $("#profileMessage").text("Profile settings saved."); setProfileIcon();
    }
}
