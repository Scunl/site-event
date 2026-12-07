
"use strict";

// =============================================
// CONFIGURATION DU MINI-JEU
// =============================================

// URL facultative du mini-jeu.
// Laisser vide si aucun mini-jeu n'est configuré.
const MINI_GAME_URL = "";

// Ajouter ici l'origine HTTPS exacte du site
// hébergeant le mini-jeu et auquel tu fais confiance.
//
// Exemple :
// const TRUSTED_GAME_ORIGINS = [
//     "https://mon-mini-jeu.example"
// ];

const TRUSTED_GAME_ORIGINS = [];

// Endpoint imposé pour terminer le mini-jeu.
const LEAVE_ENDPOINT = "https://external-iframe/leave";


// =============================================
// LISTE DES MONSTRES
// =============================================

const monstres = [

    {
        nom: "Flamme Nocturne",
        description: "Ce spectre embrase son environnement, provoquant une chaleur insupportable et des incendies soudains. Ses cris déchirants résonnent dans l'obscurité, effrayant quiconque l'entend.",
        caracteristiques: [
            "Températures élevées",
            "Hurlements terrifiants",
            "Incendies spontanés",
            "Écriture fantomatique"
        ],
        faiblesse: "Vulnérable à l'eau bénite. Et n'aime pas les regroupements d'invidividus"
    },

    {
        nom: "Spectre Gélifié",
        description: "Contrairement à ses homologues ardents, ce spectre est associé au froid extrême, provoquant une baisse drastique des températures. Il apparaît subitement et sème la confusion par des messages radio cryptiques.",
        caracteristiques: [
            "Températures extrêmement basses",
            "Apparitions soudaines",
            "Parle dans la radio"
        ],
        faiblesse: "Vulnérable au feu sacré."
    },

    {
        nom: "Pyrocallis",
        description: "Un esprit qui adore jouer avec le feu. Il déclenche des incendies tout en envoyant des signaux perturbants dans les radios, et chaque fois qu'il est proche, les appareils EMF réagissent violemment.",
        caracteristiques: [
            "Incendies spontanées",
            "EMF Niveau 5",
            "Parle dans la radio"
        ],
        faiblesse: "Peut être exorcisé avec du soufre."
    },

    {
        nom: "L'Embrasé",
        description: "Cet esprit est une véritable bombe incendiaire, capable de déclencher des incendies là où il passe. Il aime terroriser ses victimes en chuchotant des menaces via la radio, avant de libérer des hurlements terrifiants qui glacent le sang.",
        caracteristiques: [
            "Incendies spontanés",
            "Parle dans la radio",
            "Hurlements terrifiants"
        ],
        faiblesse: "Affaibli par le froid extrême."
    },

    {
        nom: "Craniomancer",
        description: "Ce spectre est obsédé par les os. Il se manifeste avec des bruits dérangeants de craquement d'os et peut apparaître soudainement, créant un pic dans les relevés EMF. Il laisse des ossements derrière lui lorsqu'il se déplace. Il attaque seulement les enquêteurs lorsqu'ils se trouvent seul",
        caracteristiques: [
            "Bruits d'os craquant",
            "EMF Niveau 5",
            "Apparitions soudaines",
            "Parle dans la radio"
        ],
        faiblesse: "Pour calmer le monstre, il faut effectuer un rituel autour du pentacle rouge."
    },

    {
        nom: "Ignimortis",
        description: "Un esprit lié à la chaleur intense, qui provoque des flammes spontanées autour de lui et fait grimper la température de manière anormale. Il émet des cris stridents lorsqu'il est en colère, rendant toute interaction terrifiante.",
        caracteristiques: [
            "Températures élevées",
            "Incendies spontanés",
            "Hurlements terrifiants",
            "Parle dans la radio"
        ],
        faiblesse: "Se calme avec des rituels de purification."
    },

    {
        nom: "Glacéris",
        description: "Un esprit ancien qui enveloppe tout ce qu'il touche dans une couche de glace. Il abaisse drastiquement la température, créant des tempêtes de glace locales dans son sillage.",
        caracteristiques: [
            "Températures extrêmement basses",
            "Apparitions soudaines",
            "Hurlements terrifiants"
        ],
        faiblesse: "Vulnérable à la chaleur intense."
    },

    {
        nom: "Cryomancien",
        description: "Cet esprit manipulateur du froid est capable de geler instantanément l'air autour de lui. Il communique via des fréquences radios et fait chuter les températures à des niveaux insupportables.",
        caracteristiques: [
            "Températures extrêmement basses",
            "Parle dans la radio",
            "EMF Niveau 5",
            "Apparitions soudaines"
        ],
        faiblesse: "Peut être exorcisé avec des flammes."
    },

    {
        nom: "Solarius",
        description: "Un esprit incandescent, entouré d'une chaleur si intense qu'il fait fondre les objets à proximité. Il brûle tout ce qui croise son chemin, augmentant rapidement la température autour de lui.",
        caracteristiques: [
            "Températures élevées",
            "Incendies spontanés",
            "EMF Niveau 5",
            "Apparitions soudaines"
        ],
        faiblesse: "Affaibli par l'obscurité totale."
    },

    {
        nom: "Infernos",
        description: "Une entité malveillante qui déclenche des vagues de chaleur dévastatrices. Il sème la terreur avec sa présence ardente et envoie des flammes infernales qui ravagent tout sur son passage.",
        caracteristiques: [
            "Températures élevées",
            "Hurlements terrifiants",
            "Parle dans la radio"
        ],
        faiblesse: "Vulnérable aux artefacts glacés."
    }

];


