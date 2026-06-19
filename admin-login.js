document
.getElementById("adminLoginForm")
.addEventListener("submit",async(e)=>{
e.preventDefault();


const email =
document.querySelector("input[type=email]").value;


const password =
document.querySelector("input[type=password]").value;



const response =
await fetch("http://localhost:3000/admin-login",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
email,
password
})

});


const data = await response.json();



if(data.success){

window.location.href =
data.redirect;

}
else{

alert(data.message);

}


});