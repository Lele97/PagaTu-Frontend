# PagaTu — contesto UI e frontend

Unico file di contesto. Sostituisce `UI/*.md`, `UI/*.html` di preview, `docs/FRONTEND_CODE_AUDIT.md`, `docs/PERFORMANCE_AND_CLEANUP_REPORT.md`, `docs/backend-user-statistics.md`, `docs/backend/user_stats.go` e il README template di React Router.

Stack reale: **Vite 7 + React 18 + react-router-dom 7 + CSS modules**. Non Tailwind, non SSR, non Bootstrap CSS, non temi. Alias `~` → `app/`. Gateway: `import.meta.env.VITE_GETAWAY_SERVER_URL` (typo GETAWAY). Dev default porta **8888**.

---

## Prodotto

10→
Web app per gruppi che vanno al bar: turni, pagamenti, "paga per un amico", skip, classifica, bilancio, award. Anima caffè: palette, tazza, avatar lettera + tagline **«Il caffè che unisce il team»** solo sulla splash.

Decisioni di prodotto ancora valide:

- Nessun aggiornamento ottimistico: refresh dopo chiusura modal.
- Turno visivo = coda orizzontale di avatar.
- Header sticky, logo senza wordmark, niente riga sotto l'header.
- Impostazioni utente e gruppo nell'header (ingranaggio / slider), non un theme switcher.
- Award utente in home, award/king del gruppo in group.
- Navigazione gruppo via URL `/group/:groupName`, non solo `localStorage`.

Abandonato (non reintrodurre senza decisione esplicita): 4 temi (`themes.css`, espresso/latte/office), Bootstrap Icons come sistema, Drawer/bottom sheet, group switcher in header, `shared/ui` Button/Card.

---

## Design system

Fonte: `app/styles/app.css`.

```css
:root {
  --coffee-0: #fffef8;
  --coffee-50: #faf7f2;
  --coffee-100: #f3ece4;
  --coffee-200: #e8ddd2;
  --coffee-300: #d8c5b3;
  --coffee-400: #bfa48d;
  --coffee-500: #9b7b62;
  --coffee-600: #6f4e37;   /* brand, bottoni */
  --coffee-700: #5a3e2d;
  --coffee-800: #3e2c20;
  --coffee-900: #2a1e16;
  --coffee-1000: #17100c;

  --text-primary: #2d1f17;
  --text-secondary: #6f5a4c;
  --text-soft: #9f8a7b;
  --text-white: #fffaf5;
  --text-grey-light: #b3b3b3;

  --surface-main: rgba(255, 253, 249, 0.82);
  --surface-card: rgba(255, 253, 249, 0.94);
  --surface-soft: rgba(243, 236, 228, 0.9);
  --surface-strong: #f4ede6;
  --border-soft: rgba(111, 78, 55, 0.14);

  --success: #4caf50; --success-bg: #edf8ee;
  --error: #d94b3d;   --error-bg: #fff1ef;
  --warning: #c98a2e;

  --shadow-sm: 0 8px 20px rgba(62, 44, 32, 0.06);
  --shadow-md: 0 14px 30px rgba(62, 44, 32, 0.1);
  --shadow-lg: 0 24px 60px rgba(62, 44, 32, 0.14);

  --radius-sm: 12px;
  --radius-md: 20px;
  --radius-lg: 28px;

  --space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px; --space-5: 20px; --space-6: 24px; --space-8: 32px; --space-10: 40px;

  --transition-fast: 180ms ease;
  --transition-smooth: 320ms ease;
}
```

- Font UI: **Outfit** 400/600/700/800 (Google). Wordmark splash/welcome: **Oatlander** `/Oatlander.ttf` come `CustomFont`.
- Heading: h1 2rem / 800, h2 1.5rem / 700, h3 1.25rem / 600.
- Icone: **Font Awesome 7 solid** da cdnjs (`index.html`: `fontawesome.min.css` + `solid.min.css`). Helper `fa(name)` in `app/utils/icons.js`. Non usare `bi bi-*`.
- Avatar preset (`AVATAR_PRESETS`): `mug-hot`, `mug-saucer`, `circle`, `cloud`, `building`.
- Breakpoint: 480 / 768 / 1024. Home/group: griglia `2fr 1fr` fino a 1024px; sidebar `sticky; top: 76px`.

### Pattern di sfondo

Stesso tile su splash, welcome, home, group: `CoffeePatternIcons` + `.coffeePattern` in `shared.module.css`.

