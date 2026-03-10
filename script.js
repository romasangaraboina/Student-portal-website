function validateLogin(){

var user=document.getElementById("username").value;
var pass=document.getElementById("password").value;

if(user=="student" && pass=="1234"){

alert("Login Successful");

window.location="dashboard.html";

return false;

}

else{

alert("Invalid login");

return false;

}

}