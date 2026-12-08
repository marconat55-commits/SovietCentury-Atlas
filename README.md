# Soviet Century — atlante strategico

Versione online: https://marconat55-commits.github.io/SovietCentury-Atlas/

La mappa satellitare consente il trascinamento entro un riquadro geografico ampio dell'area russa (41–82° N, 19–180° E), con 8 livelli di zoom (4–11). Il riquadro impedisce di uscire dalla zona geografica di lavoro. Un perimetro contemporaneo di [Natural Earth](https://www.naturalearthdata.com/downloads/110m-cultural-vectors/) attenua gli altri Paesi e riporta il centro della mappa dentro la Russia. Il dato Natural Earth è [di pubblico dominio](https://www.naturalearthdata.com/about/terms-of-use/) e viene caricato durante la navigazione. È una rappresentazione cartografica orientativa, non un confine storico o una posizione su territori contesi; non ricostruisce l'Impero russo o l'URSS. Se il perimetro non si carica, rimane attivo il solo riquadro. L'estremo orientale oltre il meridiano 180° resta fuori da questa prima vista. Le immagini sono attuali e provengono da [Esri World Imagery](https://www.arcgis.com/home/item.html?id=10df2279f9684e4a9f6a7f08febac2a9), con attribuzione visibile. Nessuna tessera è conservata nel repository.

Il selettore 1900 / 1950 / oggi cambia nomi storici e stile dell'interfaccia. Al livello iniziale appaiono Mosca, San Pietroburgo, Novosibirsk, Ekaterinburg e Omsk, a zoom 5 altre grandi città, a zoom 6 un ulteriore gruppo. Lo zoom massimo 11 si ferma prima del dettaglio urbano. Le coordinate WGS84 indicano centri cittadini rappresentativi; andranno controllate con un repertorio geocodificato prima della simulazione. La scheda centrale mostra il nome e la popolazione. **Tutti i valori di popolazione sono stime Rosstat al 1° gennaio 2024, arrotondate alle migliaia**, anche quando si sceglie 1900 o 1950; non sono popolazioni storiche. Fonte: [Rosstat, Russia 2024, p. 2](https://eng.rosstat.gov.ru/storage/mediabank/Russia%202024.pdf#page=2).

## Evoluzione delle mappe

Le modalità future avranno livelli cartografici separati: geografia fisica, infrastrutture, confini documentati per data e scenari di ucronia. L'ucronia userà dati di scenario esplicitamente marcati come immaginari; non sarà presentata come cartografia storica. Nessun confine storico è disegnato in questa versione.

## Pubblicazione

Il codice è sul repository GitHub. Il workflow `.github/workflows/deploy.yml` esegue `npm ci` e `npm run build` sui server GitHub e pubblica GitHub Pages; non richiede una copia permanente sul PC.