```css
.coffeePattern {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background-image: url('/patterns/splash-tile.svg');
  background-repeat: repeat;
  background-size: clamp(340px, 84vmin, 620px) clamp(340px, 84vmin, 620px);
  opacity: 0.8;
}
```

Wordmark ad arco: splash `#51361b` / `#c29159`; welcome `#462a17` / `#d4a470`.

### Card di sezione (home e group)

`.groupSection`, `.recentSection`, `.groupInfoSection`, `.actionsCard` / sidebar:

- `background: var(--surface-card)`
- `border: 1px solid var(--border-soft)`
- `border-radius: var(--radius-md)`
- `padding: 3rem 2.5rem` (sidebar 1.5rem)
- `min-height: 200px` sulle section principali
- `box-shadow: var(--shadow-md)`
- Titolo: 1.5rem / 700, flex + icona FA, `--coffee-800`

Inner card (group list, payment) ancora hardcoded: `linear-gradient(135deg, #fff, #f8f9fa)`, raggio 0.75–1rem. `expansion.module.css` (bilancio/award gruppo) è un secondo linguaggio visivo (bordo sinistro `--coffee-600`).

### Header

`.header`: `position: sticky; top: 0; z-index: 1000; backdrop-filter: blur(12px); background: var(--surface-main)`. Scroll → `.headerScrolled` + `--shadow-md`. Logo `.pagatu_image` height **80px**. Logout `fa-right-from-bracket`. Avatar: icona FA + lettera.

### Altri pezzi UI

- Separator: `CoffeeSeparator` + `.separator*` in shared; tazza `/coffee-medium-svgrepo-com.svg`. Oggi usato solo in error page (in home/group le section usano gap 1.5rem).
- Modal canonico: `ModalWrapper` overlay blur, z-index 1100, max 560px, `--radius-lg`. Group ha ancora una skin parallela in `group.module.css`.
- Turn avatar: 42px; attivo scale 1.12 + glow `turnPulse`.
- Award home: medaglie circolari gold/silver/bronze. King gruppo: clip-path pentagono, gradient `#ffc107 → #ff9800`.
- Reveal: `SectionReveal` + IntersectionObserver (threshold 0.12). Default `as="section"` — evita di wrappare un altro `<section>` o passa `as="div"`.
- Bottoni shared: `.primaryButton` gradient 600→700; `.secondaryButton` `--coffee-100`; raggio 14px.

**CSS modules in `app/styles/`**: `app.css`, `auth`, `error`, `expansion`, `footer`, `group`, `header`, `home`, `invitation`, `resetPsw`, `settings`, `shared`, `signup`, `splash`. Non esistono più `themes.css`, `logo.module.css`, `profile.module.css`, `forgotPsw.module.css`.

---

## Schermate e rotte

| Path | Pagina |
|---|---|
| `/` | Splash (bundle iniziale) |
| `/welcome` | AuthLanding (tab login / signup / forgot) |
| `/login` `/signup` `/forgotPassword` | redirect a `/welcome` |
| `/home` | Home |
| `/group` | redirect `/home` |
| `/group/:groupName` | Group |
| `/invitation` | Invito |
| `/resetPassword` | Reset password |
| `/verify-email` | Verifica email |
| `/profile/payment-links` | `/home?settings=payments` |
| `/errore-token` `/error` `*` | Error |

Footer da `root.jsx` su tutte le rotte **tranne splash**. Welcome ha il footer.

**Splash** — 2500ms + fade 600ms. Se `authToken` → invito pending o `/home`, senno `/welcome`. 20 chicchi su raggio 43%, logo, arco PagaTu, tagline.

**Welcome** — brand in alto a sinistra; hero + panel auth (tab); 3 info card; zigzag (turni / paga per / award). OAuth Google GSI + Microsoft implicit (`response_type=token`, redirect `/welcome`).

**Home** — greeting "Ciao, {user}"; colonna: gruppi (6/pagina) + pagamenti (4/pagina); sidebar: stats + award. Modal crea gruppo e settings utente.

**Group** — `useGroupPage` per stato/API; JSX in `group.jsx`. Info membri + TurnIndicator, classifica, bilancio/award; sidebar azioni. Modal: registra, skip, paga-per, invita, elimina, settings.

**Settings utente** — tab `profile` | `payments` | `preferences` | `security`. Nessun tab tema.

---

## Architettura frontend

```
app/
  main.jsx, routes/root.jsx
  hooks/useGroupPage.js, useSectionReveal.js
  context/GroupContext.jsx, SettingsContext.jsx
  utils/api.js          # GATEWAY_URL, authHeaders, sendRequest, createCachedFetcher
  services/requestApi.js # endpoint, ritorna { ok, status, body }
  services/userApi.js    # profilo/settings, throw se !ok
```

