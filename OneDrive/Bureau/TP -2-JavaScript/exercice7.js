let nomProduit = "Clavier mécanique";
let prix = 89.99;
let quantite = 3;
let codePromo = null;
let reductionPourcentage = 10;
let estMembre = true;
let soldeCompte = 250;
let sousTotal = prix * quantite;
console.log("Sous-total : " + sousTotal.toFixed(2) + " MAD");
let reduction = 0;
if ((codePromo ?? false) && estMembre) {
    reduction = sousTotal * reductionPourcentage / 100;
}
console.log("Montant de la réduction : " + reduction.toFixed(3) + " MAD");
let total = sousTotal - reduction;
console.log("Total après réduction : " + total.toFixed(3) + " MAD");
let paiementAccepte = soldeCompte >= total;
if (paiementAccepte) {
    console.log("Paiement accepté");
    let nouveauSolde = soldeCompte - total;
    console.log("Nouveau solde : " + nouveauSolde.toFixed(3) + " MAD");
} else {
    console.log("Solde insuffisant");
}
console.log("===== RÉCAPITULATIF =====");
console.log("Produit   : " + nomProduit);
console.log("Quantité  : " + quantite);
console.log("Prix unit.: " + prix.toFixed(2) + " MAD");
console.log("Sous-total: " + sousTotal.toFixed(2) + " MAD");
console.log("Réduction : " + reduction.toFixed(3) + " MAD");
console.log("Total     : " + total.toFixed(3) + " MAD");
if (paiementAccepte) {
    console.log("Statut    : Paiement accepté");
    console.log("Solde     : " + (soldeCompte - total).toFixed(3) + " MAD");
} else {
    console.log("Statut    : Solde insuffisant");
}
console.log("=========================");