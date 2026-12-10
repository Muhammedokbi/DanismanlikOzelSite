import type { Settings } from "./types";
import { DEFAULT_THEME } from "./themes";

// Panelde hiç ayar kaydedilmemişse kullanılan başlangıç değerleri.
// Hepsi panelden değiştirilebilir.
export const defaultSettings: Settings = {
  name: "Müzeyyen Merve Bakangöz",
  shortName: "Müzeyyen Merve",
  role: "Bilgisayar ve Öğretim Teknolojileri Öğretmeni",
  accent: "#1F6F6B",
  theme: DEFAULT_THEME,
  whatsapp: "905385062548",
  instagram: "https://www.instagram.com/muzeyyen.merve",
  linkedin: "https://www.linkedin.com/in/m%C3%BCzeyyen-merve-bakang%C3%B6z-11a255197",
  email: "merve_hizir@hotmail.com",
  location: "Kdz. Ereğli, Zonguldak",
  portrait: "",
  signature: "Müzeyyen Merve Bakangöz",
  footerRole: "Bilgisayar ve Öğretim Teknolojileri Öğretmeni",
  profileStrip: ["Öğretmenlik deneyimi", "Akademik eğitim", "Proje danışmanlığı", "Eğitim teknolojileri", "Uluslararası çalışmalar"],
  hero: {
    title: "Potansiyeli keşfetmek, bilgiyi değere dönüştürmek.",
    text: "Teknoloji, eğitim ve insan potansiyelinin kesişiminde sürdürülebilir değişim için çalışıyorum.",
    note: "2025 Yılın Öğretmeni",
  },
  motto: { words: "Eğitim. Teknoloji. Etki.", sub: "Education. Technology. Impact.", line: "Bilgiyi üretime, üretimi toplumsal faydaya dönüştürmek." },
  stats: [
    { value: "15+", label: "yıllık eğitim deneyimi" },
    { value: "2025", label: "Yılın Öğretmeni" },
    { value: "Uluslararası", label: "projeler ve eğitimler" },
  ],
  manifesto: {
    title: "Eğitimde 2+2 her zaman 4 etmez.",
    lines: [
      "Her gencin potansiyeli, ilgi alanları, ihtiyaçları ve gelişim yolculuğu farklıdır.",
      "Başarının yalnızca sınav sonuçlarıyla, yarışma dereceleriyle veya öğrenim görülen okulun adıyla tanımlanamayacağına inanıyorum.",
      "Teknolojiyi bir amaç değil, insan potansiyelini geliştiren ve toplumsal fayda üreten bir araç olarak görüyorum.",
      "Gençleri yarıştırmadan, kıyaslamadan ve etiketlemeden; meraklarını, üretme cesaretlerini ve kendi yollarını keşfetme becerilerini desteklemeyi önemsiyorum.",
    ],
    closing: "Çünkü gençlerin potansiyeli, okullarının tabelasına sığmaz.",
  },
  projectPhotos: false,
  projects: [
    { title: "Tamamlayıcı Potansiyeller", tagline: "Eğitimde görünmez sınırları aşmak", text: "", image: "", url: "", gallery: [], tags: ["Toplumsal etki"], award: "" },
    { title: "İnsansız Hava Aracı", tagline: "Aeromind İHA Takımı, kurumlar arası iş birliği", text: "Rehberliğini yaptığım Aeromind İHA Takımı, TEKNOFEST Liseler Arası İnsansız Hava Araçları Yarışması'nda Türkiye üçüncüsü oldu (2026).\n\nTakım: Suveybe Yüksel, Neşe Bahadır, Tuğçe Yıldırım, Ahmet Emre Yaşar, Nuri Demir Dikmen, Batuhan Tektaş.", image: "https://cejivhkefrselwexcddp.supabase.co/storage/v1/object/public/media/posts/aeromind-iha-atolyesi.jpg", url: "https://www.zhaber.com.tr/eregli-bilsem-teknofesti-salladi-iki-turkiye-derecesi", gallery: [], tags: ["TEKNOFEST", "İHA", "Öğrenci takımı"], award: "Türkiye 3.'sü" },
    { title: "Polestar", tagline: "Kutup araştırmaları", text: "Danışmanlığını yaptığım Polestar Takımı, TÜBİTAK 2204-C Kutup Araştırmaları yarışmasında Türkiye ikincisi oldu (2024).", image: "", url: "https://zonguldak.meb.gov.tr/www/kutup-arastirmalarinda-turkiye-ikincisi-polestar-takimi-gururlandirdi/icerik/3768", gallery: [], tags: ["TÜBİTAK", "Bilim"], award: "Türkiye 2.'si" },
    { title: "İklim Değişikliği Araştırması", tagline: "Lise öğrencileriyle TÜBİTAK 2204-D projesi", text: "Danışmanlığını üstlendiğim öğrencilerimiz, TÜBİTAK 2204-D Lise Öğrencileri İklim Değişikliği Araştırma Projeleri Yarışması'nın Türkiye finaline yükseldi (2026).\n\nFinalist öğrenciler: Suveybe Yüksel, Nuri Demir Dikmen ve Ahmet Emre Yaşar.", image: "https://cejivhkefrselwexcddp.supabase.co/storage/v1/object/public/media/posts/tubitak-2204c-ogrenciler.jpg", url: "", gallery: [], tags: ["TÜBİTAK", "İklim"], award: "Türkiye finali" },
    { title: "Quantum VR", tagline: "Sanal gerçeklik ile kuantum eğitimi", text: "", image: "", url: "", gallery: [], tags: ["Sanal gerçeklik"], award: "" },
    { title: "Sessizliğin Sesi", tagline: "İşitme engelli bireyler için erişilebilir teknoloji", text: "", image: "", url: "", gallery: [], tags: ["Erişilebilirlik"], award: "" },
    { title: "FOCUS", tagline: "Gençlik ve teknoloji girişimciliği", text: "", image: "", url: "", gallery: [], tags: ["Girişimcilik"], award: "Türkiye 3.'sü" },
  ],
  gallery: [
    { url: "https://cejivhkefrselwexcddp.supabase.co/storage/v1/object/public/media/galeri/genctek-zirvesi-plaket.jpg", caption: "GençTek Zirvesi, Ankara" },
    { url: "https://cejivhkefrselwexcddp.supabase.co/storage/v1/object/public/media/galeri/genctek-zirvesi-grup.jpg", caption: "GençTek Zirvesi, Ankara" },
    { url: "https://cejivhkefrselwexcddp.supabase.co/storage/v1/object/public/media/galeri/genctek-zirvesi-sahne.jpg", caption: "GençTek Zirvesi, Ankara" },
    { url: "https://cejivhkefrselwexcddp.supabase.co/storage/v1/object/public/media/galeri/tubitak-2204c-ogrenciler.jpg", caption: "TÜBİTAK 2204-D finalist öğrencilerimle" },
    { url: "https://cejivhkefrselwexcddp.supabase.co/storage/v1/object/public/media/galeri/aeromind-iha-atolyesi.jpg", caption: "Aeromind İHA Takımı atölyesi" },
    { url: "https://cejivhkefrselwexcddp.supabase.co/storage/v1/object/public/media/galeri/youthwork-antalya-salon.jpg", caption: "Youth@Work Dijital Yetkinlik Forumu, Antalya" },
    { url: "https://cejivhkefrselwexcddp.supabase.co/storage/v1/object/public/media/galeri/paydaslar-kahvaltisi.jpg", caption: "Kurumsal ziyaretler ve forumlar" },
    { url: "https://cejivhkefrselwexcddp.supabase.co/storage/v1/object/public/media/galeri/yilin-ogretmeni-cicekler.jpg", caption: "2025 Yılın Öğretmeni" },
  ],
  testimonials: [],
  en: {
    role: "Educator, Educational Technology Specialist, Trainer and Mentor",
    heroTitle: "Discovering potential, turning knowledge into value.",
    heroText: "I work at the intersection of technology, education and human potential for sustainable change.",
    stats: ["years in education", "Teacher of the Year", "projects and trainings"],
    mottoLine: "Turning knowledge into production, and production into social good.",
    aboutTitle: "About me",
    aboutText: "I am an educator working at the intersection of education, technology and social impact, focused on learning, making and developing human potential.\n\nI graduated from the Department of Computer Education and Instructional Technology at Balıkesir University, Necatibey Faculty of Education, and completed a master's degree with thesis in Curriculum and Instruction at Zonguldak Bülent Ecevit University.\n\nI teach information technologies and software at the Karadeniz Ereğli Şahinde Hayrettin Yavuz Science and Art Center (BİLSEM), working on artificial intelligence, robotics, scientific research, virtual reality and innovative educational technologies.\n\nThroughout my career I have mentored projects that build young people's scientific thinking, problem solving, entrepreneurship and technology development skills. With my students we have achieved results in TÜBİTAK, TEKNOFEST and international robotics competitions. In 2025 I was selected Teacher of the Year by the Turkish Ministry of National Education, representing Zonguldak.\n\nAlongside teaching, I give trainings on artificial intelligence in education, digital transformation, project development and innovative learning approaches. I mentor entrepreneurs in educational technology, develop national and international youth projects and lead interdisciplinary collaborations.\n\nI believe equal opportunity in education is possible not only when young people can access the same resources, but when their potential is seen as equally valuable.\n\nWith this vision I founded the BİTEKGENÇ Association, and I am developing the Complementary Potentials approach, which brings together young people from different schools in shared scientific and technological production.\n\nMy aim is not only to raise people who use technology, but to support young people who question, create and turn technology into social benefit, taking an active role in shaping the future.\n\nBecause I believe education is one of the strongest tools of social transformation, beyond individual success.",
    manifestoTitle: "In education, 2+2 does not always make 4.",
    manifestoLines: [
      "Every young person's potential, interests, needs and journey of growth are different.",
      "I believe success cannot be defined only by exam results, competition rankings or the name of a school.",
      "I see technology not as a goal, but as a tool that develops human potential and creates social benefit.",
      "I care about supporting young people's curiosity, their courage to create and their ability to find their own path, without ranking, comparing or labelling them.",
    ],
    manifestoClosing: "Because a young person's potential cannot fit on a school sign.",
    projectTaglines: {
      "Tamamlayıcı Potansiyeller": "Complementary Potentials: crossing the invisible borders in education",
      "İnsansız Hava Aracı": "Aeromind UAV team, inter-institutional collaboration",
      "Polestar": "Polar research",
      "İklim Değişikliği Araştırması": "Climate change research with high school students (TÜBİTAK 2204-D)",
      "Quantum VR": "Teaching quantum physics with virtual reality",
      "Sessizliğin Sesi": "Accessible technology for people with hearing impairments",
      "FOCUS": "Youth and technology entrepreneurship",
    },
    awards: {
      "Türkiye 3.'sü": "3rd in Türkiye",
      "Türkiye 2.'si": "2nd in Türkiye",
      "Türkiye finali": "National finalist",
    },
    contactTitle: "International Collaboration",
    contactText: "Academic collaborations, educational events, project partnerships and speaking invitations.",
    projectTitles: {
      "Problem Temelli Öğrenme ile Ses Analizi": "Sound Analysis through Problem-Based Learning",
      "İnsansız Hava Aracı": "Unmanned Aerial Vehicle (Aeromind Team)",
      "İklim Değişikliği Araştırması": "Climate Change Research",
      "Tamamlayıcı Potansiyeller": "Complementary Potentials",
    },
    internationalTitle: "International work",
    internationalItems: [
      { title: "Erasmus+ KA226 project", place: "Gijón, Spain", date: "2021", role: "Project representative" },
      { title: "BiTriMulti training activity", place: "Luxembourg", date: "", role: "Participant" },
      { title: "Youth@Work Digital Competence Forum", place: "Antalya, Türkiye", date: "December 2025", role: "Participant" },
      { title: "SALTO-YOUTH EECA partnership building activity", place: "Istanbul, Türkiye", date: "", role: "Participant" },
      { title: "AI Ethics on Stage (Erasmus+ KA153, approved)", place: "", date: "", role: "Contributed to project development" },
      { title: "Erasmus+ KA220 Cooperation Partnership", place: "", date: "", role: "Proposal in preparation" },
    ],
  },
  parents: {
    title: "Veliler için kısaca",
    items: [
      { q: "Kimler için?", a: "Merakını keşfetmek isteyen ortaokul ve lise öğrencileri." },
      { q: "Nasıl?", a: "Birebir görüşmeler: önce güçlü yanlar, sonra fikir, sonra üretim." },
      { q: "Ne kazanır?", a: "Özgüven, problem çözme ve kendi işini yönetme becerisi." },
    ],
  },
  apply: {
    title: "Önce tanışalım.",
    text: "Formu doldurun, birlikte uygun programa karar verelim.",
  },
  about: {
    title: "Merhaba, ben Merve.",
    text: "2011'den beri bilişim teknolojileri öğretmeniyim. Kdz. Ereğli BİLSEM'de kodlama, robotik ve yapay zekâ öğretiyorum.\n\nBalıkesir Üniversitesi BÖTE'den mezun oldum, yüksek lisansımı Zonguldak Bülent Ecevit Üniversitesi'nde tamamladım. Ulusal ve uluslararası projelerde öğrencilerle birlikte çalışıyorum.",
  },
  mentorship: {
    title: "Mentörlük nasıl ilerler?",
    text: "Önce çocuğu tanıyoruz, sonra ilgisine uygun bir yol çiziyoruz.",
    steps: [
      { title: "Tanışma", text: "Öğrenci ve veliyle ilgi alanlarını, güçlü yanlarını konuşuyoruz." },
      { title: "Potansiyel keşfi", text: "Gözlem ve küçük görevlerle yeteneklerini birlikte buluyoruz." },
      { title: "Fikir ve plan", text: "Bir problem seçip çözümü için yol haritası çıkarıyoruz." },
      { title: "Üretim ve paylaşım", text: "Projeyi, girişimi ya da yarışma başvurusunu hayata geçiriyoruz." },
    ],
  },
  education: {
    title: "Eğitim ve Mentörlük",
    intro: "Eğitimde 2+2 her zaman 4 etmez. Her öğrencinin merakı, hızı ve güçlü yönü farklıdır; eğitim bu farklılıkları bir eksik gibi değil, bir başlangıç noktası olarak görmelidir. Bu sayfada eğitime nasıl baktığımı ve öğrencilerimle nasıl çalıştığımı anlatıyorum.",
    sections: [
      { title: "Öğrenci merkezli öğrenme", sub: "", text: "Her öğrencinin öğrenme hızı, ilgi alanı ve güçlü yönü farklıdır. Eğitim süreci bu farklılıkları dikkate aldığında öğrenme kalıcı hâle gelir.\n\nÇalışmalarımda öğrencinin merakından yola çıkmayı, ona kendi hızında ilerleyebileceği bir alan açmayı ve başarıyı yalnızca sınav sonucu ya da yarışma derecesiyle ölçmemeyi önemsiyorum." },
      { title: "Bilimsel düşünme ve araştırma", sub: "", text: "Öğrencilerin yalnızca bilgi edinmesini değil; soru sormasını, araştırmasını, sorgulamasını ve çözüm üretmesini önemsiyorum.\n\nGerçek bir problemle başlayan, veriyle ilerleyen ve sonucunu başkalarıyla paylaşan çalışmalar, bilimsel düşünmenin en kalıcı öğrenme yollarından biridir." },
      { title: "Teknoloji destekli öğrenme", sub: "", text: "Kodlama, robotik, yapay zekâ ve simülasyonlar; öğrencinin fikrini somutlaştırmasına, denemesine ve geliştirmesine olanak tanır.\n\nTeknolojiyi bir amaç olarak değil; öğrenmeyi derinleştiren, üretimi mümkün kılan ve toplumsal fayda üreten bir araç olarak görüyorum." },
      { title: "Mentörlük yaklaşımım", sub: "", text: "Mentörlüğü öğrencinin yerine karar vermek olarak değil, kendi yolunu bulmasına eşlik etmek olarak tanımlıyorum.\n\nAmacım; bağımsız düşünen, sorumluluk alan ve fikrini ürüne dönüştürebilen gençlerin gelişimini desteklemek." },
      { title: "Tamamlayıcı Potansiyeller", sub: "Eğitimde Görünmez Sınırları Aşmak.", text: "Her bireyin farklı güçlü yönleri vardır. Eğitim, bu farklılıkları birbirine rakip hâle getirmek yerine ortak bir üretim ve gelişim sürecinde buluşturmalıdır." },
    ],
  },
  potentials: {
    title: "Tamamlayıcı Potansiyeller",
    sub: "Eğitimde Görünmez Sınırları Aşmak.",
    idea: "Her bireyin farklı güçlü yönleri vardır. Eğitim, bu farklılıkları birbirine rakip hâle getirmek yerine ortak bir üretim ve gelişim sürecinde buluşturmalıdır.",
    concepts: ["Bireysel farklılıklar", "Potansiyel keşfi", "Fırsat eşitliği", "Öğrenci merkezli gelişim", "Birlikte üretim", "Disiplinler arası öğrenme", "Tamamlayıcı beceriler"],
    sections: [
      { title: "Yaklaşımın özü", text: "Farklı ilgi, beceri ve okul deneyimine sahip öğrenciler bir araya geldiğinde birbirlerinin eksiklerini değil, güçlü yönlerini tamamlar. Tamamlayıcı Potansiyeller, öğrencileri kıyaslamak yerine bu tamamlayıcılığı görünür kılan ve ortak üretime dönüştüren bir eğitim yaklaşımıdır." },
      { title: "Uygulama alanları", text: "Yaklaşım, BİLSEM ve meslek lisesi öğrencilerinin birlikte çalıştığı ortak projelerde uygulanıyor. Zonguldak Mesleki ve Teknik Anadolu Lisesi ile Kdz. Ereğli BİLSEM öğrencilerinden oluşan karma FOCUS Takımı bu çalışmalardan biridir." },
      { title: "Araştırma boyutu", text: "Yaklaşım üzerine akademik çalışma sürmektedir. Kuramsal temeller, uygulama basamakları ve saha deneyimleri değerlendirildikçe bu sayfada paylaşılacaktır." },
    ],
    status: "Geliştirme ve araştırma aşamasında bir eğitim yaklaşımıdır.",
  },
  international: {
    title: "Uluslararası Çalışmalar",
    intro: "Erasmus+ ve gençlik alanındaki uluslararası programlarda proje temsilciliği, eğitim faaliyetleri ve proje geliştirme çalışmalarında yer alıyorum. BiTekGenç Derneğinin kurucusu olarak gençlerin ve eğitimcilerin uluslararası öğrenme fırsatlarına erişimini destekliyorum.",
    items: [
      { title: "Erasmus+ KA226 projesi", place: "Gijón, İspanya", date: "2021", org: "", role: "Proje temsilcisi", text: "Dijital eğitimde yenilikçi yaklaşımlar üzerine uluslararası proje temsilciliği.", url: "" },
      { title: "BiTriMulti eğitim faaliyeti", place: "Lüksemburg", date: "", org: "", role: "Katılımcı", text: "", url: "" },
      { title: "Youth@Work Dijital Yetkinlik Forumu", place: "Antalya", date: "12-15 Aralık 2025", org: "", role: "Katılımcı", text: "", url: "/blog/youthwork-forum-antalya" },
      { title: "SALTO-YOUTH EECA ortaklık geliştirme faaliyeti", place: "İstanbul", date: "", org: "", role: "Katılımcı", text: "", url: "" },
      { title: "AI Ethics on Stage (Erasmus+ KA153)", place: "", date: "", org: "", role: "Proje geliştirme", text: "Kabul edilen projenin geliştirilmesinde görev aldım.", url: "" },
      { title: "Erasmus+ KA152, KA153 ve KA210 projeleri", place: "", date: "", org: "", role: "Proje geliştirme", text: "Proje geliştirme çalışmalarında görev aldım.", url: "" },
      { title: "Erasmus+ KA220 İş Birliği Ortaklıkları", place: "", date: "", org: "", role: "Proje hazırlığı", text: "Hâlen bu kapsamda proje hazırlıyorum.", url: "" },
    ],
  },
  contact: {
    title: "İletişim",
    intro: "Akademik iş birlikleri, eğitim etkinlikleri, proje ortaklıkları ve konuşmacı davetleri için e-posta yoluyla ulaşabilirsiniz.",
    topics: ["Akademik iş birlikleri", "Eğitim etkinlikleri", "Proje ortaklıkları", "Konuşmacı davetleri"],
  },
  menu: [
    { key: "anasayfa", label: "Ana Sayfa", visible: true },
    { key: "hakkimda", label: "Hakkımda", visible: true },
    { key: "egitim", label: "Eğitim ve Mentörlük", visible: true },
    { key: "projeler", label: "Projeler", visible: true },
    { key: "uluslararasi", label: "Uluslararası", visible: true },
    { key: "basinda", label: "Basında", visible: true },
    { key: "galeri", label: "Galeri", visible: true },
    { key: "iletisim", label: "İletişim", visible: true },
    { key: "yorum", label: "Yorum yaz", visible: false },
    { key: "basvur", label: "Başvur", visible: false },
    { key: "mentorluk", label: "Mentörlük (eski sayfa)", visible: false },
    { key: "basarilar", label: "Başarılar", visible: false },
    { key: "blog", label: "Blog", visible: false },
  ],
  home: [
    { key: "motto", label: "Eğitim. Teknoloji. Etki.", visible: true },
    { key: "manifesto", label: "Eğitim vizyonum", visible: true },
    { key: "potentials", label: "Tamamlayıcı Potansiyeller", visible: true },
    { key: "projects", label: "Öne çıkan projeler", visible: true },
    { key: "international", label: "Uluslararası çalışmalar", visible: true },
    { key: "press", label: "Basında öne çıkanlar", visible: true },
    { key: "contact", label: "İletişim", visible: true },
    { key: "testimonials", label: "Yorumlar", visible: false },
    { key: "programs", label: "Mentörlük süreci", visible: false },
    { key: "parents", label: "Veliler için kısaca", visible: false },
    { key: "posts", label: "Blog yazıları", visible: false },
    { key: "apply", label: "Başvuru çağrısı", visible: false },
  ],
  categories: ["Girişimcilik", "Proje", "Yarışma", "Teknoloji", "Sosyal etki", "Ödül"],
  links: [],
  kvkk: `Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") kapsamında, sitedeki görüş ve yorum formu aracılığıyla paylaştığınız kişisel verilerin işlenmesine ilişkin sizi bilgilendirmek amacıyla hazırlanmıştır.

Veri sorumlusu
Müzeyyen Merve Bakangöz. İletişim: merve_hizir@hotmail.com

İşlenen veriler
Adınız, kim olduğunuz (veli, öğrenci vb.), telefon numaranız veya e-posta adresiniz ile formda yazdığınız görüş.

İşleme amacı
Görüşünüzü değerlendirmek, onayınızla sitede yayınlamak ve gerektiğinde sizinle iletişime geçmek. Telefon ve e-posta bilgisi sitede gösterilmez.

Hukuki sebep
KVKK madde 5/1 kapsamında açık rızanız.

Aktarım
Verileriniz üçüncü kişilerle paylaşılmaz. Site altyapısı için kullanılan barındırma ve veritabanı hizmet sağlayıcılarının sunucularında saklanır.

Saklama süresi
En fazla 2 yıl saklanır, ardından silinir.

Haklarınız
KVKK madde 11 kapsamında verilerinize erişme, düzeltilmesini veya silinmesini isteme haklarına sahipsiniz. Talepleriniz için yukarıdaki e-posta adresine yazabilirsiniz.

18 yaşından küçük öğrenciler için form, veli veya yasal temsilci tarafından ya da onun izniyle yapılmalıdır. Sitede öğrenci adı veya fotoğrafı yalnızca velinin izniyle yayınlanır.`,
};

