import type { ProjectKey } from '@/lib/projects';
import type { Locale } from '@/lib/site-config';

export type ProductPoint = { title: string; text: string };

export type ProductContent = {
  features: ProductPoint[];
  useCases: ProductPoint[];
  faq: Array<{ q: string; a: string }>;
  /** Limits or disclaimers the reader must see next to the feature list. */
  note?: string;
};

export type ProductScreenshot = {
  src: Record<Locale, string>;
  width: number;
  height: number;
  alt: Record<Locale, string>;
};

/**
 * Written from each product's own marketing copy, store listing or live site.
 * Keep it to what the product does today; products that are not released say so in their FAQ.
 */
export const PRODUCT_CONTENT: Record<ProjectKey, Record<Locale, ProductContent>> = {
  textManipulator: {
    en: {
      features: [
        { title: '70 text tools', text: 'Counters, sorting, formatting, replacement, comparison, removal, parsing, generation, conversion and extraction tools, grouped by category and searchable from any page.' },
        { title: 'Flow Builder', text: 'Line up steps such as extracting emails, removing duplicates and sorting. Each step works on the output of the previous one, and the result updates as you edit.' },
        { title: 'Regex Builder', text: 'Build a regular expression, test it on your own text, see every match and group, and copy the pattern as code for several programming languages.' },
        { title: 'JSON Compare', text: 'Paste two JSON documents and see which keys and values were added, removed or changed.' },
        { title: 'Runs in the browser', text: 'Text is processed on your device. When you save a flow, only its name, description, steps and options are stored, never the text.' },
        { title: 'File input', text: 'Open .txt, .csv, .json, .xml, .html and .docx files directly in the Flow Builder.' },
      ],
      useCases: [
        { title: 'Cleaning an email list', text: 'Extract addresses from pasted notes, remove duplicates and sort them in a single flow.' },
        { title: 'Preparing data for code', text: 'Convert CSV to JSON, normalise whitespace or change letter case before pasting into a project.' },
        { title: 'Reviewing configuration changes', text: 'Compare two JSON files to find the setting that differs between environments.' },
      ],
      faq: [
        { q: 'Is TextManipulator free?', a: 'Yes. Every tool is free to use without an account. You only need an account to save a flow.' },
        { q: 'Is my text sent to a server?', a: 'No. The text tools, the Regex Builder and JSON Compare run in your browser, so your text stays on your device.' },
        { q: 'Which languages are supported?', a: 'The site is available in English, Turkish, German, French, Spanish, Russian, Chinese and Hindi.' },
      ],
    },
    tr: {
      features: [
        { title: '70 metin aracı', text: 'Sayma, sıralama, biçimlendirme, değiştirme, karşılaştırma, silme, ayrıştırma, üretme, dönüştürme ve çıkarma araçları; kategorilere ayrılmış ve her sayfadan aranabilir.' },
        { title: 'Akış Oluşturucu', text: 'E-posta çıkarma, tekrarları silme ve sıralama gibi adımları art arda dizin. Her adım bir öncekinin çıktısı üzerinde çalışır, sonuç siz düzenledikçe güncellenir.' },
        { title: 'Regex Oluşturucu', text: 'Düzenli ifadeyi kurun, kendi metninizde deneyin, eşleşmeleri ve grupları görün; deseni birden fazla programlama dili için kod olarak kopyalayın.' },
        { title: 'JSON Karşılaştırma', text: 'İki JSON belgesini yapıştırın; eklenen, silinen ve değişen anahtar ile değerleri görün.' },
        { title: 'Tarayıcıda çalışır', text: 'Metin cihazınızda işlenir. Bir akışı kaydettiğinizde yalnızca adı, açıklaması, adımları ve seçenekleri saklanır; metniniz saklanmaz.' },
        { title: 'Dosyadan okuma', text: '.txt, .csv, .json, .xml, .html ve .docx dosyalarını doğrudan Akış Oluşturucu’da açın.' },
      ],
      useCases: [
        { title: 'E-posta listesi temizleme', text: 'Yapıştırdığınız notlardan adresleri çıkarın, tekrarları silin ve sıralayın; hepsi tek akışta.' },
        { title: 'Koda veri hazırlama', text: 'Projeye yapıştırmadan önce CSV’yi JSON’a çevirin, boşlukları düzeltin veya harf biçimini değiştirin.' },
        { title: 'Yapılandırma farkını bulma', text: 'İki JSON dosyasını karşılaştırıp ortamlar arasında farklı olan ayarı bulun.' },
      ],
      faq: [
        { q: 'TextManipulator ücretsiz mi?', a: 'Evet. Tüm araçlar hesap açmadan ücretsiz kullanılır. Hesap yalnızca bir akışı kaydetmek için gerekir.' },
        { q: 'Metnim sunucuya gönderiliyor mu?', a: 'Hayır. Metin araçları, Regex Oluşturucu ve JSON Karşılaştırma tarayıcınızda çalışır; metniniz cihazınızda kalır.' },
        { q: 'Hangi diller destekleniyor?', a: 'Site İngilizce, Türkçe, Almanca, Fransızca, İspanyolca, Rusça, Çince ve Hintçe kullanılabilir.' },
      ],
    },
  },
  airdropBot: {
    en: {
      features: [
        { title: 'Three execution modes', text: 'Browser Mode asks for your approval in MetaMask, Runner Mode executes through a Docker runner on your own machine, and Cloud Mode uses a hosted runner.' },
        { title: 'Scheduled jobs', text: 'Swap, bridge, claim, transfer or call a contract once or on a repeating schedule, with amounts and times that can vary within a range you set.' },
        { title: '49 preset EVM networks', text: 'Ethereum, Base, Arbitrum, Optimism, Polygon, Linea, Scroll and others are ready to use; custom networks and contracts can be added on higher plans.' },
        { title: 'Multiple wallets', text: 'Manage wallets, balances and jobs from one dashboard. Runner wallets can each use a proxy that you provide.' },
        { title: 'Full history and alerts', text: 'See the status, transaction hash and gas cost of every run, and get notified when a job fails or needs approval.' },
        { title: 'Account security', text: 'Two-factor authentication is available on every account, and Browser Mode never receives your private key.' },
      ],
      useCases: [
        { title: 'Repeating on-chain tasks', text: 'Schedule a daily claim or check-in instead of signing in to do it by hand.' },
        { title: 'Working across networks', text: 'Follow activity on several EVM networks from one place.' },
        { title: 'Calling your own contracts', text: 'Add a contract address and ABI, choose the function and run it on a schedule.' },
      ],
      faq: [
        { q: 'Does it guarantee an airdrop?', a: 'No. Every project sets its own eligibility and sybil rules, automated use can lead to disqualification, and no tool can promise a reward. Check each project’s terms and your local regulations.' },
        { q: 'Where are private keys kept?', a: 'In Browser Mode they stay in MetaMask. In Runner and Cloud Mode the key is encrypted in your browser before upload and stored encrypted, but the platform is technically able to decrypt it. Use Browser Mode for wallets only you should control.' },
        { q: 'Is AirdropBotPro available now?', a: 'It is in development and not yet open to the public.' },
      ],
      note: 'AirdropBotPro is an automation tool. It is not investment advice, and on-chain transactions cannot be reversed.',
    },
    tr: {
      features: [
        { title: 'Üç çalışma modu', text: 'Browser Mode işlemi MetaMask’ta onayınıza sunar, Runner Mode kendi makinenizdeki Docker runner ile çalıştırır, Cloud Mode ise barındırılan bir runner kullanır.' },
        { title: 'Zamanlanmış işler', text: 'Swap, bridge, claim, transfer veya kontrat çağrısını bir kez ya da düzenli aralıklarla çalıştırın; tutar ve saat belirlediğiniz aralıkta değişebilir.' },
        { title: '49 hazır EVM ağı', text: 'Ethereum, Base, Arbitrum, Optimism, Polygon, Linea, Scroll ve diğerleri hazır gelir; üst planlarda özel ağ ve kontrat eklenebilir.' },
        { title: 'Çoklu cüzdan', text: 'Cüzdanları, bakiyeleri ve işleri tek panelden yönetin. Runner cüzdanlarının her biri sizin sağladığınız bir proxy kullanabilir.' },
        { title: 'Ayrıntılı geçmiş ve bildirim', text: 'Her çalışmanın durumunu, işlem hash’ini ve gas ücretini görün; iş başarısız olduğunda veya onay gerektiğinde bildirim alın.' },
        { title: 'Hesap güvenliği', text: 'İki adımlı doğrulama her hesapta kullanılabilir; Browser Mode özel anahtarınızı hiç almaz.' },
      ],
      useCases: [
        { title: 'Tekrarlayan zincir üstü işler', text: 'Günlük claim veya check-in işlemini elle yapmak yerine zamanlayın.' },
        { title: 'Birden fazla ağda çalışma', text: 'Farklı EVM ağlarındaki hareketleri tek yerden izleyin.' },
        { title: 'Kendi kontratlarınızı çağırma', text: 'Kontrat adresini ve ABI’yi ekleyin, fonksiyonu seçin ve zamanlayarak çalıştırın.' },
      ],
      faq: [
        { q: 'Airdrop kazanmayı garanti eder mi?', a: 'Hayır. Her proje kendi uygunluk ve sybil kurallarını belirler, otomasyon kullanımı elenmeye yol açabilir ve hiçbir araç ödül vaat edemez. Projenin şartlarını ve yerel mevzuatı kontrol edin.' },
        { q: 'Özel anahtarlar nerede tutulur?', a: 'Browser Mode’da MetaMask’ta kalır. Runner ve Cloud Mode’da anahtar yüklenmeden önce tarayıcınızda şifrelenir ve şifreli saklanır; ancak platformun onu çözmesi teknik olarak mümkündür. Yalnızca sizin kontrol etmeniz gereken cüzdanlar için Browser Mode kullanın.' },
        { q: 'AirdropBotPro şu an kullanılabilir mi?', a: 'Geliştirme aşamasındadır ve henüz herkese açık değildir.' },
      ],
      note: 'AirdropBotPro bir otomasyon aracıdır. Yatırım tavsiyesi değildir ve zincir üstü işlemler geri alınamaz.',
    },
  },
  streea: {
    en: {
      features: [
        { title: 'Five kinds of content in one place', text: 'Movies, TV series, books, games and music, together with the actors, directors, authors and musicians behind them.' },
        { title: 'Universes', text: 'Franchise pages connect one story across books, films, series, games and music, so you can follow it in any format.' },
        { title: 'Where to watch, read, play or listen', text: 'Title pages list the streaming services and stores that carry them, and each platform has its own page.' },
        { title: 'Community ratings and comments', text: 'Rate titles on a 0–10 scale, join the discussion and keep a watchlist.' },
        { title: 'Release calendar and popular lists', text: 'See upcoming and recent releases, and what is popular by day, week, month or all time.' },
        { title: 'Articles and news', text: 'Reviews, guides, best-of lists and entertainment news linked to the titles they mention.' },
      ],
      useCases: [
        { title: 'Choosing what to watch tonight', text: 'Filter popular titles by platform and check ratings before you start.' },
        { title: 'Following a series into other formats', text: 'Move from a film to the book it is based on or the game set in the same world.' },
        { title: 'Tracking new releases', text: 'Use the calendar to see what is coming next in the categories you follow.' },
      ],
      faq: [
        { q: 'Which languages does Streea support?', a: 'English, Turkish, German, French, Spanish and Italian.' },
        { q: 'Can I watch films on Streea?', a: 'No. Streea is a discovery platform. It shows information, ratings and the services where a title is available.' },
        { q: 'Is Streea available now?', a: 'It is in development and not yet open to the public.' },
      ],
    },
    tr: {
      features: [
        { title: 'Beş içerik türü bir arada', text: 'Filmler, diziler, kitaplar, oyunlar ve müzik; arkalarındaki oyuncu, yönetmen, yazar ve müzisyenlerle birlikte.' },
        { title: 'Evrenler', text: 'Seri sayfaları aynı hikâyeyi kitap, film, dizi, oyun ve müzik arasında birbirine bağlar; hikâyeyi istediğiniz biçimde takip edersiniz.' },
        { title: 'Nerede izlenir, okunur, oynanır, dinlenir', text: 'İçerik sayfaları yapımın bulunduğu yayın servislerini ve mağazaları listeler; her platformun kendi sayfası vardır.' },
        { title: 'Topluluk puanları ve yorumlar', text: 'İçerikleri 0–10 arasında puanlayın, tartışmaya katılın ve izleme listenizi tutun.' },
        { title: 'Çıkış takvimi ve popüler listeler', text: 'Yaklaşan ve yeni çıkan yapımları; günün, haftanın, ayın ve tüm zamanların popülerlerini görün.' },
        { title: 'Makaleler ve haberler', text: 'İncelemeler, rehberler, en iyiler listeleri ve eğlence haberleri; sözü geçen içeriklere bağlı.' },
      ],
      useCases: [
        { title: 'Bu akşam ne izleyeceğini seçmek', text: 'Popüler yapımları platforma göre süzün ve başlamadan önce puanlara bakın.' },
        { title: 'Bir hikâyeyi başka biçimde sürdürmek', text: 'Filmden uyarlandığı kitaba ya da aynı evrende geçen oyuna geçin.' },
        { title: 'Yeni çıkanları takip etmek', text: 'İlgilendiğiniz kategorilerde sırada ne olduğunu takvimden görün.' },
      ],
      faq: [
        { q: 'Streea hangi dilleri destekliyor?', a: 'İngilizce, Türkçe, Almanca, Fransızca, İspanyolca ve İtalyanca.' },
        { q: 'Streea üzerinden film izlenir mi?', a: 'Hayır. Streea bir keşif platformudur; bilgi, puan ve içeriğin bulunduğu servisleri gösterir.' },
        { q: 'Streea şu an kullanılabilir mi?', a: 'Geliştirme aşamasındadır ve henüz herkese açık değildir.' },
      ],
    },
  },
  randevu: {
    en: {
      features: [
        { title: 'Online booking without double bookings', text: 'Customers see only the slots that are truly free. Conflicts are blocked at database level, and a waitlist notifies customers when a slot opens.' },
        { title: 'Confirmations and reminders', text: 'Booking confirmations and reminders go out by email automatically; SMS reminders are part of the Business plan.' },
        { title: 'A ready website', text: 'Pick one of 10 themes, edit pages with ready blocks and publish on your own subdomain or your own domain.' },
        { title: 'QR menu and service list', text: 'Import a menu from a photo or PDF with AI. The QR code stays the same when the content changes.' },
        { title: 'Customers, campaigns and reviews', text: 'Keep customer history and notes, send campaigns to people who opted in, and collect reviews only from customers who were served.' },
        { title: 'Reports and calendar sync', text: 'Follow occupancy and booking reports, and subscribe to bookings in Google or Apple Calendar.' },
      ],
      useCases: [
        { title: 'Hair and beauty salons', text: 'Plan staff, rooms and cabins together, with free slots calculated from service duration.' },
        { title: 'Clinics and consultants', text: 'Take email-verified appointments, send reminders and keep client notes.' },
        { title: 'Restaurants and cafes', text: 'Offer a digital menu with allergen details and table reservations at one address.' },
      ],
      faq: [
        { q: 'Do customers need an account to book?', a: 'No. They choose a time and verify their email address. They can reschedule or cancel from the link in the confirmation email.' },
        { q: 'Can a business use its own domain?', a: 'Yes, on the Pro and Business plans. Every business also gets a subdomain it can use right away.' },
        { q: 'Is Greetside available now?', a: 'It is in development and not yet open to the public.' },
      ],
    },
    tr: {
      features: [
        { title: 'Çakışmasız online randevu', text: 'Müşteriler yalnızca gerçekten boş saatleri görür. Çakışma veritabanı düzeyinde engellenir; saat açıldığında bekleme listesi müşteriye haber verir.' },
        { title: 'Onay ve hatırlatmalar', text: 'Randevu onayı ve hatırlatmalar e-postayla otomatik gider; SMS hatırlatma Business planında yer alır.' },
        { title: 'Hazır web sitesi', text: '10 temadan birini seçin, sayfaları hazır bloklarla düzenleyin; kendi alt alan adınızda veya kendi alan adınızda yayınlayın.' },
        { title: 'QR menü ve hizmet listesi', text: 'Menüyü fotoğraftan veya PDF’ten yapay zekâ ile aktarın. İçerik değişse de QR kod aynı kalır.' },
        { title: 'Müşteri, kampanya ve değerlendirme', text: 'Müşteri geçmişini ve notları tutun, izin verenlere kampanya gönderin; değerlendirmeyi yalnızca hizmet almış müşterilerden toplayın.' },
        { title: 'Raporlar ve takvim eşitleme', text: 'Doluluk ve randevu raporlarını izleyin; randevulara Google veya Apple Takvim’den abone olun.' },
      ],
      useCases: [
        { title: 'Kuaför ve güzellik salonları', text: 'Personel, oda ve kabinleri birlikte planlayın; boş saatler hizmet süresine göre hesaplanır.' },
        { title: 'Klinikler ve danışmanlar', text: 'E-posta doğrulamalı randevu alın, hatırlatma gönderin ve danışan notlarını tutun.' },
        { title: 'Restoran ve kafeler', text: 'Alerjen bilgili dijital menüyü ve masa rezervasyonunu tek adreste sunun.' },
      ],
      faq: [
        { q: 'Müşterinin randevu için hesap açması gerekir mi?', a: 'Hayır. Saati seçer ve e-posta adresini doğrular. Onay e-postasındaki bağlantıdan erteleyebilir veya iptal edebilir.' },
        { q: 'İşletme kendi alan adını kullanabilir mi?', a: 'Evet, Pro ve Business planlarında. Ayrıca her işletmeye hemen kullanabileceği bir alt alan adı verilir.' },
        { q: 'Greetside şu an kullanılabilir mi?', a: 'Geliştirme aşamasındadır ve henüz herkese açık değildir.' },
      ],
    },
  },
  inspectRelease: {
    en: {
      features: [
        { title: 'Capture in three viewports', text: 'After each deploy, pages are opened in mobile, tablet and desktop sizes and compared with the approved baseline.' },
        { title: 'Root cause, not only pixels', text: 'Each visual change is matched with the DOM node, CSS rule, asset and commit behind it, down to the suspected file and line range.' },
        { title: 'Grouped findings', text: 'Regions that share one cause become a single finding, so a design-token change does not look like fifty failures.' },
        { title: 'AI classification and risk score', text: 'Every region is labelled bug, intended, dynamic, flaky or unknown, and a 0–100 score orders the review queue.' },
        { title: 'Baseline review', text: 'Approve intended changes as the new baseline or reject them, with roles for the people involved.' },
        { title: 'CI integration', text: 'Works with a GitHub App, a GitHub Action, a CLI with meaningful exit codes and webhooks.' },
      ],
      useCases: [
        { title: 'Checking a release', text: 'Find shifted buttons, missing images and overflowing text that functional tests do not notice.' },
        { title: 'Changing a shared component', text: 'See every page a CSS or design-token change affects before users do.' },
        { title: 'Reviewing pull requests', text: 'Give reviewers the visual result and the code that caused it side by side.' },
      ],
      faq: [
        { q: 'How is it different from a screenshot diff tool?', a: 'A screenshot diff shows that something moved. InspectRelease also shows why, by linking the change to the DOM, CSS, assets and the pull-request diff.' },
        { q: 'What is a snapshot?', a: 'One page captured in one viewport. A page checked on mobile, tablet and desktop uses three snapshots.' },
        { q: 'Is InspectRelease available now?', a: 'It is in development and not yet open to the public.' },
      ],
    },
    tr: {
      features: [
        { title: 'Üç ekran boyutunda yakalama', text: 'Her deploy’dan sonra sayfalar mobil, tablet ve masaüstü boyutlarında açılır ve onaylı baseline ile karşılaştırılır.' },
        { title: 'Yalnızca piksel değil, kök neden', text: 'Her görsel değişiklik arkasındaki DOM düğümü, CSS kuralı, dosya ve commit ile eşleştirilir; şüpheli dosya ve satır aralığı gösterilir.' },
        { title: 'Gruplanmış bulgular', text: 'Aynı nedene bağlı bölgeler tek bulguda toplanır; bir tasarım token’ı değişikliği elli ayrı hata gibi görünmez.' },
        { title: 'Yapay zekâ sınıflandırması ve risk skoru', text: 'Her bölge hata, bilinçli, dinamik, kararsız veya bilinmiyor olarak etiketlenir; 0–100 arası skor inceleme sırasını belirler.' },
        { title: 'Baseline incelemesi', text: 'Bilinçli değişiklikleri yeni baseline olarak onaylayın veya reddedin; ekip için roller tanımlıdır.' },
        { title: 'CI entegrasyonu', text: 'GitHub App, GitHub Action, anlamlı çıkış kodları veren CLI ve webhook ile çalışır.' },
      ],
      useCases: [
        { title: 'Yayın kontrolü', text: 'İşlevsel testlerin fark etmediği kaymış düğmeleri, eksik görselleri ve taşan metinleri bulun.' },
        { title: 'Ortak bileşen değişikliği', text: 'Bir CSS veya tasarım token’ı değişikliğinin etkilediği her sayfayı kullanıcılardan önce görün.' },
        { title: 'Pull request incelemesi', text: 'İnceleyene görsel sonucu ve ona neden olan kodu yan yana sunun.' },
      ],
      faq: [
        { q: 'Ekran görüntüsü karşılaştırma aracından farkı nedir?', a: 'Ekran görüntüsü farkı bir şeyin değiştiğini gösterir. InspectRelease değişikliği DOM, CSS, dosyalar ve pull request farkı ile ilişkilendirerek nedenini de gösterir.' },
        { q: 'Snapshot nedir?', a: 'Bir sayfanın tek bir ekran boyutunda yakalanmış hâlidir. Mobil, tablet ve masaüstünde kontrol edilen sayfa üç snapshot kullanır.' },
        { q: 'InspectRelease şu an kullanılabilir mi?', a: 'Geliştirme aşamasındadır ve henüz herkese açık değildir.' },
      ],
    },
  },
  dolap: {
    en: {
      features: [
        { title: 'The whole wardrobe, catalogued', text: 'Add clothing, shoes, bags, eyewear and jewelry with photos, colors, patterns, materials, size, season and care instructions.' },
        { title: 'Laundry and status tracking', text: 'Follow each piece from wardrobe to worn, dirty, in wash, drying and ironing, with bulk changes and a status history.' },
        { title: 'AI stylist', text: 'Describe the occasion and get an outfit built only from clean pieces you own, then refine it in conversation.' },
        { title: 'Family space', text: 'Share one space with roles. Adults can manage items for others, including profiles for children who do not sign in.' },
        { title: 'Planner and trips', text: 'Plan outfits on a calendar, pack items into a trip and return them to the wardrobe afterwards.' },
        { title: 'Statistics and wishlist', text: 'See what you wear most, what sits unused and the cost per wear, and find gaps before you shop.' },
      ],
      useCases: [
        { title: 'Getting a family ready', text: 'Know which clothes are clean, in the wash or waiting to be ironed for everyone at home.' },
        { title: 'Packing for a trip', text: 'Build a packing list from real items and keep track of what is in the suitcase.' },
        { title: 'Buying less and better', text: 'Check what you already own and how often you wear it before buying something similar.' },
      ],
      faq: [
        { q: 'Does the AI stylist suggest clothes I do not own?', a: 'No. Suggestions use only the pieces in your wardrobe and skip anything that is dirty, in the wash or packed.' },
        { q: 'Does it work offline?', a: 'The mobile app is designed to keep the wardrobe available without a connection and to sync changes when you are back online.' },
        { q: 'Is Closetkin available now?', a: 'It is in development for iOS, Android and the web, and not yet open to the public.' },
      ],
    },
    tr: {
      features: [
        { title: 'Tüm gardırop kayıt altında', text: 'Giysi, ayakkabı, çanta, gözlük ve takıları fotoğraf, renk, desen, kumaş, beden, mevsim ve bakım bilgisiyle ekleyin.' },
        { title: 'Çamaşır ve durum takibi', text: 'Her parçayı dolaptan giyildi, kirli, yıkamada, kuruyor ve ütüde durumlarına kadar izleyin; toplu değişiklik yapın, geçmişi görün.' },
        { title: 'Yapay zekâ stilist', text: 'Ortamı anlatın; yalnızca sahip olduğunuz temiz parçalardan kombin alın ve sohbet ederek düzeltin.' },
        { title: 'Aile alanı', text: 'Tek alanı rollerle paylaşın. Yetişkinler, giriş yapmayan çocukların profilleri dâhil başkaları adına parça yönetebilir.' },
        { title: 'Planlayıcı ve seyahat', text: 'Kombinleri takvimde planlayın, parçaları seyahate ekleyin ve dönüşte dolaba geri alın.' },
        { title: 'İstatistik ve istek listesi', text: 'En çok giydiğinizi, hiç giymediğinizi ve giyim başına maliyeti görün; alışverişten önce eksikleri bulun.' },
      ],
      useCases: [
        { title: 'Aileyi güne hazırlamak', text: 'Evdeki herkes için hangi giysinin temiz, yıkamada veya ütü beklediğini bilin.' },
        { title: 'Seyahat için valiz hazırlamak', text: 'Gerçek parçalardan liste oluşturun ve valizde ne olduğunu takip edin.' },
        { title: 'Daha az ve daha doğru almak', text: 'Benzerini almadan önce elinizdekine ve ne sıklıkta giydiğinize bakın.' },
      ],
      faq: [
        { q: 'Stilist bende olmayan giysileri önerir mi?', a: 'Hayır. Öneriler yalnızca gardırobunuzdaki parçaları kullanır; kirli, yıkamada veya valizde olanları atlar.' },
        { q: 'Çevrimdışı çalışır mı?', a: 'Mobil uygulama, gardırobu bağlantı olmadan da kullanılabilir tutacak ve çevrimiçi olunca değişiklikleri eşitleyecek şekilde tasarlandı.' },
        { q: 'Closetkin şu an kullanılabilir mi?', a: 'iOS, Android ve web için geliştirme aşamasındadır; henüz herkese açık değildir.' },
      ],
    },
  },
  giderGelir: {
    en: {
      features: [
        { title: 'Receipt scanning', text: 'Point the camera at a receipt, or import from the gallery or a PDF. Fisly reads the amount, date, vendor, VAT and currency.' },
        { title: 'Income and expenses', text: 'Add entries by hand when there is no receipt, with category suggestions you can always change.' },
        { title: 'Summaries and budgets', text: 'Monthly and quarterly summaries with a category breakdown, and an alert before you go over budget.' },
        { title: 'CSV and PDF export', text: 'Prepare a clean report for your accountant at tax time.' },
        { title: 'Multiple currencies', text: 'The exchange rate is stored when you enter an expense, so past months always show the same total.' },
        { title: 'Offline queue and shared accounts', text: 'Scan without a signal and sync later. Share a family or company account with roles such as view only or accountant.' },
      ],
      useCases: [
        { title: 'Freelancers', text: 'Keep receipts recorded and categorised through the year instead of sorting a box at tax time.' },
        { title: 'Small businesses', text: 'Let the team add expenses to one account and see who added each entry.' },
        { title: 'Families', text: 'Follow shared spending, recurring payments and a monthly budget together.' },
      ],
      faq: [
        { q: 'Is there a free plan?', a: 'The planned free plan includes 10 receipt scans a month, unlimited manual entries, a monthly summary and CSV export.' },
        { q: 'Who can see my receipts?', a: 'Receipt images are stored privately. In a shared account, members see what their role allows. You can export everything or delete your account at any time.' },
        { q: 'Is Fisly available now?', a: 'It is in development for iOS and Android. This page will link to the stores when it is released.' },
      ],
    },
    tr: {
      features: [
        { title: 'Fiş tarama', text: 'Kamerayı fişe doğrultun ya da galeriden veya PDF’ten aktarın. Fisly tutarı, tarihi, satıcıyı, KDV’yi ve para birimini okur.' },
        { title: 'Gelir ve gider kaydı', text: 'Fiş yoksa elle ekleyin; önerilen kategoriyi istediğiniz zaman değiştirin.' },
        { title: 'Özetler ve bütçe', text: 'Kategori kırılımlı aylık ve çeyreklik özetler; bütçeyi aşmadan önce uyarı.' },
        { title: 'CSV ve PDF dışa aktarma', text: 'Vergi zamanı muhasebeciniz için düzenli bir rapor hazırlayın.' },
        { title: 'Çoklu para birimi', text: 'Kur, gideri girdiğiniz anda kaydedilir; geçmiş ayların toplamı hep aynı kalır.' },
        { title: 'Çevrimdışı kuyruk ve ortak hesap', text: 'Bağlantı yokken tarayın, sonra eşitleyin. Aile veya şirket hesabını yalnızca görüntüleme ya da muhasebeci gibi rollerle paylaşın.' },
      ],
      useCases: [
        { title: 'Serbest çalışanlar', text: 'Vergi zamanı kutu karıştırmak yerine fişleri yıl boyunca kayıtlı ve kategorili tutun.' },
        { title: 'Küçük işletmeler', text: 'Ekip giderleri tek hesaba eklesin, her kaydı kimin girdiğini görün.' },
        { title: 'Aileler', text: 'Ortak harcamaları, düzenli ödemeleri ve aylık bütçeyi birlikte izleyin.' },
      ],
      faq: [
        { q: 'Ücretsiz plan var mı?', a: 'Planlanan ücretsiz planda ayda 10 fiş tarama, sınırsız elle giriş, aylık özet ve CSV dışa aktarma bulunur.' },
        { q: 'Fişlerimi kim görebilir?', a: 'Fiş görselleri özel olarak saklanır. Ortak hesapta üyeler rollerinin izin verdiğini görür. Verilerinizi dışa aktarabilir veya hesabınızı istediğiniz zaman silebilirsiniz.' },
        { q: 'Fisly şu an kullanılabilir mi?', a: 'iOS ve Android için geliştirme aşamasındadır. Yayınlandığında mağaza bağlantıları bu sayfaya eklenecek.' },
      ],
    },
  },
  glowScan: {
    en: {
      features: [
        { title: 'Skin score from a face photo', text: 'Take a photo with the camera and get an overall skin score from 0 to 10.' },
        { title: 'Detailed measurements', text: 'Moisture, pore size, pigmentation and uneven tone, plus wrinkles, acne, dark circles, oiliness and redness.' },
        { title: 'Care recommendations', text: 'Prioritised suggestions based on your results, with an explanation for each measurement.' },
        { title: 'Progress tracking', text: 'Every analysis is saved. Follow the score on a chart and compare two analyses side by side.' },
        { title: 'Salon mode', text: 'Add clients, run analyses on their behalf, see their full history and use your own salon name and logo.' },
        { title: 'Privacy by consent', text: 'Face images are processed only with explicit consent and stored encrypted. Data and accounts can be deleted from the settings.' },
      ],
      useCases: [
        { title: 'Beauty salons', text: 'Show clients a measurable starting point and how it changes between sessions.' },
        { title: 'Personal care', text: 'Check whether a new routine makes a visible difference over a few weeks.' },
        { title: 'Client follow-up', text: 'Keep the analysis history of each client in one place for the next visit.' },
      ],
      faq: [
        { q: 'Is it a medical device?', a: 'No. NovaDermIQ is for cosmetic and informational purposes only and does not diagnose or treat any condition. Consult a doctor about health concerns.' },
        { q: 'Is a subscription required?', a: 'Signing up is planned to be free; running analyses requires a subscription, with separate plans for individuals and salons.' },
        { q: 'Is NovaDermIQ available now?', a: 'It is in development for iOS and Android. This page will link to the stores when it is released.' },
      ],
      note: 'NovaDermIQ is for cosmetic and informational purposes only. It is not a medical device and does not provide a medical diagnosis.',
    },
    tr: {
      features: [
        { title: 'Yüz fotoğrafından cilt skoru', text: 'Kamerayla fotoğraf çekin ve 0–10 arasında genel cilt skorunuzu görün.' },
        { title: 'Ayrıntılı ölçümler', text: 'Nem, gözenek, pigmentasyon ve ton eşitsizliği; ayrıca kırışıklık, akne, göz altı morluğu, yağlanma ve kızarıklık.' },
        { title: 'Bakım önerileri', text: 'Sonuçlarınıza göre önceliklendirilmiş öneriler ve her ölçüm için açıklama.' },
        { title: 'Gelişim takibi', text: 'Her analiz kaydedilir. Skoru grafikte izleyin ve iki analizi yan yana karşılaştırın.' },
        { title: 'Salon modu', text: 'Müşteri ekleyin, onlar adına analiz yapın, tüm geçmişi görün; kendi salon adınızı ve logonuzu kullanın.' },
        { title: 'Rızaya dayalı gizlilik', text: 'Yüz görselleri yalnızca açık rızayla işlenir ve şifreli saklanır. Veriler ve hesap ayarlardan silinebilir.' },
      ],
      useCases: [
        { title: 'Güzellik salonları', text: 'Müşteriye ölçülebilir bir başlangıç noktası ve seanslar arasındaki değişimi gösterin.' },
        { title: 'Kişisel bakım', text: 'Yeni bir bakım rutininin birkaç haftada görünür fark yaratıp yaratmadığına bakın.' },
        { title: 'Müşteri takibi', text: 'Her müşterinin analiz geçmişini bir sonraki ziyaret için tek yerde tutun.' },
      ],
      faq: [
        { q: 'Tıbbi cihaz mı?', a: 'Hayır. NovaDermIQ yalnızca kozmetik ve bilgilendirme amaçlıdır; hastalık teşhis veya tedavi etmez. Sağlık endişeleriniz için hekime başvurun.' },
        { q: 'Abonelik gerekli mi?', a: 'Kayıt olmanın ücretsiz olması planlanıyor; analiz yapmak için abonelik gerekir. Bireyler ve salonlar için ayrı planlar bulunur.' },
        { q: 'NovaDermIQ şu an kullanılabilir mi?', a: 'iOS ve Android için geliştirme aşamasındadır. Yayınlandığında mağaza bağlantıları bu sayfaya eklenecek.' },
      ],
      note: 'NovaDermIQ yalnızca kozmetik ve bilgilendirme amaçlıdır. Tıbbi cihaz değildir ve tıbbi teşhis koymaz.',
    },
  },
  mealoop: {
    en: {
      features: [
        { title: 'Log a meal with a photo', text: 'Take a photo and get an estimate of the foods, portions, calories, protein and fibre. Adjust the portion and confirm.' },
        { title: 'The day replans itself', text: 'After every meal the remaining meals are recalculated. Eating something else does not break the plan.' },
        { title: 'Three options for the next meal', text: 'A recommended choice, a similar one and something completely different, with at least one to make at home and one to find outside.' },
        { title: 'Your meal pattern', text: 'Choose how many meals and snacks you have and when. Someone who eats twice a day is never offered a third meal.' },
        { title: 'Allergies and dislikes', text: 'Foods you never eat and the allergens you select are filtered out by fixed rules at ingredient level, not left to AI.' },
        { title: 'No penalties', text: 'Extra calories are not taken from the next day. The app stays calm and helps with what comes next.' },
      ],
      useCases: [
        { title: 'Eating out', text: 'Lunch was bigger than planned: see what fits for dinner without doing the maths.' },
        { title: 'Irregular days', text: 'Skip a meal or move it to a later time and the rest of the day adjusts.' },
        { title: 'Tired of calorie tables', text: 'Keep track with a photo and a tap instead of searching long food lists.' },
      ],
      faq: [
        { q: 'Is Mealoop available now?', a: 'Not yet. It is in development for iOS and Android. This page will link to the stores when it is released.' },
        { q: 'How accurate are the calories?', a: 'Values read from a photo are estimates and are labelled that way. You can correct the food and the portion before saving.' },
        { q: 'Is it a medical app?', a: 'No. Mealoop is for general wellness, is intended for adults and does not diagnose or treat any condition. Talk to your doctor if you are pregnant, have a health condition or take regular medication.' },
        { q: 'Will it be free?', a: 'The plan is a 7-day free trial followed by a monthly or annual subscription. Prices will be shown in the stores.' },
        { q: 'Which languages will it support?', a: 'English, German, French, Spanish, Italian, Dutch, Japanese and Turkish are planned for the first release.' },
      ],
      note: 'Mealoop is in development, so features may change before release. It is not a medical device. Always check food labels if you have an allergy.',
    },
    tr: {
      features: [
        { title: 'Fotoğrafla öğün kaydı', text: 'Fotoğrafını çekin; yiyecek, porsiyon, kalori, protein ve lif tahminini görün. Porsiyonu düzeltip onaylayın.' },
        { title: 'Gün kendini yeniden planlar', text: 'Her öğünden sonra kalan öğünler yeniden hesaplanır. Başka bir şey yemek planı bozmaz.' },
        { title: 'Sıradaki öğün için üç seçenek', text: 'Önerilen, benzeri ve bambaşka bir seçenek. En az biri evde hazırlanabilir, en az biri dışarıda bulunabilir.' },
        { title: 'Kendi öğün düzeniniz', text: 'Kaç ana ve ara öğün yediğinizi ve saatlerini siz seçersiniz. Günde iki öğün yiyene üçüncü öğün önerilmez.' },
        { title: 'Alerjiler ve sevilmeyenler', text: 'Hiç yemediğiniz yiyecekler ve seçtiğiniz alerjenler, yapay zekâya bırakılmadan, malzeme düzeyinde kesin kurallarla elenir.' },
        { title: 'Ceza yok', text: 'Fazla kalori ertesi günden düşülmez. Uygulama sakin bir dille sıradaki adıma yardım eder.' },
      ],
      useCases: [
        { title: 'Dışarıda yemek', text: 'Öğle yemeği plandan büyük oldu: hesap yapmadan akşama ne uyduğunu görün.' },
        { title: 'Düzensiz günler', text: 'Öğünü atlayın ya da saatini kaydırın, günün kalanı buna göre ayarlansın.' },
        { title: 'Kalori tablosundan sıkılanlar', text: 'Uzun yiyecek listelerinde aramak yerine bir fotoğraf ve bir dokunuşla takip edin.' },
      ],
      faq: [
        { q: 'Mealoop şu an kullanılabilir mi?', a: 'Henüz değil. iOS ve Android için geliştirme aşamasındadır. Yayınlandığında mağaza bağlantıları bu sayfaya eklenecek.' },
        { q: 'Kalori değerleri ne kadar doğru?', a: 'Fotoğraftan okunan değerler tahmindir ve uygulamada böyle gösterilir. Kaydetmeden önce yiyeceği ve porsiyonu düzeltebilirsiniz.' },
        { q: 'Tıbbi bir uygulama mı?', a: 'Hayır. Mealoop genel sağlıklı yaşam içindir, yetişkinlere yöneliktir; hastalık teşhis veya tedavi etmez. Hamileyseniz, bir sağlık sorununuz varsa veya düzenli ilaç kullanıyorsanız doktorunuza danışın.' },
        { q: 'Ücretsiz mi olacak?', a: '7 günlük ücretsiz deneme, ardından aylık veya yıllık abonelik planlanıyor. Fiyatlar mağazalarda gösterilecek.' },
        { q: 'Hangi dilleri destekleyecek?', a: 'İlk sürüm için İngilizce, Almanca, Fransızca, İspanyolca, İtalyanca, Felemenkçe, Japonca ve Türkçe planlanıyor.' },
      ],
      note: 'Mealoop geliştirme aşamasındadır; özellikler yayına kadar değişebilir. Tıbbi cihaz değildir. Alerjiniz varsa ürün etiketini her zaman kontrol edin.',
    },
  },
  chassis: {
    en: {
      features: [
        { title: 'The build is the game', text: 'Choose a chassis, movement type, weapons and gadgets within a weight limit. The fight then tests your choices.' },
        { title: 'Automatic combat', text: 'Machines move and attack on their own. You use up to two skills and a dodge at the right moment.' },
        { title: 'Short fights', text: 'Most fights last under a minute, with a hard limit of two minutes, and can be played with one hand.' },
        { title: 'Collect and upgrade', text: 'Win parts and coins, upgrade and combine items, and improve the build for the next opponent.' },
        { title: 'Asynchronous PvP', text: 'Fight saved copies of other players’ machines, so nobody has to be online at the same time.' },
        { title: 'Fair results', text: 'The same machines and the same starting conditions always give the same result, and the server verifies rewards.' },
      ],
      useCases: [
        { title: 'Short breaks', text: 'Finish a few fights in a session of three to eight minutes.' },
        { title: 'Players who like to experiment', text: 'Try melee against ranged builds and see why one beats the other.' },
        { title: 'Solo play', text: 'Progress through campaign levels and bosses as well as PvP.' },
      ],
      faq: [
        { q: 'Do I control the vehicle directly?', a: 'No. Movement and attacks are automatic. Your influence is in the build, the timing of skills and the dodge.' },
        { q: 'Which platforms is it planned for?', a: 'iOS and Android, in landscape orientation.' },
        { q: 'Is Chassis available now?', a: 'No. It is a prototype in development, and Chassis is a working title.' },
      ],
    },
    tr: {
      features: [
        { title: 'Asıl oyun build’de', text: 'Ağırlık sınırı içinde şasi, hareket tipi, silah ve ekipman seçin. Dövüş, bu seçimleri sınar.' },
        { title: 'Otomatik dövüş', text: 'Makineler kendi hareket eder ve saldırır. Siz en fazla iki yeteneği ve kaçınmayı doğru anda kullanırsınız.' },
        { title: 'Kısa karşılaşmalar', text: 'Dövüşlerin çoğu bir dakikadan kısa sürer, üst sınır iki dakikadır ve tek elle oynanır.' },
        { title: 'Topla ve yükselt', text: 'Parça ve para kazanın, eşyaları yükseltip birleştirin ve build’i bir sonraki rakibe hazırlayın.' },
        { title: 'Asenkron PvP', text: 'Diğer oyuncuların kayıtlı makineleriyle dövüşün; kimsenin aynı anda çevrimiçi olması gerekmez.' },
        { title: 'Adil sonuç', text: 'Aynı makineler ve aynı başlangıç koşulları her zaman aynı sonucu verir; ödülleri sunucu doğrular.' },
      ],
      useCases: [
        { title: 'Kısa molalar', text: 'Üç ila sekiz dakikalık bir oturumda birkaç dövüş bitirin.' },
        { title: 'Denemeyi seven oyuncular', text: 'Yakın dövüş build’ini menzilli olana karşı deneyin ve neden kazandığını görün.' },
        { title: 'Tek kişilik oyun', text: 'PvP’nin yanında bölümler ve boss’larla ilerleyin.' },
      ],
      faq: [
        { q: 'Aracı doğrudan ben mi kontrol ediyorum?', a: 'Hayır. Hareket ve saldırı otomatiktir. Etkiniz build’de, yetenek zamanlamasında ve kaçınmadadır.' },
        { q: 'Hangi platformlar planlanıyor?', a: 'iOS ve Android, yatay ekranda.' },
        { q: 'Chassis şu an oynanabilir mi?', a: 'Hayır. Geliştirme aşamasında bir prototiptir ve Chassis çalışma adıdır.' },
      ],
    },
  },
  carParking: {
    en: {
      features: [
        { title: 'Real parking techniques', text: 'Practise bay, perpendicular, angled and parallel parking, reversing into a space and judging your turning radius.' },
        { title: '50 levels in 5 chapters', text: 'Start in a wide, empty car park and move on to crowded lots, street parking and a logistics depot.' },
        { title: '4 vehicles', text: 'A sedan, an SUV, a delivery van and an articulated truck whose trailer swings the other way when reversing.' },
        { title: 'Cameras that help you learn', text: 'A top-down view for the geometry, a chase camera for driving and a rear camera for reversing.' },
        { title: 'Clear feedback', text: 'Guide lines show your path, and each attempt ends with what went wrong, such as “Front right wheel over the line”.' },
        { title: 'Controls that fit you', text: 'Steering wheel, buttons, joystick or tilt, a one-handed portrait mode and a left-handed layout.' },
      ],
      useCases: [
        { title: 'Learner drivers', text: 'Understand how the steering angle changes the path before trying it in a real car.' },
        { title: 'Nervous parkers', text: 'Repeat one manoeuvre calmly as many times as you need.' },
        { title: 'Curious truck drivers', text: 'Learn why a trailer turns the opposite way in reverse.' },
      ],
      faq: [
        { q: 'Is Car Parking Trainer free?', a: 'Yes. The 50 levels are free, there are no ads and we collect no data. From version 1.2, an optional one-time purchase, the Master Pack, adds extra content. No account is needed; Game Center is optional.' },
        { q: 'Does a collision end the level?', a: 'No. It costs points, but you can correct the position and continue. Position, angle, collisions and time give 1–3 stars.' },
        { q: 'Where can I download it?', a: 'It is available on the App Store for iPhone and iPad with iOS 15 or later, in seven languages including English and Turkish.' },
      ],
    },
    tr: {
      features: [
        { title: 'Gerçek park teknikleri', text: 'Cep, dikey, açılı ve paralel parkı, geri geri park etmeyi ve dönüş yarıçapını ölçmeyi çalışın.' },
        { title: '5 bölümde 50 seviye', text: 'Geniş ve boş bir otoparktan başlayıp kalabalık alanlara, sokak parkına ve lojistik deposuna ilerleyin.' },
        { title: '4 araç', text: 'Sedan, SUV, teslimat vanı ve geri giderken dorsesi ters yöne dönen mafsallı TIR.' },
        { title: 'Öğreten kameralar', text: 'Geometri için kuşbakışı, sürüş için takip, geri gidiş için arka kamera.' },
        { title: 'Net geri bildirim', text: 'Kılavuz çizgiler gideceğiniz yolu gösterir; her deneme sonunda neyin yanlış gittiği söylenir.' },
        { title: 'Size uyan kontroller', text: 'Direksiyon, düğme, joystick veya eğme; tek elle dikey mod ve solak düzeni.' },
      ],
      useCases: [
        { title: 'Sürücü adayları', text: 'Direksiyon açısının yolu nasıl değiştirdiğini gerçek araçtan önce kavrayın.' },
        { title: 'Park ederken gerilenler', text: 'Tek bir manevrayı ihtiyaç duyduğunuz kadar sakince tekrarlayın.' },
        { title: 'TIR merak edenler', text: 'Dorsenin geri giderken neden ters yöne döndüğünü öğrenin.' },
      ],
      faq: [
        { q: 'Car Parking Trainer ücretsiz mi?', a: 'Evet. 50 seviye ücretsizdir, reklam yoktur ve veri toplamayız. 1.2 sürümünden itibaren isteğe bağlı, tek seferlik Usta Paketi ek içerik sunar. Hesap gerekmez; Game Center isteğe bağlıdır.' },
        { q: 'Çarpınca seviye biter mi?', a: 'Hayır. Puan kaybedersiniz ama konumu düzeltip devam edebilirsiniz. Pozisyon, açı, çarpma ve süre 1–3 yıldız verir.' },
        { q: 'Nereden indirebilirim?', a: 'App Store’da, iOS 15 ve üzeri iPhone ile iPad için; Türkçe ve İngilizce dâhil yedi dilde bulunur.' },
      ],
    },
  },
  mailPreview: {
    en: {
      features: [
        { title: 'Quick Preview (planned)', text: 'Send HTML or a MIME message and see it across a wide range of email clients in a short time.' },
        { title: 'Live Inbox (planned)', text: 'Deliver the email to a real test mailbox and capture it in the installed mail app on a physical device.' },
        { title: 'Labelled results (planned)', text: 'Every screenshot will say where it came from: a real device, a desktop client, webmail or an emulation.' },
        { title: 'Comparison (planned)', text: 'View light and dark mode side by side and see the difference from the previously approved version.' },
        { title: 'Review and approval (planned)', text: 'Comment on a screenshot, share a link and record who approved the email.' },
        { title: 'API and webhooks (planned)', text: 'Start a test from your own system and receive a signed webhook when it finishes.' },
      ],
      useCases: [
        { title: 'Email developers', text: 'Find the client that breaks a layout before the campaign goes out.' },
        { title: 'Marketing teams', text: 'Check a campaign without collecting phones and test accounts.' },
        { title: 'Agencies', text: 'Send clients a link to the final appearance and keep a record of their approval.' },
      ],
      faq: [
        { q: 'Is Mail Preview available now?', a: 'No. It is in the product and architecture design phase; the features on this page describe the plan.' },
        { q: 'Why test on real devices?', a: 'Email clients render the same HTML differently, and an emulated preview does not always match the installed app.' },
        { q: 'Which clients are planned?', a: 'Gmail, Outlook and Apple Mail first, with mobile versions included.' },
      ],
      note: 'Mail Preview is in planning. The scope may change before release.',
    },
    tr: {
      features: [
        { title: 'Hızlı Önizleme (planlanıyor)', text: 'HTML veya MIME iletisini gönderin; geniş bir e-posta istemcisi yelpazesinde kısa sürede görün.' },
        { title: 'Canlı Gelen Kutusu (planlanıyor)', text: 'E-postayı gerçek bir test kutusuna teslim edip fiziksel cihazda kurulu posta uygulamasında yakalayın.' },
        { title: 'Etiketli sonuçlar (planlanıyor)', text: 'Her ekran görüntüsü kaynağını belirtecek: gerçek cihaz, masaüstü istemci, web posta veya emülasyon.' },
        { title: 'Karşılaştırma (planlanıyor)', text: 'Açık ve koyu modu yan yana, önceki onaylı sürümden farkı ise tek ekranda görün.' },
        { title: 'İnceleme ve onay (planlanıyor)', text: 'Ekran görüntüsüne yorum yazın, bağlantı paylaşın ve kimin onayladığını kaydedin.' },
        { title: 'API ve webhook (planlanıyor)', text: 'Testi kendi sisteminizden başlatın, bitince imzalı webhook alın.' },
      ],
      useCases: [
        { title: 'E-posta geliştiricileri', text: 'Kampanya çıkmadan önce düzeni bozan istemciyi bulun.' },
        { title: 'Pazarlama ekipleri', text: 'Telefon ve test hesabı toplamadan kampanyayı kontrol edin.' },
        { title: 'Ajanslar', text: 'Müşteriye son görünümün bağlantısını gönderin ve onayını kayıt altında tutun.' },
      ],
      faq: [
        { q: 'Mail Preview şu an kullanılabilir mi?', a: 'Hayır. Ürün ve mimari tasarım aşamasındadır; bu sayfadaki özellikler planı anlatır.' },
        { q: 'Neden gerçek cihazda test?', a: 'E-posta istemcileri aynı HTML’i farklı gösterir ve emüle edilmiş önizleme her zaman kurulu uygulamayla aynı olmaz.' },
        { q: 'Hangi istemciler planlanıyor?', a: 'Öncelikle mobil sürümleriyle birlikte Gmail, Outlook ve Apple Mail.' },
      ],
      note: 'Mail Preview planlama aşamasındadır. Kapsam yayından önce değişebilir.',
    },
  },
  gozcu: {
    en: {
      features: [
        { title: 'Automatic discovery', text: 'Install one agent and it lists the services, containers, log files, certificates and scheduled jobs it finds. You choose what to monitor.' },
        { title: 'Linux, Windows and macOS agents', text: 'The same Go agent and the same protocol on every platform, with a disk buffer for connection problems.' },
        { title: 'Metrics and logs together', text: 'Host and container metrics, a log explorer and deployment markers on one timeline.' },
        { title: 'Scheduled job tracking', text: 'See the start, end, duration and exit code of cron, systemd, launchd and Windows Scheduled Task runs.' },
        { title: 'Alerts you decide on', text: 'No default noise. A new rule shows how often it would have fired recently, and maintenance windows silence it.' },
        { title: 'Databases, queues and domains', text: 'Follow databases and RabbitMQ queues, and check DNS, TLS certificates and HTTP endpoints.' },
      ],
      useCases: [
        { title: 'Small teams with their own servers', text: 'Replace separate uptime, log and job tools with one panel that one person can run.' },
        { title: 'Data that must stay in-house', text: 'Keep all telemetry on your own disks, with backups to S3-compatible storage if you want them.' },
        { title: 'Mixed environments', text: 'Watch a VPS, a Windows server and Docker hosts in the same inventory.' },
      ],
      faq: [
        { q: 'Where is the data stored?', a: 'In the self-hosted model everything stays on your own server.' },
        { q: 'How is it installed?', a: 'The platform is set up with a single Docker Compose file, and each server gets one agent.' },
        { q: 'Is Gözcü available now?', a: 'It is in development. Gözcü is a working name and may change before release.' },
      ],
    },
    tr: {
      features: [
        { title: 'Otomatik keşif', text: 'Tek agent kurun; bulduğu servisleri, container’ları, log dosyalarını, sertifikaları ve zamanlanmış işleri listeler. Neyin izleneceğini siz seçersiniz.' },
        { title: 'Linux, Windows ve macOS agent’ı', text: 'Her platformda aynı Go agent’ı ve aynı protokol; bağlantı sorunlarına karşı disk tamponu.' },
        { title: 'Metrik ve log bir arada', text: 'Sunucu ve container metrikleri, log gezgini ve deployment işaretleri aynı zaman ekseninde.' },
        { title: 'Zamanlanmış iş takibi', text: 'cron, systemd, launchd ve Windows Zamanlanmış Görev çalışmalarının başlangıcını, bitişini, süresini ve çıkış kodunu görün.' },
        { title: 'Kararı size ait alarmlar', text: 'Varsayılan gürültü yoktur. Yeni kural yakın geçmişte kaç kez tetikleneceğini gösterir; bakım penceresi onu susturur.' },
        { title: 'Veritabanı, kuyruk ve alan adı', text: 'Veritabanlarını ve RabbitMQ kuyruklarını izleyin; DNS, TLS sertifikası ve HTTP uçlarını kontrol edin.' },
      ],
      useCases: [
        { title: 'Kendi sunucusu olan küçük ekipler', text: 'Ayrı uptime, log ve iş izleme araçları yerine tek kişinin işletebildiği tek panel kullanın.' },
        { title: 'İçeride kalması gereken veri', text: 'Tüm telemetriyi kendi disklerinizde tutun; isterseniz S3 uyumlu depoya yedekleyin.' },
        { title: 'Karma ortamlar', text: 'VPS’i, Windows sunucusunu ve Docker host’larını aynı envanterde izleyin.' },
      ],
      faq: [
        { q: 'Veriler nerede saklanır?', a: 'Self-host modelinde her şey kendi sunucunuzda kalır.' },
        { q: 'Nasıl kurulur?', a: 'Platform tek bir Docker Compose dosyasıyla kurulur, her sunucuya bir agent eklenir.' },
        { q: 'Gözcü şu an kullanılabilir mi?', a: 'Geliştirme aşamasındadır. Gözcü çalışma adıdır ve yayından önce değişebilir.' },
      ],
    },
  },
  contentAutomation: {
    en: {
      features: [
        { title: 'Content from your own knowledge', text: 'Describe the project, website and brand once. That knowledge, web sources and brand assets give the AI its context.' },
        { title: 'Five platforms', text: 'Prepares posts for X, Instagram, Facebook, LinkedIn and Telegram within each platform’s length and media limits.' },
        { title: 'Text, image and video formats', text: 'Text, single image, carousel, video and video with voice-over, with a repetition check against earlier posts.' },
        { title: 'Flexible scheduling', text: 'Publish now, once or on a daily, weekly, monthly or cron schedule, with quiet hours and a calendar view.' },
        { title: 'Approval or autopilot', text: 'Preview, edit, regenerate or reject each post, or let a project publish automatically.' },
        { title: 'Teams and your own AI key', text: 'Give people roles per project and connect the AI provider account you already use.' },
      ],
      useCases: [
        { title: 'Agencies', text: 'Keep a separate project, accounts and approver for each client.' },
        { title: 'Brands', text: 'Hold a consistent voice and a regular calendar, with every post approved before it is published.' },
        { title: 'Founders', text: 'Keep social accounts active while you spend your time on the product.' },
      ],
      faq: [
        { q: 'Can I check posts before they are published?', a: 'Yes. With approval turned on, nothing is published until someone approves it.' },
        { q: 'Which AI provider does it use?', a: 'You connect your own AI provider key, so usage is billed to your account.' },
        { q: 'Is Postaven available now?', a: 'It is in development and not yet open to the public.' },
      ],
    },
    tr: {
      features: [
        { title: 'Kendi bilginizden içerik', text: 'Projeyi, siteyi ve markayı bir kez anlatın. Bu bilgi, web kaynakları ve marka varlıkları yapay zekâya bağlam sağlar.' },
        { title: 'Beş platform', text: 'X, Instagram, Facebook, LinkedIn ve Telegram için her platformun uzunluk ve medya sınırlarına uygun gönderi hazırlar.' },
        { title: 'Metin, görsel ve video biçimleri', text: 'Metin, tek görsel, carousel, video ve seslendirmeli video; önceki gönderilere karşı tekrar kontrolüyle.' },
        { title: 'Esnek zamanlama', text: 'Hemen, bir kez ya da günlük, haftalık, aylık veya cron ile yayınlayın; sessiz saatler ve takvim görünümü vardır.' },
        { title: 'Onaylı veya otomatik', text: 'Her gönderiyi önizleyin, düzenleyin, yeniden üretin veya reddedin; isterseniz projeyi otomatik yayına bırakın.' },
        { title: 'Ekip ve kendi yapay zekâ anahtarınız', text: 'Kişilere proje bazında rol verin ve hâlihazırda kullandığınız yapay zekâ sağlayıcısını bağlayın.' },
      ],
      useCases: [
        { title: 'Ajanslar', text: 'Her müşteri için ayrı proje, hesap ve onaylayan kişi tutun.' },
        { title: 'Markalar', text: 'Tutarlı bir dil ve düzenli takvim sürdürün; her gönderi yayınlanmadan önce onaydan geçsin.' },
        { title: 'Girişimciler', text: 'Zamanınızı ürüne ayırırken sosyal hesapları etkin tutun.' },
      ],
      faq: [
        { q: 'Gönderileri yayınlanmadan önce görebilir miyim?', a: 'Evet. Onay açıkken kimse onaylamadan hiçbir şey yayınlanmaz.' },
        { q: 'Hangi yapay zekâ sağlayıcısını kullanır?', a: 'Kendi sağlayıcı anahtarınızı bağlarsınız; kullanım kendi hesabınıza yansır.' },
        { q: 'Postaven şu an kullanılabilir mi?', a: 'Geliştirme aşamasındadır ve henüz herkese açık değildir.' },
      ],
    },
  },
  designSystem: {
    en: {
      features: [
        { title: '284 web components', text: 'Based on shadcn and Tailwind CSS, from form fields and tables to complete page sections.' },
        { title: '76 React Native components', text: 'Mobile counterparts built on the same tokens, plus chart components.' },
        { title: '5 themes in light and dark', text: 'Each product keeps its own color, typography and density while using the same components.' },
        { title: 'Semantic tokens', text: 'Components refer to roles such as primary or muted, so changing the theme needs no change in component code.' },
        { title: 'Accessible and RTL-ready', text: 'Designed for WCAG AA contrast and keyboard use, with right-to-left layout support.' },
        { title: 'Live Storybook', text: 'Around 990 stories show every component in each theme, mode and direction.' },
      ],
      useCases: [
        { title: 'Starting a new product', text: 'Add a theme and build the interface from components that are already tested.' },
        { title: 'Keeping web and mobile consistent', text: 'Use one token source for both platforms.' },
        { title: 'Client projects', text: 'Begin with a proven base instead of designing every button again.' },
      ],
      faq: [
        { q: 'Can I see the components?', a: 'Yes. The Storybook catalogue is public and linked on this page.' },
        { q: 'How are the packages distributed?', a: 'As public @wowsyler/ds-* packages on npm, for the web and for React Native.' },
        { q: 'Which products use it?', a: 'It was built for five WowSyler products and is the base for our new interfaces.' },
      ],
    },
    tr: {
      features: [
        { title: '284 web bileşeni', text: 'shadcn ve Tailwind CSS tabanlı; form alanlarından ve tablolardan hazır sayfa bölümlerine kadar.' },
        { title: '76 React Native bileşeni', text: 'Aynı token’lar üzerine kurulu mobil karşılıklar ve grafik bileşenleri.' },
        { title: 'Açık ve koyu modda 5 tema', text: 'Her ürün aynı bileşenleri kullanırken kendi rengini, tipografisini ve yoğunluğunu korur.' },
        { title: 'Semantik token’lar', text: 'Bileşenler primary veya muted gibi rollere başvurur; tema değişince bileşen kodu değişmez.' },
        { title: 'Erişilebilir ve RTL uyumlu', text: 'WCAG AA kontrastı ve klavye kullanımı için tasarlandı; sağdan sola yerleşimi destekler.' },
        { title: 'Canlı Storybook', text: 'Yaklaşık 990 story her bileşeni tüm tema, mod ve yönlerde gösterir.' },
      ],
      useCases: [
        { title: 'Yeni ürüne başlamak', text: 'Bir tema ekleyin ve arayüzü önceden test edilmiş bileşenlerle kurun.' },
        { title: 'Web ve mobili tutarlı tutmak', text: 'İki platform için tek token kaynağı kullanın.' },
        { title: 'Müşteri projeleri', text: 'Her düğmeyi yeniden tasarlamak yerine denenmiş bir temelden başlayın.' },
      ],
      faq: [
        { q: 'Bileşenleri görebilir miyim?', a: 'Evet. Storybook kataloğu herkese açıktır ve bağlantısı bu sayfadadır.' },
        { q: 'Paketler nasıl dağıtılıyor?', a: 'Web ve React Native için npm üzerinde herkese açık @wowsyler/ds-* paketleri olarak.' },
        { q: 'Hangi ürünler kullanıyor?', a: 'Beş WowSyler ürünü için geliştirildi ve yeni arayüzlerimizin temelidir.' },
      ],
    },
  },
};

