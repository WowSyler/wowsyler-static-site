import { BLOG_POST_KEYS, type BlogPostKey } from '@/lib/blog';
import type { ServiceKey } from '@/lib/services';
import type { Locale } from '@/lib/site-config';

export type BlogSection = { heading: string; paragraphs: string[] };

export type BlogPostContent = {
  title: string;
  description: string;
  intro: string;
  sections: BlogSection[];
};

/** Service page each article funnels readers to. */
export const BLOG_POST_SERVICE: Record<BlogPostKey, ServiceKey> = {
  turnkeyProcess: 'turnkey',
  maintenanceScope: 'maintenance',
  productStudio: 'turnkey',
  softwareCost: 'turnkey',
  dotnetVsNode: 'web',
  ssrVsCsr: 'web',
  saasArchitecture: 'web',
  selfHostedVsCloud: 'maintenance',
};

export function getPostsForService(service: ServiceKey): BlogPostKey[] {
  return BLOG_POST_KEYS.filter((key) => BLOG_POST_SERVICE[key] === service);
}

/** Posts on the same service first, then the ones that follow in the list, so every post gets linked from others. */
export function getRelatedPosts(post: BlogPostKey, limit = 3): BlogPostKey[] {
  const index = BLOG_POST_KEYS.indexOf(post);
  const others = [...BLOG_POST_KEYS.slice(index + 1), ...BLOG_POST_KEYS.slice(0, index)];
  const isSameService = (key: BlogPostKey) => BLOG_POST_SERVICE[key] === BLOG_POST_SERVICE[post];

  return [...others.filter(isSameService), ...others.filter((key) => !isSameService(key))].slice(0, limit);
}

