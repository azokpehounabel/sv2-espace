RAPPORT QUALITÉ

Projet final : Portfolio personnel

Nom : AZOKPEHOUN
Prénom : abel
Formation : Développement Web
Date : 03/07/2026

1. Présentation

Dans le cadre du projet final, j'ai conçu et développé un portfolio personnel responsive en utilisant HTML5, CSS3 et JavaScript. Après le développement, une démarche qualité a été réalisée afin d'améliorer l'accessibilité, les performances et la robustesse du site.

2. Accessibilité (A11Y)

Problème 1

Le site ne possédait pas une structure HTML suffisamment sémantique.
Correction
Les balises HTML5 suivantes ont été utilisées :
•	<header> 
•	<nav> 
•	<main> 
•	<section> 
•	<footer> 

Résultat

Le site possède une structure claire, facilitant la navigation des utilisateurs et des lecteurs d'écran.

Problème 2

Certaines images ne possédaient pas de texte alternatif.

Correction

Ajout de l'attribut alt sur toutes les images.

Exemple :

<img src="profil.jpg" alt="Photo de profil de Nato Jacob">

Résultat

Les images sont maintenant accessibles aux personnes utilisant un lecteur d'écran.

Problème 3

Les champs du formulaire n'étaient pas correctement associés à leurs étiquettes.

Correction

Ajout des balises <label> reliées aux champs grâce aux attributs for et id.

Résultat

Le formulaire est plus accessible et plus facile à utiliser.

Problème 4

Le contraste entre certains textes et le fond était insuffisant.

Correction

Choix de couleurs offrant un meilleur contraste.

Résultat

Le contenu est plus lisible.

Problème 5

La navigation au clavier n'était pas suffisamment visible.

Correction

Ajout d'un style de focus sur les liens et les boutons.

Résultat

Tous les éléments interactifs sont accessibles au clavier.

3. Performances

Problème 1

Certaines images étaient trop lourdes.

Correction

Compression des images et utilisation de dimensions adaptées.
Résultat
Le temps de chargement du site a été réduit.

Problème 2

Le fichier CSS contenait des règles inutilisées.

Correction

Nettoyage et regroupement des styles dans un seul fichier style.css.

Résultat

Le code est plus propre et plus rapide à charger.

Problème 3

Le code JavaScript n'était pas suffisamment organisé.

Correction

Création de fonctions dédiées pour la validation du formulaire.

Résultat

Le code est plus lisible et plus facile à maintenir.

Problème 4
Le chargement du JavaScript ralentissait l'affichage de la page.

Correction
Utilisation de l'attribut defer.
Exemple :

<script src="js/app.js" defer></script>

Résultat

La page s'affiche plus rapidement.

4. Corrections et robustesse

Vérification des liens

Tous les liens du menu fonctionnent correctement.

Résultat :
✔ Navigation par ancres opérationnelle.
Vérification du formulaire
Le formulaire vérifie :
•	les champs obligatoires ; 
•	le format de l'adresse e-mail ; 
•	l'affichage d'un message de succès . 
Résultat :
✔ Validation JavaScript fonctionnelle.

Vérification Responsive
Tests réalisés sur :
•	Smartphone (360 × 640) 
•	Tablette (768 × 1024) 
•	Ordinateur (1920 × 1080) 
Résultat :

✔ Affichage correct sur tous les appareils.
Vérification Console
Contrôle effectué avec les outils de développement du navigateur.

Résultat :
✔ Aucune erreur JavaScript détectée.
Vérification des fichiers
Les fichiers ont été organisés comme suit :
site/
│
├── index.html
├── css/
│     style.css
├── js/
│     app.js
└── assets/
      images/

Résultat :
✔ Organisation claire du projet.

5. Améliorations réalisées
•	Utilisation des balises HTML5 sémantiques. 
•	Ajout des textes alternatifs sur les images. 
•	Ajout des labels du formulaire. 
•	Amélioration du contraste des couleurs. 
•	Compression des images. 
•	Optimisation du fichier CSS. 
•	Organisation du code JavaScript. 
•	Ajout de la validation du formulaire. 
•	Vérification du responsive design. 
•	Suppression des erreurs de la console. 

6. Résultat final
Le portfolio est entièrement fonctionnel.
Le site respecte les bonnes pratiques de développement web :
•	HTML5 sémantique 
•	CSS3 Responsive 
•	JavaScript 
•	Accessibilité (A11Y) 
•	Performances optimisées 
•	Navigation fluide 
•	Formulaire validé 
•	Structure claire et organisée 
Le projet répond aux exigences du cahier des charges et offre une expérience utilisateur satisfaisante sur ordinateur, tablette et smartphone.

Conclusion

Ce projet m'a permis de mettre en pratique les compétences acquises en développement web, notamment la conception d'un wireframe, la réalisation d'un prototype, le développement d'un site responsive avec HTML, CSS et JavaScript, ainsi que l'application d'une démarche qualité axée sur l'accessibilité, les performances et la robustesse. Grâce aux tests et aux optimisations réalisés, le portfolio est fonctionnel, organisé et conforme aux exigences du projet.

