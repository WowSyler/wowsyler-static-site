import * as Sentry from "@sentry/nextjs";

// GlitchTip (Sentry uyumlu) hata takibi.
// Bu site statik/standalone bir Next.js sitesi olduğundan yalnızca
// tarayıcı tarafı (client-side) hata takibi anlamlıdır; sunucu ve
// edge init dosyaları bilinçli olarak eklenmemiştir.
//
// DSN, build zamanında NEXT_PUBLIC_SENTRY_DSN olarak enjekte edilir
// (bkz. Dockerfile ve README). Değer boş bırakılırsa Sentry hiç
// başlatılmaz; böylece DSN tanımlanmamış ortamlarda (ör. yerel
// geliştirme) hata gönderilmez.
const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;

// v10'un `sendDefaultPii: false` iken elediği başlık/sorgu anahtarı parçaları.
const PII_KEYS = ["forwarded", "-ip", "remote-", "via", "-user"];

if (dsn) {
  Sentry.init({
    dsn,
    // Ortam etiketi sabittir: bu site için ayrı bir staging ortamı yok.
    environment: "production",
    // Yalnızca hata takibi hedefleniyor; performans izleme (tracing)
    // ve session replay bilinçli olarak kapalı tutuluyor.
    tracesSampleRate: 0,
    // Kişisel veri toplamayı kapat. Sentry 11'de `sendDefaultPii` yoktur ve
    // yazılmayan her alan varsayılan olarak AÇIKTIR; bu yüzden tüm alanlar
    // (v10'daki `sendDefaultPii: false` karşılıklarıyla) açıkça yazılır.
    dataCollection: {
      userInfo: false,
      cookies: false,
      httpHeaders: { request: { deny: PII_KEYS }, response: false },
      httpBodies: [],
      urlQueryParams: { deny: PII_KEYS },
      graphQL: { document: false, variables: false },
      genAI: { inputs: false, outputs: false },
      mcp: { inputs: false, outputs: false },
      databaseQueryData: false,
      queues: false,
      stackFrameVariables: false,
      frameContextLines: 0,
      // SDK yeni bir alan eklerse derleme dursun; alan sessizce açılmasın.
    } satisfies Required<NonNullable<Sentry.BrowserOptions["dataCollection"]>>,
    // v10 varsayılanı: hata grupları ve oturum sayımı değişmesin.
    attachStacktrace: false,
  });
}
