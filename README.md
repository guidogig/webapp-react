# Web App React – Frontend

**Repository:** `webapp-react`  
**Backend:** `webapp-express` (la repository utilizzata nell'esercizio precedente)

## Obiettivo dell'esercizio

È arrivato il momento di sviluppare il frontend della nostra Web App!

In questo esercizio realizzeremo un'applicazione React dedicata alla gestione di una lega di un Trading Card Game (TCG).

L'applicazione permetterà di visualizzare la lista dei tornei organizzati dalla lega, consultarne i dettagli e scoprire i giocatori che vi hanno partecipato.

Lavoreremo su due progetti distinti:

- `webapp-react`: il frontend dell'applicazione.
- `webapp-express`: il backend già realizzato nell'esercizio precedente.

## Milestone 0 – Progettazione

Prima di iniziare a scrivere codice, dedichiamo un po' di tempo alla progettazione!

- Ragioniamo sulla struttura dell'applicazione e prepariamo uno schema per organizzare il lavoro.
- Individuiamo i componenti React necessari.
- Progettiamo la struttura in modo da sfruttare al meglio la riutilizzabilità dei componenti e l'utilizzo delle `props`.

## Milestone 1 – Setup del progetto

Prepariamo l'ambiente di sviluppo per il frontend.

- Creiamo un nuovo progetto React utilizzando **Vite**.
- Ripuliamo l'applicazione da file e codice di esempio non necessari.
- Installiamo le dipendenze necessarie:
  - **React Router** per la gestione della navigazione.
  - **Axios** per effettuare le chiamate HTTP.
  - **Bootstrap** per la gestione dello stile (facoltativo).

## Milestone 2 – Layout e pagine

Creiamo la struttura di base della nostra applicazione.

- Realizziamo un layout condiviso per le diverse pagine.
- Configuriamo le rotte utilizzando React Router.
- Creiamo le seguenti pagine:

### Home

- Mostra la lista dei tornei organizzati dalla lega.
- Per ogni torneo, mostriamo alcune informazioni essenziali, come nome, data e luogo di svolgimento.

### Pagina di dettaglio

- Mostra le informazioni relative a un singolo torneo.
- Mostra la lista dei giocatori che hanno partecipato al torneo.

## Milestone 3 – Collegamento al backend

È il momento di far comunicare frontend e backend!

- Apriamo la repository `webapp-express`.
- Configuriamo il backend per consentire le richieste provenienti dall'applicazione React.
- Installiamo e configuriamo il middleware **CORS**.
- Dalla Home del progetto React, effettuiamo una chiamata AJAX utilizzando Axios per recuperare la lista dei tornei dal backend.
- Mostriamo i dati ricevuti all'interno della pagina.

## Milestone 4 – Dettaglio del torneo e giocatori

Completiamo l'integrazione con il backend.

- Dalla pagina di dettaglio, effettuiamo una chiamata AJAX per recuperare i dati di un singolo torneo.
- Utilizziamo le informazioni ricevute per mostrare il dettaglio del torneo selezionato.
- Recuperiamo e mostriamo anche la lista dei giocatori che hanno partecipato al torneo.

## Bonus

- Curare l'aspetto estetico dell'applicazione.
- Migliorare la user experience attraverso uno stile coerente e una buona organizzazione dei contenuti.

---

**Buon lavoro!**
