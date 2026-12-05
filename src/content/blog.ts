import type { BlogPostKey } from '@/lib/blog';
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
};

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
};
