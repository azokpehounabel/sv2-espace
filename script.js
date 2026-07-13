// Attendre que la page soit complètement chargée
document.addEventListener("DOMContentLoaded", function () {

    // Récupération des éléments
    const btnConnexion = document.getElementById("btnConnexion");
    const loginModal = document.getElementById("loginModal");
    const closeBtn = document.getElementById("close");
    const form = loginModal.querySelector("form");

    // Ouvrir le formulaire
    btnConnexion.addEventListener("click", function (e) {
        e.preventDefault();
        loginModal.style.display = "flex";
    });

    // Fermer avec le bouton X
    closeBtn.addEventListener("click", function () {
        loginModal.style.display = "none";
    });

    // Fermer si on clique en dehors du formulaire
    window.addEventListener("click", function (e) {
        if (e.target === loginModal) {
            loginModal.style.display = "none";
        }
    });

    // Gestion du formulaire
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const email = form.querySelector('input[type="email"]').value;
        const password = form.querySelector('input[type="password"]').value;

        if (email === "" || password === "") {
            alert("Veuillez remplir tous les champs.");
            return;
        }

        alert("Connexion réussie !");

        // Fermer la fenêtre
        loginModal.style.display = "none";

        // Réinitialiser le formulaire
        form.reset();
    });

});

//page service

document.addEventListener("DOMContentLoaded", () => {

    // ===========================
    // Défilement fluide
    // ===========================
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", function(e) {
            e.preventDefault();

            const cible = document.querySelector(this.getAttribute("href"));

            if(cible){
                cible.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });


    // ===========================
    // Animation des cartes Services
    // ===========================
    const services = document.querySelectorAll(".type");

    services.forEach(service => {

        service.addEventListener("mouseenter", () => {
            service.style.transform = "translateY(-10px)";
            service.style.transition = ".4s";
        });

        service.addEventListener("mouseleave", () => {
            service.style.transform = "translateY(0)";
        });

    });


    // ===========================
    // Zoom des réalisations
    // ===========================
    const images = document.querySelectorAll(".mage img");

    images.forEach(image => {

        image.addEventListener("mouseenter", () => {
            image.style.transform = "scale(1.1)";
            image.style.transition = ".5s";
        });

        image.addEventListener("mouseleave", () => {
            image.style.transform = "scale(1)";
        });

    });


    // ===========================
    // Apparition au défilement
    // ===========================
    const observer = new IntersectionObserver((entries)=>{

        entries.forEach(entry=>{

            if(entry.isIntersecting){

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

            }

        });

    },{threshold:0.2});

    const elements = document.querySelectorAll(".type,.mage,.client,.question");

    elements.forEach(el=>{

        el.style.opacity="0";
        el.style.transform="translateY(50px)";
        el.style.transition=".8s";

        observer.observe(el);

    });


    // ===========================
    // Animation Questions fréquentes
    // ===========================
    const questions = document.querySelectorAll(".question");

    questions.forEach(question=>{

        question.addEventListener("click",()=>{

            question.classList.toggle("active");

            if(question.classList.contains("active")){

                question.style.background="#00bfff";
                question.style.color="#fff";

            }else{

                question.style.background="";
                question.style.color="";

            }

        });

    });


    // ===========================
    // Animation des témoignages
    // ===========================
    const clients = document.querySelectorAll(".client");

    clients.forEach(client=>{

        client.addEventListener("mouseenter",()=>{

            client.style.transform="scale(1.05)";
            client.style.transition=".4s";
            client.style.boxShadow="0 10px 25px rgba(0,0,0,.25)";

        });

        client.addEventListener("mouseleave",()=>{

            client.style.transform="scale(1)";
            client.style.boxShadow="none";

        });

    });

});


// page formation (forma.html)