export const BLOG_POSTS: Record<BlogPostKey, Record<Locale, BlogPostContent>> = {
  turnkeyProcess: {
    tr: {
      title: 'Anahtar Teslim Yazılım Projesi Nasıl Yürür?',
      description:
        'Anahtar teslim yazılım projesinin keşiften yayına dört aşaması, her aşamada sizden beklenenler ve teslim sonunda elinizde olması gerekenler.',
      intro:
        'Anahtar teslim model, yazılım ekibi kurmadan çalışan bir ürüne ulaşmanın en kısa yoludur. Ancak iyi sonuç, sürecin baştan net tanımlanmasına bağlıdır. Bu yazıda bir projeyi nasıl yürüttüğümüzü ve her aşamada sizden ne beklediğimizi anlatıyoruz.',
      sections: [
        {
          heading: '1. Keşif: sorunu doğru tanımlamak',
          paragraphs: [
            'İlk görüşmede özellik listesinden önce sorunu konuşuruz: ürünü kim kullanacak, bugün bu iş nasıl yapılıyor, başarıyı hangi ölçüyle değerlendireceksiniz? Mevcut sistemler, entegrasyonlar ve yasal gereksinimler de bu aşamada ortaya çıkar.',
            'Keşfin çıktısı, hedefi ve kısıtları anlatan kısa bir dokümandır. Bu doküman sonraki bütün kararların dayanağı olur.',
          ],
        },
        {
          heading: '2. Kapsam ve teklif: işi parçalara bölmek',
          paragraphs: [
            'Büyük bir işi tek kalemde fiyatlamak iki taraf için de risklidir. Kapsamı teslim edilebilir parçalara ayırır, her parçanın süresini ve bütçesini ayrı ayrı yazarız. Böylece önceliği siz belirleyebilir, ilk sürümü küçük tutup erken yayına çıkabilirsiniz.',
            'Teklifte kaynak kodun mülkiyeti, kullanılacak üçüncü taraf servisler ve yayın sonrası destek koşulları da yer alır.',
          ],
        },
        {
          heading: '3. Geliştirme: kısa döngüler ve çalışan sürümler',
          paragraphs: [
            'Geliştirme boyunca kısa döngülerle ilerleriz. Her döngünün sonunda test ortamında çalışan bir sürüm paylaşırız; siz dener, geri bildirim verirsiniz. Sorunlar haftalar sonra değil, ortaya çıktıkları döngüde görünür olur.',
            'Sizden beklenen, karar verecek bir muhatap belirlemek ve ara sürümlere zamanında dönüş yapmaktır. Projelerin gecikmesinin en yaygın nedeni teknik sorunlar değil, bekleyen kararlardır.',
          ],
        },
        {
          heading: '4. Yayın ve sonrası',
          paragraphs: [
            'Yayın, projenin bittiği değil, ürünün yaşamaya başladığı andır. Canlı ortamı kurar, izleme ve yedeklemeyi devreye alır, kaynak kodu ve erişimleri devrederiz.',
            'Teslim sonunda elinizde çalışan ürün, kaynak kod, kurulum dokümantasyonu ve erişim bilgileri bulunmalıdır. Ardından bakım ve destek sözleşmesiyle güncellemeleri ve yeni ihtiyaçları birlikte yürütürüz.',
          ],
        },
      ],
    },
    en: {
      title: 'How a Turnkey Software Project Runs',
      description:
        'The four stages of a turnkey software project from discovery to launch, what is expected from you at each stage, and what you should hold at handover.',
      intro:
        'The turnkey model is the shortest path to a working product without building a software team. A good outcome, however, depends on defining the process clearly from the start. This article explains how we run a project and what we expect from you at each stage.',
      sections: [
        {
          heading: '1. Discovery: defining the problem correctly',
          paragraphs: [
            'In the first meeting we talk about the problem before the feature list: who will use the product, how is this work done today, and by what measure will you judge success? Existing systems, integrations and legal requirements also surface at this stage.',
            'The output of discovery is a short document describing the goal and the constraints. It becomes the basis for every later decision.',
          ],
        },
        {
          heading: '2. Scope and proposal: breaking the work into parts',
          paragraphs: [
            'Pricing a large piece of work as a single line is risky for both sides. We split the scope into deliverable parts and write down the duration and budget of each. That lets you set priorities, keep the first release small and go live early.',
            'The proposal also covers ownership of the source code, the third-party services to be used and the terms of post-launch support.',
          ],
        },
        {
          heading: '3. Development: short cycles and working versions',
          paragraphs: [
            'During development we move in short cycles. At the end of each cycle we share a version running in a test environment; you try it and give feedback. Problems become visible in the cycle where they arise, not weeks later.',
            'What we need from you is a single decision maker and timely feedback on interim versions. The most common cause of delay in projects is not technical trouble but pending decisions.',
          ],
        },
        {
          heading: '4. Launch and beyond',
          paragraphs: [
            'Launch is not where the project ends but where the product starts to live. We set up production, enable monitoring and backups, and hand over the source code and access.',
            'At handover you should hold the working product, the source code, setup documentation and access credentials. From there, a maintenance and support agreement lets us handle updates and new needs together.',
          ],
        },
      ],
    },
  },
  maintenanceScope: {
    tr: {
      title: 'Yazılım Bakım ve Destek Neleri Kapsar?',
      description:
        'Yazılım bakım ve destek sözleşmesinde olması gereken kalemler: hata düzeltme, güvenlik güncellemeleri, izleme, yedekleme ve geliştirme kapasitesi.',
      intro:
        'Bir yazılım yayına alındığı gün eskimeye başlar: bağımlılıklar güncellenir, güvenlik açıkları duyurulur, kullanıcı sayısı değişir. Bakım ve destek, ürünün bu değişime ayak uydurmasını sağlar. İyi bir sözleşmede bulunması gereken kalemleri sıralıyoruz.',
      sections: [
        {
          heading: 'Hata düzeltme ve müdahale',
          paragraphs: [
            'En bilinen kalem budur, ancak tek başına yeterli değildir. Önemli olan hatanın nasıl bildirileceği, hangi önem derecesine ne kadar sürede dönüleceği ve müdahalenin nasıl raporlanacağının yazılı olmasıdır.',
          ],
        },
        {
          heading: 'Güvenlik ve bağımlılık güncellemeleri',
          paragraphs: [
            'Çerçeveler, kütüphaneler, çalışma zamanı ve taşıyıcı imajları düzenli olarak güncellenmelidir. Güncellenmeyen bir sistem bir süre sorunsuz çalışır, sonra bilinen bir açık üzerinden risk taşımaya başlar.',
            'Biz kendi ürünlerimizde taşıyıcı imajlarını tarıyor ve bulgulara göre taban imajları ile paketleri güncelliyoruz. Aynı rutini bakımını üstlendiğimiz projelerde de uyguluyoruz.',
          ],
        },
        {
          heading: 'İzleme, alarm ve yedekleme',
          paragraphs: [
            'Bir sorunu kullanıcıdan önce fark etmek için erişilebilirlik, hata oranı ve kaynak kullanımı izlenmelidir. Yedeklerin alınması kadar, geri yüklemenin düzenli olarak denenmesi de sözleşmenin parçası olmalıdır.',
          ],
        },
        {
          heading: 'Geliştirme kapasitesi',
          paragraphs: [
            'Canlıdaki bir ürün için küçük istekler hiç bitmez: yeni bir rapor, değişen bir kural, eklenen bir alan. Aylık sabit bir geliştirme kapasitesi, bu işlerin her seferinde ayrı teklif beklemeden yapılmasını sağlar.',
          ],
        },
        {
          heading: 'Başka ekipten devralma',
          paragraphs: [
            'Bakımı üstlenmeden önce kodu, altyapıyı ve dokümantasyonu inceleyip bir devralma raporu hazırlarız. Rapor, ilk aylarda nelere öncelik verileceğini ve hangi risklerin kabul edildiğini açıkça gösterir.',
          ],
        },
      ],
    },
    en: {
      title: 'What Software Maintenance and Support Covers',
      description:
        'What a software maintenance and support agreement should include: bug fixes, security updates, monitoring, backups and development capacity.',
      intro:
        'Software starts ageing the day it goes live: dependencies are updated, vulnerabilities are disclosed, usage changes. Maintenance and support keep the product in step with that change. Here are the items a good agreement should contain.',
      sections: [
        {
          heading: 'Bug fixes and response',
          paragraphs: [
            'This is the best-known item, but it is not enough on its own. What matters is having it in writing: how a bug is reported, how quickly each severity level is answered, and how the response is reported back.',
          ],
        },
        {
          heading: 'Security and dependency updates',
          paragraphs: [
            'Frameworks, libraries, runtimes and container images need regular updates. A system that is not updated runs fine for a while and then starts carrying risk through a known vulnerability.',
            'In our own products we scan container images and update base images and packages according to the findings. We apply the same routine to the projects we maintain.',
          ],
        },
        {
          heading: 'Monitoring, alerting and backups',
          paragraphs: [
            'To notice a problem before users do, availability, error rate and resource usage must be monitored. Testing restores regularly should be part of the agreement just as much as taking backups.',
          ],
        },
        {
          heading: 'Development capacity',
          paragraphs: [
            'Small requests never stop for a live product: a new report, a changed rule, an added field. A fixed monthly development capacity lets this work happen without waiting for a separate proposal each time.',
          ],
        },
        {
          heading: 'Taking over from another team',
          paragraphs: [
            'Before taking on maintenance we review the code, infrastructure and documentation and prepare a takeover report. It states clearly what will be prioritised in the first months and which risks are accepted.',
          ],
        },
      ],
    },
  },
  productStudio: {
    tr: {
      title: 'Neden Kendi Ürünlerimizi Geliştiriyoruz?',
      description:
        'WowSyler olarak kendi web, mobil ve oyun ürünlerimizi geliştirmenin müşteri projelerine kattıkları: yayın deneyimi, ortak altyapı ve gerçek kullanıcı sorumluluğu.',
      intro:
        'WowSyler yalnızca müşteri projesi yapan bir ekip değil; kendi web platformlarını, mobil uygulamalarını ve oyunlarını geliştiren bir ürün stüdyosu. Bu tercih, sizin için yaptığımız işin kalitesini doğrudan etkiliyor.',
      sections: [
        {
          heading: 'Teslim etmek ile yayında tutmak aynı şey değil',
          paragraphs: [
            'Bir projeyi teslim eden ekip, çoğu zaman yayından sonra olanları görmez. Kendi ürünlerimizde mağaza incelemelerini, abonelik iptallerini, gece gelen alarmları ve kullanıcı geri bildirimlerini bizzat karşılıyoruz.',
            'Bu deneyim, müşteri projelerinde verdiğimiz kararları değiştiriyor: izlemeyi baştan kuruyor, gizlilik ve abonelik metinlerini erken hazırlıyor, hata durumlarını tasarımın parçası olarak ele alıyoruz.',
          ],
        },
        {
          heading: 'Farklı alanlarda gerçek ürünler',
          paragraphs: [
            'Fisly fiş fotoğrafından tutar, tarih ve KDV okuyup gider takibi yapıyor. NovaDermIQ yapay zeka ile cilt analizi sunuyor. Car Parking Trainer gerçek park tekniklerini öğreten bir Unity oyunu. TextManipulator ise tekrarlanan metin işlemlerini iş akışlarına dönüştüren bir web aracı.',
            'Her biri farklı bir teknik sorunu çözmemizi gerektirdi: görüntü işleme, araç fiziği, kuyruk tabanlı arka plan işleri, çok dilli yapı ve uygulama içi satın alma.',
          ],
        },
        {
          heading: 'Ortak altyapı, daha hızlı teslimat',
          paragraphs: [
            'Ürünlerimizin arayüzlerini web ve React Native bileşenlerini içeren ortak bir tasarım sistemi üzerine kuruyoruz. Kimlik doğrulama, ödeme, bildirim ve dağıtım gibi tekrarlayan konular için denenmiş çözümlerimiz var.',
            'Yeni bir projeye başlarken bu birikimi kullanıyoruz; zamanı tekerleği yeniden icat etmeye değil, sizin ürününüzü farklı kılan kısma harcıyoruz.',
          ],
        },
      ],
    },
    en: {
      title: 'Why We Build Our Own Products',
      description:
        'What building our own web, mobile and game products adds to client projects at WowSyler: release experience, shared infrastructure and real user responsibility.',
      intro:
        'WowSyler is not only a team that delivers client projects; it is a product studio that builds its own web platforms, mobile apps and games. That choice directly affects the quality of the work we do for you.',
      sections: [
        {
          heading: 'Delivering is not the same as keeping something live',
          paragraphs: [
            'A team that hands over a project often never sees what happens after launch. With our own products we face store reviews, subscription cancellations, night-time alerts and user feedback ourselves.',
            'That experience changes the decisions we make in client projects: we set up monitoring from the start, prepare privacy and subscription texts early, and treat failure cases as part of the design.',
          ],
        },
        {
          heading: 'Real products in different domains',
          paragraphs: [
            'Fisly reads the total, date and VAT from a receipt photo and tracks expenses. NovaDermIQ offers AI-powered skin analysis. Car Parking Trainer is a Unity game that teaches real parking techniques. TextManipulator is a web tool that turns repetitive text operations into workflows.',
            'Each required us to solve a different technical problem: image processing, vehicle physics, queue-based background jobs, multilingual structure and in-app purchases.',
          ],
        },
        {
          heading: 'Shared infrastructure, faster delivery',
          paragraphs: [
            'We build the interfaces of our products on a shared design system that includes web and React Native components. For recurring concerns such as authentication, payments, notifications and deployment we have proven solutions.',
            'When we start a new project we draw on this foundation and spend the time on what makes your product different rather than on reinventing the wheel.',
          ],
        },
      ],
    },
  },
  softwareCost: {
    tr: {
      title: 'Özel Yazılım Geliştirme Maliyeti Ne Kadar?',
      description:
        'Özel yazılım maliyetini belirleyen etkenler, fiyatlandırma modelleri, tekliflerde gözden kaçan kalemler ve bütçeyi kontrol altında tutmanın yolları.',
      intro:
        'Özel yazılım için tek bir liste fiyatı yoktur; çünkü fiyatı ürünün kendisi değil, kapsamı belirler. Aynı fikir, ilk sürümde neyin yer aldığına göre birkaç haftalık ya da aylarca süren bir işe dönüşebilir. Bu yazıda maliyeti neyin oluşturduğunu ve bir teklifi nasıl okumanız gerektiğini anlatıyoruz.',
      sections: [
        {
          heading: 'Maliyeti belirleyen beş etken',
          paragraphs: [
            'Birincisi kapsamdır: ekran sayısı değil, iş kurallarının sayısı ve karmaşıklığı. İkincisi platformdur; yalnızca web ile web, iOS ve Android’in birlikte geliştirilmesi arasında belirgin bir fark vardır. Üçüncüsü entegrasyonlardır: ödeme, muhasebe, kargo ya da mevcut kurumsal sistemlerle konuşan her bağlantı ayrı bir iş kalemidir.',
            'Dördüncüsü tasarım düzeyidir; hazır bir bileşen kütüphanesiyle ilerlemek ile markaya özel bir arayüz tasarlamak aynı emek değildir. Beşincisi ise işlevsel olmayan gereksinimlerdir: beklenen kullanıcı yükü, güvenlik, kişisel veri mevzuatına uyum, yedekleme ve kesintisizlik hedefleri.',
          ],
        },
        {
          heading: 'Fiyatlandırma modelleri: sabit fiyat mı, zaman ve malzeme mi?',
          paragraphs: [
            'Sabit fiyat, kapsam net ve değişmeyecekse iyi çalışır; bütçeyi baştan bilirsiniz, ancak her değişiklik yeni bir pazarlık demektir. Zaman ve malzeme modelinde harcanan emek kadar ödersiniz; esnektir, fakat toplam tutarı denetlemek sizin sorumluluğunuzdadır.',
            'Bizim tercih ettiğimiz yol ikisinin ortasıdır: işi teslim edilebilir parçalara böler, her parçayı ayrı ayrı sabit fiyatlarız. Böylece hem her adımın bedelini önceden bilirsiniz hem de bir sonraki parçanın kapsamını öğrendiklerinize göre değiştirebilirsiniz.',
          ],
        },
        {
          heading: 'Tekliflerde gözden kaçan kalemler',
          paragraphs: [
            'Geliştirme bedeli toplam maliyetin yalnızca bir kısmıdır. Sunucu ve alan adı, üçüncü taraf servis abonelikleri, uygulama mağazası hesapları, e-posta ve SMS gönderim ücretleri yayından sonra da devam eder. Yazılım yayınlandığı gün bitmez; güvenlik güncellemeleri, izleme ve küçük iyileştirmeler için bakım bütçesi ayırmak gerekir.',
            'İki teklifi karşılaştırırken yalnızca toplam rakama değil, neyin dahil olduğuna bakın: test, canlı ortam kurulumu, dokümantasyon, kaynak kod mülkiyeti ve yayın sonrası destek süresi teklifte yazıyor mu?',
          ],
        },
        {
          heading: 'Bütçeyi kontrol altında tutmanın yolları',
          paragraphs: [
            'En etkili yöntem ilk sürümü küçük tutmaktır. Ürünün tek bir temel işi iyi yapan bir sürümünü yayınlayın, gerçek kullanıcıların davranışını görün, sonraki yatırımı bu veriye göre yapın. Olsa iyi olur listesindeki özelliklerin önemli bir kısmı çoğu zaman hiç gerekmez.',
            'Kimlik doğrulama, ödeme ve bildirim gibi çözülmüş problemler için hazır servisleri kullanmak da maliyeti düşürür. Sağlıklı bir rakam almak için bize hedefinizi, kullanıcılarınızı ve olmazsa olmaz üç özelliği yazmanız yeterlidir; parçalara bölünmüş bir teklifle döneriz.',
          ],
        },
      ],
    },
    en: {
      title: 'How Much Does Custom Software Development Cost?',
      description:
        'What drives the cost of custom software, the common pricing models, the items proposals tend to leave out, and how to keep the budget under control.',
      intro:
        'Custom software has no list price, because the price is set by the scope rather than by the product idea. The same idea can be a few weeks of work or many months, depending on what goes into the first release. This article explains what makes up the cost and how to read a proposal.',
      sections: [
        {
          heading: 'Five factors that drive the cost',
          paragraphs: [
            'The first is scope: not the number of screens, but the number and complexity of business rules. The second is platform; building for the web only is clearly different from building web, iOS and Android together. The third is integrations: every connection to a payment provider, an accounting system, a carrier or an existing enterprise system is a line item of its own.',
            'The fourth is the level of design; working from an existing component library is not the same effort as designing a brand-specific interface. The fifth is non-functional requirements: expected load, security, compliance with data protection law, backups and availability targets.',
          ],
        },
        {
          heading: 'Pricing models: fixed price or time and materials?',
          paragraphs: [
            'A fixed price works well when the scope is clear and will not change; you know the budget up front, but every change becomes a new negotiation. With time and materials you pay for the effort spent; it is flexible, but keeping the total in check is your responsibility.',
            'We prefer a middle path: we split the work into deliverable parts and give each part its own fixed price. You know the cost of every step in advance, and you can still reshape the next part based on what you have learned.',
          ],
        },
        {
          heading: 'Items proposals tend to leave out',
          paragraphs: [
            'The development fee is only part of the total cost. Hosting and domains, third-party service subscriptions, app store accounts, and email and SMS delivery fees continue after launch. Software is not finished on launch day; security updates, monitoring and small improvements need a maintenance budget.',
            'When comparing two proposals, look beyond the total and check what is included: are testing, production setup, documentation, ownership of the source code and the length of post-launch support written down?',
          ],
        },
        {
          heading: 'Ways to keep the budget under control',
          paragraphs: [
            'The most effective method is keeping the first release small. Ship a version that does one core job well, watch how real users behave, and base the next investment on that evidence. A large share of nice-to-have features often turns out not to be needed at all.',
            'Using existing services for solved problems such as authentication, payments and notifications also lowers the cost. To get a sound figure, tell us your goal, your users and the three features you cannot do without; we will come back with a proposal split into parts.',
          ],
        },
      ],
    },
  },
  dotnetVsNode: {
    tr: {
      title: '.NET mi Node.js mi? Backend Geliştirme İçin Karşılaştırma',
      description:
        '.NET ve Node.js’in backend geliştirmede performans, tip güvenliği, ekosistem ve ekip açısından karşılaştırması; hangi projede hangisinin daha uygun olduğu.',
      intro:
        'İki platform da olgun, hızlı ve geniş topluluklara sahip; kötü bir seçim yok. Fark, projenin türünde ve ekibin alışkanlıklarında ortaya çıkar. Kendi ürünlerimizde ikisini de kullanıyoruz, bu yüzden karşılaştırmayı kâğıt üzerindeki özelliklere değil, günlük geliştirme deneyimine dayandırıyoruz.',
      sections: [
        {
          heading: 'Çalışma modeli ve performans',
          paragraphs: [
            'Node.js, JavaScript kodunu tek bir olay döngüsünde çalıştırır. Veritabanı sorgusu ya da dış servis çağrısı gibi beklemeli işlerin çoğunlukta olduğu API’lerde bu model çok verimlidir. İşlemciyi uzun süre meşgul eden hesaplamalar ise döngüyü tıkar; bu tür işleri worker thread’lere ya da ayrı servislere taşımak gerekir.',
            '.NET çok iş parçacıklıdır ve async/await ile aynı beklemeli işleri verimli biçimde yürütür; yoğun hesaplama gerektiren işleri de aynı süreç içinde rahatça karşılar. Çoğu iş uygulamasında darboğaz zaten veritabanıdır; ikisi de yeterince hızlıdır ve seçimi tek başına performans belirlememelidir.',
          ],
        },
        {
          heading: 'Tip güvenliği ve büyük kod tabanları',
          paragraphs: [
            'C# derleme zamanında denetlenen, çalışma zamanında da geçerli bir tip sistemine sahiptir. TypeScript, Node.js’e güçlü bir tip denetimi kazandırır; ancak tipler derleme sırasında silinir, bu yüzden dışarıdan gelen veriyi ayrıca doğrulamak gerekir.',
            '.NET, bağımlılık enjeksiyonu, yapılandırma, kimlik doğrulama ve Entity Framework Core gibi parçaları tek bir çatı altında sunar; büyük ekiplerde herkesin aynı düzende yazmasını kolaylaştırır. Node.js tarafında bu düzeni NestJS gibi çatılar sağlar; daha fazla seçenek vardır, dolayısıyla ekipçe verilmesi gereken karar da daha fazladır.',
          ],
        },
        {
          heading: 'Ekosistem ve ekip',
          paragraphs: [
            'Node.js’in en büyük avantajı, ön yüz ile arka ucun aynı dili paylaşmasıdır. Next.js ya da React Native ile çalışan bir ekip, tipleri ve doğrulama kurallarını iki tarafta ortak kullanabilir. npm ekosistemi çok geniştir; buna karşılık bağımlılık sayısı hızla artar ve güncel tutmak disiplin ister.',
            '.NET’in standart kütüphanesi geniştir, uzun süreli destek sürümleri öngörülebilirdir ve kurumsal entegrasyonlarda köklü bir geçmişi vardır. Ekibiniz bugün hangi dili iyi biliyorsa, o dilde yazılmış bir sistemin bakımı da o kadar ucuz olur; bu, çoğu teknik farktan daha ağır basar.',
          ],
        },
        {
          heading: 'Hangisini ne zaman seçiyoruz?',
          paragraphs: [
            'Karmaşık iş kuralları, çok kiracılı yapılar, zamanlanmış arka plan işleri ve uzun ömürlü kurumsal sistemler için çoğunlukla .NET’i seçiyoruz; Greetside, Closetkin ve Fisly’nin arka uçları bu şekilde çalışıyor.',
            'Tarayıcı otomasyonu, gerçek zamanlı akışlar ve ön yüzle sıkı bağlı API’ler için Node.js öne çıkıyor; InspectRelease’in arka ucu NestJS ile yazıldı. Tek bir üründe ikisini birlikte kullanmak da mümkündür: önemli olan, her servisin sınırını net çizmektir.',
          ],
        },
      ],
    },
    en: {
      title: '.NET vs Node.js for Backend Development',
      description:
        'A comparison of .NET and Node.js for backend development across performance, type safety, ecosystem and team fit, and which one suits which kind of project.',
      intro:
        'Both platforms are mature, fast and backed by large communities; there is no bad choice. The difference shows up in the kind of project and the habits of the team. We use both in our own products, so this comparison rests on day-to-day development experience rather than on feature lists.',
      sections: [
        {
          heading: 'Execution model and performance',
          paragraphs: [
            'Node.js runs JavaScript on a single event loop. For APIs dominated by waiting, such as database queries and calls to external services, this model is very efficient. Long CPU-bound computations block the loop, so that work has to move to worker threads or separate services.',
            '.NET is multi-threaded and handles the same waiting work efficiently with async/await; it also absorbs CPU-heavy work comfortably inside the same process. In most business applications the bottleneck is the database anyway; both are fast enough, and performance alone should not decide the choice.',
          ],
        },
        {
          heading: 'Type safety and large codebases',
          paragraphs: [
            'C# has a type system that is checked at compile time and still present at runtime. TypeScript gives Node.js strong type checking, but the types are erased during compilation, so data coming from outside has to be validated separately.',
            '.NET ships dependency injection, configuration, authentication and Entity Framework Core under one roof, which makes it easier for a large team to write in the same shape. On the Node.js side, frameworks such as NestJS provide that structure; there are more options, and therefore more decisions the team has to make.',
          ],
        },
        {
          heading: 'Ecosystem and team',
          paragraphs: [
            'The biggest advantage of Node.js is that the frontend and the backend share a language. A team working with Next.js or React Native can share types and validation rules across both sides. The npm ecosystem is vast; in exchange, the number of dependencies grows quickly and keeping them current takes discipline.',
            '.NET has a broad standard library, predictable long-term support releases and a long history in enterprise integration. Whatever language your team knows well today is the one that will be cheapest to maintain, and that usually outweighs most technical differences.',
          ],
        },
        {
          heading: 'Which one we choose, and when',
          paragraphs: [
            'For complex business rules, multi-tenant systems, scheduled background jobs and long-lived enterprise systems we mostly choose .NET; the backends of Greetside, Closetkin and Fisly run this way.',
            'For browser automation, real-time flows and APIs tightly coupled to the frontend, Node.js comes forward; the InspectRelease backend is written with NestJS. Using both in one product is also possible: what matters is drawing a clear boundary around each service.',
          ],
        },
      ],
    },
  },
  ssrVsCsr: {
    tr: {
      title: 'Next.js’te SSR mi CSR mi? SEO Açısından Karşılaştırma',
      description:
        'Next.js’te sunucu tarafı render, statik üretim ve istemci tarafı render’ın SEO’ya etkisi; hangi sayfada hangi yöntemin kullanılması gerektiği.',
      intro:
        'Bir sayfanın arama motorunda görünmesi için önce taranması, sonra içeriğinin okunması gerekir. İçeriğin HTML’e sunucuda mı yoksa tarayıcıda mı yazıldığı bu iki adımı doğrudan etkiler. Next.js her sayfa için ayrı bir render yöntemi seçmenize izin verir; doğru seçim sayfanın amacına bağlıdır.',
      sections: [
        {
          heading: 'Render yöntemleri kısaca',
          paragraphs: [
            'İstemci tarafı render’da (CSR) sunucu neredeyse boş bir HTML gönderir, içerik JavaScript çalıştıktan sonra tarayıcıda oluşur. Sunucu tarafı render’da (SSR) HTML her istekte sunucuda üretilir. Statik üretimde (SSG) HTML derleme sırasında bir kez üretilir ve her ziyaretçiye aynı dosya sunulur; ISR ise bu dosyayı belirli aralıklarla yeniler.',
            'Next.js App Router’da bileşenler varsayılan olarak sunucuda çalışır. Etkileşim gereken yerlerde istemci bileşenleri kullanılır; bunlar da ilk yüklemede sunucuda HTML’e dönüştürülür, tarayıcıda yalnızca etkileşim kazanır.',
          ],
        },
        {
          heading: 'Arama motorları JavaScript’i nasıl işler?',
          paragraphs: [
            'Google, JavaScript ile oluşturulan içeriği işleyebilir; ancak bunu iki aşamada yapar. Önce gelen HTML’i okur, JavaScript’in çalıştırıldığı render aşamasını ise kaynak durumuna göre sonraya bırakabilir. Yani yalnızca tarayıcıda oluşan içerik dizine daha geç girebilir.',
            'Diğer tarayıcıların JavaScript desteği daha sınırlıdır. Sosyal medya önizlemeleri ve yapay zekâ asistanlarının tarayıcılarının birçoğu JavaScript çalıştırmaz; yalnızca ilk HTML’i görür. Başlık, açıklama, canonical ve yapılandırılmış veri bu ilk HTML’de yoksa onlar için de yoktur.',
          ],
        },
        {
          heading: 'Performans ve Core Web Vitals',
          paragraphs: [
            'Sunucuda ya da derleme sırasında üretilen HTML, içeriğin ekrana daha erken gelmesini sağlar; bu, en büyük içerik öğesinin boyanma süresini (LCP) iyileştirir. CSR’de tarayıcı önce JavaScript’i indirir, çalıştırır, ardından veriyi ister; içerik bu zincirin sonunda görünür.',
            'SSR de bedelsiz değildir: her istekte sunucuda iş yapılır, yavaş bir veri kaynağı ilk baytın gelişini geciktirir. Bu yüzden içerik sık değişmiyorsa statik üretim hem en hızlı hem en ucuz seçenektir.',
          ],
        },
        {
          heading: 'Hangi sayfada hangi yöntem?',
          paragraphs: [
            'Tanıtım sayfaları, blog yazıları ve dokümantasyon için statik üretim; ürün listeleri ve sık güncellenen içerik için ISR ya da SSR; oturum açmış kullanıcıya özel paneller için CSR uygundur. Giriş arkasındaki bir sayfanın dizine girmesi zaten beklenmez.',
            'Bu sitenin kendisi de bu ilkeyle çalışır: bütün sayfalar derleme sırasında statik HTML olarak üretilir; yalnızca iletişim formu sunucuda çalışır. Bir projede SEO hedefi varsa render stratejisini tasarımın en başında, sayfa sayfa belirliyoruz.',
          ],
        },
      ],
    },
    en: {
      title: 'Next.js SSR vs CSR for SEO',
      description:
        'How server-side rendering, static generation and client-side rendering in Next.js affect SEO, and which method to use for which kind of page.',
      intro:
        'For a page to appear in search, it first has to be crawled and then its content has to be read. Whether that content is written into the HTML on the server or in the browser directly affects both steps. Next.js lets you choose a rendering method per page; the right choice depends on what the page is for.',
      sections: [
        {
          heading: 'The rendering methods in brief',
          paragraphs: [
            'With client-side rendering (CSR) the server sends nearly empty HTML and the content appears in the browser after JavaScript runs. With server-side rendering (SSR) the HTML is produced on the server for every request. With static generation (SSG) the HTML is produced once at build time and the same file is served to every visitor; ISR refreshes that file at set intervals.',
            'In the Next.js App Router, components run on the server by default. Client components are used where interaction is needed; they too are rendered to HTML on the server for the first load and only gain interactivity in the browser.',
          ],
        },
        {
          heading: 'How search engines handle JavaScript',
          paragraphs: [
            'Google can process content produced by JavaScript, but it does so in two stages. It reads the incoming HTML first and may defer the rendering stage, where JavaScript is executed, depending on available resources. Content that only exists in the browser can therefore reach the index later.',
            'Other crawlers have more limited JavaScript support. Social media previews and many crawlers used by AI assistants do not execute JavaScript; they see only the initial HTML. If the title, description, canonical and structured data are not in that HTML, they do not exist for them.',
          ],
        },
        {
          heading: 'Performance and Core Web Vitals',
          paragraphs: [
            'HTML produced on the server or at build time gets content on screen earlier, which improves Largest Contentful Paint (LCP). With CSR the browser first downloads and runs JavaScript, then requests the data; the content appears at the end of that chain.',
            'SSR is not free either: work is done on the server for every request, and a slow data source delays the first byte. That is why static generation is both the fastest and the cheapest option when content does not change often.',
          ],
        },
        {
          heading: 'Which method for which page',
          paragraphs: [
            'Static generation suits marketing pages, blog posts and documentation; ISR or SSR suits product listings and frequently updated content; CSR suits dashboards specific to a signed-in user. A page behind a login is not expected to be indexed anyway.',
            'This site follows the same principle: every page is generated as static HTML at build time, and only the contact form runs on the server. When a project has an SEO goal, we decide the rendering strategy page by page at the very start of the design.',
          ],
        },
      ],
    },
  },
  saasArchitecture: {
    tr: {
      title: 'Ölçeklenebilir SaaS Mimarisi Nasıl Kurulur?',
      description:
        'Ölçeklenebilir bir SaaS ürününün temelleri: kiracı izolasyonu, durumsuz servisler, arka plan işleri, veritabanı ölçekleme ve gözlemlenebilirlik.',
      intro:
        'Ölçeklenebilirlik, ilk günden milyonlarca kullanıcıya hazır olmak demek değildir. Büyüme geldiğinde sistemi baştan yazmadan genişletebilmek demektir. Bunu sağlayan şey karmaşık bir altyapı değil, baştan doğru verilmiş birkaç karardır.',
      sections: [
        {
          heading: 'Kiracı izolasyonu: ilk ve en önemli karar',
          paragraphs: [
            'Bir SaaS ürününde her müşteri bir kiracıdır ve hiçbir kiracı diğerinin verisini görmemelidir. Üç yaygın model vardır: her kiracıya ayrı veritabanı, aynı veritabanında ayrı şema ve ortak tablolarda kiracı kimliği sütunu. İlki en güçlü izolasyonu verir ama işletmesi pahalıdır; sonuncusu en ucuzudur ama hatayı affetmez.',
            'Ortak tablo modelinde izolasyonu yalnızca uygulama koduna bırakmak risklidir; unutulan tek bir filtre veri sızıntısı demektir. Greetside’da bu yüzden PostgreSQL’in satır düzeyi güvenliğini (Row-Level Security) kullanıyoruz: kural veritabanında durur, kod unutsa bile geçerlidir.',
          ],
        },
        {
          heading: 'Durumsuz servisler ve arka plan işleri',
          paragraphs: [
            'Yatay ölçekleme, aynı servisten birden fazla kopya çalıştırabilmek demektir. Bunun koşulu servisin durumsuz olmasıdır: oturum, önbellek ve yüklenen dosyalar sunucunun belleğinde ya da diskinde değil; Redis, veritabanı ve nesne depolama gibi ortak katmanlarda tutulur.',
            'E-posta gönderimi, rapor üretimi ve dış servis çağrıları gibi yavaş işler istek sırasında değil, bir kuyruk üzerinden arka planda yürütülür. Kullanıcı hemen yanıt alır, iş başarısız olursa yeniden denenir. Yeniden denemenin güvenli olması için bu işlerin idempotent, yani iki kez çalışsa da aynı sonucu verecek biçimde yazılması gerekir.',
          ],
        },
        {
          heading: 'Veritabanını ölçeklemek',
          paragraphs: [
            'Çoğu SaaS ürününde ilk darboğaz veritabanıdır ve çoğu zaman çözüm daha büyük bir sunucu değil, doğru indekstir. Sırasıyla yavaş sorguları ölçmek, indeksleri düzeltmek, bağlantı havuzu kullanmak, sık okunan veriyi önbelleğe almak ve okuma yükünü kopyalara dağıtmak uzun süre yeterli olur.',
            'Veriyi birden fazla veritabanına bölmek (sharding) güçlü ama pahalı bir adımdır; gerçekten gerekmeden atılmamalıdır. Aynı şey mikroservisler için de geçerlidir: modülleri net ayrılmış tek bir uygulama, küçük bir ekibin çok daha hızlı ilerlemesini sağlar ve gerektiğinde parçalara ayrılabilir.',
          ],
        },
        {
          heading: 'Gözlemlenebilirlik, limitler ve faturalama',
          paragraphs: [
            'Ölçemediğiniz sistemi ölçekleyemezsiniz. Metrikler, loglar ve izler ilk günden toplanmalı; sorun hangi kiracıda, hangi istekte, hangi sorguda çıktı sorusu dakikalar içinde yanıtlanabilmelidir.',
            'Çok kiracılı bir sistemde tek bir müşterinin aşırı kullanımı herkesi yavaşlatabilir; kiracı bazında hız sınırı ve kota bunu önler. Plan limitlerini ve abonelik durumunu da mimarinin parçası olarak baştan tasarlamak, sonradan eklemekten çok daha kolaydır.',
          ],
        },
      ],
    },
    en: {
      title: 'How to Build a Scalable SaaS Architecture',
      description:
        'The foundations of a scalable SaaS product: tenant isolation, stateless services, background jobs, database scaling and observability.',
      intro:
        'Scalability does not mean being ready for millions of users on day one. It means being able to extend the system when growth arrives without rewriting it. What makes that possible is not complex infrastructure but a handful of decisions made correctly at the start.',
      sections: [
        {
          heading: 'Tenant isolation: the first and most important decision',
          paragraphs: [
            'In a SaaS product every customer is a tenant, and no tenant may see another tenant’s data. There are three common models: a separate database per tenant, a separate schema in a shared database, and shared tables with a tenant identifier column. The first gives the strongest isolation but is costly to operate; the last is the cheapest but unforgiving of mistakes.',
            'In the shared-table model, leaving isolation to application code alone is risky; a single forgotten filter is a data leak. That is why Greetside uses PostgreSQL Row-Level Security: the rule lives in the database and holds even if the code forgets.',
          ],
        },
        {
          heading: 'Stateless services and background jobs',
          paragraphs: [
            'Horizontal scaling means being able to run more than one copy of the same service. The condition is that the service is stateless: sessions, caches and uploaded files live not in the server’s memory or disk but in shared layers such as Redis, the database and object storage.',
            'Slow work such as sending email, generating reports and calling external services runs in the background through a queue rather than during the request. The user gets an immediate response, and a failed job is retried. For retries to be safe, these jobs must be idempotent, meaning that running twice yields the same result.',
          ],
        },
        {
          heading: 'Scaling the database',
          paragraphs: [
            'In most SaaS products the first bottleneck is the database, and the fix is usually the right index rather than a bigger server. Measuring slow queries, fixing indexes, using connection pooling, caching frequently read data and spreading read load across replicas, in that order, goes a long way.',
            'Splitting data across several databases (sharding) is a powerful but expensive step and should not be taken before it is truly needed. The same holds for microservices: a single application with clearly separated modules lets a small team move much faster, and it can be split apart when the need arises.',
          ],
        },
        {
          heading: 'Observability, limits and billing',
          paragraphs: [
            'You cannot scale a system you cannot measure. Metrics, logs and traces should be collected from day one, so that the question of which tenant, which request and which query caused a problem can be answered in minutes.',
            'In a multi-tenant system, one customer’s heavy usage can slow everyone down; per-tenant rate limits and quotas prevent that. Designing plan limits and subscription state as part of the architecture from the start is far easier than adding them later.',
          ],
        },
      ],
    },
  },
  selfHostedVsCloud: {
    tr: {
      title: 'Self-Hosted mi Bulut mu? Altyapı Seçimi Rehberi',
      description:
        'Kendi sunucunuzda barındırma ile yönetilen bulut hizmetleri arasındaki farklar: maliyet, operasyon yükü, veri kontrolü ve hangi durumda hangisinin doğru olduğu.',
      intro:
        'Altyapı kararı çoğu zaman teknik bir tercih gibi görünür, oysa asıl soru şudur: sunucuyu kim işletecek ve bunun bedelini parayla mı, zamanla mı ödeyeceksiniz? İki yaklaşım da doğru olabilir; yanlış olan, kararı alışkanlıkla vermektir.',
      sections: [
        {
          heading: 'İki yaklaşım arasındaki fark',
          paragraphs: [
            'Self-hosted modelde bir sanal ya da fiziksel sunucu kiralar; veritabanını, uygulamaları ve yedeklemeyi kendiniz kurup işletirsiniz. Yönetilen bulut hizmetlerinde ise veritabanı, kuyruk, depolama ve dağıtım gibi parçaları sağlayıcı işletir, siz yalnızca kullanırsınız.',
            'Arada geniş bir alan vardır. Kendi sunucunuzda açık kaynak bir dağıtım paneli çalıştırıp ön tarafa bir CDN koymak, ya da uygulamayı kendi sunucunuzda tutup yalnızca veritabanını yönetilen hizmetten almak da mümkündür.',
          ],
        },
        {
          heading: 'Maliyet: fatura mı, emek mi?',
          paragraphs: [
            'Öngörülebilir ve sürekli bir yükte kiralık sunucu, aynı kapasitenin yönetilen bulut karşılığına göre çoğunlukla belirgin biçimde ucuzdur ve faturası sabittir. Yönetilen hizmetlerde kullandıkça ödersiniz; küçük başlarken ucuzdur, ancak trafik ve veri çıkışı arttıkça fatura hızla büyüyebilir.',
            'Buna karşılık self-hosted modelin görünmeyen maliyeti emektir: işletim sistemi güncellemeleri, yedeklerin alınması ve geri yüklemenin denenmesi, izleme, sertifikalar ve gece yarısı çıkan arızalar. Bu işi yapacak biri yoksa ucuz sunucu pahalıya mal olur.',
          ],
        },
        {
          heading: 'Kontrol, veri konumu ve bağımlılık',
          paragraphs: [
            'Kendi sunucunuzda verinin nerede durduğunu ve kimin eriştiğini siz belirlersiniz; KVKK ve GDPR gibi düzenlemelerde veri konumunu açıkça gösterebilmek önemli bir avantajdır. Standart araçlarla kurulan bir sistemi başka bir sağlayıcıya taşımak da görece kolaydır.',
            'Yönetilen hizmetler hız kazandırır ama sağlayıcıya özgü servisleri kullandıkça taşınma zorlaşır. Öte yandan çok bölgeli yedeklilik, otomatik ölçekleme ve hazır uyumluluk sertifikaları gibi özellikleri kendi başınıza kurmak ciddi bir yatırımdır.',
          ],
        },
        {
          heading: 'Hangi durumda hangisi?',
          paragraphs: [
            'Yük öngörülebilirse, bütçe sınırlıysa ve altyapıyı işletecek bir ekip ya da bakım sözleşmesi varsa self-hosted mantıklıdır. Trafik ani dalgalanıyorsa, dünyanın farklı bölgelerine yakın olmak gerekiyorsa ya da operasyonu üstlenecek kimse yoksa yönetilen bulut daha güvenli seçimdir.',
            'Biz kendi ürünlerimizi ve bu siteyi kendi sunucularımızda, Coolify ile konteyner olarak dağıtıyor, önüne Cloudflare koyuyoruz; medya dosyaları için ise nesne depolama kullanıyoruz. Müşteri projelerinde altyapıyı ihtiyaca göre seçiyor, hangi modeli seçersek seçelim izleme, yedekleme ve güncellemeleri bakım kapsamında üstleniyoruz.',
          ],
        },
      ],
    },
    en: {
      title: 'Self-Hosted vs Cloud Infrastructure',
      description:
        'The differences between hosting on your own servers and using managed cloud services: cost, operational load, control over data, and when each is the right choice.',
      intro:
        'An infrastructure decision often looks like a technical preference, but the real question is this: who will run the server, and will you pay for that in money or in time? Either approach can be right; what is wrong is deciding out of habit.',
      sections: [
        {
          heading: 'The difference between the two approaches',
          paragraphs: [
            'In the self-hosted model you rent a virtual or physical server and set up and run the database, the applications and the backups yourself. With managed cloud services the provider runs pieces such as the database, queue, storage and deployment, and you simply use them.',
            'There is a wide middle ground. You can run an open-source deployment panel on your own server and put a CDN in front of it, or keep the application on your own server and take only the database as a managed service.',
          ],
        },
        {
          heading: 'Cost: the invoice or the effort?',
          paragraphs: [
            'For a predictable, steady load, a rented server is usually clearly cheaper than the managed cloud equivalent of the same capacity, and its invoice is fixed. With managed services you pay as you go; it is cheap when starting small, but the bill can grow quickly as traffic and data egress increase.',
            'The hidden cost of self-hosting, on the other hand, is effort: operating system updates, taking backups and testing restores, monitoring, certificates and failures in the middle of the night. If nobody is there to do that work, a cheap server becomes expensive.',
          ],
        },
        {
          heading: 'Control, data location and lock-in',
          paragraphs: [
            'On your own server you decide where the data lives and who can reach it; under regulations such as GDPR and the Turkish data protection law, being able to show data location clearly is a real advantage. A system built with standard tools is also relatively easy to move to another provider.',
            'Managed services buy speed, but the more provider-specific services you use, the harder it is to move. At the same time, building multi-region redundancy, automatic scaling and ready-made compliance certifications on your own is a serious investment.',
          ],
        },
        {
          heading: 'Which one, and when',
          paragraphs: [
            'Self-hosting makes sense when the load is predictable, the budget is limited and there is a team or a maintenance agreement to run the infrastructure. Managed cloud is the safer choice when traffic spikes suddenly, when you need to be close to several regions of the world, or when nobody can take on operations.',
            'We deploy our own products and this site as containers on our own servers with Coolify and put Cloudflare in front; for media files we use object storage. In client projects we choose the infrastructure according to the need, and whichever model we choose, we take on monitoring, backups and updates as part of maintenance.',
          ],
        },
      ],
    },
  },
};