// =============================================
// ELEMENTS HTML
// =============================================

const monstreList = document.getElementById("monstre-list");
const detailsDiv = document.getElementById("details");

const applyFiltersButton = document.getElementById("apply-filters");
const filterForm = document.getElementById("filter-form");

const gameSection = document.getElementById("mini-game-section");
const gameFrame = document.getElementById("mini-game-frame");
const gameStatus = document.getElementById("game-status");

const successButton = document.getElementById("game-success");
const failureButton = document.getElementById("game-failure");
const closeButton = document.getElementById("close-game");

let monstreSelectionne = null;
let gameEnCours = false;


// =============================================
// AFFICHAGE DES MONSTRES
// =============================================

function afficherMonstres(liste) {

    monstreList.replaceChildren();

    if (liste.length === 0) {

        const message = document.createElement("li");
        message.textContent =
            "Aucun monstre ne correspond à ces critères.";

        monstreList.appendChild(message);
        return;
    }

    liste.forEach((monstre) => {

        const li = document.createElement("li");

        li.textContent = monstre.nom;
        li.tabIndex = 0;
        li.setAttribute("role", "button");

        li.addEventListener("click", () => {
            afficherDetails(monstre);
        });

        li.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                afficherDetails(monstre);
            }
        });

        monstreList.appendChild(li);
    });
}


// =============================================
// AFFICHAGE DES DETAILS
// =============================================

function afficherDetails(monstre) {

    monstreSelectionne = monstre;

    detailsDiv.replaceChildren();

    const titre = document.createElement("h2");
    titre.textContent = monstre.nom;

    const description = document.createElement("p");
    description.textContent = "Description : " + monstre.description;

    const titreCaracteristiques = document.createElement("h3");
    titreCaracteristiques.textContent = "Caractéristiques";

    const liste = document.createElement("ul");

    monstre.caracteristiques.forEach((caracteristique) => {

        const li = document.createElement("li");
        li.textContent = caracteristique;

        liste.appendChild(li);
    });

    const faiblesse = document.createElement("p");
    faiblesse.textContent = "Faiblesse : " + monstre.faiblesse;

    detailsDiv.append(
        titre,
        description,
        titreCaracteristiques,
        liste,
        faiblesse
    );

    const gameButton = document.createElement("button");

    gameButton.type = "button";
    gameButton.className = "launch-game-button";
    gameButton.textContent = "Lancer le mini-jeu";

    gameButton.disabled = !MINI_GAME_URL;

    if (!MINI_GAME_URL) {
        gameButton.title = "Aucune URL de mini-jeu configurée.";
    }

    gameButton.addEventListener("click", lancerMiniJeu);

    detailsDiv.appendChild(gameButton);
}