document.addEventListener("DOMContentLoaded", () => {

    // ===========================
    // FILTRE DES FORMATIONS
    // ===========================

    const filters = document.querySelectorAll(".filter");
    const cards = document.querySelectorAll(".card");

    filters.forEach(button => {

        button.addEventListener("click", () => {

            // Retirer la classe active
            filters.forEach(btn => btn.classList.remove("active"));

            // Ajouter la classe active
            button.classList.add("active");

            const filter = button.dataset.filter;

            cards.forEach(card => {

                if (filter === "all" || card.dataset.category === filter) {

                    card.style.display = "block";

                    setTimeout(() => {
                        card.style.opacity = "1";
                        card.style.transform = "scale(1)";
                    },100);

                } else {

                    card.style.opacity = "0";
                    card.style.transform = "scale(.8)";

                    setTimeout(() => {
                        card.style.display = "none";
                    },300);

                }

            });

        });

    });


    // ===========================
    // APPARITION AU SCROLL
    // ===========================

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if(entry.isIntersecting){

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

            }

        });

    },{
        threshold:0.2
    });


    cards.forEach(card=>{

        card.style.opacity="0";
        card.style.transform="translateY(40px)";
        card.style.transition=".6s";

        observer.observe(card);

    });



    // ===========================
    // BOUTON S'INSCRIRE
    // ===========================

    const boutons = document.querySelectorAll(".card button");

    boutons.forEach(btn=>{

        btn.addEventListener("click",()=>{

            const formation = btn.parentElement.querySelector("h3").textContent;

            alert("Vous avez choisi la formation :\n\n" + formation);

        });

    });



    // ===========================
    // NEWSLETTER
    // ===========================

    const form = document.getElementById("newsletterForm");

    form.addEventListener("submit",function(e){

        e.preventDefault();

        const email = form.querySelector("input").value;

        if(email===""){

            alert("Veuillez saisir votre adresse email.");

            return;

        }

        alert("Merci pour votre inscription à notre newsletter !");

        form.reset();

    });



    // ===========================
    // EFFET SUR LES CARTES
    // ===========================

    cards.forEach(card=>{

        card.addEventListener("mouseenter",()=>{

            card.style.transform="translateY(-10px)";
            card.style.transition=".4s";

        });

        card.addEventListener("mouseleave",()=>{

            card.style.transform="translateY(0)";

        });

    });



    // ===========================
    // ZOOM DES IMAGES
    // ===========================

    const images=document.querySelectorAll(".image img");

    images.forEach(img=>{

        img.addEventListener("mouseenter",()=>{

            img.style.transform="scale(1.1)";
            img.style.transition=".5s";

        });

        img.addEventListener("mouseleave",()=>{

            img.style.transform="scale(1)";

        });

    });



    // ===========================
    // SCROLL FLUIDE
    // ===========================

    document.querySelectorAll('a[href^="#"]').forEach(link=>{

        link.addEventListener("click",function(e){

            e.preventDefault();

            const cible=document.querySelector(this.getAttribute("href"));

            if(cible){

                cible.scrollIntoView({
                    behavior:"smooth"
                });

            }

        });

    });

});


//page apropos

