/*
 * Sitenin bütün içeriği bu dosyada. HTML'e dokunmadan:
 *  - Kişisel bilgileri KISI içinde değiştir.
 *  - Yeni proje eklemek için PROJELER dizisinin sonuna bir blok kopyalayıp düzenle.
 *    genis: true olan proje iki sütunu kaplar, ters: true ise görseli sağda durur.
 *    gorsel.tur: 'telefon' (dikey ekran görüntüleri döner), 'qr' (canlı QR animasyonu), 'resim' (tek görsel).
 */

window.KISI = {
  ad: 'Eren Kamil Göksel',
  unvan: 'Sağlık bilişimi odaklı yazılım geliştirici',
  ozet:
    'Hastane yazılımlarının görünmeyen tarafını seviyorum: cihazdan gelen bir sonucun protokol çerçevesi, SGK’ya gitmeden yakalanan bir fatura hatası, kapıda iki kez okutulamayan bir bilet. Backend, veritabanı ve mobil tarafta uçtan uca çalışan sistemler kuruyorum.',
  konum: 'Mersin',
  eposta: 'erenkamilgoksel96@gmail.com',
  github: 'https://github.com/erenkamil07',
  linkedin: 'https://www.linkedin.com/in/eren-kamil-g%C3%B6ksel-095445276/',
};

// Hakkımda bölümü: soldaki kod kartı (profil) ve sağdaki tanıtım yazısı
window.HAKKIMDA = {
  profil: {
    ad: 'Eren Kamil',
    soyad: 'Göksel',
    yas: 21,
    memleket: 'Yozgat',
    universite: 'Mersin Üniversitesi',
    bolum: 'Bilişim Sistemleri ve Teknolojileri',
    sinif: 4,
    odak: ['sağlık bilişimi', 'backend', 'mobil'],
    durum: 'staj ve iş fırsatlarına açık',
  },
  paragraflar: [
    'Merhaba, ben Eren Kamil Göksel. 21 yaşındayım, Yozgatlıyım. Mersin Üniversitesi Bilişim Sistemleri ve Teknolojileri bölümünde 4. sınıf öğrencisiyim.',
    'Agersoft’taki stajımda hastane yazılımlarının arka tarafını yakından gördüm. Bir tahlil sonucunun cihazdan sisteme nasıl düştüğü, bir faturanın SGK’dan neden geri döndüğü gibi soruların peşine düşünce sağlık bilişimi benim alanım oldu.',
    'Bu merakla laboratuvar cihaz entegrasyonundan SGK faturalandırmasına, ilaç stoğundan nöbet çizelgesine kadar altı modüllük bir hastane ekosistemi geliştirdim. Bitirme projem Etkin’de ise kulüpler için biletleme ve kapıda QR ile giriş sistemini uçtan uca kurdum.',
    'Hedefim, mezun olduktan sonra hasta güvenliğine ve sağlık çalışanlarının işini kolaylaştırmaya dokunan yazılımlar geliştiren bir ekipte yer almak.',
  ],
  ilgiler: ['Hastane bilgi sistemleri', 'Cihaz ve protokol entegrasyonu', 'Test yazmayı seven biri', 'Mobil uygulamalar'],
};

// Giriş bölümündeki sayaçlar
window.SAYACLAR = [
  { deger: 11, son: '', etiket: 'uçtan uca proje' },
  { deger: 12, son: '', etiket: 'birleşen açık kaynak düzeltmesi' },
  { deger: 513, son: '+', etiket: 'otomatik test (sağlık projeleri)' },
  { deger: 5000, son: '+', etiket: 'kişilik kapı yük testi' },
];

