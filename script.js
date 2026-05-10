/* =========================
FILE: script.js
========================= */


// REGISTER

function register(){

let name =
document.getElementById("name").value;

let email =
document.getElementById("registerEmail").value;

let password =
document.getElementById("registerPassword").value;

let confirm =
document.getElementById("confirmPassword").value;


if(
name=="" ||
email=="" ||
password=="" ||
confirm==""
){

document.getElementById("registerMsg")
.innerHTML =
"Please fill all fields";

return;

}


if(password != confirm){

document.getElementById("registerMsg")
.innerHTML =
"Passwords do not match";

return;

}


localStorage.setItem("name",name);

localStorage.setItem("email",email);

localStorage.setItem("password",password);


document.getElementById("registerMsg")
.style.color = "green";

document.getElementById("registerMsg")
.innerHTML =
"Account Created Successfully";


setTimeout(()=>{

window.location.href =
"index.html";

},1500);

}



// LOGIN

function login(){

let email =
document.getElementById("loginEmail").value;

let password =
document.getElementById("loginPassword").value;


let savedEmail =
localStorage.getItem("email");

let savedPassword =
localStorage.getItem("password");


if(
email == savedEmail &&
password == savedPassword
){

window.location.href =
"dashboard.html";

}

else{

document.getElementById("loginMsg")
.innerHTML =
"Invalid Email or Password";

}

}



// FORGOT PASSWORD

function forgotPassword(){

let email =
document.getElementById("forgotEmail").value;

let savedEmail =
localStorage.getItem("email");

let savedPassword =
localStorage.getItem("password");


if(email == savedEmail){

document.getElementById("forgotMsg")
.style.color = "green";

document.getElementById("forgotMsg")
.innerHTML =
"Your Password is: " +
savedPassword;

}

else{

document.getElementById("forgotMsg")
.innerHTML =
"Email Not Found";

}

}



// PROFILE LOAD

window.onload = function(){

if(document.getElementById("profileName")){

let name =
localStorage.getItem("name");

let email =
localStorage.getItem("email");


document.getElementById("profileName")
.value = name;

document.getElementById("profileEmail")
.value = email;


document.getElementById("avatarLetter")
.innerHTML =
name.charAt(0).toUpperCase();

}


if(document.getElementById("welcomeUser")){

let name =
localStorage.getItem("name");

document.getElementById("welcomeUser")
.innerHTML =
"Welcome back, " + name + " 👋";


document.getElementById("userInitial")
.innerHTML =
name.charAt(0).toUpperCase();

}

}



// SAVE PROFILE

function saveProfile(){

let newName =
document.getElementById("profileName").value;

let newEmail =
document.getElementById("profileEmail").value;


localStorage.setItem("name",newName);

localStorage.setItem("email",newEmail);


alert("Profile Updated");

}



// LOGOUT MODAL

function showLogoutModal(){

document.getElementById("logoutModal")
.style.display = "flex";

}


function closeModal(){

document.getElementById("logoutModal")
.style.display = "none";

}


function logout(){

window.location.href =
"index.html";

}