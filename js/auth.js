// ======================================
// SV2-ESPACE
// SYSTEME DE PROTECTION DES PAGES
// auth.js
// ======================================


document.addEventListener("DOMContentLoaded",()=>{


// Page actuelle

const currentPage =
window.location.pathname.split("/").pop();



// Pages accessibles sans connexion

const pagesPubliques = [

"login.html",

"register.html"

];




// Vérification session

const isLoggedIn =
localStorage.getItem("isLoggedIn");





// Blocage des pages privées

if(

!pagesPubliques.includes(currentPage)

&&

isLoggedIn !== "true"

){


window.location.href="login.html";


return;

}





// ==============================
// DECONNEXION
// ==============================


const logoutBtn =
document.getElementById("logout");



if(logoutBtn){


logoutBtn.addEventListener("click",()=>{


localStorage.removeItem(
"isLoggedIn"
);



localStorage.removeItem(
"currentUser"
);



alert(
"Vous êtes déconnecté."
);



window.location.href=
"login.html";


});


}



});