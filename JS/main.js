var signUp=document.getElementById('signUp');
var signIn=document.getElementById('signIn');
var signUpName=document.getElementById('signUpName');
var signUpEmail=document.getElementById('signUpEmail');
var signUpPassword=document.getElementById('signUpPassword');
var signUpButton=document.getElementById('signUpButton');
var signInButton=document.getElementById('signInButton');
var message = document.getElementById('message'); 
var groupData = document.getElementById('groupData');
var groupcontainer=document.querySelector('.groupcontainer');
var nav=document.querySelector('nav');
var allUser=[];
if (localStorage.getItem('allUser') != null) {
    allUser = JSON.parse(localStorage.getItem('allUser'));
}
function newUser() {
    console.log('newUser');
    signUpName.classList.replace('d-none','d-block');
    signIn.classList.replace('d-none','d-block');
    signUp.classList.replace('d-block','d-none');
    signUpButton.classList.replace('d-none','d-block');
    signInButton.classList.replace('d-block','d-none');
}
function oldUser() {
    console.log('oldUser');
    signUpName.classList.replace('d-block','d-none');
    signUp.classList.replace('d-none','d-block');
    signIn.classList.replace('d-block','d-none');
    signInButton.classList.replace('d-none','d-block');
    signUpButton.classList.replace('d-block','d-none');
}
function addNewUser(){
    var users={
        name:signUpName.value,
        email:signUpEmail.value,
        password:signUpPassword.value
    };
    if (users.name == "" || users.email == "" || users.password == "") {
        message.innerHTML = "All data is required";
        message.style.color = "red";
        return;
    }
    for (var i = 0; i < allUser.length; i++) {
        if (allUser[i].email === users.email) {
            message.innerHTML = "Email is already registered";
            message.style.color = "red";
            return;
        }
    }
    allUser.push(users);
    console.log(allUser);
    localStorage.setItem('allUser', JSON.stringify(allUser));
    message.innerHTML = "Registered successfully";
    message.style.color = "green";
}
function addOldUser(){
    var email=signUpEmail.value;
    var password=signUpPassword.value;
    if (email == "" || password == "") {
        message.innerHTML = "Enter your email and password";
        message.style.color = "red";
        return;
    }
    var found = false;
    var userName = "";
    for (var i = 0; i < allUser.length; i++) {
        if (allUser[i].email === email && allUser[i].password === password) {
            found = true;
            userName = allUser[i].name;
            break;
        }
    }
    if (found) {
        displayUsers(userName);
    } else {
        message.innerHTML = "Email or password is incorrect";
        message.style.color = "red";
    }
}
function displayUsers(userName) {
    var cartona =`<div class="group m-auto my-5 w-75 p-5 text-center"><h1 id="username">Welcome ${userName}</h1></div>`;   
    document.getElementById('groupData').innerHTML=cartona;
    groupcontainer.classList.add('d-none');
    nav.classList.remove('d-none');
}
function logout() {
    groupcontainer.classList.remove('d-none');
    nav.classList.add('d-none');
    groupData.innerHTML = "";
    oldUser();
}