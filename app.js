// Ogni giocatore ha un nome e i suoi punti totali
let giocatori = [];

// ----- Giocatori e punteggi -----

function mostraGiocatori() {
  // In cima chi ha più punti
  giocatori.sort((a, b) => b.punti - a.punti);

  const righe = document.getElementById("righe");
  righe.innerHTML = "";
  for (const giocatore of giocatori) {
    const riga = document.createElement("div");
    riga.className = "riga";

    const nome = document.createElement("span");
    nome.textContent = giocatore.nome;

    const punti = document.createElement("b");
    punti.textContent = giocatore.punti;

    const campo = document.createElement("input");
    campo.type = "number";
    campo.placeholder = "0";
    campo.setAttribute("aria-label", "Punti di " + giocatore.nome);

    riga.append(nome, punti, campo);
    righe.append(riga);
  }
}

document.getElementById("aggiungi").addEventListener("click", () => {
  const campo = document.getElementById("nome");
  const nome = campo.value.trim();
  if (nome === "") return;
  giocatori.push({ nome: nome, punti: 0 });
  campo.value = "";
  mostraGiocatori();
});

document.getElementById("registra").addEventListener("click", () => {
  // I campi sono nello stesso ordine dei giocatori
  const campi = document.querySelectorAll("#righe input");
  for (let i = 0; i < giocatori.length; i++) {
    giocatori[i].punti += Number(campi[i].value);
  }
  mostraGiocatori();
});

document.getElementById("estrai").addEventListener("click", () => {
  if (giocatori.length === 0) return;
  const numero = Math.floor(Math.random() * giocatori.length);
  document.getElementById("estratto").textContent = "Comincia " + giocatori[numero].nome + "!";
});

// ----- Timer -----

let secondi = 60;
let timer = null;

function mostraTempo() {
  const minuti = Math.floor(secondi / 60);
  const resto = String(secondi % 60).padStart(2, "0");
  document.getElementById("tempo").textContent = minuti + ":" + resto;
}

function ricomincia() {
  clearInterval(timer);
  timer = null;
  secondi = Number(document.getElementById("durata").value);
  mostraTempo();
}

document.getElementById("avvia").addEventListener("click", () => {
  if (timer !== null || secondi === 0) return; // sta già andando, oppure è finito
  timer = setInterval(() => {
    secondi = secondi - 1;
    mostraTempo();
    if (secondi === 0) {
      clearInterval(timer);
      timer = null;
      document.getElementById("tempo").textContent = "Tempo!";
    }
  }, 1000);
});

document.getElementById("ricomincia").addEventListener("click", ricomincia);
document.getElementById("durata").addEventListener("change", ricomincia);