### Due layer HTTP (voluto)

- **`sendRequest`**: fetch + Bearer se c'è token + `credentials: 'include'` + parse. Non interpreta lo status.
- **`requestApi`**: un metodo per endpoint (login, createGroup, getGroupsByUsername, …). Il componente fa `switch (status)`.
- **`userApi.request`**: stesso `sendRequest`, ma **throw** se `!ok`. Per profilo, preferenze, leave group, karma.

```js
cachedFetchJson(cacheKey, () => getGroupsByUsername(username));
```

Non passare `(url, cacheKey, options)`: `requestFn` deve essere una funzione. Cache 30s in RAM; invalidare con `clearCache('classifica_…')` dopo paga/skip/paga-per.

### Auth

- Token: `localStorage.authToken`. User: `localStorage.user` JSON.
- Logout: remove + `/welcome`.
- Splash/welcome/home: se c'è un token si entra; 401 dopo fa logout. Il token non viene validato prima del redirect.

### Navigazione gruppo

`GroupContext.openGroup(name)` → `/group/${encodeURIComponent(name)}`. Invito pending: `localStorage.pendingInvitation`.

### Contratto stats/award (home)

`GET /api/coffee/user/statistics` (Java, non il Go in `docs/backend/`):

Campi usati in UI: `totalPaid`, `totalCoffeesForOthers`, `skippedCount`, `averagePayment`, `coffeeKarma`. Spec originale citava anche `timesKing`, `currentStreak`, `funTitle` — il backend Java **non li popola** oggi.

`GET /api/coffee/user/awards`: lista `{ id, name, level: gold|silver|bronze, icon, … }`.

Karma: `KARMA_OPS.PAYMENT | PAYMENT_FOR | JUMP_TURN` → `PUT /api/coffee/user/coffeekarma`.

---

## Convenzioni codice UI

- CSS modules in `app/styles/`, non accanto al jsx.
- Icone: `<i className="fa-solid fa-…" />`.
- Modal: `ModalWrapper` + `ErrorSuccessMessages` + `ModalButtons`.
- Soldi: `formatCurrency` (`it-IT`, EUR) in `api.js`.
- Nessun update ottimistico.
- `React.memo` sui pezzi presentazionali.

Componenti morti già tolti: `GroupExpansionSections`, `Drawer`, `payment-links`, `BuyMeACoffeeButton`.

---

## Sicurezza (aperta)

1. JWT in `localStorage` — XSS = sessione rubata. Fix: cookie HttpOnly + backend/gateway.
2. Microsoft OAuth implicit: token nell'hash URL. Fix: Authorization Code + PKCE.
3. Script Google `accounts.google.com/gsi/client` iniettato a runtime.
4. Email reset in `localStorage` (PII).
5. `credentials: 'include'` e header Bearer insieme.

---

## Debito UI / codice ancora vero

- CSS duplicato home vs group vs shared (modal, payment card, spinner, empty state).
- `.homePage` / `.groupPage` `overflow: hidden` può tagliare ombre.
- `SectionReveal` come `<section>` intorno a un altro `<section>`.
- Footer su welcome (stacco dalla splash).
- Spinner invitation ancora `#007bff`.
- `CoffeeSeparator` non usato tra le section di home/group.
- Card interne `#fff` invece dei token.
- Date picker enorme dentro `signup-form.jsx`.
- Nessun toast: error/success spariscono con timeout.
- README ancora template React Router (Tailwind/SSR).
- `package.json` ancora: `jsonpath`, `bootstrap`, purgecss, cssnano, react-dotenv, react-env (non usati nel codice).
- Service worker `public/sw.js` non precasha i chunk hashati di Vite.

---

## Cosa non rifare

Già fatto: header sticky/glass/80px, greeting home, section card + reveal, pattern splash su welcome/home/group, zigzag welcome, TurnIndicator, back button gruppo, `/group/:name` + GroupContext, split `useGroupPage`, `requestApi`, splash timer, FA solid-only, lazy routes, email supporto `support@pagatu.app`.

Non reintrodurre: temi, `themes.css`, Bootstrap Icons, Drawer, Tailwind, jsonpath, fetch `(url, cacheKey, options)` sulla cache.

---

## Analisi prestazioni Lighthouse e suggerimenti

Dopo l'analisi con Google Lighthouse, i punteggi attuali sono:

- Group page: 64
- Home page: 69
- Welcome page: 59

### Principali opportunità di miglioramento