// =============================================
// FILTRAGE DES MONSTRES
// =============================================

function appliquerFiltres() {

    const casesCochees = Array.from(
        filterForm.querySelectorAll(
            'input[name="caracteristique"]:checked'
        )
    );

    const caracteristiquesCochees = casesCochees.map(
        checkbox => checkbox.value
    );

    const monstresFiltres = monstres.filter(monstre => {

        return caracteristiquesCochees.every(caracteristique =>
            monstre.caracteristiques.includes(caracteristique)
        );

    });

    afficherMonstres(monstresFiltres);

    // Effacer les détails si le monstre sélectionné
    // n'est plus dans les résultats.
    if (!monstresFiltres.includes(monstreSelectionne)) {

        monstreSelectionne = null;

        detailsDiv.innerHTML =
            "<h2>Informations sur le monstre</h2>" +
            "<p>Sélectionnez un monstre pour voir les détails.</p>";
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// =============================================
// VALIDATION DE L'URL DU MINI-JEU
// =============================================

function verifierURLMiniJeu() {

    if (!MINI_GAME_URL) {
        return null;
    }

    try {

        const url = new URL(MINI_GAME_URL);

        if (url.protocol !== "https:") {
            throw new Error("Le mini-jeu doit utiliser HTTPS.");
        }

        if (!TRUSTED_GAME_ORIGINS.includes(url.origin)) {
            throw new Error("Origine du mini-jeu non autorisée.");
        }

        return url.href;

    } catch (error) {

        console.error("Configuration du mini-jeu invalide :", error);
        return null;
    }
}


// =============================================
// LANCEMENT DU MINI-JEU
// =============================================

function lancerMiniJeu() {

    const url = verifierURLMiniJeu();

    if (!url) {

        gameStatus.textContent =
            "Mini-jeu indisponible : configurez une URL HTTPS de confiance.";

        return;
    }

    if (gameEnCours) {
        return;
    }

    gameFrame.src = url;

    gameSection.hidden = false;
    gameStatus.textContent = "Mini-jeu chargé. À vous de jouer !";

    successButton.disabled = false;
    failureButton.disabled = false;
    closeButton.disabled = false;

    gameEnCours = true;

    gameSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


// =============================================
// FERMETURE DU MINI-JEU
// =============================================

async function terminerMiniJeu(success) {

    if (!gameEnCours) {
        return;
    }

    successButton.disabled = true;
    failureButton.disabled = true;
    closeButton.disabled = true;

    gameStatus.textContent = "Transmission du résultat...";

    try {

        const response = await fetch(LEAVE_ENDPOINT, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                success: success
            })

        });

        if (!response.ok) {
            throw new Error(
                "La requête POST a échoué : " + response.status
            );
        }

        gameStatus.textContent = success
            ? "Réussite ! L'entité a été neutralisée."
            : "Échec. Le mini-jeu a été abandonné.";

        fermerMiniJeu();

    } catch (error) {

        console.error("Erreur lors de la fermeture :", error);

        gameStatus.textContent =
            "Impossible de transmettre le résultat. Réessayez.";

        successButton.disabled = false;
        failureButton.disabled = false;
        closeButton.disabled = false;
    }
}


// =============================================
// FERMETURE LOCALE DE L'IFRAME
// =============================================

function fermerMiniJeu() {

    gameFrame.src = "about:blank";

    gameSection.hidden = true;

    gameEnCours = false;

    successButton.disabled = false;
    failureButton.disabled = false;
    closeButton.disabled = false;
}


// =============================================
// EVENEMENTS
// =============================================

applyFiltersButton.addEventListener(
    "click",
    appliquerFiltres
);

successButton.addEventListener("click", () => {
    terminerMiniJeu(true);
});

failureButton.addEventListener("click", () => {
    terminerMiniJeu(false);
});

closeButton.addEventListener("click", () => {
    terminerMiniJeu(false);
});


// =============================================
// INITIALISATION
// =============================================

afficherMonstres(monstres);