const both = (src: string): Record<Locale, string> => ({ en: src, tr: src });
const localized = (folder: string, file: string): Record<Locale, string> => ({
  en: `/products/${folder}/en-${file}.webp`,
  tr: `/products/${folder}/tr-${file}.webp`,
});

/** Search snippets, 110–160 characters so they are never cut; the longer page copy stays in the translations. */
export const PRODUCT_META_DESCRIPTIONS: Record<ProjectKey, Record<Locale, string>> = {
  textManipulator: {
    en: 'Free online text tools that run in your browser: 70 tools plus a flow builder, regex builder and JSON compare. Your text stays on your device.',
    tr: 'Tarayıcıda çalışan ücretsiz metin araçları: 70 araç, akış oluşturucu, regex oluşturucu ve JSON karşılaştırma. Metniniz cihazınızda kalır.',
  },
  airdropBot: {
    en: 'Airdrop automation for EVM networks: schedule swap, bridge, claim and contract calls for multiple wallets and follow every result in one dashboard.',
    tr: 'EVM ağları için airdrop otomasyonu: birden fazla cüzdanda swap, bridge, claim ve kontrat çağrılarını zamanlayın, sonuçları tek panelden izleyin.',
  },
  streea: {
    en: 'Streea is a content discovery platform for movies, series, games, books and music, with reviews, ratings and links between related titles.',
    tr: 'Streea; film, dizi, oyun, kitap ve müzik için içerik keşif platformu. İncelemeler, puanlar ve birbiriyle ilişkili içerikler tek yerde.',
  },
  randevu: {
    en: 'Greetside is online appointment and booking software for salons, barbers, clinics and workshops, with automated reminders and a digital menu.',
    tr: 'Greetside; salon, berber, klinik ve atölyeler için online randevu ve rezervasyon yazılımı. Otomatik hatırlatma ve dijital menü içerir.',
  },
  inspectRelease: {
    en: 'InspectRelease catches visual regressions after every deploy, links each change to the code behind it and scores the risk before you approve.',
    tr: 'InspectRelease, her deploy sonrası görsel regresyonları yakalar, değişikliği kaynak kodla ilişkilendirir ve onaydan önce risk skoru üretir.',
  },
  dolap: {
    en: 'Closetkin is a smart wardrobe app for families: organise every item on web, iOS and Android and get AI-powered outfit suggestions.',
    tr: 'Closetkin, aileler için akıllı gardırop uygulaması: kıyafetleri web, iOS ve Android’de düzenleyin, yapay zekâ destekli kombin önerileri alın.',
  },
  giderGelir: {
    en: 'Fisly is a receipt scanner and expense tracker that reads the amount, date, merchant and VAT from a photo and exports summaries as CSV or PDF.',
    tr: 'Fisly, fiş fotoğrafından tutar, tarih, satıcı ve KDV’yi okuyan gider takip uygulaması. Özetleri CSV veya PDF olarak dışa aktarır.',
  },
  glowScan: {
    en: 'NovaDermIQ is an AI face and skin analysis app that turns a photo into a cosmetic skin score and tracks progress. It is not a medical device.',
    tr: 'NovaDermIQ, yüz fotoğrafından kozmetik cilt skoru üreten ve gelişimi izleyen yapay zekâ destekli cilt analizi uygulaması. Tıbbi cihaz değildir.',
  },
  mealoop: {
    en: 'Mealoop is an AI meal coach in development for iOS and Android: snap what you eat, see the estimated calories and get the rest of your day replanned.',
    tr: 'Mealoop, iOS ve Android için geliştirilen yapay zekâ destekli öğün koçu: yediğinizin fotoğrafını çekin, günün kalan öğünleri yeniden planlansın.',
  },
  chassis: {
    en: 'Chassis is a one-handed 2.5D vehicle and robot auto-battler for mobile: collect, combine and upgrade parts, then test your build in async PvP.',
    tr: 'Chassis, tek elle oynanan 2.5D araç ve robot auto-battler mobil oyunu: parçaları topla, birleştir, yükselt ve asenkron PvP’de dene.',
  },
  carParking: {
    en: 'Car Parking Trainer is a free parking game for iPhone and iPad that teaches real techniques across 50 levels and 4 vehicles. No ads, no account.',
    tr: 'Car Parking Trainer, gerçek park tekniklerini 50 seviye ve 4 araçla öğreten ücretsiz iPhone ve iPad oyunu. Reklam ve hesap yok.',
  },
  mailPreview: {
    en: 'Mail Preview is a planned email testing platform that shows how a template renders in Gmail, Outlook and Apple Mail on real clients and devices.',
    tr: 'Mail Preview, e-posta şablonunun Gmail, Outlook ve Apple Mail’de nasıl göründüğünü gerçek istemcilerde göstermesi planlanan test platformu.',
  },
  gozcu: {
    en: 'Gözcü is a self-hosted observability platform for metrics, logs and traces: one agent, one protocol, and your data stays on your own disks.',
    tr: 'Gözcü; metrik, log ve trace verisini kendi diskinizde tutan self-hosted izleme (observability) platformu. Tek agent, tek protokol.',
  },
  contentAutomation: {
    en: 'Postaven generates social media posts with AI from your project knowledge and schedules them for X, Instagram, Facebook, LinkedIn and Telegram.',
    tr: 'Postaven, proje bilginizden yapay zekâ ile sosyal medya içeriği üretir; X, Instagram, Facebook, LinkedIn ve Telegram için zamanlar.',
  },
  designSystem: {
    en: 'WowSyler Design System: web and React Native components with light and dark themes from one token schema, published on npm and in Storybook.',
    tr: 'WowSyler Tasarım Sistemi: tek token şemasından açık ve koyu temalar üreten web ve React Native bileşenleri. npm ve Storybook’ta yayında.',
  },
};