1. **Ridurre il bundle JavaScript**
   - Il bundle iniziale è ancora grande a causa di dipendenze non necessarie (es. jsonpath, bootstrap, ecc. in package.json sebbene non usate).
   - Rimuovere le dipendenze inutilizzate da package.json e reinstallare.
   - Considerare la code-splitting per le route non critiche (es. modali, pagine di impostazioni).
   - Utilizzare dinamici import() per componenti pesanti che non sono necessari al caricamento iniziale.

2. **Ottimizzare le immagini e gli SVG**
   - Gli sprite di pattern sono già SVG, ma assicurarsi che siano ottimizzati (rimuovere metadati, ridurre dimensioni viewBox se non necessario).
   - Le immagini nella cartella public/ (logo, icone) dovrebbero essere compresse e servite in formati moderni (WebP/AVIF) con dimensioni appropriate.
   - Considerare l'inlining delle SVG piccole direttamente nel CSS/JS per evitare richieste aggiuntive.

3. **Sfruttare la cache del browser**
   - Il service worker (sw.js) non precacha i chunk hashati di Vite. Aggiornarlo per precassare gli asset statici.
   - Impostare header di cache adeguati per gli asset statici (immagini, font, CSS, JS) tramite il server (nginx) o tramite Vite build con plugin.

4. **Minimizzare il lavoro sul thread principale**
   - Alcuni componenti eseguono calcoli costosi durante il rendering (es. formattazione di grandi liste). Utilizzare useMemo e useCallback.
   - Considerare lo spostamento di lavori non urgenti in requestIdleCallback o setTimeout.

5. **Ridurre lo spostamento di layout (CLS)**
   - Assicurarsi che le immagini e gli elementi dinamici abbiano dimensioni prestabilite (width/height) per evitare spostamenti durante il caricamento.
   - Il pattern di sfondo con `inset: 0` e `background-size: clamp` potrebbe causare ridisegni; verificare se è necessario.

6. **Ottimizzare il caricamento dei font**
   - Il font Oatlander è caricato come CustomFont; verificare che sia in formato ottimizzato (woff2) e che venga effettuato il preload.
   - Il font Outfit è già da Google Fonts; assicurarsi di caricare solo i pesi utilizzati (400,600,700,800) e utilizzare `display: swap`.

7. **Pulizia delle dipendenze e del codice**
   - Come già iniziato, rimuovere le cartelle vuote e consolidare le utility.
   - Eliminare i file di configurazione non utilizzati (es. tailwind.config.js se esiste, purgecss, cssnano).
   - Aggiornare il servizio di caching (createCachedFetcher) per aumentare il TTL dove appropriato.

### Azioni già intraprese

- Unione delle cartelle `services` e `util` in un'unica `utils`, riducendo il numero di file e semplificando gli import.
- Rimozione delle cartelle vuote (`services`).

### Prossimi passi consigliati

1. Eseguire `npm audit` e rimuovere le dipendenze non utilizzate.
2. Eseguire un nuovo build con l'analisi del bundle (vite build --mode report) per identificare i moduli più grandi.
3. Aggiornare il service worker per precassare gli asset.
4. Ottimizzare le immagini e gli SVG con strumenti come imagemin o SVGO.
5. Implementare lazy loading per le immagini non critiche (sebbene attualmente non ce ne siano molte oltre i pattern).
6. Testare nuovamente con Lighthouse dopo ogni modifica.

---

## Analisi frontend code audit

### Cosa è stato fatto in questa passata

#### Codice morto rimosso

- Componenti non referenziati: `GroupExpansionSections.jsx`, `Drawer.jsx`, `profile/payment-links.jsx`, `BuyMeACoffeeButton.jsx`
- CSS orfani: `profile.module.css`, `logo.module.css`, `forgotPsw.module.css`
- Classi CSS non usate: steam splash, `turnHeading`, `leaveGroupBtn`, `repoCard`, blocco story di welcome, export inutili (`TOKEN_ERROR_PATH`, `authRedirect`, `fetchUserStatistics`, `fetchUserAwards`)
- Dipendenza `jsonpath` tolta dal codice (restano `package.json` / lockfile: vedi sotto)

#### Leggibilità

- Fetch con cache unificato in `createCachedFetcher` (`app/utils/api.js`), usato da home e group
- Login / signup / forgot: rimossa la variante "pagina standalone". Restano solo i form dentro `/welcome` (le rotte `/login`, `/signup`, `/forgotPassword` già reindirizzavano lì)
- `getFriend` in group usa `getCurrentTurnMember` invece di jsonpath

### Bug grafici / funzionali corretti

