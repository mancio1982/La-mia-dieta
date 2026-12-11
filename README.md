# Il mio menù

Web app statica e installabile per consultare le proposte del piano alimentare personale. Non usa database, login propri, API o servizi a pagamento; può essere pubblicata come progetto statico su Vercel Hobby.

## Pubblicazione su Vercel

1. Carica questa cartella in un repository GitHub. Se preferisci che il codice non sia visibile, crea il repository come privato.
2. In Vercel scegli **Add New → Project** e importa il repository.
3. Lascia vuoti Build Command e Output Directory; non serve un framework.
4. Fai clic su **Deploy**.
5. **Prima di condividere/aprire il sito**, vai in **Project → Security → Deployment Protection** e seleziona **All Deployments** con **Vercel Authentication**. Questo protegge anche l’indirizzo di produzione sul piano Hobby; per entrare dal telefono dovrai accedere a Vercel con il tuo account.
6. Dopo l’accesso, apri l’indirizzo `*.vercel.app` sul telefono e aggiungilo alla schermata Home (Safari: Condividi → Aggiungi alla schermata Home; Chrome: menu → Installa app).

Ogni aggiornamento pubblicato nel repository verrà distribuito da Vercel. Il service worker permette di riaprire la pagina anche senza connessione dopo il primo caricamento. La protezione Vercel richiede connessione per autenticarsi; il contenuto già caricato resta disponibile offline.

## Contenuto

Trascrizione delle proposte del piano: colazione (pagine 14–15 e settimana tipo a pagina 20), spuntini (pagine 16–17), pasti tipo 1 e 2 (pagine 18–22). Le proposte vengono raggruppate per renderle più facili da consultare; quantità e note del piano sono mantenute dove disponibili.