// Hastane serisi: tek vitrinde sekmeli gösterilir
window.HASTANE = {
  baslik: 'Hastane Bilişim Ekosistemi',
  altBaslik: 'Türkiye sağlık BT ekosisteminin gerçek problemlerine altı modül',
  aciklama:
    'Her modül veritabanı, API, arayüz, test, sentetik veri ve 5 dakikalık demo senaryosuyla uçtan uca çalışır. MEDULA, e-Nabız ve İTS bağlantıları yerel simülasyondur.',
  repo: 'https://github.com/erenkamil07/HastaneProjeleri',
  ortakTeknoloji: ['.NET 10', 'ASP.NET Core', 'EF Core', 'Dapper', 'SQL Server', 'React 19', 'TypeScript', 'xUnit', 'Docker'],
  moduller: [
    {
      kod: 'MiniHBYS',
      ad: 'Hastane bilgi yönetim sistemi',
      problem: 'SGK fatura kesintilerini fatura kesilmeden yakalamak',
      maddeler: [
        'Hasta kabul → MEDULA provizyonu → muayene (ICD-10, SUT, LOINC) akışı',
        'Dokuz kurallı ön fatura denetimi; eksik varsa fatura durur',
        'e-Nabız paket kuyruğu: outbox + artan aralıklı yeniden deneme',
        'Hash zincirli, tek tuşla doğrulanan denetim logu',
      ],
      etiketler: ['SOAP/WCF mock', 'Outbox', 'Hash zinciri', 'Docker Compose'],
      test: 71,
      resim: 'assets/img/hbys.png',
      link: 'https://github.com/erenkamil07/HastaneProjeleri/tree/main/MiniHBYS',
    },
    {
      kod: 'MiniLBYS',
      ad: 'Laboratuvar bilgi yönetim sistemi',
      problem: 'Analizörlerin LBYS ile konuşması ve sonuçların güvenle onaylanması',
      maddeler: [
        'ASTM E1381/E1394 (ENQ/ACK/NAK, çerçeve, sağlama toplamı) ve HL7 v2.5 ORU^R01 (MLLP)',
        'TCP üzerinden konuşan sanal analizör simülatörü ve arıza enjeksiyonu',
        'Altı kurallı otomatik onay (CLSI AUTO10 tarzı) ve delta kontrol',
        'Panik değerde klinisyen bildirimi ve geri okuma olmadan uzman onayı kilitli',
      ],
      etiketler: ['ASTM', 'HL7 v2.5', 'MLLP', 'TCP soket'],
      test: 46,
      resim: 'assets/img/lbys.png',
      link: 'https://github.com/erenkamil07/HastaneProjeleri/tree/main/MiniLBYS',
    },
    {
      kod: 'MiniStok',
      ad: 'Eczane ve ilaç stok yönetimi',
      problem: 'Miadı dolan ilacı imhaya gitmeden önce yakalamak',
      maddeler: [
        'İTS karekod (GS1 DataMatrix) ayrıştırıcı',
        'FEFO çıkış: ilk miadı dolan ilk çıkar',
        'Tüketim hızına göre SKT riski (₺ olarak)',
        'Depolar arası transfer önerici',
      ],
      etiketler: ['GS1 DataMatrix', 'FEFO', 'Risk analizi'],
      test: 40,
      resim: 'assets/img/stok.png',
      link: 'https://github.com/erenkamil07/HastaneProjeleri/tree/main/MiniStok',
    },
    {
      kod: 'MiniRandevu',
      ad: 'Akıllı poliklinik randevusu',
      problem: 'Gelmeyen hastaların boşa harcadığı randevu slotları',
      maddeler: [
        'Sıfırdan yazılmış lojistik regresyon (IRLS)',
        'AUC, Brier skoru ve kalibrasyon ölçümü',
        'Kontrollü ek randevu optimizasyonu',
        'Etik çerçeve: model yalnızca destek ekler, kimsenin randevusunu kısıtlamaz',
      ],
      etiketler: ['Makine öğrenmesi', 'IRLS', 'Kalibrasyon'],
      test: 46,
      resim: 'assets/img/randevu.png',
      link: 'https://github.com/erenkamil07/HastaneProjeleri/tree/main/MiniRandevu',
    },
    {
      kod: 'MiniNobet',
      ad: 'Nöbet çizelgesi çözücüsü',
      problem: 'Elle hazırlanan, kural kaçıran ve adaletsiz nöbet listeleri',
      maddeler: [
        'Kısıt tabanlı çözücü: açgözlü başlangıç + benzetimli tavlama',
        'Çözücüden bağımsız kural denetçisi',
        'Aylar arasında devreden, puanla ölçülen adalet bakiyesi',
        'Nöbet devri ve takas akışı',
      ],
      etiketler: ['Optimizasyon', 'Benzetimli tavlama', 'Kısıt çözücü'],
      test: 39,
      resim: 'assets/img/nobet.png',
      link: 'https://github.com/erenkamil07/HastaneProjeleri/tree/main/MiniNobet',
    },
    {
      kod: 'MiniEpikriz',
      ad: 'Kaynağa bağlı epikriz taslağı',
      problem: 'Taburcu epikrizinde yanlış sayı, unutulan ilaç, dosyada olmayan cümle',
      maddeler: [
        'Her cümlesi kaynak kayda bağlı taslak',
        'Kural tabanlı doğrulayıcı',
        'Sürüm, onay ve kilit akışı',
        'İsteğe bağlı Claude üreticisi; aynı doğrulamadan geçer',
      ],
      etiketler: ['Doğrulama', 'Yapay zekâ', 'İzlenebilirlik'],
      test: 35,
      resim: 'assets/img/epikriz.png',
      link: 'https://github.com/erenkamil07/HastaneProjeleri/tree/main/MiniEpikriz',
    },
  ],
};

