# Dokumentasjon - Arbeidskrav 2: Handleliste

## Tankegang og Arkitektur
Applikasjonen er bygget etter Reacts prinsipper for komponentbasert utvikling og "one-way data flow". 

### Komponentstruktur
1. **App.jsx**: Fungerer som "hjernen" i applikasjonen. Her ligger den sentrale tilstanden (state) som holder på alle varene. Ved å ha logikken her, kan vi enkelt sende data og funksjoner ned til de andre komponentene som "props".
2. **AddForm.jsx**: Ansvarlig for brukerinput. Den har lokal tilstand for inputfeltene og validerer at begge feltene er fylt ut før en vare legges til.
3. **ShoppingList.jsx**: En ren visningskomponent som tar imot listen med varer og mapper (loop-er) gjennom dem for å generere individuelle elementer.
4. **ShoppingItem.jsx**: Representerer en enkelt vare i listen. Den håndterer interaksjon for hver vare, som avkryssing og endring av antall.

### Teknisk utførelse og Kravoverholdelse
- **Ingen `<div>`-elementer**: Dette er løst ved å bruke semantiske HTML-tagger som `<main>`, `<article>`, `<section>`, `<header>`, `<ul>` og `<li>`.
- **State-håndtering**: Bruker `useState` fra React for å håndtere dynamiske data.
- **Sortering**: Nye varer legges til øverst i listen ved bruk av "spread operator" (`[newItem, ...prevItems]`).
- **Validering**: Inneholder logikk som hindrer tomme innlegg og blokkerer antall under 1.
- **Starttilstand**: Appen starter med to forhåndsdefinerte varer, hvorav én er markert som kjøpt, som spesifisert i oppgaven.
