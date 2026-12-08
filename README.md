# Namen-Swipe auf Cloudflare (Workers + D1)

Struktur:

- `public/index.html` – Frontend (wird als statisches Asset ausgeliefert)
- `public/names.js` – **hier bearbeitest du die Namensliste**
- `src/worker.js` – API (`/api/swipe`, `/api/rank`), läuft als Worker
- `schema.sql` – Tabellen für D1
- `wrangler.jsonc` – Konfiguration (Assets + D1-Binding `DB`)

## Einrichten

```bash
npm install
npx wrangler login
npx wrangler d1 create namen-swipe
```

Die ausgegebene `database_id` trägst du in `wrangler.jsonc` ein
(statt `HIER_DIE_DATABASE_ID_EINTRAGEN`).

## Lokal testen

```bash
npm run db:local   # Tabellen in der lokalen D1 anlegen
npm run dev        # http://localhost:8787
```

## Deployen

```bash
npm run db:remote  # Tabellen in der echten D1 anlegen (einmalig)
npm run deploy
```

Danach ist die Seite unter `https://namen-swipe.<dein-subdomain>.workers.dev` erreichbar.

## Hinweise

- Pro Swipe werden höchstens die letzten 30 gemochten Namen als Paare gezählt
  (D1-Limits: 100 Parameter pro Query, im Free-Plan 50 Queries pro Request).
- Die API hat keine Authentifizierung. Wer die Endpunkte direkt aufruft, kann
  Zähler verfälschen. Für den produktiven Einsatz bieten sich Rate Limiting
  (Cloudflare-Regeln) und ein Abgleich der Namen mit einer Whitelist im Worker an.
- Namen werden als Text gespeichert. Benennst du einen Namen in `names.js` um,
  beginnt er in der Statistik bei null.
