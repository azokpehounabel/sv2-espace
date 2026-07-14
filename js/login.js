// ======================================
// SV2-ESPACE
// CONNEXION UTILISATEUR
// login.js
// ======================================



document.addEventListener("DOMContentLoaded",()=>{


const form =
document.getElementById("loginForm");



const toggle =
document.querySelector(".toggle-password");



const password =
document.getElementById("loginPassword");




// ================================
// AFFICHER MOT DE PASSE
// ================================


if(toggle){


toggle.addEventListener("click",()=>{


if(password.type==="password"){


password.type="text";


toggle.innerHTML =
'<i class="fa fa-eye-slash"></i>';


}else{


password.type="password";


toggle.innerHTML =
'<i class="fa fa-eye"></i>';

}


});


}





// ================================
// CONNEXION
// ================================


form.addEventListener("submit",(e)=>{


e.preventDefault();



const email =
document.getElementById("loginEmail").value.trim();



const passwordValue =
password.value;





let users =
JSON.parse(localStorage.getItem("users")) || [];




const user =
users.find(

u =>
u.email===email &&
u.password===passwordValue

);





if(!user){


alert(
"Email ou mot de passe incorrect."
);


return;


}






// CREATION SESSION


localStorage.setItem(
"isLoggedIn",
"true"
);



localStorage.setItem(
"currentUser",
JSON.stringify(user)
);





alert(
"Connexion réussie. Bienvenue "+user.fullname
);




window.location.href =
"index.html";



});



});