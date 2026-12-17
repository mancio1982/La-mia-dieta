# La nostra alimentazione

Web app statica e installabile per consultare le proposte del piano alimentare personale. Non usa database, login, API o servizi a pagamento; può essere pubblicata come progetto statico su Vercel Hobby.

## Pubblicazione su Vercel

1. Carica questa cartella in un repository GitHub.
2. In Vercel scegli **Add New → Project** e importa il repository.
3. Lascia vuoti Build Command e Output Directory; non serve un framework.
4. Fai clic su **Deploy**. Vercel assegnerà un indirizzo `*.vercel.app`.
5. Apri l’indirizzo sul telefono e aggiungilo alla schermata Home (Safari: Condividi → Aggiungi alla schermata Home; Chrome: menu → Installa app).

Ogni aggiornamento pubblicato nel repository verrà distribuito da Vercel. Il service worker permette di riaprire la pagina, le proposte e il PDF anche senza connessione dopo il primo caricamento.

## Dieta completa

Il file `dieta-completa.pdf` è incluso nel progetto e si apre dal link in fondo alla pagina. La repository e il sito sono pubblici: chiunque raggiunga l’indirizzo può vedere le proposte e scaricare il PDF.

## Contenuto

Trascrizione delle proposte del piano: colazione (pagine 14–15 e settimana tipo a pagina 20), spuntini (pagine 16–17), pasti tipo 1 e 2 (pagine 18–22). Le proposte vengono raggruppate per renderle più facili da consultare; quantità e note del piano sono mantenute dove disponibili.