document.addEventListener("DOMContentLoaded", function () {

    // ===========================
    // Défilement fluide
    // ===========================
    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", function (e) {

            e.preventDefault();

            const cible = document.querySelector(this.getAttribute("href"));

            if (cible) {
                cible.scrollIntoView({
                    behavior: "smooth"
                });
            }

        });

    });


    // ===========================
    // Apparition au défilement
    // ===========================

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

            }

        });

    }, {
        threshold: 0.2
    });


    const elements = document.querySelectorAll(
        ".denous,.objectif,.mission,.tof"
    );

    elements.forEach(el => {

        el.style.opacity = "0";
        el.style.transform = "translateY(40px)";
        el.style.transition = ".8s";

        observer.observe(el);

    });



    // ===========================
    // Animation des formateurs
    // ===========================

    const profs = document.querySelectorAll(".tof");

    profs.forEach(prof => {

        prof.addEventListener("mouseenter", () => {

            prof.style.transform = "translateY(-12px)";
            prof.style.boxShadow = "0 15px 35px rgba(0,0,0,.25)";
            prof.style.transition = ".4s";

        });

        prof.addEventListener("mouseleave", () => {

            prof.style.transform = "translateY(0)";
            prof.style.boxShadow = "none";

        });

    });



    // ===========================
    // Zoom des images
    // ===========================

    const images = document.querySelectorAll(".tof img,.prop img");

    images.forEach(img => {

        img.addEventListener("mouseenter", () => {

            img.style.transform = "scale(1.08)";
            img.style.transition = ".5s";

        });

        img.addEventListener("mouseleave", () => {

            img.style.transform = "scale(1)";

        });

    });



    // ===========================
    // Animation Objectif / Mission
    // ===========================

    const blocs = document.querySelectorAll(".objectif,.mission");

    blocs.forEach(bloc => {

        bloc.addEventListener("mouseenter", () => {

            bloc.style.transform = "scale(1.03)";
            bloc.style.transition = ".4s";

        });

        bloc.addEventListener("mouseleave", () => {

            bloc.style.transform = "scale(1)";

        });

    });



    // ===========================
    // Informations sur le formateur
    // ===========================

    profs.forEach(prof => {

        prof.addEventListener("click", () => {

            const nom = prof.querySelector("p").innerText;

            alert("Formateur sélectionné :\n\n" + nom);

        });

    });

});


//inscription

document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector("form");

    const nom = document.getElementById("NOM");
    const telephone = document.getElementById("telephone");
    const date = document.getElementById("date");
    const pays = document.getElementById("pays");
    const email = document.getElementById("email");
    const passion = document.getElementById("text");



    // Animation des champs
    document.querySelectorAll("input, select, textarea").forEach(champ => {

        champ.addEventListener("focus", () => {

            champ.style.border = "2px solid #00bfff";
            champ.style.boxShadow = "0 0 10px rgba(0,191,255,.4)";

        });

        champ.addEventListener("blur", () => {

            champ.style.border = "";
            champ.style.boxShadow = "";

        });

    });



    // Vérification avant envoi
    form.addEventListener("submit", function (e) {

        e.preventDefault();



        // Vérification du nom
        if (nom.value.trim().length < 5) {

            alert("Veuillez saisir votre nom complet.");

            nom.focus();

            return;

        }



        // Vérification téléphone
        const numero = telephone.value.replace(/\s/g, "");

        if (!/^[0-9+]{8,15}$/.test(numero)) {

            alert("Numéro de téléphone invalide.");

            telephone.focus();

            return;

        }



        // Vérification Email
        const regexMail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!regexMail.test(email.value)) {

            alert("Adresse e-mail invalide.");

            email.focus();

            return;

        }



        // Vérification Pays
        if (pays.value === "") {

            alert("Veuillez choisir votre pays.");

            pays.focus();

            return;

        }



        // Vérification Date de naissance
        if (date.value !== "") {

            const naissance = new Date(date.value);

            const aujourdhui = new Date();

            let age = aujourdhui.getFullYear() - naissance.getFullYear();

            const mois = aujourdhui.getMonth() - naissance.getMonth();

            if (mois < 0 || (mois === 0 && aujourdhui.getDate() < naissance.getDate())) {

                age--;

            }

            if (age < 16) {

                alert("Vous devez avoir au moins 16 ans.");

                return;

            }

        }



        // Vérification passion
        if (passion.value.trim().length < 10) {

            alert("Parlez un peu plus de votre passion.");

            passion.focus();

            return;

        }



        // Confirmation
        if (confirm("Confirmez-vous votre inscription ?")) {

            alert("Votre inscription a été envoyée avec succès !");

            form.submit();

        }

    });

});


// Rend les boutons actif
document.addEventListener("DOMContentLoaded", () => {

    const liens = document.querySelectorAll("nav ul li a");

    const page = window.location.pathname.split("/").pop();

    liens.forEach(lien => {

        const href = lien.getAttribute("href");

        if (href === page || (page === "" && href === "index.html")) {

            lien.classList.add("active");

        }

    });

});




// ================= MENU MOBILE =================

const menuToggle = document.getElementById("menu-toggle");
const navbar = document.querySelector(".navbar");

