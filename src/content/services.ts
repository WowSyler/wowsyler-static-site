import type { ServiceKey } from '@/lib/services';
import type { Locale } from '@/lib/site-config';

export type ServiceContent = {
  /** <title> without the brand suffix. */
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  body: string[];
  /** Decision help below the introduction, one topic per heading. */
  sections: Array<{ heading: string; paragraphs: string[] }>;
  deliverables: string[];
  faq: Array<{ q: string; a: string }>;
};

export type ProcessStep = { title: string; text: string };

/** The delivery process is the same for every service, so it is written once per locale. */
export const SERVICE_PROCESS: Record<Locale, ProcessStep[]> = {
  tr: [
    {
      title: 'Keşif',
      text: 'İhtiyacı, kullanıcıları ve mevcut sistemleri dinliyoruz. Hedefi, kısıtları ve başarı ölçütünü birlikte yazıya döküyoruz.',
    },
    {
      title: 'Kapsam ve teklif',
      text: 'İşi teslim edilebilir parçalara bölüyor; kapsamı, takvimi ve bütçeyi içeren yazılı bir teklif sunuyoruz.',
    },
    {
      title: 'Geliştirme',
      text: 'Kısa döngülerle ilerliyoruz. Her döngünün sonunda çalışan sürümü görüyor, geri bildiriminizle bir sonrakini planlıyoruz.',
    },
    {
      title: 'Yayın, bakım ve destek',
      text: 'Ürünü canlı ortama alıyor, izleme ve yedeklemeyi kuruyoruz. Yayından sonra bakım ve destek sözleşmesiyle arkasında duruyoruz.',
    },
  ],
  en: [
    {
      title: 'Discovery',
      text: 'We listen to the need, the users and the existing systems, then write down the goal, the constraints and the measure of success together.',
    },
    {
      title: 'Scope and proposal',
      text: 'We break the work into deliverable parts and present a written proposal covering scope, timeline and budget.',
    },
    {
      title: 'Development',
      text: 'We work in short cycles. At the end of each cycle you see a working version and your feedback shapes the next one.',
    },
    {
      title: 'Launch, maintenance and support',
      text: 'We take the product to production and set up monitoring and backups. After launch we stand behind it with a maintenance and support agreement.',
    },
  ],
};

