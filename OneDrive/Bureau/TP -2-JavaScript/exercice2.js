let valeurs = [0, 1, "", "0", null, undefined, NaN, false, [], {}];
for (let i = 0; i < valeurs.length; i++) {
  let valeur = valeurs[i];
  let str = String(valeur);          
  if (valeur === "") {
    str = "(chaine vide)";
  }
  let estTruthy = valeur ? "truthy" : "falsy";
  console.log(str + " -> " + estTruthy);
}