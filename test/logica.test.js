const test = require("node:test");
const assert = require("node:assert/strict");
const { classifica, controllaNome, estrai, formattaTempo } = require("../logica.js");

const giocatori = [
  { nome: "Anna", punti: [3, 4] },
  { nome: "Bruno", punti: [10, -2] },
  { nome: "Carla", punti: [7] },
];

test("vince chi ha più punti e i pareggi hanno la stessa posizione", () => {
  assert.deepEqual(classifica(giocatori).map((g) => [g.nome, g.posizione]), [["Bruno", 1], ["Anna", 2], ["Carla", 2]]);
});

test("vince chi ha meno punti", () => {
  assert.deepEqual(classifica(giocatori, true).map((g) => [g.nome, g.posizione]), [["Anna", 1], ["Carla", 1], ["Bruno", 3]]);
});

test("nomi vuoti o doppi non sono accettati", () => {
  assert.equal(controllaNome("  ", giocatori), "Scrivi un nome.");
  assert.equal(controllaNome(" anna ", giocatori), "Questo nome c'è già.");
  assert.equal(controllaNome("Dario", giocatori), null);
});

test("l'estrazione copre tutti i giocatori", () => {
  assert.equal(estrai(giocatori, () => 0), "Anna");
  assert.equal(estrai(giocatori, () => 0.999), "Carla");
  assert.equal(estrai([]), null);
});

test("il tempo ha sempre due cifre per i secondi", () => {
  assert.equal(formattaTempo(65), "1:05");
  assert.equal(formattaTempo(0), "0:00");
});
