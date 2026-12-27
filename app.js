const CHIAVE = "serata-giochi";
const $ = (id) => document.getElementById(id);
let stato = carica();
let restano = 60, orologio = null, scadenza = 0;

function carica() {
  try {
    const salvato = JSON.parse(localStorage.getItem(CHIAVE));
    if (Array.isArray(salvato?.giocatori)) return salvato;
  } catch { /* dati assenti o rovinati: si riparte da zero */ }
  return { giocatori: [], meno: false };
}

function aggiorna() {
  try { localStorage.setItem(CHIAVE, JSON.stringify(stato)); } catch { /* memoria non disponibile */ }
  const vuoto = stato.giocatori.length === 0;
  $("vuoto").hidden = !vuoto;
  $("round").hidden = vuoto;
  $("estrai").disabled = vuoto;
  $("meno").checked = stato.meno;
  $("righe").replaceChildren(...classifica(stato.giocatori, stato.meno).map(creaRiga));
}

function creaRiga(g) {
  const riga = document.createElement("div");
  riga.className = "riga";
  riga.innerHTML = '<span class="posizione"></span><span class="nome"></span><b></b><input type="number" step="1" placeholder="0"><button type="button" class="togli">✕</button>';
  riga.querySelector(".posizione").textContent = g.posizione + "°";
  riga.querySelector(".nome").textContent = g.nome; // textContent: un nome non può inserire HTML
  riga.querySelector("b").textContent = g.totale;
  const campo = riga.querySelector("input");
  campo.dataset.nome = g.nome;
  campo.setAttribute("aria-label", "Punti di " + g.nome);
  const togli = riga.querySelector("button");
  togli.setAttribute("aria-label", "Togli " + g.nome);
  togli.addEventListener("click", () => {
    stato.giocatori = stato.giocatori.filter((x) => x.nome !== g.nome);
    aggiorna();
  });
  return riga;
}

$("nuovo").addEventListener("submit", (e) => {
  e.preventDefault();
  const errore = controllaNome($("nome").value, stato.giocatori);
  $("errore").textContent = errore ?? "";
  if (errore) return;
  // Chi entra a partita iniziata parte con zero punti nei round già giocati.
  const round = stato.giocatori[0]?.punti.length ?? 0;
  stato.giocatori.push({ nome: $("nome").value.trim(), punti: new Array(round).fill(0) });
  $("nome").value = "";
  $("nome").focus();
  aggiorna();
});

$("round").addEventListener("submit", (e) => {
  e.preventDefault();
  for (const campo of $("righe").querySelectorAll("input")) {
    stato.giocatori.find((g) => g.nome === campo.dataset.nome).punti.push(Number(campo.value) || 0);
  }
  aggiorna();
});
$("annulla").addEventListener("click", () => { stato.giocatori.forEach((g) => g.punti.pop()); aggiorna(); });
$("nuova").addEventListener("click", () => {
  if (!confirm("Azzerare tutti i punteggi?")) return;
  stato.giocatori.forEach((g) => { g.punti = []; });
  aggiorna();
});
$("meno").addEventListener("change", (e) => { stato.meno = e.target.checked; aggiorna(); });
$("estrai").addEventListener("click", () => { $("estratto").textContent = "Comincia " + estrai(stato.giocatori) + "!"; });

function mostraTempo() {
  $("tempo").textContent = restano > 0 ? formattaTempo(restano) : "Tempo!";
  $("tempo").classList.toggle("scaduto", restano <= 0);
  $("avvia").textContent = orologio ? "Pausa" : "Avvia";
}
function ferma() { clearInterval(orologio); orologio = null; }
function azzera() { ferma(); restano = Number($("durata").value); mostraTempo(); }

$("avvia").addEventListener("click", () => {
  if (orologio) { ferma(); mostraTempo(); return; }
  if (restano <= 0) restano = Number($("durata").value);
  // Uso l'ora di fine, non un conteggio: resta preciso anche se la scheda va in secondo piano.
  scadenza = Date.now() + restano * 1000;
  orologio = setInterval(() => {
    restano = Math.max(0, Math.ceil((scadenza - Date.now()) / 1000));
    if (restano === 0) ferma();
    mostraTempo();
  }, 200);
  mostraTempo();
});
$("azzera").addEventListener("click", azzera);
$("durata").addEventListener("change", azzera);

aggiorna();
azzera();
