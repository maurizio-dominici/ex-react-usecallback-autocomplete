# 📌 Milestone 1: Creare un campo di ricerca e mostrare la lista dei suggerimenti

1. Crea un campo di input (input type="text") in cui l’utente può digitare.

2. Effettua una chiamata API a:
   /products?search=[query]

3. La query deve essere sostituita con il testo digitato.

4. Mostra i risultati API sotto l'input in una tendina di suggerimenti.

   - Se l'utente cancella il testo, la tendina scompare.

### Obiettivo:

Mostrare suggerimenti dinamici in base alla ricerca dell'utente.

# 📌 Milestone 2: Implementare il Debounce per Ottimizzare la Ricerca

Attualmente, ogni pressione di tasto esegue una richiesta API. Questo è inefficiente!

1. Implementa una funzione di debounce per ritardare la chiamata API fino a quando l’utente smette di digitare per un breve periodo (es. 300ms)

2. Dopo l’implementazione, verifica che la ricerca non venga eseguita immediatamente a ogni tasto premuto, ma solo dopo una breve pausa.

### Obiettivo:

Ridurre il numero di richieste API e migliorare le prestazioni.
