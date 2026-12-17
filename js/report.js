var imageData = "";
var imageLoading = false;

function checkForm() {
    if ($("#name").val() == "" || $("#description").val() == "" || $("#location").val() == "" || $("#date").val() == "" || $("#contact").val() == "" || $("#contactInfo").val() == "") {
        $("#message").text("Please fill in every required field."); return false;
    } else { return true; }
}

function previewImage() {
    var file = document.getElementById("imageFile").files[0];
    imageData = "";
    if (file != null && file.size <= 8000000) {
        imageLoading = true;
        var reader = new FileReader();
        reader.onload = function() { var photo = new Image(); photo.onload = function() { savePreview(photo); }; photo.onerror = function() { imageLoading = false; document.getElementById("imagePreview").style.display = "none"; $("#message").text("That photo could not be opened. Try another image."); }; photo.src = reader.result; };
        reader.onerror = function() { imageLoading = false; document.getElementById("imagePreview").style.display = "none"; $("#message").text("That photo could not be opened. Try another image."); };
        reader.readAsDataURL(file);
    } else {
        imageLoading = false;
        document.getElementById("imagePreview").style.display = "none";
        document.getElementById("imageFile").value = "";
        $("#message").text("Choose a JPG or PNG up to 8 MB, or leave the photo empty.");
    }
}

function savePreview(photo) {
    var width = photo.width, height = photo.height;
    if (width > 600) { height = height * 600 / width; width = 600; }
    if (height > 600) { width = width * 600 / height; height = 600; }
    var canvas = document.createElement("canvas");
    canvas.width = width; canvas.height = height;
    canvas.getContext("2d").drawImage(photo, 0, 0, width, height);
    imageData = canvas.toDataURL("image/jpeg", 0.7);
    imageLoading = false; document.getElementById("imagePreview").src = imageData; document.getElementById("imagePreview").style.display = "block"; $("#message").text("Photo preview ready. Save the report to keep it.");
}

function saveReport() {
    var currentUser = localStorage.getItem("founditCurrentUser");
    if (currentUser == null || currentUser == "") { $("#message").text("Log in or create an account before saving a report."); return; }
    if (imageLoading == true) { $("#message").text("Wait for the photo preview before saving."); return; }
    if (checkForm() == true) {
        var reports = JSON.parse(localStorage.getItem("founditReports"));
        var newReport = { id: "LF-00" + (reports.length + 1), owner: currentUser, type: $("#type").val(), name: $("#name").val(), category: $("#category").val(), description: $("#description").val(), location: $("#location").val(), date: $("#date").val(), contact: $("#contact").val(), contactInfo: $("#contactInfo").val(), status: "Open", claimStatus: "None", image: imageData };
        reports.push(newReport);
        try { localStorage.setItem("founditReports", JSON.stringify(reports)); $("#message").text("Report " + newReport.id + " saved. Browse the campus board to see it."); }
        catch (error) { $("#message").text("Browser storage is full. Use a smaller photo or clear older saved reports."); }
    }
}
