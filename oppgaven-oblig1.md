Arbeidskrav 2 – Handleliste
I dette arbeidskravet skal du utvikle en enkel handleliste-applikasjon ved bruk av React. Oppgaven skal vise at du behersker grunnleggende, men sentrale konsepter innen komponentbasert utvikling, state-håndtering og bruk av props.

Applikasjonen skal være funksjonell og oversiktlig, men det forventes ikke avansert design eller ekstra funksjonalitet utover det som er spesifisert. Se skjermbilde av applikasjonen for referanse.

Funksjonelle krav
Applikasjonen skal oppfylle følgende krav:

Legge til varer
Brukeren skal kunne legge til en ny vare ved å:

skrive inn navn på varen

skrive inn antall

Begge feltene må være fylt ut for at varen skal kunne legges til.

Dersom brukeren forsøker å legge til en vare uten antall, eller antall uten en vare skal applikasjonen vise en feilmelding som tydelig forklarer hva som mangler.

Visning av handleliste
Varene skal vises i en liste.

Når en ny vare legges til skal den plasseres øverst i listen.

Hver vare i listen skal inneholde:

navnet på varen

et avkrysningsfelt (checkbox) som indikerer om varen er kjøpt

et felt for antall

Antall
Antall skal håndteres som en tallverdi.

Det skal være mulig å endre antall direkte i listen.

Det skal ikke være mulig å sette antall til 0 eller til negative verdier

Avkryssing av varer
Hver vare skal kunne hukes av som kjøpt.

Avkryssingen skal være uavhengig per vare.

Skjermbilde av DEMO
Skjermbilde 2026-01-07 kl. 11.08.45.png

Starttilstand
Når applikasjonen lastes for første gang, skal handlelisten allerede inneholde:

minst to forhåndsdefinerte varer

én av disse varene skal være forhåndsmerket som kjøpt

Komponentstruktur
Prosjektet skal bestå av minst tre egne komponenter, i tillegg til App.jsx.

De obligatoriske komponentene er:

AddForm.jsx

ShoppingList.jsx

ShoppingItem.jsx

Du kan legge til flere komponenter dersom du mener det gir en bedre struktur.

Tekniske krav
Applikasjonen skal bygges med React og jsx (JavaScript)

Du skal benytte:

state

props

Løsningen skal følge prinsipper for komponentbasert arkitektur.

Det skal ikke brukes ekstern state-håndtering (f.eks. Redux).

Det skal ikke benyttes ferdige UI-biblioteker.

Det forventes semantisk struktur.

Det skal ikke brukes <div>-elementer i løsningen. Unntaket er <div id="root"> som allerede finnes i index.html; denne skal ikke endres, og det skal ikke gjøres noen endringer i index.html.

Prosjektet skal kunne startes uten feil ved å kjøre npm run dev