// Diğer projeler: yeni proje eklemek için bir blok kopyalayıp sona yapıştır
window.PROJELER = [
  {
    ad: 'Hastane Kara Kutusu',
    tur: 'Sağlık bilişimi · Web uygulaması · Simülasyon',
    genis: true,
    ozet:
      'Hekim o kararı verdiğinde ekranında ne vardı? Dosya sonradan açılınca geç gelen sonuç baştan beri oradaymış gibi durur. Kara Kutu o dakikadaki HBYS ekranını yeniden kurar, bugünkü dosyayla yan yana koyar ve bilginin nerede beklediğini gösterir.',
    maddeler: [
      'Her kaydın iki zamanı var: dosyada yazan saat ve HBYS’ye gerçekten girdiği an',
      'Düzeltme eskisinin üstüne yazılmaz, yeni sürüm olur; satırlar SQL ile de değiştirilemez',
      'Laboratuvar cihazının saati geri kalmışsa ölçümün gerçek saati ayrıca hesaplanır',
      'Hesabın tamamı tek saklı yordamda; bağımsız bir denetçi 60 rastgele olayda her kareyi karşılaştırır',
      '61 otomatik test',
    ],
    etiketler: ['SQL Server', 'T-SQL', '.NET 10', 'Dapper', 'React 19', 'TypeScript', 'xUnit', 'Vitest'],
    vurgu: '#86d19a',
    gorsel: { tur: 'resim', resim: 'assets/img/karakutu.jpg', aciklama: 'Hastane Kara Kutusu: solda saat 14:05’te hekimin ekranı, sağda bugünkü dosya, altta zaman şeridi' },
    linkler: [{ ad: 'Kaynak kod', url: 'https://github.com/erenkamil07/HastaneProjeleri/tree/main/KaraKutu' }],
    dipnot: 'Simülasyon projesidir, olaylar ve hastalar kurgudur. Bir şeyin ekranda olması okunduğu anlamına gelmez.',
  },
  {
    ad: 'TriyajAğı',
    tur: 'Sağlık bilişimi · Web uygulaması · Simülasyon',
    genis: true,
    ters: true,
    ozet:
      'Afet triyajı ve hastane sevk ağı. Sahadaki telefon yaralının aciliyetini internet olmadan belirler, hastane boş yerini bildirir, komuta merkezi yaralıyı ona göre yönlendirir.',
    maddeler: [
      'Yetişkinde START, 1-8 yaşta JumpSTART karar motoru; telefonda çevrimdışı çalışır',
      'Silinmeyen olay defteri (CRDT): iki telefonun kaydı çakışmadan birleşir, bağlantı yoksa hareketli QR ile aktarılır',
      '500 sanal depremde dört sevk yöntemi: en yakın hastane ağır yaralıların %65’ini, yeri olan en yakın hastane %94’ünü, TriyajAğı önerisi %92’sini 60 dakikada yetiştirdi',
      'Yetişkin hastanesine giden çocuk oranı: yeri olan en yakına göndermekte %77, TriyajAğı önerisinde %39',
      '82 otomatik test',
    ],
    etiketler: ['React 19', 'TypeScript', '.NET 10', 'SQLite', 'CRDT', 'PWA', 'Vitest', 'xUnit'],
    vurgu: '#ff5a5f',
    gorsel: { tur: 'resim', resim: 'assets/img/triyajagi.jpg', aciklama: 'TriyajAğı komuta merkezi: deprem tatbikatında yaralılar ve hastane seçenekleri' },
    linkler: [{ ad: 'Kaynak kod', url: 'https://github.com/erenkamil07/HastaneProjeleri/tree/main/TriyajAgi' }],
    dipnot: 'Eğitim ve simülasyon projesidir, gerçek olayda kullanılamaz. Kent, hastaneler ve yaralılar kurgusaldır.',
  },
  {
    ad: 'DozKalkan',
    tur: 'Sağlık bilişimi · Web uygulaması · Simülasyon',
    genis: true,
    ozet:
      'Yatak başında ilaç hatasını kayda geçmeden durduran kapalı döngü ilaç uygulama sistemi. Hemşire telefonun kamerasıyla hasta bilekliğini ve ilaç kutusunu okutur; uygulama hasta, ilaç, doz, yol ve zamanı kontrol eder.',
    maddeler: [
      'Alerji, miadı geçmiş ya da geri çağrılmış lot, yanlış yol: engel ekranı çıkar, "devam" düğmesi yoktur',
      'Yüksek riskli ilaçta ikinci hemşirenin 30 saniyede bir değişen, HMAC imzalı QR onayı gerekir',
      'Bağlantı koparsa kayıt telefonda bekler; aynı doz iki kez verildiyse ikinci kayıt karantinaya düşer',
      'Hekim order’ı değiştirirse açık kontrol ekranı birkaç saniye içinde kilitlenir',
      'SHA-256 zincirli kayıt, 93 otomatik test',
    ],
    etiketler: ['.NET 10', 'EF Core', 'SQL Server', 'React 19', 'TypeScript', 'IndexedDB', 'GS1 DataMatrix', 'HMAC'],
    vurgu: '#38bdf8',
    gorsel: { tur: 'telefon', resimler: ['assets/img/dozkalkan-1.jpg', 'assets/img/dozkalkan-2.jpg'] },
    linkler: [{ ad: 'Kaynak kod', url: 'https://github.com/erenkamil07/HastaneProjeleri/tree/main/DozKalkan' }],
    dipnot: 'Simülasyon projesidir. Hastalar, ilaçlar ve karekodlar sentetiktir; HBYS’ye ya da İTS’ye bağlanmaz.',
  },
  {
    ad: 'Etkin',
    tur: 'Mobil uygulama · Backend',
    ozet:
      'Üniversite kulüpleri için etkinlik biletleme, kapıda dinamik QR ile giriş ve sadakat puanı. Kulüpler etkinlik açar, öğrenciler bilet alır, katıldıkça puan ve rozet kazanır.',
    maddeler: [
      'Ekran görüntüsüne dayanıklı bilet: HMAC imzalı QR her 15 sn’de yenilenir, telefonda çevrimdışı üretilir',
      'Aynı bileti iki kapıda aynı anda okutmak imkânsız: koşullu güncelleme + benzersiz kısıt',
      'Yük testi: 60 okutma/sn kapı yoğunluğunda p95 22–35 ms, sıfır hata',
      '300 koltuğa 1.000 öğrenci: tam 300 bilet satıldı',
      'CI: lint, tip kontrolü, testler, PostgreSQL 18 üzerinde gerçek eşzamanlılık testleri, Docker smoke testi',
    ],
    etiketler: ['TypeScript', 'Fastify', 'Kysely', 'PostgreSQL', 'Redis', 'Expo', 'React Native', 'k6', 'GitHub Actions'],
    vurgu: '#ff6a2b',
    gorsel: { tur: 'qr', resim: 'assets/img/etkin-bilet.png' },
    linkler: [],
    not: 'Kaynak kod özel depoda',
  },
  {
    ad: 'XGYM',
    tur: 'Mobil uygulama · Backend',
    ozet:
      'Spor salonları için üye uygulaması ve yönetim paneli. Tek kod tabanı birden fazla salona hizmet eder; yeni salon eklemek kod değil, bir marka klasörü ve bir veritabanı kaydıdır.',
    maddeler: [
      'Çok kiracılı yapı: her kayıt bir salona bağlı, marka ve renkler salona göre',
      'SMS’siz giriş: panelden üretilen tek kullanımlık kod veya e-posta doğrulaması',
      'Programlar, hareket kütüphanesi, haftalık devam takibi ve ödül çarkı',
      'Sunucusuz demo sürümü ve Android APK derlemesi',
    ],
    etiketler: ['TypeScript', 'Expo', 'React Native', 'Fastify', 'Kysely', 'PostgreSQL', 'Docker'],
    vurgu: '#ff4d2e',
    gorsel: { tur: 'telefon', resimler: ['assets/img/xgym-1.jpg', 'assets/img/xgym-2.jpg', 'assets/img/xgym-3.jpg'] },
    linkler: [],
    not: 'Kaynak kod özel depoda',
  },
];

