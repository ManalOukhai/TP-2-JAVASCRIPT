let nom = "   Fatima   ";
let age = "23";
let email = "fatima@example";
let scoreJeu = "150pts";
let estAdmin = "false";
let derniereConnexion = null;
let nombreConnexions = "0";
let nomPropre = nom.trim();
if (nomPropre === "") {
    nomPropre = "Inconnu";
}
let ageNombre = parseInt(age, 10);
if (isNaN(ageNombre) || ageNombre <= 0) {
    ageNombre = "valeur invalide";
}
let atIndex = email.indexOf("@");
let emailValide = (atIndex !== -1) && email.includes(".", atIndex + 1);
let emailStatut = emailValide ? "valide" : "invalide : pas de point après @";
let score = parseInt(scoreJeu, 10);
if (isNaN(score)) {
    score = 0;
}
let estAdminBool = (estAdmin === "true");
let dernierTexte = derniereConnexion ?? "Jamais connecté";
let nbConnex = parseInt(nombreConnexions, 10);
if (isNaN(nbConnex)) {
    nbConnex = 0;
}
let affichageConnex = (nbConnex === 0) ? "Aucune connexion" : nbConnex;
console.log("===== RAPPORT UTILISATEUR =====");
console.log(`nom              : "${nomPropre}" (corrigé : espaces supprimés)`);

if (typeof ageNombre === "number") {
    console.log(`age              : ${ageNombre} (valide)`);
} else {
    console.log(`age              : ${ageNombre}`);
}

console.log(`email            : "${email}" (${emailStatut})`);
console.log(`scoreJeu         : ${score} (extrait depuis "${scoreJeu}")`);
console.log(`estAdmin         : ${estAdminBool} (attention : Boolean("false") = true, conversion manuelle requise)`);
console.log(`derniereConnexion: "${dernierTexte}" (valeur par défaut via ??)`);

if (typeof affichageConnex === "string") {
    console.log(`nombreConnexions : "${affichageConnex}" (${nbConnex} après conversion)`);
} else {
    console.log(`nombreConnexions : ${affichageConnex} (${nbConnex} après conversion)`);
}
console.log("================================");