- **Splash non navigava più**: i timer di fade/redirect erano commentati. Ripristinati. Senza questo la splash resta infinita e l'app non parte.
- **Blur dei modal in group**: si applicava la stringa globale `modal-active`, che i CSS module non matchano. Ora usa `styles.modalActive` come home.
- Header: import e commento di `BuyMeACoffeeButton` (mai renderizzato)

### Sicurezza (non cambiata, da valutare)

1. **JWT in `localStorage`** — impatto alto: Il Bearer sta in `localStorage.authToken`. Qualsiasi XSS (script di terzi, HTML non sanitizzato, estensione) può rubarlo e impersonare l'utente.

   **Come modificarlo:** cookie `HttpOnly` + `Secure` + `SameSite` emesso dall'auth service; il frontend smette di leggere/scrivere il token e usa `credentials: 'include'`. Va allineato gateway, CORS (`allowCredentials`) e logout (invalidare il cookie lato server). Non è una modifica solo frontend.

2. **OAuth Microsoft implicit flow** — impatto alto: `response_type=token` mette l'access token nell'hash dell'URL (`/welcome#access_token=...`). Finisce in history, log, referrer.

   **Come modificarlo:** Authorization Code + PKCE (`response_type=code`). Serve endpoint backend che scambia il code e setta sessione/JWT. Google GSI è più solido; Microsoft va allineata.

3. **Script Google GSI da CDN** — impatto medio: `https://accounts.google.com/gsi/client` è iniettato a runtime. Compromissione CDN = esecuzione nel contesto dell'app.

   **Come modificarlo:** self-host dello script, Subresource Integrity, o CSP `script-src` stretta. Coordinare con `index.html` (già Font Awesome da cdnjs).

4. **Token reset password / email in `localStorage`** — impatto medio: `forgotPsw-form` salva `email` in localStorage; `resetPsw-form` la rilegge. Non è un secret ma è PII persistente sul device.

   **Come modificarlo:** passare l'email nello state di navigazione o rileggerla dalla validazione token (`GET /reset-password?key=`).

5. **`credentials: 'include'` + header `Authorization`** — impatto basso/medio: Doppia autenticazione. Se un giorno il backend setta cookie di sessione, le chiamate cross-origin diventano bersaglio CSRF. Oggi il JWT è nell'header, quindi CSRF classico è limitato.

   **Come modificarlo:** quando si passa ai cookie, aggiungere CSRF token o `SameSite=Strict` e togliere il Bearer dal JS.

6. **Redirect "se c'è un token" senza validarlo** — impatto basso: Splash, login e welcome reindirizzano a home se `authToken` esiste, anche se scaduto. Poi le API 401 fanno logout. UX goffa, non è un bypass.

   **Come modificarlo:** chiamata `GET /api/auth/profile` (o analoga) prima del redirect.

### Anomalie grafiche residue (non toccate)

| Problema | Effetto | Come modificarlo |
|---|---|---|
| `homePage` / `groupPage` con `overflow: hidden` | contenuto alto o ombre possono venire tagliati | `overflow-x: hidden; overflow-y: visible` (o togliere overflow) |
| `SectionReveal` è un `<section>` che avvolge un altro `<section>` | HTML non semantico, possibile doppio padding/annuncio screen reader | `as="div"` su `SectionReveal` |
| Date picker signup: `querySelector(".container")` non matcha i CSS module | il blur della welcome sotto il date picker non partiva; ora si blocca solo lo scroll del body | se serve il blur, passare un className module al container di AuthLanding |
| Card home vs group: padding/shadow allineati, ma inner card di bilancio (`expansion.module.css`) restano diverse dalle payment card | visivamente "due sistemi" dentro group | portare `.card` expansion sullo stesso token di `.paymentCard` |
| Footer visibile su welcome (non su splash) | stacco splash → welcome | nascondere footer anche su `/welcome` in `root.jsx` se si vuole continuità splash |
| Inline style sul header password del login | rompe il pattern CSS module | spostare in `signup.module.css` (flex space-between) |

### Modifiche impattanti **non** applicate

A. **Unificare tutte le `fetch` su `userApi.request`**: Oggi home/group/invitation/signup fanno `fetch` a mano (header Bearer, `credentials`, switch su status). `userApi.js` già ha un `request` unico.

   **Cosa comporta:** un 401 gestito in un solo interceptor (logout globale) invece che in ogni `switch`. Rischio: cambiare il contratto `{ status, body }` di `cachedFetchJson` e rompere i `case 200/401/404`. Va fatto per pagina, con test manuale di login, home, group, inviti.