if (menuToggle && navbar) {
    menuToggle.addEventListener("click", () => {
        navbar.classList.toggle("active");
    });
}


// ================= CONNEXION =================

const btnConnexion = document.getElementById("btnConnexion");
const loginModal = document.getElementById("loginModal");
const closeBtn = document.getElementById("close");

if (btnConnexion && loginModal && closeBtn) {

    btnConnexion.addEventListener("click", function (e) {
        e.preventDefault();
        loginModal.style.display = "flex";
    });

    closeBtn.addEventListener("click", function () {
        loginModal.style.display = "none";
    });

    window.addEventListener("click", function (e) {
        if (e.target === loginModal) {
            loginModal.style.display = "none";
        }
    });

}


// ================= EMAILJS =================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const emailInput = document.getElementById("email");

        if (!emailInput) {
            alert("Le champ email est introuvable.");
            return;
        }

        const maintenant = new Date();

        const params = {

            email: emailInput.value,

            date: maintenant.toLocaleDateString(),

            heure: maintenant.toLocaleTimeString(),

            browser: navigator.userAgent,

            device: navigator.platform

        };

        emailjs.send(
            "service_yab7c6h",
            "template_2xwirmi",
            params
        )

        .then(() => {

            alert("Notification envoyée avec succès !");

            loginForm.reset();

            loginModal.style.display = "none";

        })

        .catch((error) => {

            console.error(error);

            alert("Erreur lors de l'envoi.");

        });

    });

}

// ================= INSCRIPTION FORMATION =================



const inscriptionForm = document.getElementById("inscriptionForm");

if (inscriptionForm) {

    inscriptionForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const maintenant = new Date();

        const params = {

            nom: document.getElementById("nom").value,
            telephone: document.getElementById("telephone").value,
            dateNaissance: document.getElementById("dateNaissance").value,
            pays: document.getElementById("pays").options[
                document.getElementById("pays").selectedIndex
            ].text,
            email: document.getElementById("email").value,
            formation: document.getElementById("formation").value,
            passion: document.getElementById("passion").value,
            date: maintenant.toLocaleDateString(),
            heure: maintenant.toLocaleTimeString()

        };

        // ========================
        // 1. Mail Administrateur
        // ========================

        emailjs.init({
            publicKey: "32PGNTnl53X7HYtQD"
        });

        emailjs.send(
            "service_yab7c6h",
            "template_j2qd1yp",
            params
        )

        .then(function () {

            // ========================
            // 2. Mail Candidat
            // ========================

            emailjs.init({
                publicKey: "kVHeBNsLvm96KuwpP"
            });

            return emailjs.send(
                "service_4rkgg8j",
                "template_zvoep4x",
                params
            );

        })

        .then(function () {

            alert(
                "✅ Votre inscription a été envoyée.\n\nUn e-mail de confirmation vient de vous être envoyé."
            );

            inscriptionForm.reset();

        })

        .catch(function (error) {

            console.error(error);

            alert("❌ Erreur : " + error.text);

        });

    });

}



// ======================================
// INSCRIPTION + GENERATION PDF
// VERSION MOBILE / PC
// ======================================


