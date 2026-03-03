let paires = [[0, ""],[0, "0"],[0, false],["", false],[null, undefined],[null, false],[NaN, NaN],[1, "1"],[" \t\n ", 0]];
let c = 0;
for (let i = 0; i < paires.length; i++) {
    let a = paires[i][0];
    let b = paires[i][1];
    let egaliteSimple = (a == b);
    let egaliteStricte = (a === b);
    if (egaliteSimple && !egaliteStricte) {
        c++;
    }
    console.log(a + " == " + b + " -> " + egaliteSimple +
                " | " + a + " === " + b + " -> " + egaliteStricte);
}
console.log("------------------------------------------------------------");
console.log(c + " paire(s) où == et === donnent des résultats différents");