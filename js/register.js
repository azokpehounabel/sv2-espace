// ======================================
// SV2-ESPACE
// CREATION DE COMPTE
// register.js
// ======================================


// Initialisation EmailJS
emailjs.init({
    publicKey: "kVHeBNsLvm96KuwpP"
});



document.addEventListener("DOMContentLoaded",()=>{


const form = document.getElementById("registerForm");


const password =
document.getElementById("password");


const confirmPassword =
document.getElementById("confirmPassword");



const toggles =
document.querySelectorAll(".toggle-password");




// ================================
// AFFICHER / CACHER MOT DE PASSE
// ================================


toggles.forEach(toggle=>{


toggle.addEventListener("click",()=>{


const input =
toggle.parentElement.querySelector("input");



if(input.type==="password"){


input.type="text";


toggle.innerHTML =
'<i class="fa fa-eye-slash"></i>';


}else{


input.type="password";


toggle.innerHTML =
'<i class="fa fa-eye"></i>';


}



});


});





// ================================
// INSCRIPTION
// ================================


form.addEventListener("submit",(e)=>{


e.preventDefault();




const fullname =
document.getElementById("fullname").value.trim();



const email =
document.getElementById("email").value.trim();



const phone =
document.getElementById("phone").value.trim();



const country =
document.getElementById("country").value;



const pass =
password.value;



const confirm =
confirmPassword.value;



const accept =
document.getElementById("accept").checked;





// ================================
// VERIFICATIONS
// ================================


if(fullname.length < 3){

alert("Nom complet invalide");
return;

}



if(!email.includes("@")){

alert("Email incorrect");
return;

}



if(phone.length < 8){

alert("Téléphone incorrect");
return;

}



if(country===""){

alert("Choisissez votre pays");
return;

}



if(pass.length < 8){

alert("Mot de passe minimum 8 caractères");
return;

}



if(pass!==confirm){

alert("Les mots de passe ne correspondent pas");
return;

}



if(!accept){

alert("Veuillez accepter les conditions");
return;

}





// ================================
// VERIFICATION UTILISATEUR
// ================================


let users =
JSON.parse(localStorage.getItem("users")) || [];



const existe =
users.find(
user=>user.email===email
);



if(existe){


alert(
"Cette adresse email existe déjà"
);


return;


}





// ================================
// CREATION COMPTE
// ================================


const newUser = {


id:Date.now(),

fullname,

email,

phone,

country,

password:pass,

date:
new Date().toLocaleDateString("fr-FR")


};



users.push(newUser);



localStorage.setItem(
"users",
JSON.stringify(users)
);





// ================================
// EMAILJS NOTIFICATION
// ================================


emailjs.send(

"service_4rkgg8j",

"template_3mz2ur7",

{

name:fullname,

email:email,

phone:phone,

country:country,

message:
"Nouveau compte créé sur SV2-ESPACE"

}


);





// ================================
// FIN INSCRIPTION
// ================================


alert(
"Compte créé avec succès. Connectez-vous maintenant."
);



window.location.href =
"login.html";



});



});