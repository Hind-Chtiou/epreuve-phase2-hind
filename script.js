
const produits = [
    { id: 1, nom: "Huile d'argan cosmétique", categorie: "beauté", prix: 120, stock: 14 },
    { id: 2, nom: "Huile d'argan alimentaire", categorie: "cuisine", prix: 150, stock: 8 },
    { id: 3, nom: "Amlou", categorie: "cuisine", prix: 72, stock: 0 },
    { id: 4, nom: "Savon à l'argan", categorie: "beauté", prix: 25, stock: 40 },
    { id: 5, nom: "Miel de thym", categorie: "cuisine", prix: 90, stock: 6 },
    { id: 6, nom: "Crème à l'argan", categorie: "beauté", prix: 60, stock: 0 },
    { id: 7, nom: "Ghassoul", categorie: "beauté", prix: 35, stock: 22 },
    { id: 8, nom: "Huile de figue de Barbarie", categorie: "beauté", prix: 220, stock: 3 }
];

// Fonction 1 : afficherCatalogue
function afficherCatalogue(produits) {
    produits.forEach((produit) => {
        console.log(`${produit.id}. ${produit.nom} : ${produit.prix} DH (${produit.stock} en stock)`);
    });
}

// Fonction 2 : produitsDisponibles
function produitsDisponibles(produits) {
    return produits.filter((produit) => produit.stock > 0);
}

// Fonction 3 : chercher
function chercher(produits, mot) {
    return produits.filter((produit) =>
        produit.nom.toLowerCase().includes(mot.toLowerCase())
    );
}

// Fonction 4 : valeurDuStock
function valeurDuStock(produits) {
    return produits.reduce((total, produit) => {
        return total + produit.prix * produit.stock;
    }, 0);
}

// Fonction 5 : plusCher
function plusCher(produits) {
    return produits.reduce((plusCher, produit) => {
        return produit.prix > plusCher.prix ? produit : plusCher;
    });
}

// Fonction 6 : parCategorie
function parCategorie(produits, categorie) {
    return produits
        .filter((produit) => produit.categorie === categorie)
        .sort((a, b) => a.prix - b.prix)
        .map((produit) => produit.nom);
}

// Fonction 7 : commander
function commander(produits, id, quantite) {
    const produit = produits.find((produit) => produit.id === id);

    if (!produit) {
        return "Produit introuvable";
    }

    if (quantite > produit.stock) {
        return "Stock insuffisant";
    }

    if (quantite <= 0) {
        return "Quantité invalide";
    }

    produit.stock -= quantite;

    return `Commande validée : ${produit.prix * quantite} DH`;
}

// Fonction 8 : rapportJSON
function rapportJSON(produits) {
    const rapport = {
        nbProduits: produits.length,
        valeurStock: valeurDuStock(produits),
        ruptures: produits
            .filter((produit) => produit.stock === 0)
            .map((produit) => produit.nom)
    };

    return JSON.stringify(rapport);
}

// TESTS DES 8 FONCTIONS

console.log("----- Fonction 1 -----");
afficherCatalogue(produits);

console.log("----- Fonction 2 -----");
console.log("Disponibles :", produitsDisponibles(produits).length);

console.log("----- Fonction 3 -----");
console.log("Recherche :", chercher(produits, "ARGAN"));

console.log("----- Fonction 4 -----");
console.log("Valeur du stock :", valeurDuStock(produits), "DH");

console.log("----- Fonction 5 -----");
console.log("Produit le plus cher :", plusCher(produits));

console.log("----- Fonction 6 -----");
console.log("Cuisine :", parCategorie(produits, "cuisine"));

console.log("----- Fonction 7 -----");
console.log(commander(produits, 99, 1));
console.log(commander(produits, 3, 1));
console.log(commander(produits, 4, 10));

console.log("----- Fonction 8 -----");
console.log(rapportJSON(produits));