/** Real product captures only. Products without a publishable capture have no entry. */
export const PRODUCT_SCREENSHOTS: Partial<Record<ProjectKey, ProductScreenshot[]>> = {
  textManipulator: [
    {
      src: both('/products/text-manipulator/flow-builder.webp'),
      width: 1280,
      height: 800,
      alt: {
        en: 'TextManipulator Flow Builder extracting email addresses from pasted text',
        tr: 'Yapıştırılan metinden e-posta adreslerini çıkaran TextManipulator Akış Oluşturucu',
      },
    },
    {
      src: both('/products/text-manipulator/json-compare.webp'),
      width: 1280,
      height: 800,
      alt: {
        en: 'TextManipulator JSON Compare listing changed, added and removed values',
        tr: 'Değişen, eklenen ve silinen değerleri listeleyen TextManipulator JSON Karşılaştırma',
      },
    },
    {
      src: both('/products/text-manipulator/regex-builder.webp'),
      width: 1280,
      height: 800,
      alt: {
        en: 'TextManipulator Regex Builder highlighting matches in a test text',
        tr: 'Test metnindeki eşleşmeleri vurgulayan TextManipulator Regex Oluşturucu',
      },
    },
  ],
  airdropBot: [
    {
      src: localized('airdropbot-pro', 'contracts'),
      width: 1280,
      height: 471,
      alt: {
        en: 'AirdropBotPro contracts page with preset and custom contracts',
        tr: 'Hazır ve özel kontratların listelendiği AirdropBotPro kontratlar sayfası',
      },
    },
  ],
  carParking: [
    {
      src: localized('car-parking-trainer', 'top-down'),
      width: 600,
      height: 1304,
      alt: {
        en: 'Car Parking Trainer top-down camera with guide lines to the parking bay',
        tr: 'Park yerine giden kılavuz çizgileriyle Car Parking Trainer kuşbakışı kamera',
      },
    },
    {
      src: localized('car-parking-trainer', 'truck'),
      width: 600,
      height: 1304,
      alt: {
        en: 'Car Parking Trainer chase camera behind the articulated truck',
        tr: 'Car Parking Trainer’da mafsallı TIR’ın arkasındaki takip kamerası',
      },
    },
    {
      src: localized('car-parking-trainer', 'levels'),
      width: 600,
      height: 1304,
      alt: {
        en: 'Car Parking Trainer level list showing chapter one',
        tr: 'Birinci bölümü gösteren Car Parking Trainer seviye listesi',
      },
    },
  ],
};
