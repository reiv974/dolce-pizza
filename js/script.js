//Menu burger
const menuBurger = document.getElementById("menu_burger");
const navMenu = document.getElementById("nav_menu");

menuBurger.addEventListener("click", function() {
    menuBurger.classList.toggle("ouvert");
    navMenu.classList.toggle("ouvert");
});

document.querySelectorAll(".nav-menu a").forEach(function(lien) {
    lien.addEventListener("click", function() {
        menuBurger.classList.remove("ouvert");
        navMenu.classList.remove("ouvert");
    });
});

//Ajouter Article 
const boutonsAjouter = document.querySelectorAll("#btn_ajouter");
let panier = [];

boutonsAjouter.forEach(bouton => {
    bouton.addEventListener("click", function() {
        const article = this.closest(".carte_article");
        const nomArticle = article.querySelector("h4").textContent;
        const prixArticle = article.querySelector(".article_prix").textContent.replace("€", "").trim();
        const newPrix = parseFloat(prixArticle);
        panier.push({nom: nomArticle, prix: newPrix});
    });
});

//Afficher Panier
const listeArticles = document.getElementById("article_commande");
const totalArticles = document.getElementById("total");

function afficherPanier() {
    let total = 0;
    listeArticles.innerHTML = "";
    if(panier.length === 0) {
        listeArticles.innerHTML = "Votre panier est vide.";
    } else {
        panier.forEach(article => {
            listeArticles.innerHTML += `${article.nom} <br/>`;
            total += article.prix;
        });
    }
    totalArticles.innerHTML = `Total : ${total}€`;
}

//Ouvrir/Fermer Panier
const boutonPanier = document.getElementById("btn_panier");
const commande = document.getElementById("commande");

if (boutonPanier && commande) {
    boutonPanier.addEventListener("click", function() {
        commande.classList.toggle("ouvert");
        afficherPanier();
    });
}

//Lightbox
function ouvrirLightbox(image) {
  document.getElementById("lightbox").style.display = "flex";
  document.getElementById("imageAgrandie").src = image;
}

function fermerLightbox() {
  document.getElementById("lightbox").style.display = "none";
}

//Vérification du formulaire
const nom = document.getElementById("nom");
const telephone = document.getElementById("telephone");
const jour = document.getElementById("jour");
const aujourdHui = new Date();
const heure = document.getElementById("heure");
const nombrePersonne = document.getElementById("personnes");
const message = document.getElementById("message_confirmation");

function verifierNom() {
    if(nom.value != ""){
        nom.classList.remove("erreur");
        return true;
    }
    nom.classList.add("erreur");
    return false;
}

function verifierTelephone() {
    if(/^[0-9]+$/.test(telephone.value)) {
        telephone.classList.remove("erreur");
        return true;
    }
    telephone.classList.add("erreur");
    return false;
}

const annee = aujourdHui.getFullYear();
const mois = String(aujourdHui.getMonth() + 1).padStart(2, "0");
const journee = String(aujourdHui.getDate()).padStart(2, "0");
const dateLocale = `${annee}-${mois}-${journee}`;
jour.min = dateLocale;

function verifierJour() {
    if(jour.value != "") {
        jour.classList.remove("erreur");
        return true;
    }
    jour.classList.add("erreur");
    return false;   
}

function verifierHeure() {
    if(heure.value != "") {
        heure.classList.remove("erreur");
        return true;
    }
    heure.classList.add("erreur");
    return false;       
}

function verifierPersonnes() {
    if(nombrePersonne.value <= 12 && nombrePersonne.value >= 1) {
        nombrePersonne.classList.remove("erreur");
        return true;
    }
    nombrePersonne.classList.add("erreur");
    return false;
}

function verifierTout() {
    const nomValide = verifierNom();
    const telephoneValide = verifierTelephone();
    const jourValide = verifierJour();
    const heureValide = verifierHeure();
    const personnesValides = verifierPersonnes();
    if(verifierNom() && verifierTelephone() && verifierJour() && verifierHeure() && verifierPersonnes()) {
        message.textContent = "Votre réservation est confirmée.";
    }
}

document.getElementById("btn_confirmation").addEventListener("click", verifierTout);