B. **Spezzare `group.jsx` (~900 righe)**: È un orchestratore: fetch, modal, azioni pagamento, cache.

   **Come:** hook `useGroupPage(groupName)` per lo stato/API; il JSX resta nel componente. Impatto: diff grande, stesso comportamento se i callback restano identici. Utile prima di aggiungere altre feature.

C. **Spezzare `signup-form.jsx` (date picker enorme nello stesso file)**: `CustomSelect` + `DatePickerModal` + form.

   **Come:** `DatePickerModal.jsx` + `CustomSelect.jsx` accanto al form. Nessun cambio UX se le props restano le stesse.

D. **`npm uninstall jsonpath bootstrap @fullhuman/postcss-purgecss cssnano react-dotenv react-env`**: Sono in `package.json` ma non importati (o non configurati).

   **Cosa comporta:** lockfile e `node_modules` più piccoli. `bootstrap` già non è in CSS. Non l’ho lanciato per non toccare il lock senza tua conferma.

E. **Cookie httpOnly** (vedi sicurezza §1): Cambio di architettura auth. Richiede backend + gateway + frontend insieme.

F. **Service worker (`public/sw.js`)**: Precacha pochi statici, non i chunk hashati di Vite. Su deploy nuovi può servire JS vecchio.

   **Come:** `vite-plugin-pwa` o disabilitare lo SW in dev. Impatto: cache aggressiva = utenti che non vedono il frontend nuovo finché non fanno hard refresh.

### Mappa attuale (dopo pulizia)

| Area | File principali | Ruolo |
|---|---|---|
| Shell | `main.jsx`, `routes/root.jsx` | router, lazy routes, footer |
| Auth | `AuthLanding`, `login-form`, `signup-form`, `forgotPsw-form`, `resetPsw-form`, `verify-email`, `OAuthButtons` | solo `/welcome` + reset + verify |
| Home | `home.jsx` + sezioni + `AddGroupModal` | gruppi, pagamenti, stats, award |
| Group | `group.jsx` + info/stats/cards/actions + modal | pagina gruppo |
| Shared | `SectionReveal`, modal wrapper, pattern splash | UI comune |
| API | `utils/api.js`, `services/userApi.js` | token, fetch, cache |

Rotte morte già reindirizzate: `/login`, `/signup`, `/forgotPassword`, `/group`, `/profile/payment-links`.

### Cosa conviene fare dopo, in ordine

1. `npm uninstall jsonpath bootstrap @fullhuman/postcss-purgecss cssnano react-dotenv react-env` e build locale
2. Verificare splash → welcome → login → home → group (blur modal, pattern, section)
3. Decidere se passare il JWT sui cookie (con il backend)
4. Sostituire Microsoft implicit flow
5. Solo dopo, spezzare `group.jsx` / `signup-form.jsx`

---

## API: statistiche e award utente (backend)

### Endpoints (GET, require auth Bearer token)

#### 1. GET /api/coffee/user/statistics

Personal user stats across groups.

**Response 200 example:**

```json
{
  "totalPaid": 52.75,
  "totalCoffeesForOthers": 31,
  "timesKing": 4,
  "currentStreak": 6,
  "skippedCount": 1,
  "coffeeKarma": 92,
  "funTitle": "Coffee Legend",
  "monthlySavedForFriends": 15.8
}
```

#### 2. GET /api/coffee/user/awards

List of earned badges.

**Response 200 example:**

```json
[
  {
    "id": 1,
    "name": "Caffè King del mese",
    "level": "gold",
    "icon": "bi-cup-hot-fill"
  },
  {
    "id": 2,
    "name": "Streak 7 giorni",
    "level": "silver",
    "icon": "bi-star-fill"
  },
  {
    "id": 4,
    "name": "Ha pagato per 5 amici in un giro",
    "level": "gold",
    "icon": "bi-heart-fill"
  }
]
```

### Core fields to return in /statistics:

- `totalPaid`: SUM(importo) for all payments by the user
- `totalCoffeesForOthers`: COUNT of payments where the user used "paga per" feature or paid more than their share
- `timesKing`: number of rounds where the user had the highest totalPaid in that round/group cycle
- `currentStreak`: current number of consecutive rounds the user paid without skipping
- `longestStreak`: max consecutive payments without skip
- `skippedCount`: total times the user used "salta pagamento"
- `coffeeKarma`: calculate as 100 - (skippedCount / totalRounds * 50) clamped 0-100
- `funTitle`: based on stats (see below)
- `monthlySavedForFriends`: SUM of amounts user paid for others this month
- `averagePayment`: avg importo per payment
- `mostExpensiveCoffee`: max importo in a single payment

### Fun title logic (example in backend):

