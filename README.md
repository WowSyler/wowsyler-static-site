# WowSyler Yazılım ve Teknoloji

A bilingual (Turkish / English) corporate website built with **Next.js 16**, **Tailwind CSS v4**, and **TypeScript**.

## Pages

| Route | Description |
|---|---|
| `/` | Home — hero, services, tech stack, projects preview |
| `/services` | Detailed services listing |
| `/projects` | Showcase of TextManipulator, AirdropBotPro, Streea |
| `/about` | Company story, mission & values |
| `/contact` | Contact form with success feedback |
| `/fisly` | Fisly mobile app page: features, plans, support and FAQ (App Store support / marketing URL) |
| `/fisly/privacy` | Fisly privacy policy (App Store privacy policy URL) |
| `/fisly/terms` | Fisly subscription terms |
| `/novadermiq` | NovaDermIQ mobile app page: features, plans, support and FAQ |
| `/novadermiq/privacy` | NovaDermIQ privacy policy |
| `/novadermiq/terms` | NovaDermIQ terms of use and subscription |
| `/carparking` | Car Parking Trainer mobile game page: features, support and FAQ (App Store support / marketing URL) |
| `/carparking/privacy` | Car Parking Trainer privacy policy (App Store privacy policy URL) |
| `/services/<slug>` | Service landing pages (turnkey, web, mobile, AI, game, maintenance) with FAQ and `Service` / `FAQPage` markup |
| `/projects/<slug>` | Product detail page for every entry in `src/lib/projects.ts` |
| `/blog`, `/blog/<slug>` | Articles that link to the service pages |

Fisly legal texts in `src/content/fisly/legal.json` are generated from `docs/legal/*.md` in the app
repository (`gider-gelir-takibi-app`); edit them there and regenerate, do not edit the JSON by hand.
NovaDermIQ legal texts in `src/content/novadermiq/legal.json` are generated the same way from `docs/legal/*.md`
in `face-analizy-app`.
Car Parking Trainer has no purchases or subscriptions, so it has no terms page; its privacy policy in
`src/content/carparking/legal.json` is maintained directly in this repository.

## Tech Stack

- **Next.js 16** with App Router and Docker-ready `output: 'standalone'`
- **Tailwind CSS v4** — utility-first, no config file needed
- **TypeScript** (strict mode)
- URL-driven EN/TR i18n with `LanguageContext`
- System font stack (no external font loading)

## Getting Started

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## i18n

Language is driven by the locale segment in the URL (`/en/`, `/tr/`).  
Translation files live in `src/translations/en.json` and `src/translations/tr.json`.

## SEO

- **Adding a product:** add it to `PROJECTS` in `src/lib/projects.ts` (with a `slug`) and add `<key>Title` / `<key>Tagline` / `<key>Desc` / `<key>Long` to both translation files (`Tagline` feeds the page title and hero subtitle). Add its features, use cases and FAQ to `src/content/products.ts` in both languages, plus real captures (WebP under `public/products/<slug>/`) to `PRODUCT_SCREENSHOTS` when there are any. Set `isFree` only for a released product that costs nothing; never add ratings that do not exist. The detail page, sitemap entry, share image, `llms.txt` / `llms-full.txt` entries and structured data are generated from that.
- **Share images:** every page gets its own 1200×630 image at `/social/<page path>.png`, rendered at build time by `src/app/social/[...path]/route.tsx`. A new public page needs a card in `src/lib/social-cards.ts`; the build fails if a sitemap page has none.
- **Adding a service page:** add the key and localized slugs to `src/lib/services.ts` and the copy for both locales to `src/content/services.ts`.
- **Adding an article:** register localized slugs and dates in `src/lib/blog.ts` and write both locales in `src/content/blog.ts`.
- **Sitemap `lastmod`:** bump `CONTENT_LAST_MODIFIED` in `src/lib/routes.ts` when page content changes (articles use their own `updated` date).
- **Localized slugs:** when a main or legal page slug changes, update `LOCALIZED_SLUG_PAIRS` in `next.config.ts` too; it redirects a slug requested under the wrong locale.
- Structured data builders live in `src/lib/seo.ts`; public profiles of the company go in `ORGANIZATION_SAME_AS` there.

## Analytics & Cookie Consent

