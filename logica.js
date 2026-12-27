// Regole dell'app, senza interfaccia: così si possono provare con i test.

function totale(giocatore) {
  return giocatore.punti.reduce((somma, p) => somma + p, 0);
}

// Ordina i giocatori; a parità di punti la posizione è la stessa (1, 1, 3...).
function classifica(giocatori, vinceChiHaMeno = false) {
  const verso = vinceChiHaMeno ? 1 : -1;
  const ordinati = giocatori
    .map((g) => ({ nome: g.nome, totale: totale(g) }))
    .sort((a, b) => verso * (a.totale - b.totale) || a.nome.localeCompare(b.nome, "it"));
  return ordinati.map((g) => ({ ...g, posizione: ordinati.findIndex((x) => x.totale === g.totale) + 1 }));
}

// Restituisce un messaggio di errore, oppure null se il nome va bene.
function controllaNome(nome, giocatori) {
  const pulito = nome.trim();
  if (!pulito) return "Scrivi un nome.";
  if (giocatori.some((g) => g.nome.toLowerCase() === pulito.toLowerCase())) return "Questo nome c'è già.";
  return null;
}

function estrai(giocatori, caso = Math.random) {
  return giocatori.length ? giocatori[Math.floor(caso() * giocatori.length)].nome : null;
}

function formattaTempo(secondi) {
  return `${Math.floor(secondi / 60)}:${String(secondi % 60).padStart(2, "0")}`;
}

if (typeof module !== "undefined") module.exports = { totale, classifica, controllaNome, estrai, formattaTempo };