```go
func getFunTitle(stats Stats) string {
    if stats.timesKing >= 5 {
        return "Coffee Legend"
    }
    if stats.currentStreak >= 10 {
        return "The Reliable One"
    }
    if stats.skippedCount > stats.timesKing {
        return "Skip Master"
    }
    if stats.totalCoffeesForOthers > 20 {
        return "The Savior"
    }
    if stats.totalPaid > 100 {
        return "Coffee Hero"
    }
    return "Coffee Enthusiast"
}
```

### Awards logic:

- gold: timesKing >= 3 or streak >= 7 or paid for 5+ in one round
- silver: timesKing >=1 or streak >=3
- bronze: any payment or group joined

Store in a user_awards or compute on fly. Return list with name, level, icon.

Use the same DB tables as group stats (bilancio, pagamenti, salta_pagamento, gamification).

---

## Modal Drafts - PagaTu Frontend

This document contains HTML/CSS drafts for future modals that can be used as templates or starting points for new modal implementations in the PagaTu application.

### Draft 1: Generic Form Modal

```html
<!-- Modal Overlay -->
<div class="modalOverlay" role="presentation">
    <div class="modalContent" role="dialog" aria-modal="true" aria-label="Form Modal">
        <h2>Titolo Modale</h2>
        
        <form onSubmit="handleSubmit">
            <!-- Form Group -->
            <div class="formGroup">
                <label htmlFor="field1">Campo 1*</label>
                <input
                    type="text"
                    id="field1"
                    class="formInput"
                    placeholder="Inserisci valore"
                    required
                />
                <span class="errorMessage" style="display: none; color: #dc3545;"></span>
            </div>
            
            <!-- Form Group 2 -->
            <div class="formGroup">
                <label htmlFor="field2">Campo 2*</label>
                <input
                    type="email"
                    id="field2"
                    class="formInput"
                    placeholder="example@email.com"
                    required
                />
                <span class="errorMessage" style="display: none; color: #dc3545;"></span>
            </div>
            
            <!-- Error/Success Messages -->
            <div class="errorSuccessMessages">
                <!-- Error messages appear here in red -->
                <!-- Success messages appear here in green -->
            </div>
            
            <!-- Modal Buttons -->
            <div class="modalButtons">
                <button type="button" class="secondaryButton" onClick="closeModal">Annulla</button>
                <button type="submit" class="primaryButton">Conferma</button>
            </div>
        </form>
    </div>
</div>
```

**CSS Styles (shared.module.css additions):**

```css
/* Modal Form Input Error State */
.formInput.error {
    border-color: #dc3545 !important;
    background: rgba(220, 53, 69, 0.15) !important;
}

.formInput.error:focus {
    border-color: #dc3545 !important;
    box-shadow: 0 0 0 4px rgba(220, 53, 69, 0.2) !important;
    background: rgba(220, 53, 69, 0.25) !important;
}

/* Error message below input */
.formInput + .errorMessage {
    margin-top: 8px;
    font-size: 0.85rem;
    color: #dc3545;
    display: block;
}

/* Modal Buttons Layout */
.modalButtons {
    display: flex;
    justify-content: flex-end;
    gap: 12px;
    margin-top: 24px;
}

.modalButtons .secondaryButton {
    flex: 1;
}

.modalButtons .primaryButton {
    flex: 1;
}
```

### Draft 2: Confirmation Modal

```html
<!-- Confirmation Modal -->
<div class="modalOverlay" role="presentation">
    <div class="modalContent" role="dialog" aria-modal="true" aria-label="Confirmation Modal">
        <h2>Conferma Azione</h2>
        
        <p>Sei sicuro di voler eseguire questa azione?</p>
        
        <div class="details">
            <p><strong>Descrizione:</strong> Questa azione non può essere annullata.</p>
            <p><strong>Impatto:</strong> Le modifiche saranno applicate immediatamente.</p>
        </div>
        
        <div class="actions">
            <button class="actionButton secondary">Annulla</button>
            <button class="actionButton primary" style="background: #dc3545; color: white;">Elimina</button>
        </div>
    </div>
</div>
```

**CSS Styles:**

```css
/* Confirmation Modal Specifics */
.modalContentWide {
    width: min(100%, 640px);
}

.actions {
    display: flex;
    gap: 1rem;
    margin-top: 1.5rem;
}

.actionButton {
    padding: 0.875rem 1.5rem;
    border-radius: 0.5rem;
    font-weight: 600;
    border: none;
    cursor: pointer;
    transition: all 0.2s ease;
}

.actionButton.primary {
    background: #dc3545;
    color: white;
}

.actionButton.primary:hover {
    background: #c53030;
    transform: translateY(-2px);
}

.actionButton.secondary {
    background: var(--coffee-100);
    color: var(--coffee-800);
    border: 1px solid var(--border-soft);
}

.actionButton.secondary:hover {
    background: var(--coffee-200);
}
```

