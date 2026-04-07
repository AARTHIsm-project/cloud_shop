let currentStep = 0;
//step 0   - first page
// step 1  - second page
//step 2   - third page

let steps = document.querySelectorAll(".step");
let circles = document.querySelectorAll(".circle");
let progress = document.getElementById("progress");

function showStep(index) {

    steps.forEach(step => step.classList.remove("active"));
    steps[index].classList.add("active");

    circles.forEach(c => c.classList.remove("active"));

    for (let i = 0; i <= index; i++) {
        circles[i].classList.add("active");
    }

    progress.style.width = (index / (circles.length - 1)) * 100 + "%";

    // total steps : 3
    // step 0 ----->   0%
    // step 1 -----> 50 %
    // step 2 -----> 100 %


   
}

function nextStep(step) {

    if (validate(step)) {
        currentStep++; //0+1=1  //1+1=2
        showStep(currentStep); // ui step 
    }

}

function prevStep() {

    currentStep--; // 1-1=0 //2-1=1
    showStep(currentStep);  

}

function validate(step) {

    let valid = true;

    document.querySelectorAll(".error").forEach(e => e.innerText = "");

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let city = document.getElementById("city").value;

    if (step == 1) {

        if (name.trim() == "") {
            document.getElementById("nameError").innerText = "Name required";
            valid = false;
        }

        if (email.trim() == "") {
            document.getElementById("emailError").innerText = "Email required";
            valid = false;
        }

    }

    if (step == 2) {

        if (phone.trim() == "") {
            document.getElementById("phoneError").innerText = "Phone required";
            valid = false;
        }

        if (city.trim() == "") {
            document.getElementById("cityError").innerText = "City required";
            valid = false;
        }

    }

    return valid;

}

// form submit event
document.getElementById("form").addEventListener("submit", function (e) {

    let password = document.getElementById("password").value;
    let confirm = document.getElementById("confirm").value;

    //document.getElementById("passError").innerText = "";
   // document.getElementById("confirmError").innerText = "";

    if (password == "") {
        document.getElementById("passError").innerText = "Password required";
        e.preventDefault();
    }

    else if (password !== confirm) {
        document.getElementById("confirmError").innerText = "Passwords do not match";
        e.preventDefault();
    }

    else {
        alert("Registration Successful");
    }

});