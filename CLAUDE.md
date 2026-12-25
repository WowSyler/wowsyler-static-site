# CLAUDE.md — wowsyler-static-site

> Tüm projelerin genel durumu için bir üst klasördeki [`../CLAUDE.md`](../CLAUDE.md) dosyasına bak; bu dosya yalnızca bu repoyu kapsar.

## Proje

WowSyler Yazılım ve Teknoloji'nin (`https://wowsyler.com`) iki dilli (EN/TR) kurumsal sitesi: ana sayfa, hizmetler, projeler, hakkımızda, iletişim, blog, yasal sayfalar ve mobil/oyun ürünlerinin (Fisly, NovaDermIQ, Car Parking Trainer) tanıtım + gizlilik/şartlar sayfaları. Proje **globaldir**: ülke hedeflemesi yoktur, varsayılan dil **İngilizce**dir (`DEFAULT_LOCALE = 'en'`, `src/lib/site-config.ts`).

## Teknoloji yığını

- Next.js `16.5.3` (App Router), React `19.3.1`, TypeScript `6.0` (`strict`), Tailwind CSS `4.3` (`@tailwindcss/postcss`, ayrı config dosyası yok; `src/app/globals.css`).
- `@sentry/nextjs` 11.x (yalnızca tarayıcı tarafı hata takibi; `dataCollection`'da yazılmayan alan varsayılan olarak AÇIKTIR, bu yüzden `src/instrumentation-client.ts` tüm alanları açıkça kapatır), `resend` (yedek e-posta yolu).
- ESLint 9 (`eslint.config.mjs`: `eslint-config-next` core-web-vitals + typescript; eklentileri ESLint 10'u henüz desteklemiyor). Yol takma adı: `@/*` → `src/*`.
- Docker imajı `node:26.15.1-alpine3.25` (tam yama sürümü yazılır, kayan etiket kullanılmaz). Testler Node'un yerleşik runner'ını kullanır; TypeScript'i yerel soyduğu için README'ye göre Node ≥ 22.18 gerekir.
- Harici font yok (sistem font yığını).

## Komutlar (`package.json`)

- `npm install` — bağımlılıklar (Dockerfile `npm ci` kullanır).
- `npm run dev` — geliştirme sunucusu · `npm run build` — üretim derlemesi · `npm run start` — derlenmiş çıktıyı çalıştırır.
- `npm run lint` — ESLint · `npm test` — `node --test "tests/**/*.test.mjs"`.
- Repoda CI iş akışı (`.github/`) **yok**; doğrulama yerelde yapılır. Ayrı bir `typecheck` script'i tanımlı değil (tip kontrolü `next build` içinde olur).

## Mimari ve klasör yapısı

- `src/app/(site)/[locale]/…` — gerçek sayfalar. `layout.tsx` `<html lang>` basar, `generateStaticParams` ile yalnızca `en`/`tr` üretir (`dynamicParams = false`), `LanguageProvider`, `GoogleTag`, `CookieConsent` ve Organization/WebSite JSON-LD'yi sarar.
- `src/app/(redirects)/…` — dilsiz yollar (`/about`, `/services`, `/fisly` …) `permanentRedirect` ile varsayılan dile gider. Ayrı root layout'u vardır ve **GA/çerez bileşeni içermez**. `fisly/i/[token]` Fisly davet bağlantısının tarayıcı yedek sayfasıdır.
- `src/app/api/contact/route.ts` — tek gerçek sunucu mantığı (iletişim formu). `robots.ts`, `sitemap.ts`, `llms.txt/route.ts`, `.well-known/apple-app-site-association/route.ts` (Fisly universal link) de burada.
- `src/views/*View.tsx` — sayfa gövdeleri; `src/components/` — ortak bileşenler (Header, Footer, CookieConsent, GoogleTag, JsonLd …).
- `src/lib/` — rota/slug yardımcıları (`routes.ts`, `services.ts`, `blog.ts`, `legal.ts`, `fisly.ts`, `novadermiq.ts`, `carparking.ts`), ürün listesi (`projects.ts`), SEO üreticileri (`seo.ts`), marka sabitleri (`brand.ts`), analitik gizliliği (`analytics-privacy.ts`).
- `src/content/` — hizmet/blog metinleri (`services.ts`, `blog.ts`) ve ürün yasal metinleri (`*/legal.json`). `src/translations/{en,tr}.json` — arayüz metinleri.
- `tests/` — `analytics-privacy.test.mjs` ve `fixtures/sitemap-paths.txt`. `public/` — statik varlıklar.
- `next.config.ts`: `output: 'standalone'`, `trailingSlash: true`, `images.unoptimized`, güvenlik başlıkları, yanlış dildeki slug yönlendirmeleri ve eski proje slug yönlendirmeleri. `withSentryConfig` ile **sarılmamıştır** (bilerek).

## Deploy

- Dockerfile çok aşamalı (deps → builder → runner), `node server.js` ile `:3000` portunda standalone çıktıyı servis eder; HEALTHCHECK `/en/` adresine bakar. README'ye göre deploy Coolify üzerinden Dockerfile ile yapılır.
- `NEXT_PUBLIC_SENTRY_DSN` **build-time** değişkenidir (Dockerfile `ARG`); Coolify'da "Build Variable" olmalı. Boşsa Sentry hiç başlamaz.
- İletişim formu değişkenleri **runtime**'dır: `MAIL_GATEWAY_URL`, `MAIL_GATEWAY_TOKEN`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, `NEXT_PUBLIC_CONTACT_EMAIL` (isteğe bağlı), yedek yol için `RESEND_API_KEY`. Değerleri bu dosyaya, koda veya commit'e yazma; `.env*` dosyaları git'te yoktur (`.gitignore`).
- Cloudflare Web Analytics sitede edge'de enjekte edilir (repoda değil, README'ye göre); `/fisly/i/*` orada hariç tutulmalıdır.

## i18n ve rota kuralları

- Dil URL'den gelir (`/en/…`, `/tr/…`). Metinler hem `src/translations/en.json` hem `tr.json`'a **aynı değişiklikte** eklenir; hizmet/blog içeriği de iki dilde yazılır.
- Sunucu tarafında `getTranslations(locale)` (`src/lib/translations.ts`), istemcide `useLanguage()` (`LanguageContext`) kullan. Not: `LanguageProvider`'ın kendi `initialLocale` varsayılanı `'tr'`dir, ama `[locale]` layout'u her zaman açıkça geçirir.
- Bazı sayfa slug'ları dile göre değişir (`about`/`hakkimizda`, `services`/`hizmetler`, `projects`/`projeler`, `contact`/`iletisim`, `pdpl`/`kvkk`, `privacy-policy`/`gizlilik-politikasi`, `cookie-policy`/`cerez-politikasi`, `legal-information`/`yasal-bilgiler`). Slug değişirse `MAIN_PAGE_SLUGS` / `LEGAL_PAGE_CONFIG` ile `next.config.ts`'deki `LOCALIZED_SLUG_PAIRS` birlikte güncellenir; dil değiştirici `getAlternateUrl` (`routes.ts`) bunlara dayanır. Hizmet, ürün ve blog detaylarının yanlış dildeki adresleri `next.config.ts`'de `SERVICE_SLUGS` ve `BLOG_POST_META`'dan üretilip yönlendirilir.
- Tüm iç bağlantılar `trailingSlash` nedeniyle `/` ile biter; href'leri elle yazmak yerine `routes.ts` yardımcılarını kullan.

## İçerik ekleme

- **Ürün:** `src/lib/projects.ts` içindeki `PROJECTS`'e (benzersiz `slug` ile) ekle; iki çeviri dosyasında `projects.<key>Title` / `<key>Tagline` / `<key>Desc` / `<key>Long` yaz (`Tagline` sayfa başlığında ve hero alt başlığında kullanılır). Özellikleri, kullanım alanlarını ve SSS'yi iki dilde `src/content/products.ts`'e yaz ve arama sonucunda görünen 110–160 karakterlik açıklamayı aynı dosyadaki `PRODUCT_META_DESCRIPTIONS`'a ekle; gerçek ekran görüntüsü varsa WebP olarak `public/products/<slug>/` altına koyup `PRODUCT_SCREENSHOTS`'a ekle. `isFree` yalnızca yayında ve ücretsiz ürüne verilir; olmayan puan/yorum asla eklenmez. Detay sayfası, sitemap, paylaşım görseli, `llms.txt`, `llms-full.txt` ve structured data buradan üretilir. Ürün slug'ı değişirse `RENAMED_PROJECT_SLUGS`'a eski→yeni ekle.
- **Hizmet:** `src/lib/services.ts` (anahtar + yerelleştirilmiş slug'lar) + `src/content/services.ts` (iki dilde metin). İletişim formunun `projectType` listesi `SERVICE_KEYS`'ten türer.
- **Blog:** `src/lib/blog.ts` (slug'lar, tarihler) + `src/content/blog.ts` (iki dil). Bölümlere isteğe bağlı `table`, girişin altına hizmet sayfası bağlantısı için `serviceCallout` eklenebilir. İçerik değişince yazının `updated` tarihini güncelle.
- **Sitemap:** içerik değişince `routes.ts` içindeki tarihi güncelle (ana, hizmet ve ürün sayfaları `CORE_PAGES_LAST_MODIFIED`, kalanlar `CONTENT_LAST_MODIFIED`); yeni genel sayfa eklersen `tests/fixtures/sitemap-paths.txt` fixture'ını da güncelle (test bunu kullanır).
- **Paylaşım görseli:** her sayfanın görseli derlemede `/social/<sayfa yolu>.png` olarak üretilir (`src/app/social/[...path]/route.tsx`). Yeni genel sayfaya `src/lib/social-cards.ts`'de kart ekle; eksikse derleme hata verir.
- **Yasal metinler:** `src/content/fisly/legal.json` ve `novadermiq/legal.json` README'ye göre ilgili uygulama repolarındaki `docs/legal/*.md` dosyalarından **üretilir**; elle düzenleme, kaynakta düzenleyip yeniden üret. `carparking/legal.json` bu repoda doğrudan bakımı yapılan dosyadır.

## Analitik ve gizlilik (hassas alan)

- GA4 (`G-CYFH9YX9KR`) onay kapılıdır: `GoogleTag` yalnızca Consent Mode v2 varsayılanlarını (hepsi `denied`) kurar; `gtag.js` yalnızca "Accept analytics" sonrası `CookieConsent` içinden yüklenir. Tercih `localStorage` anahtarı `wowsyler-cookie-consent`'tedir.
- GA'ya yalnızca `origin + path` gider; sorgu/fragment atılır, gizli gibi görünen segmentler `:redacted` olur (`src/lib/analytics-privacy.ts`). Token taşıyan yeni rota eklersen `ANALYTICS_EXCLUDED_PATH_PREFIXES`'e ekle ve `(redirects)` layout'unda tut.
- Analitik davranışı değişirse çerez/gizlilik metinlerini iki çeviri dosyasında da güncelle. `tests/analytics-privacy.test.mjs` bu bağlantıları (ör. `(redirects)` layout'unda GA olmaması) kaynak metin üzerinden doğrular; kırma.

## İletişim formu tuzakları

- `CONTACT_FROM_EMAIL` `wowsyler.com` adresi olmalı (README: alt alan adresleri gateway'de 202 dönüp teslim edilmeyebilir).
- Gateway yanıtları: 200/202 başarı; 400/401/413 kalıcı hata → 502; 429/5xx/ağ/zaman aşımı (15 sn) → 503 (kodda doğrulandı). Token ve gateway gövdesi asla loglanmaz/dönmez. Resend yalnızca `MAIL_GATEWAY_URL` boşken kullanılır.
- `mapProviderError` içindeki Resend ipucu metni `send.wowsyler.com` alt alan adını önerir; README ile çelişir (gateway için alt alan adı kullanılmamalı). Doğrulanmadı: Resend yolunun hâlâ canlı kullanılıp kullanılmadığı.

## Kod stili

- TypeScript strict; `any` kullanma. Mevcut desenleri (küçük bileşenler, `lib/` yardımcıları, çeviri anahtarları) yeniden kullan; cerrahi değişiklik yap, ilgisiz refactor yapma.
- Mevcut dosyalar tek tırnak ve noktalı virgül kullanır (`instrumentation-client.ts` istisna); çevredeki stile uy. Bileşen dosyaları PascalCase (`HomeView.tsx`), `lib/` dosyaları kebab/lowercase.
- Bölüm renkleri çoğunlukla inline `style` ile verilir (ör. `#0A2342`); yeni sayfada mevcut bileşenlerin (`PageHero`, `ContactCta`) desenine bak.
- `.next/`, `out/`, `node_modules/`, `tsconfig.tsbuildinfo`, `next-env.d.ts` üretilmiş çıktıdır; düzenleme.

## Git ve commit

- Dal: `main`; remote: `origin` (GitHub `WowSyler/wowsyler-static-site`). Geçmişteki commit biçimi Conventional Commits, açıklama Türkçe (ör. `feat(blog): beş rehber yazısı ekle (TR+EN)`).

## Ajan kuralları

- **Commit/push yalnızca kullanıcı açıkça isterse** yapılır. Kullanıcı istemeden bağımlılık kurma, deploy tetikleme.
- Sır, parola, token, DSN değeri veya `.env*` içeriği yazma/okuma/commit etme; yalnızca ortam değişkeni **adlarını** an.
- Proje global: ülke/bölge hedeflemesi ekleme; yeni içerikte varsayılan dil İngilizce, TR karşılığı her zaman birlikte.
- `AGENTS.md` ile birlikte oku. Not: `AGENTS.md` iletişim rotasının "Resend" kullandığını söyler; güncel kod önce mail gateway'i kullanır (yukarıya bak).
- README'deki "static site" ifadesine rağmen çıktı `standalone` Node sunucusudur (statik export değil); `/api/contact` runtime'da çalışır.
- Değişiklikten sonra `npm run lint`, ardından gerekirse `npm test` / `npm run build` ile doğrula (yalnızca kullanıcı bu çalıştırmaları engellemediyse).