- **Google Analytics 4** (`G-CYFH9YX9KR`) is consent-gated. `src/components/GoogleTag.tsx` only queues the
  Consent Mode v2 defaults (everything `denied`); `src/components/CookieConsent.tsx` loads `gtag.js` only after the
  visitor clicks *Accept analytics*. *Accept* and *Reject* are equally styled; the choice is stored in
  `localStorage` (`wowsyler-cookie-consent`) and can be changed via *Cookie settings* in the footer. Rejecting after
  accepting sets `ga-disable-G-CYFH9YX9KR`, updates consent to denied and deletes `_ga` / `_ga_CYFH9YX9KR`.
  Advertising consent signals always stay denied; Google signals and ad personalization are off.
- **URL privacy:** GA only receives `origin + path`; query string and fragment are dropped and secret-like path
  segments are replaced with `:redacted` (`src/lib/analytics-privacy.ts`). `page_view` is sent manually on each
  route change; in the GA4 web stream keep *Enhanced measurement → Page changes based on browser history events*
  **off**, otherwise GA sends its own unsanitized `page_view` on client-side navigation.
- **Excluded paths:** GA never loads under `/fisly/i/` (invite token in the path; the `(redirects)` layout has no GA,
  and the page sends `Referrer-Policy: no-referrer`) or `/admin` (reserved). Add new token-bearing routes to
  `ANALYTICS_EXCLUDED_PATH_PREFIXES`.
