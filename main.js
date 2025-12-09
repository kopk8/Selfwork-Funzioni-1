let tiri = prompt("Quanti tiri vuoi effettuare?");

function tiro() {
    // Genera un numero casuale tra 1 e 6
    return Math.floor(Math.random() * (6 - 1) + 1);
}

function punteggioGiocatore(tiri) {
    let punteggio = 0;
    for (let i = 0; i < tiri; i++) {
        punteggio += tiro();
    }
    return punteggio;
}

// Calcolo punteggi dei due giocatori
let punteggio1 = punteggioGiocatore(tiri);
let punteggio2 = punteggioGiocatore(tiri);

console.log(`Giocatore 1 ha totalizzato: ${punteggio1}`);
console.log(`Giocatore 2 ha totalizzato: ${punteggio2}`);

// Determina il vincitore
if (punteggio1 > punteggio2) {
    console.log("Ha vinto il Giocatore 1!");
} else if (punteggio2 > punteggio1) {
    console.log("Ha vinto il Giocatore 2!");
} else {
    console.log("Pareggio!");
}