// Açık kaynak: yalnızca ana dala birleşen düzeltmeler. once/sonra, düzeltmeden önceki ve sonraki sonuç.
window.ACIKKAYNAK = {
  ozet:
    'Hastane sistemlerinin mesajlaşmada, form doldurmada ve görüntülemede kullandığı kütüphanelere gönderdiğim düzeltmeler. Her satırda hatanın ürettiği yanlış sonuç ve düzeltmeden sonraki hali var.',
  depolar: [
    {
      ad: 'nHapi', alan: 'HL7 v2 · .NET', repo: 'nHapiNET/nHapi',
      duzeltmeler: [
        { no: 993, konu: '20240315 yerine 2025 yazılınca eski ay ve gün', once: 'ay 3, gün 15', sonra: 'ay 0, gün 0' },
        { no: 990, konu: 'Desteklenmeyen biçimde çıktı istemek', once: 'sessizce XML', sonra: 'hata verir' },
      ],
    },
    {
      ad: 'node-hl7v2', alan: 'HL7 v2 · TypeScript', repo: 'panates/node-hl7v2',
      duzeltmeler: [
        { no: 112, konu: '0.0000001 değerini mesaja yazmak', once: '1e-7', sonra: '0.0000001' },
        { no: 114, konu: '31 Şubat tarihini okumak', once: '3 Mart', sonra: 'hata verir' },
        { no: 115, konu: '00010101 tarihinin yılı', once: '1901', sonra: '0001' },
      ],
    },
    {
      ad: 'HL7-V2', alan: 'HL7 v2 · .NET', repo: 'Efferent-Health/HL7-V2',
      duzeltmeler: [
        { no: 63, konu: '-0330 saat dilimi', once: '-02:30', sonra: '-03:30' },
        { no: 64, konu: 'Silme sonrası eklenen segmentin yeri', once: 'mesajın ortası', sonra: 'mesajın sonu' },
        { no: 65, konu: 'Onay mesajına kopyalanan LAB\\F\\1', once: 'LAB|1', sonra: 'LAB\\F\\1' },
      ],
    },
    {
      ad: 'Firely .NET SDK', alan: 'FHIR · .NET', repo: 'FirelyTeam/firely-net-sdk',
      duzeltmeler: [
        { no: 3817, konu: 'Türkçe Windows’ta yazılan alan adı', once: 'multipleBirthİnteger', sonra: 'multipleBirthInteger' },
      ],
    },
    {
      ad: 'fhirformjs', alan: 'FHIR formları · TypeScript', repo: 'dermatologist/fhirformjs',
      duzeltmeler: [
        { no: 245, konu: 'Grup içindeki zorunlu soru', once: 'boş geçilebilir', sonra: 'zorunlu' },
        { no: 246, konu: 'İki seçenek işaretlemek', once: '"cough,rash"', sonra: 'iki ayrı cevap' },
      ],
    },
    {
      ad: 'DicomBrowser', alan: 'DICOM · Python', repo: 'ericspod/DicomBrowser',
      duzeltmeler: [
        { no: 7, konu: 'Zip’ten açılan IM1.dcm', once: 'IM3 görüntüsü', sonra: 'IM1 görüntüsü' },
      ],
    },
  ],
  ek: { metin: 'Cornerstone3D ekibi de bir palet düzeltmesini 6.0 sürümüne alıp beni ortak yazar olarak ekledi.', ad: 'Yazışmayı gör', url: 'https://github.com/cornerstonejs/cornerstone3D/pull/3324' },
};