### Draft 3: Image/Content Preview Modal

```html
<!-- Image Preview Modal -->
<div class="modalOverlay" role="presentation">
    <div class="modalContent" role="dialog" aria-modal="true" aria-label="Image Preview">
        <img src="/path/to/image.jpg" alt="Descrizione immagine" style="width: 100%; border-radius: 8px; max-height: 500px; object-fit: contain;">
        
        <div class="modalFooter" style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border-soft);">
            <p class="summaryText">Dettagli sull'immagine</p>
            <button class="secondaryButton" style="width: 100%;">Chiudi</button>
        </div>
    </div>
</div>
```

### Draft 4: Multi-step Form Modal (wizard)

```html
<!-- Multi-step Modal -->
<div class="modalOverlay" role="presentation">
    <div class="modalContent" role="dialog" aria-modal="true" aria-label="Wizard Modal">
        <h2>Guided Setup</h2>
        
        <!-- Step Indicators -->
        <div class="sectionReveal">
            <div style="display: flex; justify-content: space-between; margin-bottom: 1rem;">
                <span style="color: #6c757d;">Step 1 di 3</span>
                <span style="color: #6c757d;">Step 2 di 3</span>
                <span style="color: #6c757d;">Step 3 di 3</span>
            </div>
            
            <!-- Step 1 -->
            <div class="formGroup" style="display: none;" id="step-1">
                <label>Informazioni Base</label>
                <input type="text" class="formInput" placeholder="Nome gruppo" required />
                <span class="errorMessage" style="display: none; color: #dc3545;"></span>
            </div>
            
            <!-- Step 2 -->
            <div class="formGroup" style="display: none;" id="step-2">
                <label>Impostazioni</label>
                <input type="email" class="formInput" placeholder="Email contatto" required />
                <span class="errorMessage" style="display: none; color: #dc3545;"></span>
            </div>
            
            <!-- Step 3 -->
            <div class="formGroup" style="display: none;" id="step-3">
                <label>Conferma</label>
                <p>Review your settings before proceeding.</p>
            </div>
        </div>
        
        <div style="display: flex; justify-content: space-between; margin-top: 2rem;">
            <button type="button" class="secondaryButton" onClick="prevStep()">Indietro</button>
            <button type="button" class="primaryButton" onClick="nextStep()">Avanti</button>
        </div>
    </div>
</div>
```

### Implementation Notes

**Common Patterns Across All Modals:**

1. **Modal Wrapper** (`ModalWrapper` component):
   - Always use `ModalWrapper` for consistent overlay/spacing
   - Pass `onClose` handler for escape key and overlay click
   - Set proper `aria-label` or `title` for accessibility

2. **Input Validation**:
   - Add `.error` class to `formInput` when there's validation error
   - Display error message below input in red
   - Border turns red automatically via CSS

3. **Button States**:
   - `isSubmitting` prop disables submit button
   - Submit text changes to "Creazione in corso..." when loading
   - Primary actions in green/coffee theme, destructive in red

4. **Accessibility**:
   - `role="dialog"` on modal content
   - `aria-modal="true"` 
   - Escape key closes modal (handled by ModalWrapper)
   - Focus trap could be added for better UX

5. **Responsive Design**:
   - Modal content width: `min(100%, 560px)` (default)
   - Wide modals: `min(100%, 640px)` (using `modalContentWide` class)
   - Responsive breakpoints in shared.module.css

**Creating New Modals**

```jsx
import React from 'react';
import ModalWrapper from '~/components/shared/modalWrapper';
import ModalButtons from '~/components/shared/modalButtons';
import ErrorSuccessMessages from '~/components/shared/errorSuccessMessages';
import sharedStyles from '~/styles/shared.module.css';

const MyModal = React.memo(({ onClose, title, ...props }) => (
    <ModalWrapper onClose={onClose} title={title}>
        <form onSubmit={handleSubmit}>
            {/* Form fields with .formInput class */
            {/* Add .error class for validation errors */}
            {/* Error messages with .errorMessageModal class */}
            
            <ErrorSuccessMessages error={error} successMessage={success} />
            
            <ModalButtons modalHaveForm={true} isSubmitting={isSubmitting} ... />
        </form>
    </ModalWrapper>
);

export default MyModal;
```