export const SERVICE_CONTENT: Record<ServiceKey, Record<Locale, ServiceContent>> = {
  turnkey: {
    tr: {
      metaTitle: 'Anahtar Teslim Yazılım Geliştirme Firması',
      metaDescription:
        'Fikirden canlı ürüne anahtar teslim yazılım geliştirme: analiz, tasarım, geliştirme, test, yayın ve sonrasında bakım ve destek tek ekipten.',
      h1: 'Anahtar Teslim Yazılım Geliştirme',
      lead: 'Projenizi analizden yayına kadar tek ekip olarak üstleniyor, çalışan ürünü teslim ediyor ve sonrasında bakım ve destekle sürdürüyoruz.',
      body: [
        'Anahtar teslim modelde sizden beklenen, ihtiyacı anlatmak ve ara sürümlere geri bildirim vermektir. Analiz, arayüz tasarımı, backend, mobil, altyapı, test ve yayın süreçlerinin tamamını biz yürütürüz; ayrı ayrı ekipleri koordine etmeniz gerekmez.',
        'Bu modeli kendi ürünlerimizde de uyguluyoruz: web platformlarımızı, mobil uygulamalarımızı ve oyunlarımızı aynı süreçle tasarlıyor, geliştiriyor ve yayınlıyoruz. Size teslim ettiğimiz iş, kendi ürünlerimizde kullandığımız mühendislik standartlarını taşır.',
      ],
      sections: [
        {
          heading: 'Anahtar teslim model ne zaman doğru seçim?',
          paragraphs: [
            'Kendi yazılım ekibiniz yoksa, ekibiniz başka işlerle doluysa ya da fikrinizi önce küçük bir ilk sürümle (MVP) sınamak istiyorsanız anahtar teslim model uygundur. Tek muhatabınız, yazılı bir kapsamınız ve parça parça bilinen bir bütçeniz olur.',
            'Ürün yıllarca her gün değişecekse kendi ekibinizi kurmak daha doğru olabilir. Bu durumda da ilk sürümü biz geliştirip kodu, dokümantasyonu ve altyapıyı ekibinize devredebiliriz.',
          ],
        },
        {
          heading: 'Teklifleri karşılaştırırken nelere bakmalı?',
          paragraphs: [
            'Yalnızca toplam fiyata değil, neyin dahil olduğuna bakın: test, canlı ortam kurulumu, dokümantasyon, kaynak kod devri ve yayın sonrası destek yazılı mı? Her parçanın ayrı süresi ve bedeli var mı? Ara sürümleri ne sıklıkla göreceksiniz?',
            'Bu sorulara net yanıt veren bir teklif, daha ucuz ama belirsiz bir tekliften genellikle daha az sürpriz çıkarır.',
          ],
        },
      ],
      deliverables: [
        'Yazılı kapsam, iş planı ve takvim',
        'Arayüz tasarımı ve kullanıcı akışları',
        'Web, mobil ve backend geliştirme',
        'Test, canlı ortam kurulumu ve yayın',
        'Kaynak kod, dokümantasyon ve devir',
        'Yayın sonrası bakım ve destek sözleşmesi',
      ],
      faq: [
        {
          q: 'Anahtar teslim yazılım projesi neleri kapsar?',
          a: 'Analiz, tasarım, geliştirme, test, canlı ortam kurulumu ve yayını kapsar. Proje sonunda çalışan ürünü, kaynak kodu ve dokümantasyonu teslim ederiz.',
        },
        {
          q: 'Kaynak kod kime ait olur?',
          a: 'Sizin için geliştirdiğimiz projede kaynak kodun mülkiyeti ve devri sözleşmede açıkça tanımlanır; proje sonunda kodu ve erişimleri devrederiz.',
        },
        {
          q: 'Proje bittikten sonra destek veriyor musunuz?',
          a: 'Evet. Yayından sonra hata düzeltme, güncelleme, izleme ve yeni geliştirmeleri kapsayan bakım ve destek sözleşmesi sunuyoruz.',
        },
        {
          q: 'Süre ve bütçe nasıl belirlenir?',
          a: 'Keşif görüşmesinin ardından kapsamı parçalara ayırır, her parça için süre ve bütçeyi içeren yazılı bir teklif hazırlarız.',
        },
      ],
    },
    en: {
      metaTitle: 'Turnkey Software Development Services',
      metaDescription:
        'Turnkey software development from idea to live product: analysis, design, development, testing, launch, then maintenance and support from one team.',
      h1: 'Turnkey Software Development',
      lead: 'We take your project from analysis to launch as a single team, deliver a working product, and keep it running with maintenance and support.',
      body: [
        'In a turnkey engagement your part is to describe the need and give feedback on interim versions. We run analysis, interface design, backend, mobile, infrastructure, testing and release end to end, so you do not have to coordinate separate teams.',
        'We use the same model for our own products: we design, build and ship our web platforms, mobile apps and games through the same process. The work we hand over to you carries the engineering standards we use in our own products.',
      ],
      sections: [
        {
          heading: 'When the turnkey model is the right choice',
          paragraphs: [
            'Turnkey development fits when you have no software team, when your team is busy with other work, or when you want to test an idea with a small first release (MVP). You get one point of contact, a written scope and a budget that is known part by part.',
            'If the product will change every day for years, building your own team may be the better choice. In that case we can still develop the first release and hand over the code, documentation and infrastructure to your team.',
          ],
        },
        {
          heading: 'How to compare turnkey software companies',
          paragraphs: [
            'Look at what is included rather than only the total: are testing, production setup, documentation, source code transfer and post-launch support in writing? Does each part have its own duration and price? How often will you see interim versions?',
            'A proposal that answers these questions clearly usually brings fewer surprises than a cheaper but vague one.',
          ],
        },
      ],
      deliverables: [
        'Written scope, work plan and timeline',
        'Interface design and user flows',
        'Web, mobile and backend development',
        'Testing, production setup and launch',
        'Source code, documentation and handover',
        'Post-launch maintenance and support agreement',
      ],
      faq: [
        {
          q: 'What does a turnkey software project include?',
          a: 'It covers analysis, design, development, testing, production setup and launch. At the end of the project we hand over the working product, the source code and the documentation.',
        },
        {
          q: 'Who owns the source code?',
          a: 'For projects we build for you, ownership and transfer of the source code are defined explicitly in the contract, and we hand over the code and access at the end of the project.',
        },
        {
          q: 'Do you provide support after the project ends?',
          a: 'Yes. After launch we offer a maintenance and support agreement that covers bug fixes, updates, monitoring and new development.',
        },
        {
          q: 'How are timeline and budget determined?',
          a: 'After a discovery call we break the scope into parts and prepare a written proposal with the duration and budget of each part.',
        },
      ],
    },
  },
  web: {
    tr: {
      metaTitle: 'Web Uygulaması ve SaaS Geliştirme',
      metaDescription:
        'Next.js, React, .NET ve Go ile hızlı, SEO uyumlu ve ölçeklenebilir web uygulamaları, SaaS platformları, paneller ve API geliştirme.',
      h1: 'Web Uygulama Geliştirme',
      lead: 'Kurumsal siteler, SaaS platformları, yönetim panelleri ve API’ler için hızlı, arama motoru uyumlu ve ölçeklenebilir web uygulamaları geliştiriyoruz.',
      body: [
        'Arayüzde Next.js, React ve TypeScript; servis katmanında .NET, Go ve Node.js kullanıyoruz. Veri katmanını PostgreSQL ve Redis üzerine kuruyor, uzun süren işleri RabbitMQ gibi kuyruk sistemleriyle arka plana alıyoruz.',
        'Çok dilli yapı, sunucu tarafı render, üyelik ve ödeme akışları gibi parçaları kendi web ürünlerimizde geliştirdik. Aynı deneyimi projenize taşıyor, arayüzleri ortak tasarım sistemimiz üzerinde hızla kuruyoruz.',
      ],
      sections: [
        {
          heading: 'SaaS ve MVP geliştirme',
          paragraphs: [
            'SaaS projelerinde kiracı izolasyonu, abonelik, yetkilendirme ve faturalama kararlarını baştan veriyoruz; bunları sonradan eklemek pahalıdır. İlk sürümü ise tek bir temel işi iyi yapacak kadar küçük tutuyor, sonraki adımı gerçek kullanıma göre planlıyoruz.',
          ],
        },
        {
          heading: 'Backend ve API geliştirme',
          paragraphs: [
            'Mobil uygulamanız, web siteniz ve iş ortaklarınız aynı API’yi kullanabilir. API’leri belgelenmiş, sürümlenmiş ve yetki kuralları sunucuda denetlenen servisler olarak kuruyor; muhasebe, ödeme ve CRM gibi mevcut sistemlerinize bağlıyoruz.',
          ],
        },
      ],
      deliverables: [
        'Kurumsal web siteleri ve açılış sayfaları',
        'SaaS platformları ve müşteri portalları',
        'Yönetim panelleri ve raporlama ekranları',
        'REST API ve mikroservis geliştirme',
        'Üyelik, abonelik ve ödeme entegrasyonları',
        'SEO, performans ve erişilebilirlik iyileştirmeleri',
      ],
      faq: [
        {
          q: 'Hangi teknolojilerle web uygulaması geliştiriyorsunuz?',
          a: 'Arayüzde Next.js, React ve TypeScript; backend tarafında .NET, Go ve Node.js; veri katmanında PostgreSQL ve Redis kullanıyoruz. Seçimi projenin ihtiyacına göre yapıyoruz.',
        },
        {
          q: 'Geliştirdiğiniz siteler SEO uyumlu olur mu?',
          a: 'Evet. Sunucu tarafı render, yapısal veri, site haritası, çok dilli sayfa işaretlemeleri ve performans optimizasyonu standart teslimatımızın parçasıdır.',
        },
        {
          q: 'Mevcut web uygulamamızı devralıp geliştirebilir misiniz?',
          a: 'Evet. Önce kodu ve altyapıyı inceler, riskleri raporlarız; ardından bakım ve yeni geliştirme için bir plan öneririz.',
        },
      ],
    },
    en: {
      metaTitle: 'Web Application Development Services',
      metaDescription:
        'Fast, SEO-friendly and scalable web applications, SaaS platforms, dashboards and APIs built with Next.js, React, .NET and Go.',
      h1: 'Web Application Development',
      lead: 'We build fast, search-friendly and scalable web applications for corporate sites, SaaS platforms, admin dashboards and APIs.',
      body: [
        'We use Next.js, React and TypeScript on the interface and .NET, Go and Node.js on the service layer. The data layer sits on PostgreSQL and Redis, and long-running work moves to the background through queue systems such as RabbitMQ.',
        'Multilingual structure, server-side rendering, membership and payment flows are all things we have built in our own web products. We bring the same experience to your project and build interfaces quickly on our shared design system.',
      ],
      sections: [
        {
          heading: 'SaaS and MVP development',
          paragraphs: [
            'In SaaS projects we settle tenant isolation, subscriptions, permissions and billing at the start, because adding them later is expensive. We keep the first release small enough to do one core job well and plan the next step from real usage.',
          ],
        },
        {
          heading: 'Backend and API development',
          paragraphs: [
            'Your mobile app, website and partners can share the same API. We build APIs as documented, versioned services with permission rules enforced on the server, and connect them to existing systems such as accounting, payments and CRM.',
          ],
        },
      ],
      deliverables: [
        'Corporate websites and landing pages',
        'SaaS platforms and customer portals',
        'Admin dashboards and reporting screens',
        'REST API and microservice development',
        'Membership, subscription and payment integrations',
        'SEO, performance and accessibility improvements',
      ],
      faq: [
        {
          q: 'Which technologies do you use for web applications?',
          a: 'Next.js, React and TypeScript on the interface; .NET, Go and Node.js on the backend; PostgreSQL and Redis on the data layer. We choose based on what the project needs.',
        },
        {
          q: 'Are the sites you build SEO-friendly?',
          a: 'Yes. Server-side rendering, structured data, sitemaps, multilingual page annotations and performance optimization are part of our standard delivery.',
        },
        {
          q: 'Can you take over and extend our existing web application?',
          a: 'Yes. We first review the code and infrastructure and report the risks, then propose a plan for maintenance and new development.',
        },
      ],
    },
  },
  mobile: {
    tr: {
      metaTitle: 'Mobil Uygulama Geliştirme Firması',
      metaDescription:
        'React Native ve Expo ile iOS ve Android mobil uygulama geliştirme: tasarım, backend, abonelik, App Store ve Google Play yayın süreçleri.',
      h1: 'Mobil Uygulama Geliştirme',
      lead: 'Mobil uygulama geliştirme firması olarak iOS ve Android uygulamalarını tasarımdan mağaza yayınına kadar geliştiriyor, backend ve abonelik altyapısıyla birlikte teslim ediyoruz.',
      body: [
        'React Native ve Expo ile tek kod tabanından iki platforma çıkıyor, gerektiğinde Swift ve Kotlin ile native modüller yazıyoruz. Çevrimdışı çalışma, bildirimler, derin bağlantılar ve uygulama içi satın alma standart yetkinliklerimizdir.',
        'App Store’da yayında olan Car Parking Trainer ile mağaza inceleme ve sürüm sürecini kendimiz yürüttük. Geliştirme aşamasındaki Fisly ve NovaDermIQ uygulamalarımızda ise kamera, yapay zeka ile görüntü işleme ve abonelik akışları üzerinde çalışıyoruz. Bu deneyimi sizin uygulamanıza taşıyoruz.',
      ],
      sections: [
        {
          heading: 'Mobil uygulama geliştirme firması seçerken',
          paragraphs: [
            'Uygulamanın sizin mağaza hesabınızdan yayınlanacağını, kaynak kodun size devredileceğini ve yayından sonra hata düzeltmenin ne kadar süreceğini yazılı olarak isteyin. Şirketin mağazada yayında olan bir uygulamasını indirip denemek, sunumdan daha çok şey anlatır.',
          ],
        },
        {
          heading: 'Tek kod tabanı mı, native mi?',
          paragraphs: [
            'Çoğu iş uygulaması için React Native yeterlidir: iOS ve Android aynı kodu paylaşır, bakım kolaylaşır. Yoğun grafik, Bluetooth cihazları ya da işletim sisteminin yeni özellikleri işin merkezindeyse o bölümü Swift ve Kotlin ile yazıyoruz. Kararı keşif aşamasında, özellik listenize bakarak birlikte veriyoruz.',
          ],
        },
      ],
      deliverables: [
        'iOS ve Android uygulaması (React Native / Expo)',
        'Uygulama arayüzü ve kullanıcı deneyimi tasarımı',
        'Backend API ve yönetim paneli',
        'Bildirimler, derin bağlantılar ve çevrimdışı senaryolar',
        'Uygulama içi satın alma ve abonelik altyapısı',
        'App Store ve Google Play yayın süreci',
      ],
      faq: [
        {
          q: 'iOS ve Android için ayrı ayrı mı geliştiriyorsunuz?',
          a: 'Çoğu projede React Native ile tek kod tabanından iki platforma çıkıyoruz. Performans veya cihaz özelliği gerektiren yerlerde Swift ve Kotlin ile native modül yazıyoruz.',
        },
        {
          q: 'Uygulamayı mağazalarda siz mi yayınlıyorsunuz?',
          a: 'Evet. Mağaza sayfası, gizlilik ve abonelik koşulları, inceleme süreci ve sürüm yönetimini biz yürütürüz; uygulama sizin geliştirici hesabınızdan yayınlanır.',
        },
        {
          q: 'Mobil uygulamanın backend tarafını da geliştiriyor musunuz?',
          a: 'Evet. API, veritabanı, kimlik doğrulama, bildirim servisleri ve yönetim paneli aynı proje kapsamında geliştirilir.',
        },
      ],
    },
    en: {
      metaTitle: 'Mobile App Development Services',
      metaDescription:
        'iOS and Android mobile app development with React Native and Expo: design, backend, subscriptions, App Store and Google Play release.',
      h1: 'Mobile App Development',
      lead: 'We build mobile apps for iOS and Android from design to store release and deliver them together with the backend and subscription infrastructure.',
      body: [
        'With React Native and Expo we ship to both platforms from a single codebase and write native modules in Swift and Kotlin where needed. Offline support, notifications, deep links and in-app purchases are standard capabilities.',
        'We took Car Parking Trainer, which is live on the App Store, through store review and release ourselves. In Fisly and NovaDermIQ, both in development, we work on camera capture, AI image processing and subscription flows. We bring that experience to your app.',
      ],
      sections: [
        {
          heading: 'Choosing a mobile app development company',
          paragraphs: [
            'Ask for three things in writing: that the app is published from your own store account, that the source code is transferred to you, and how long bug fixes are covered after launch. Downloading an app the company has live in a store tells you more than a presentation.',
          ],
        },
        {
          heading: 'One codebase or native?',
          paragraphs: [
            'React Native is enough for most business apps: iOS and Android share the same code and maintenance is simpler. When heavy graphics, Bluetooth devices or new operating system features are central, we write that part in Swift and Kotlin. We decide together during discovery, based on your feature list.',
          ],
        },
      ],
      deliverables: [
        'iOS and Android app (React Native / Expo)',
        'App interface and user experience design',
        'Backend API and admin panel',
        'Notifications, deep links and offline scenarios',
        'In-app purchase and subscription infrastructure',
        'App Store and Google Play release process',
      ],
      faq: [
        {
          q: 'Do you build separately for iOS and Android?',
          a: 'In most projects we ship to both platforms from a single React Native codebase. Where performance or a device feature requires it, we write native modules in Swift and Kotlin.',
        },
        {
          q: 'Do you publish the app to the stores?',
          a: 'Yes. We handle the store listing, privacy and subscription terms, the review process and release management; the app is published from your developer account.',
        },
        {
          q: 'Do you also build the backend of the mobile app?',
          a: 'Yes. The API, database, authentication, notification services and admin panel are developed within the same project.',
        },
      ],
    },
  },
  ai: {
    tr: {
      metaTitle: 'Yapay Zeka Ajanı ve Otomasyon Çözümleri',
      metaDescription:
        'Yapay zeka ajanları, LLM entegrasyonu, belge ve görüntü işleme ve iş akışı otomasyonu: mevcut sistemlerinize entegre, ölçülebilir çözümler.',
      h1: 'Yapay Zeka ve Otomasyon Çözümleri',
      lead: 'Tekrarlayan işleri yapay zeka ajanları ve otomasyonla hızlandırıyor, dil modellerini mevcut ürün ve süreçlerinize güvenli biçimde entegre ediyoruz.',
      body: [
        'Belge ve fiş okuma, görüntü analizi, içerik üretimi, sınıflandırma ve müşteri iletişimi gibi senaryolarda dil modellerini iş kurallarınızla birlikte çalıştırıyoruz. Maliyeti, doğruluğu ve hata durumlarını baştan tasarlıyoruz.',
        'Kendi ürünlerimizde fiş fotoğrafından tutar ve KDV okuma, cilt analizi ve sosyal medya içeriği üretimi gibi yapay zeka akışları geliştiriyoruz. Hedefimiz demo aşamasında kalmayan, izlenebilir ve sürdürülebilir çözümler kurmak.',
      ],
      sections: [
        {
          heading: 'Yapay zeka ajanı nedir, ne işe yarar?',
          paragraphs: [
            'Yapay zeka ajanı, bir hedefe ulaşmak için dil modelini araçlarla birlikte kullanan yazılımdır: belgeyi okur, sisteminizde kayıt arar, taslak hazırlar ve gerektiğinde insana sorar. Sohbet botundan farkı, yalnızca yanıt vermekle kalmayıp tanımlı adımları yürütmesidir.',
          ],
        },
        {
          heading: 'Küçük bir pilotla başlamak',
          paragraphs: [
            'Önce tek bir işi seçiyor, gerçek örneklerden bir test kümesi hazırlıyor ve doğruluğu ölçüyoruz. Geri alınamayan işlemlerde insan onayını koruyoruz. Sonuç maliyetini karşılıyorsa kapsamı genişletiyor, karşılamıyorsa bunu erken ve ucuza öğreniyorsunuz.',
          ],
        },
      ],
      deliverables: [
        'Yapay zeka ajanları ve asistanlar',
        'LLM entegrasyonu ve istem (prompt) tasarımı',
        'Belge, fiş ve görüntü işleme akışları',
        'İş akışı ve süreç otomasyonu',
        'Mevcut sistemlerle API entegrasyonu',
        'Maliyet, doğruluk ve kullanım izleme',
      ],
      faq: [
        {
          q: 'Yapay zekayı mevcut yazılımımıza entegre edebilir misiniz?',
          a: 'Evet. Mevcut uygulamanıza API üzerinden bağlanan, kendi verinizle çalışan ve yetki kurallarınıza uyan yapay zeka özellikleri geliştiriyoruz.',
        },
        {
          q: 'Verilerimiz model sağlayıcısıyla paylaşılır mı?',
          a: 'Hangi verinin hangi sağlayıcıya gittiğini projenin başında birlikte belirleriz. Gerektiğinde veriyi maskeleme veya kendi altyapınızda çalışan modeller gibi seçenekleri değerlendiririz.',
        },
        {
          q: 'Hangi işler otomasyona uygundur?',
          a: 'Kuralları tanımlanabilen, sık tekrarlanan ve sonucu kontrol edilebilen işler uygundur: veri girişi, belge okuma, raporlama, içerik hazırlama ve bildirim süreçleri gibi.',
        },
      ],
    },
    en: {
      metaTitle: 'AI Agent Development and Automation',
      metaDescription:
        'AI agents, LLM integration, document and image processing, and workflow automation: measurable solutions integrated into your existing systems.',
      h1: 'AI Agents and Automation',
      lead: 'We speed up repetitive work with AI agents and automation, and integrate language models into your existing products and processes safely.',
      body: [
        'In scenarios such as document and receipt reading, image analysis, content generation, classification and customer communication, we run language models together with your business rules. Cost, accuracy and failure cases are designed from the start.',
        'In our own products we build AI flows that read totals and VAT from receipt photos, analyse skin and generate social media content. We aim for solutions that are observable and maintainable rather than demos.',
      ],
      sections: [
        {
          heading: 'What an AI agent does',
          paragraphs: [
            'An AI agent is software that uses a language model together with tools to reach a goal: it reads a document, looks up a record in your system, prepares a draft and asks a person when needed. Unlike a chatbot, it does not only answer; it carries out defined steps.',
          ],
        },
        {
          heading: 'Starting with a small pilot',
          paragraphs: [
            'We pick a single task, prepare a test set from real examples and measure accuracy. Actions that cannot be undone keep a human approval step. If the result justifies its cost we widen the scope; if not, you learn that early and cheaply.',
          ],
        },
      ],
      deliverables: [
        'AI agents and assistants',
        'LLM integration and prompt design',
        'Document, receipt and image processing flows',
        'Workflow and process automation',
        'API integration with existing systems',
        'Cost, accuracy and usage monitoring',
      ],
      faq: [
        {
          q: 'Can you integrate AI into our existing software?',
          a: 'Yes. We build AI features that connect to your existing application through its API, work on your own data and respect your permission rules.',
        },
        {
          q: 'Is our data shared with the model provider?',
          a: 'We decide together at the start of the project which data goes to which provider. Where needed we evaluate options such as masking data or models that run on your own infrastructure.',
        },
        {
          q: 'Which tasks are suitable for automation?',
          a: 'Tasks whose rules can be defined, that repeat often and whose result can be checked: data entry, document reading, reporting, content preparation and notification processes, for example.',
        },
      ],
    },
  },
  game: {
    tr: {
      metaTitle: 'Unity ile Mobil Oyun Geliştirme',
      metaDescription:
        'Unity ile iOS ve Android mobil oyun geliştirme: oynanış, araç fiziği, sunucu taraflı ekonomi, canlı operasyon ve mağaza yayını.',
      h1: 'Mobil Oyun Geliştirme',
      lead: 'Unity ile iOS ve Android için mobil oyunlar geliştiriyor; oynanışı, sunucu altyapısını ve mağaza yayınını tek ekipten yürütüyoruz.',
      body: [
        'Oyunu yalnızca istemci tarafında değil, kullanıcı verisi, ekonomi ve canlı operasyon gereksinimleriyle birlikte ele alıyoruz. İçeriği veri odaklı tasarlayarak yeni bölüm ve öğelerin kod değişikliği olmadan eklenebilmesini sağlıyoruz.',
        'Gerçek park tekniklerini öğreten Car Parking Trainer oyunumuz App Store’da yayında; asenkron PvP içeren Chassis ise geliştirme aşamasında. İkisini de Unity ve C# ile geliştiriyoruz; Chassis ayrıca .NET tabanlı bir sunucu altyapısı üzerinde çalışıyor.',
      ],
      sections: [
        {
          heading: 'Prototipten mağazaya',
          paragraphs: [
            'Önce oyunun temel döngüsünü oynanabilir bir prototiple sınıyoruz; eğlenceli değilse içerik üretmeden değiştiriyoruz. Ardından bölüm, arayüz ve ses içeriğini ekliyor, farklı cihazlarda performansı ölçüyor ve mağaza yayınını hazırlıyoruz.',
          ],
        },
        {
          heading: 'Sunucu gerekir mi?',
          paragraphs: [
            'Tek oyunculu bir oyun sunucusuz çalışabilir; Car Parking Trainer ilerlemeyi yalnızca cihazda saklar. Sıralama, çok oyunculu mod ya da oyun içi ekonomi varsa sonuçların sunucuda doğrulanması gerekir. Bu ayrım bütçeyi belirgin biçimde değiştirir.',
          ],
        },
      ],
      deliverables: [
        'Unity ile iOS ve Android oyun geliştirme',
        'Oynanış mekaniği ve fizik sistemleri',
        'Sunucu taraflı ekonomi ve oyuncu verisi',
        'Veri odaklı içerik ve bölüm tasarımı',
        'Analitik ve canlı operasyon altyapısı',
        'App Store ve Google Play yayın süreci',
      ],
      faq: [
        {
          q: 'Hangi oyun motorunu kullanıyorsunuz?',
          a: 'Mobil oyunlarımızı Unity ve C# ile geliştiriyoruz. Sunucu tarafında .NET, PostgreSQL ve Redis kullanıyoruz.',
        },
        {
          q: 'Yayınlanmış bir oyununuz var mı?',
          a: 'Evet. Car Parking Trainer App Store’da yayında. Chassis adlı araç ve robot auto-battler oyunumuz geliştirme aşamasında.',
        },
        {
          q: 'Oyunlaştırma projeleri de yapıyor musunuz?',
          a: 'Evet. Eğitim, sadakat ve etkileşim amaçlı oyunlaştırılmış deneyimleri uygulamanızın içine veya ayrı bir ürün olarak geliştiriyoruz.',
        },
      ],
    },
    en: {
      metaTitle: 'Mobile Game Development with Unity',
      metaDescription:
        'iOS and Android mobile game development with Unity: gameplay, vehicle physics, server-side economy, live operations and store release.',
      h1: 'Mobile Game Development',
      lead: 'We build mobile games for iOS and Android with Unity and run gameplay, server infrastructure and store release from a single team.',
      body: [
        'We treat a game as more than its client: player data, economy and live operation requirements are part of the design. Content is data-driven, so new levels and items can be added without code changes.',
        'Our game Car Parking Trainer, which teaches real parking techniques, is live on the App Store, and Chassis, which features asynchronous PvP, is in development. Both are built with Unity and C#, and Chassis also runs on a .NET-based server infrastructure.',
      ],
      sections: [
        {
          heading: 'From prototype to store',
          paragraphs: [
            'We first test the core loop with a playable prototype and change it before producing content if it is not fun. We then add levels, interface and sound, measure performance on different devices and prepare the store release.',
          ],
        },
        {
          heading: 'Does the game need a server?',
          paragraphs: [
            'A single-player game can run without one; Car Parking Trainer stores progress only on the device. Leaderboards, multiplayer or an in-game economy require results to be validated on a server. This distinction changes the budget considerably.',
          ],
        },
      ],
      deliverables: [
        'iOS and Android game development with Unity',
        'Gameplay mechanics and physics systems',
        'Server-side economy and player data',
        'Data-driven content and level design',
        'Analytics and live operations infrastructure',
        'App Store and Google Play release process',
      ],
      faq: [
        {
          q: 'Which game engine do you use?',
          a: 'We build our mobile games with Unity and C#. On the server side we use .NET, PostgreSQL and Redis.',
        },
        {
          q: 'Do you have a published game?',
          a: 'Yes. Car Parking Trainer is live on the App Store. Chassis, our vehicle and robot auto-battler, is in development.',
        },
        {
          q: 'Do you also build gamification projects?',
          a: 'Yes. We build gamified experiences for training, loyalty and engagement, either inside your application or as a separate product.',
        },
      ],
    },
  },
  maintenance: {
    tr: {
      metaTitle: 'Yazılım Bakım ve Destek Hizmeti',
      metaDescription:
        'Yazılım bakım ve destek hizmeti: hata düzeltme, güvenlik güncellemeleri, izleme, yedekleme ve yeni geliştirmeler. Mevcut projeleri de devralıyoruz.',
      h1: 'Yazılım Bakım ve Destek',
      lead: 'Canlıdaki yazılımınızı güncel, güvenli ve erişilebilir tutuyoruz. Bizim geliştirdiğimiz projelerin yanında mevcut sistemleri de devralıyoruz.',
      body: [
        'Bakım yalnızca hata düzeltmek değildir. Bağımlılık ve güvenlik güncellemeleri, sunucu ve veritabanı bakımı, izleme, alarm ve yedekleme süreçleri ile küçük geliştirmeler aynı sözleşme kapsamında yürütülür.',
        'Kendi ürünlerimizi Grafana, Prometheus ve Uptime Kuma gibi araçlarla izliyor, taşıyıcı imajlarını düzenli olarak tarayıp güncelliyoruz. Aynı operasyon disiplinini bakımını üstlendiğimiz projelere uyguluyoruz.',
      ],
      sections: [
        {
          heading: 'Mevcut bir projeyi devralma süreci',
          paragraphs: [
            'Kaynak koda, sunuculara ve üçüncü taraf hesaplara erişimi listeleyerek başlıyoruz. Projeyi kendi ortamımızda çalıştırıyor, yedekten geri dönüşü deniyor ve bilinen güvenlik açıklarını tarıyoruz. Sonuç, öncelik sırasıyla yazılmış bir devralma raporudur.',
          ],
        },
        {
          heading: 'Bakım yapılmazsa ne olur?',
          paragraphs: [
            'Yazılım bir süre sorunsuz çalışır, ardından destek süresi biten sürümler, süresi dolan sertifikalar ve değişen mağaza ya da ödeme sağlayıcı kuralları birikir. Yıllarca ertelenen güncellemeyi tek seferde yapmak, düzenli küçük güncellemelerden genellikle daha pahalı ve risklidir.',
          ],
        },
      ],
      deliverables: [
        'Hata düzeltme ve acil müdahale',
        'Bağımlılık ve güvenlik güncellemeleri',
        'İzleme, alarm ve erişilebilirlik takibi',
        'Yedekleme ve geri yükleme testleri',
        'Performans iyileştirmeleri',
        'Aylık kapasiteyle yeni geliştirmeler',
      ],
      faq: [
        {
          q: 'Başka bir ekibin geliştirdiği yazılımın bakımını üstlenir misiniz?',
          a: 'Evet. Önce kodu, altyapıyı ve dokümantasyonu inceleyerek bir devralma raporu hazırlar, riskleri ve öncelikleri belirledikten sonra bakımı başlatırız.',
        },
        {
          q: 'Bakım ve destek sözleşmesi neleri kapsar?',
          a: 'Hata düzeltme, güvenlik ve bağımlılık güncellemeleri, izleme, yedekleme ve belirlenen kapasite içinde küçük geliştirmeleri kapsar. Yanıt süreleri ve kapsam sözleşmede tanımlanır.',
        },
        {
          q: 'Bakım hizmeti nasıl ücretlendirilir?',
          a: 'Genellikle aylık sabit bir kapasite üzerinden çalışırız. Kapasiteyi aşan büyük geliştirmeler ayrı bir kapsam olarak tekliflendirilir.',
        },
      ],
    },
    en: {
      metaTitle: 'Software Maintenance and Support Services',
      metaDescription:
        'Software maintenance and support: bug fixes, security updates, monitoring, backups and new development. We also take over existing projects.',
      h1: 'Software Maintenance and Support',
      lead: 'We keep your live software up to date, secure and available. Besides the projects we build, we also take over existing systems.',
      body: [
        'Maintenance is more than fixing bugs. Dependency and security updates, server and database upkeep, monitoring, alerting and backup processes, and small improvements all run under the same agreement.',
        'We monitor our own products with tools such as Grafana, Prometheus and Uptime Kuma, and scan and update container images regularly. We apply the same operational discipline to the projects we maintain.',
      ],
      sections: [
        {
          heading: 'How we take over an existing project',
          paragraphs: [
            'We start by listing access to the source code, servers and third-party accounts. We run the project in our own environment, test a restore from backup and scan for known vulnerabilities. The result is a takeover report written in order of priority.',
          ],
        },
        {
          heading: 'What happens without maintenance',
          paragraphs: [
            'Software runs fine for a while, then unsupported versions, expiring certificates and changed store or payment provider rules pile up. Doing years of postponed updates at once is usually more expensive and riskier than small regular ones.',
          ],
        },
      ],
      deliverables: [
        'Bug fixes and urgent response',
        'Dependency and security updates',
        'Monitoring, alerting and uptime tracking',
        'Backups and restore tests',
        'Performance improvements',
        'New development within a monthly capacity',
      ],
      faq: [
        {
          q: 'Do you maintain software built by another team?',
          a: 'Yes. We first review the code, infrastructure and documentation and prepare a takeover report, then start maintenance once risks and priorities are agreed.',
        },
        {
          q: 'What does a maintenance and support agreement cover?',
          a: 'Bug fixes, security and dependency updates, monitoring, backups and small improvements within an agreed capacity. Response times and scope are defined in the agreement.',
        },
        {
          q: 'How is maintenance priced?',
          a: 'We usually work on a fixed monthly capacity. Larger development beyond that capacity is proposed as a separate scope.',
        },
      ],
    },
  },
};