// Yetenekler: yüzde çubuğu yok, somut gruplar
window.YETENEKLER = [
  { grup: 'Backend ve protokoller', ogeler: ['C# / .NET 10', 'ASP.NET Core Minimal API', 'Node.js / Fastify', 'REST, SOAP/WCF', 'HL7 v2.5, ASTM E1381/E1394', 'JWT, rol bazlı yetki'] },
  { grup: 'Veritabanı', ogeler: ['SQL Server', 'PostgreSQL', 'EF Core, Dapper, Kysely', 'Saklı yordam, view, pencere fonksiyonları', 'Migration (dbmate)', 'Redis'] },
  { grup: 'Frontend ve mobil', ogeler: ['React 19', 'TypeScript', 'Vite', 'Expo / React Native', 'El yapımı SVG grafikler'] },
  { grup: 'Kalite ve altyapı', ogeler: ['xUnit, Vitest', 'Eşzamanlılık testleri', 'k6 yük testi', 'Docker, Docker Compose', 'GitHub Actions CI', 'Railway'] },
  { grup: 'Sağlık bilişimi alanı', ogeler: ['HBYS / LBYS akışları', 'MEDULA, e-Nabız, SUT', 'ICD-10, LOINC', 'İTS karekod (GS1)', 'Panik değer ve otomatik onay'] },
];

// Deneyim ve eğitim (tarihleri kendine göre düzenle)
window.ZAMAN = [
  { baslik: 'Yazılım Geliştirme Stajyeri', yer: 'Agersoft Bilişim Teknolojileri', tarih: '', aciklama: 'Hastane yazılımları üreten bir firmada sağlık bilişimi alanında staj.' },
  { baslik: 'Bilişim Sistemleri ve Teknolojileri · Lisans', yer: 'Mersin Üniversitesi', tarih: 'Devam ediyor · 4. sınıf', aciklama: 'Bitirme projesi: Etkin, üniversite kulüpleri için etkinlik ve biletleme platformu.' },
];
