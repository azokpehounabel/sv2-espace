// ======================================
// SV2-ESPACE
// AFFICHAGE DES INFORMATIONS UTILISATEUR
// dashboard.js
// ======================================


document.addEventListener("DOMContentLoaded",()=>{


    // Récupération de l'utilisateur connecté


    const currentUser = 
    JSON.parse(localStorage.getItem("currentUser"));



    // Vérification


    if(!currentUser){


        window.location.href="login.html";

        return;

    }





    // Affichage des informations


    document.getElementById("userName").textContent =
    currentUser.fullname;



    document.getElementById("userEmail").textContent =
    currentUser.email;



    document.getElementById("userPhone").textContent =
    currentUser.phone;



    document.getElementById("userCountry").textContent =
    currentUser.country;



    document.getElementById("userDate").textContent =
    currentUser.date;



});