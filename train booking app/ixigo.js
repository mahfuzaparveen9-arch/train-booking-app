function confirmBooking(){

let name = document.getElementById("name").value;
let age = document.getElementById("age").value;
let gender = document.getElementById("gender").value;
let phone = document.getElementById("phone").value;
let email = document.getElementById("email").value;
let trainClass = document.getElementById("trainClass").value;
let berth = document.getElementById("berth").value;

localStorage.setItem("name",name);
localStorage.setItem("age",age);
localStorage.setItem("gender",gender);
localStorage.setItem("phone",phone);
localStorage.setItem("email",email);
localStorage.setItem("trainClass",trainClass);
localStorage.setItem("berth",berth);

window.location.href="ticket.html";

}
window.onload=function(){

if(document.getElementById("ticketInfo")){

let name = localStorage.getItem("name");
let age = localStorage.getItem("age");
let gender = localStorage.getItem("gender");
let phone = localStorage.getItem("phone");
let email = localStorage.getItem("email");
let trainClass = localStorage.getItem("trainClass");
let berth = localStorage.getItem("berth");
let from = localStorage.getItem("from");
let to = localStorage.getItem("to");

let pnr = Math.floor(1000000000 + Math.random()*9000000000);

document.getElementById("ticketInfo").innerHTML =

"🚆 Journey Details<br><br>" +

"Passenger: "+name+"<br>"+
"Age: "+age+"<br>"+
"Gender: "+gender+"<br>"+
"Phone: "+phone+"<br>"+
"Email: "+email+"<br><br>"+

"From: "+from+"<br>"+
"To: "+to+"<br>"+
"Class: "+trainClass+"<br>"+
"Berth: "+berth+"<br>"+
"PNR: "+pnr;

}

}
function loginUser(){

window.location.href = "search.html";

}
function login(){

let username = document.getElementById("username").value;
let password = document.getElementById("password").value;

if(username !== "" && password !== ""){
    window.location.href = "search.html";
}
else{
    alert("Please enter username and password");
}

}
// Dark Mode Toggle
// DARK MODE TOGGLE
const toggle = document.getElementById("darkToggle");

if(toggle){

toggle.onclick = function(){

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){
localStorage.setItem("theme","dark");
}
else{
localStorage.setItem("theme","light");
}

};

}

// APPLY DARK MODE ON PAGE LOAD
window.onload = function(){

if(localStorage.getItem("theme") === "dark"){
document.body.classList.add("dark");
}

}
function searchTrain(){

let from = document.getElementById("from").value;
let to = document.getElementById("to").value;

if(from !== "" && to !== ""){
    window.location.href = "train.html";
}
else{
    alert("Please enter From and To station");
}

}
function selectTrain(){

window.location.href = "booking.html";

}