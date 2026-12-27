# Serata giochi

Un'app web per le serate di giochi da tavolo: segnapunti, estrazione di chi comincia e timer del turno. In HTML, CSS e JavaScript, senza librerie.

## Come provarla

Apri `index.html` nel browser. Per i test serve Node.js:

```bash
node --test test/*.test.js
```

## Cosa fa

- Classifica aggiornata a ogni round, con pareggi e opzione "vince chi ha meno punti"
- Annullamento dell'ultimo round
- Estrazione casuale del primo giocatore
- Timer che resta preciso anche con la scheda in secondo piano
- Partita salvata nel browser: ricaricando la pagina non si perde nulla

## Struttura

| File | Contenuto |
|---|---|
| `logica.js` | regole: classifica, controlli, estrazione |
| `app.js` | interfaccia, salvataggio e timer |
| `stile.css` | aspetto, adatto anche al telefono |
| `test/` | test delle regole |