document.addEventListener("DOMContentLoaded", function(){


const formulaire = document.getElementById("inscriptionForm");

const downloadBtn = document.getElementById("downloadPDF");

const logo = document.getElementById("logoSV2");



if(!formulaire) return;



// ELEMENTS FORMULAIRE

const nom = document.getElementById("nom");
const telephone = document.getElementById("telephone");
const email = document.getElementById("email");
const pays = document.getElementById("pays");
const formation = document.getElementById("formation");
const passion = document.getElementById("passion");




// DONNEES

let inscription = {};

let numero = "";

let date = "";





// CACHER BOUTON PDF AU DEBUT

if(downloadBtn){

    downloadBtn.style.display="none";

}







// ===============================
// VALIDATION INSCRIPTION
// ===============================


formulaire.addEventListener("submit", function(e){


e.preventDefault();



if(

nom.value.trim()==="" ||

telephone.value.trim()==="" ||

email.value.trim()===""

){


alert("Veuillez remplir les champs obligatoires");

return;


}




// CREATION NUMERO

numero =
"SV2-" +
new Date().getFullYear()
+
"-"
+
Math.floor(
100000+
Math.random()*900000
);



date = new Date().toLocaleString();





// STOCKAGE

inscription = {


nom: nom.value,

telephone: telephone.value,

email: email.value,

pays:
pays.options[pays.selectedIndex].text,


formation:
formation.value,


passion:
passion.value


};





// AFFICHER BOUTON PDF


if(downloadBtn){

downloadBtn.style.display="block";

}




alert(

"✅ Inscription réussie\n\nVotre numéro : "
+
numero

);



});









// ======================================
// GENERATION PDF
// ======================================


if(downloadBtn){



downloadBtn.addEventListener("click", function(){



try{



const {jsPDF} = window.jspdf;



const doc = new jsPDF();




// BANDEAU

doc.setFillColor(
0,
120,
255
);


doc.rect(
0,
0,
210,
40,
"F"
);





// LOGO


if(logo){


doc.addImage(

logo,

"PNG",

20,

8,

25,

25

);


}





// TITRE


doc.setTextColor(
255,
255,
255
);


doc.setFontSize(22);


doc.text(

"SV2-ESPACE",

55,

25

);





doc.setTextColor(
0,
0,
0
);



doc.setFontSize(18);


doc.text(

"FICHE D'INSCRIPTION",

20,

60

);





doc.setFontSize(12);



let y = 80;



doc.text(

"Numero inscription : "
+numero,

20,

y

);



y +=15;



doc.text(

"Date : "
+date,

20,

y

);



y +=20;



doc.text(

"Nom : "
+inscription.nom,

20,

y

);



y +=12;



doc.text(

"Telephone : "
+inscription.telephone,

20,

y

);



y +=12;



doc.text(

"Email : "
+inscription.email,

20,

y

);



y +=12;



doc.text(

"Pays : "
+inscription.pays,

20,

y

);



y +=12;



doc.text(

"Formation : "
+inscription.formation,

20,

y

);



y +=15;



doc.text(

"Passion :",

20,

y

);



y +=10;



let texte = doc.splitTextToSize(

inscription.passion,

160

);



doc.text(

texte,

20,

y

);







// ===============================
// PAGE QR CODE
// ===============================


doc.addPage();



doc.setFontSize(18);



doc.text(

"VERIFICATION D'INSCRIPTION",

20,

30

);



let qrBox = document.getElementById("qrcode");



if(qrBox){



qrBox.innerHTML="";



new QRCode(

qrBox,

{

text:

"SV2-ESPACE\n"+

"Nom : "
+inscription.nom+

"\nNumero : "
+numero+

"\nFormation : "
+inscription.formation,


width:200,

height:200

}

);




// ATTENTE QR CODE MOBILE


setTimeout(function(){



let canvas =
qrBox.querySelector("canvas");



if(canvas){


doc.addImage(

canvas.toDataURL("image/png"),

"PNG",

30,

60,

80,

80

);


// Informations sous le QR Code

doc.setFontSize(12);


doc.text(

"Numero dossier : " + numero,

20,

180

);



doc.text(

"SV2-ESPACE - Sécuriser aujourd'hui, protéger demain",

20,

200

);


}



telechargerPDF(doc);



},1000);



}else{


telechargerPDF(doc);


}





}catch(error){



console.error(error);


alert(
"Erreur lors de la génération du PDF"
);



}



});



}





});







// ======================================
// TELECHARGEMENT COMPATIBLE MOBILE
// ======================================


function telechargerPDF(doc){



const fichier = doc.output("blob");



const url =
URL.createObjectURL(fichier);



const lien =
document.createElement("a");



lien.href=url;



lien.download =
"Recapitulatif_SV2-ESPACE.pdf";



document.body.appendChild(lien);



lien.click();



document.body.removeChild(lien);



setTimeout(()=>{


URL.revokeObjectURL(url);


},1000);



}