export function mergeSettings(saved: Partial<Settings> | null | undefined): Settings {
  const s = { ...defaultSettings, ...(saved ?? {}) } as Settings;
  // İç içe nesneleri de tamamla
  s.hero = { ...defaultSettings.hero, ...(saved?.hero ?? {}) };
  s.parents = { ...defaultSettings.parents, ...(saved?.parents ?? {}) };
  s.apply = { ...defaultSettings.apply, ...(saved?.apply ?? {}) };
  s.about = { ...defaultSettings.about, ...(saved?.about ?? {}) };
  s.mentorship = { ...defaultSettings.mentorship, ...(saved?.mentorship ?? {}) };
  s.education = { ...defaultSettings.education, ...(saved?.education ?? {}) };
  s.potentials = { ...defaultSettings.potentials, ...(saved?.potentials ?? {}) };
  s.international = { ...defaultSettings.international, ...(saved?.international ?? {}) };
  s.contact = { ...defaultSettings.contact, ...(saved?.contact ?? {}) };
  s.projects = (s.projects ?? []).map((p) => ({ ...p, gallery: p.gallery ?? [], tags: p.tags ?? [], award: p.award ?? "" }));
  s.en = { ...defaultSettings.en, ...(saved?.en ?? {}) };
  s.theme = { ...DEFAULT_THEME, ...(saved?.theme ?? {}), ...(saved?.accent && !saved?.theme ? { accent: saved.accent } : {}) };
  s.motto = { ...defaultSettings.motto, ...(saved?.motto ?? {}) };
  s.manifesto = { ...defaultSettings.manifesto, ...(saved?.manifesto ?? {}) };
  // Menü/bölüm listelerine sonradan eklenen anahtarları da göster
  s.menu = completeList(saved?.menu, defaultSettings.menu);
  s.home = completeList(saved?.home, defaultSettings.home);
  return s;
}

function completeList<T extends { key: string }>(saved: T[] | undefined, defaults: T[]): T[] {
  if (!saved?.length) return defaults;
  const known = new Set(saved.map((i) => i.key));
  return [...saved.filter((i) => defaults.some((d) => d.key === i.key)), ...defaults.filter((d) => !known.has(d.key))];
}