- **Cloudflare Web Analytics** is injected by Cloudflare at the edge (not in this repo). Exclude `/fisly/i/*` there.
- When analytics behavior changes, update the cookie and privacy policy texts in both translation files.
- Tests: `npm test` (Node's built-in runner; needs Node ≥ 22.18 for native TypeScript stripping).

## Docker

Build and run the production image locally:

```bash
docker build -t wowsyler .
docker run --rm -p 3000:3000 wowsyler
```

For Coolify, deploy with the repository `Dockerfile` and expose port `3000`.

## Contact Form

The contact form (`src/app/api/contact/route.ts`) sends email through the central **mail gateway**
(`POST {MAIL_GATEWAY_URL}/send`, Bearer `MAIL_GATEWAY_TOKEN`). Resend is kept only as a rollback path and is
used **only when `MAIL_GATEWAY_URL` is empty**.

Set these as **runtime** environment variables in Coolify (or your local `.env.local`) — not build variables:

```bash
MAIL_GATEWAY_URL=https://mail-gateway.wowsyler.workers.dev
MAIL_GATEWAY_TOKEN=            # secret, per-app gateway token (never logged)
CONTACT_TO_EMAIL=info@wowsyler.com
CONTACT_FROM_EMAIL=noreply@wowsyler.com
NEXT_PUBLIC_CONTACT_EMAIL=
# Rollback only (used when MAIL_GATEWAY_URL is empty):
RESEND_API_KEY=
```

Notes:

- `CONTACT_FROM_EMAIL` **must be an address on `wowsyler.com`** — set it to `noreply@wowsyler.com`. The old Resend
  sender on a subdomain (e.g. `wowsyler@mail.wowsyler.com`, `noreply@send.wowsyler.com`) must not be used with the
  gateway: it may be queued (HTTP 202) and then fail to deliver, so the form reports success while the mail is lost.
  The sender name shown to the recipient is `WowSyler`.
- Replies go to the visitor: the form's (validated) email address is sent as `replyTo`.
- The form has two optional fields, **project type** (one of the service keys in `src/lib/services.ts`, or `other`) and
  **budget range** (free text, max 80 characters). Both are added to the email when filled in; the API rejects an
  unknown project type.
- Gateway answers: `202`/`200` → success; `400`/`401`/`413` → permanent (check token / from address), the visitor
  sees a generic error (HTTP 502); `429`/`5xx`/timeout (15 s)/network → transient, the visitor sees a generic
  "try again later" (HTTP 503). Only the status code is logged — never the token or the gateway's response body.
- A successful submission returns `{ ok: true, id }`; `GET {MAIL_GATEWAY_URL}/status/<id>` with the same Bearer token
  shows `queued | retrying | sent | failed` (202 only means queued, not delivered).
- `CONTACT_TO_EMAIL` is the private inbox that receives form submissions.
- `NEXT_PUBLIC_CONTACT_EMAIL` is optional. If you set it, the address is shown publicly in the footer, contact page, and JSON-LD metadata. If you leave it empty, the site keeps the contact form but does not expose a public email address.

## Hata Takibi (GlitchTip / Sentry)

Site, merkezi gözlemlenebilirlik yığınındaki **GlitchTip** (Sentry uyumlu)
servisine yalnızca **tarayıcı tarafı (client-side)** hata takibi ile
bağlanır. Bu site statik/standalone bir Next.js sitesi olduğundan sunucu
tarafı hata takibi, dağıtık izleme (tracing) veya `/metrics` gibi bir
şey **eklenmemiştir** — bkz. "Gözlemlenebilirlik Notları" bölümü.

Kullanılan paket: [`@sentry/nextjs`](https://www.npmjs.com/package/@sentry/nextjs).
Başlatma kodu `src/instrumentation-client.ts` içindedir; Next.js bu dosyayı
otomatik olarak tarayıcı paketine dahil eder, ayrıca bir import gerekmez.

Gerekli ortam değişkeni:

```bash
NEXT_PUBLIC_SENTRY_DSN=https://xxx@glitchtip.wowsyler.com/PROJECT_ID
```

Önemli noktalar:

- **Build-time değişkendir.** `NEXT_PUBLIC_` önekli değişkenler Next.js
  tarafından `next build` sırasında tarayıcı paketine gömülür; container
  çalışırken (runtime) verilmesinin bir anlamı yoktur. Coolify'da bu
  değişkeni **Build Variable / "Available at Buildtime"** olarak
  işaretle, böylece `docker build` sırasında `--build-arg
  NEXT_PUBLIC_SENTRY_DSN=...` olarak geçilir (bkz. `Dockerfile`'daki
  `ARG NEXT_PUBLIC_SENTRY_DSN`).
- **Boş değer = devre dışı.** DSN boş bırakılırsa (ör. yerel geliştirme
  ortamında) `Sentry.init` hiç çağrılmaz, hiçbir hata gönderilmez.
- **Ortam etiketi sabittir:** `environment: "production"`. Bu site için
  ayrı bir staging/preview ortamı yoktur.
- **Source map yüklemesi yoktur**, dolayısıyla `SENTRY_AUTH_TOKEN` veya
  `SENTRY_ORG`/`SENTRY_PROJECT` gibi bir Sentry org token'ı **gerekmez**.
  `next.config.ts` bilerek `withSentryConfig` ile sarmalanmamıştır.
- Performans izleme (tracing) ve session replay bilinçli olarak kapalı
  tutulmuştur (`tracesSampleRate: 0`); yalnızca hata (exception) takibi
  hedeflenmiştir.
- **Kişisel veri toplanmaz:** Sentry 11'de `sendDefaultPii` yoktur ve
  `dataCollection` içinde yazılmayan her alan açık sayılır. Bu yüzden tüm
  alanlar (IP/kullanıcı, çerez, gövde vb.) açıkça yazılıp kapatılmıştır.

DSN'i almak için ServerCore reposundaki `entegrasyon.md` dosyasındaki
adımları izleyerek GlitchTip'te bu proje için (platform: JavaScript) yeni
bir proje oluştur.

### Gözlemlenebilirlik Notları

Bu uygulama Dockerfile'da **Node.js** (`node server.js`, Next.js
`output: 'standalone'`) ile servis edilir; nginx kullanılmaz. Yine de site
esasen statik sayfalardan oluşur ve tek dinamik parça e-posta gönderen
`src/app/api/contact/route.ts` route'udur. Bu entegrasyon kapsamında
kasıtlı olarak eklenmeyenler:

- **OpenTelemetry / tracing** eklenmedi — sunucu tarafında ölçülecek
  anlamlı bir istek hacmi/iş akışı yok.
- **Prometheus `/metrics` endpoint'i** eklenmedi — statik sayfa sunumu
  için metrik toplamanın katma değeri yok; ileride API route'u
  büyürse ayrıca değerlendirilebilir.
- **Sunucu/edge Sentry init'i** (`sentry.server.config.ts` /
  `sentry.edge.config.ts`) eklenmedi — kapsam yalnızca tarayıcı
  hatalarıdır.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
