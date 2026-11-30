import type { Settings } from "./types";

// Panelde hiç ayar kaydedilmemişse kullanılan başlangıç değerleri.
// Hepsi panelden değiştirilebilir.
export const defaultSettings: Settings = {
  name: "Müzeyyen Merve Bakangöz",
  shortName: "Müzeyyen Merve",
  role: "Mentör ve eğitim teknoloğu",
  accent: "#1E2D4F",
  whatsapp: "905411301980",
  instagram: "https://www.instagram.com/muzeyyen.merve",
  linkedin: "https://www.linkedin.com/in/m%C3%BCzeyyen-merve-bakang%C3%B6z-11a255197",
  email: "iletisim@muzeyyenmerve.com",
  location: "Kdz. Ereğli, Zonguldak",
  portrait: "",
  signature: "Merve",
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
  projects: [
    { title: "Tamamlayıcı Potansiyeller", tagline: "Eğitimde görünmez sınırları aşmak", text: "", image: "", url: "", gallery: [], tags: ["Toplumsal etki"], award: "" },
    { title: "İnsansız Hava Aracı", tagline: "Aeromind İHA Takımı, kurumlar arası iş birliği", text: "Rehberliğini yaptığım Aeromind İHA Takımı, TEKNOFEST Liseler Arası İnsansız Hava Araçları Yarışması'nda Türkiye üçüncüsü oldu (2026).\n\nTakım: Suveybe Yüksel, Neşe Bahadır, Tuğçe Yıldırım, Ahmet Emre Yaşar, Nuri Demir Dikmen, Batuhan Tektaş.", image: "https://cejivhkefrselwexcddp.supabase.co/storage/v1/object/public/media/posts/aeromind-iha-atolyesi.jpg", url: "https://www.zhaber.com.tr/eregli-bilsem-teknofesti-salladi-iki-turkiye-derecesi", gallery: [], tags: ["TEKNOFEST", "İHA", "Öğrenci takımı"], award: "Türkiye 3.'sü" },
    { title: "Polestar", tagline: "Kutup araştırmaları", text: "Danışmanlığını yaptığım Polestar Takımı, TÜBİTAK 2204-C Kutup Araştırmaları yarışmasında Türkiye ikincisi oldu (2024).", image: "", url: "https://zonguldak.meb.gov.tr/www/kutup-arastirmalarinda-turkiye-ikincisi-polestar-takimi-gururlandirdi/icerik/3768", gallery: [], tags: ["TÜBİTAK", "Bilim"], award: "Türkiye 2.'si" },
    { title: "İklim Değişikliği Araştırması", tagline: "Lise öğrencileriyle TÜBİTAK 2204-C projesi", text: "Danışmanlığını üstlendiğim öğrencilerimiz, TÜBİTAK 2204-C Lise Öğrencileri İklim Değişikliği Araştırma Projeleri Yarışması'nın Türkiye finaline yükseldi (2026).\n\nFinalist öğrenciler: Suveybe Yüksel, Nuri Demir Dikmen ve Ahmet Emre Yaşar.", image: "https://cejivhkefrselwexcddp.supabase.co/storage/v1/object/public/media/posts/tubitak-2204c-ogrenciler.jpg", url: "", gallery: [], tags: ["TÜBİTAK", "İklim"], award: "Türkiye finali" },
    { title: "Quantum VR", tagline: "Sanal gerçeklik ile kuantum eğitimi", text: "", image: "", url: "", gallery: [], tags: ["Sanal gerçeklik"], award: "" },
    { title: "Sessizliğin Sesi", tagline: "İşitme engelli bireyler için erişilebilir teknoloji", text: "", image: "", url: "", gallery: [], tags: ["Erişilebilirlik"], award: "" },
    { title: "FOCUS", tagline: "Gençlik ve teknoloji girişimciliği", text: "", image: "", url: "", gallery: [], tags: ["Girişimcilik"], award: "Türkiye 3.'sü" },
  ],
  gallery: [
    { url: "https://cejivhkefrselwexcddp.supabase.co/storage/v1/object/public/media/galeri/genctek-zirvesi-plaket.jpg", caption: "GençTek Zirvesi, Ankara" },
    { url: "https://cejivhkefrselwexcddp.supabase.co/storage/v1/object/public/media/galeri/genctek-zirvesi-grup.jpg", caption: "GençTek Zirvesi, Ankara" },
    { url: "https://cejivhkefrselwexcddp.supabase.co/storage/v1/object/public/media/galeri/genctek-zirvesi-sahne.jpg", caption: "GençTek Zirvesi, Ankara" },
    { url: "https://cejivhkefrselwexcddp.supabase.co/storage/v1/object/public/media/galeri/tubitak-2204c-ogrenciler.jpg", caption: "TÜBİTAK 2204-C finalist öğrencilerimle" },
    { url: "https://cejivhkefrselwexcddp.supabase.co/storage/v1/object/public/media/galeri/aeromind-iha-atolyesi.jpg", caption: "Aeromind İHA Takımı atölyesi" },
    { url: "https://cejivhkefrselwexcddp.supabase.co/storage/v1/object/public/media/galeri/youthwork-antalya-salon.jpg", caption: "Youth@Work Dijital Yetkinlik Forumu, Antalya" },
    { url: "https://cejivhkefrselwexcddp.supabase.co/storage/v1/object/public/media/galeri/paydaslar-kahvaltisi.jpg", caption: "Kurumsal ziyaretler ve forumlar" },
    { url: "https://cejivhkefrselwexcddp.supabase.co/storage/v1/object/public/media/galeri/yilin-ogretmeni-cicekler.jpg", caption: "2025 Yılın Öğretmeni" },
  ],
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
  menu: [
    { key: "projeler", label: "Projeler", visible: true },
    { key: "mentorluk", label: "Mentörlük", visible: true },
    { key: "basarilar", label: "Başarılar", visible: false },
    { key: "galeri", label: "Galeri", visible: true },
    { key: "hakkimda", label: "Hakkımda", visible: true },
    { key: "blog", label: "Blog", visible: false },
    { key: "basvur", label: "Başvur", visible: true },
  ],
  home: [
    { key: "motto", label: "Eğitim. Teknoloji. Etki.", visible: true },
    { key: "projects", label: "Öne çıkan projeler", visible: true },
    { key: "manifesto", label: "Manifesto", visible: true },
    { key: "programs", label: "Mentörlük süreci", visible: true },
    { key: "parents", label: "Veliler için kısaca", visible: true },
    { key: "posts", label: "Blog yazıları", visible: false },
    { key: "apply", label: "Başvuru çağrısı", visible: true },
  ],
  categories: ["Girişimcilik", "Proje", "Yarışma", "Teknoloji", "Sosyal etki", "Ödül"],
  links: [],
  kvkk: `Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") kapsamında, başvuru formu aracılığıyla paylaştığınız kişisel verilerin işlenmesine ilişkin sizi bilgilendirmek amacıyla hazırlanmıştır.

Veri sorumlusu
Müzeyyen Merve Bakangöz. İletişim: iletisim@muzeyyenmerve.com

İşlenen veriler
Öğrencinin adı ve sınıfı, velinin adı, telefon numarası ve e-posta adresi ile formda yazdığınız mesaj.

İşleme amacı
Mentörlük başvurunuzu değerlendirmek, sizinle iletişime geçmek ve ön görüşme planlamak.

Hukuki sebep
KVKK madde 5/1 kapsamında açık rızanız ve bir sözleşmenin kurulması için gerekli olması.

Aktarım
Verileriniz üçüncü kişilerle paylaşılmaz. Site altyapısı için kullanılan barındırma ve veritabanı hizmet sağlayıcılarının sunucularında saklanır.

Saklama süresi
Başvuru sonuçlandıktan sonra en fazla 2 yıl saklanır, ardından silinir.

Haklarınız
KVKK madde 11 kapsamında verilerinize erişme, düzeltilmesini veya silinmesini isteme haklarına sahipsiniz. Talepleriniz için yukarıdaki e-posta adresine yazabilirsiniz.

18 yaşından küçük öğrenciler için başvuru, veli veya yasal temsilci tarafından ya da onun izniyle yapılmalıdır. Sitede öğrenci adı veya fotoğrafı yalnızca velinin izniyle yayınlanır.`,
};

export function mergeSettings(saved: Partial<Settings> | null | undefined): Settings {
  const s = { ...defaultSettings, ...(saved ?? {}) } as Settings;
  // İç içe nesneleri de tamamla
  s.hero = { ...defaultSettings.hero, ...(saved?.hero ?? {}) };
  s.parents = { ...defaultSettings.parents, ...(saved?.parents ?? {}) };
  s.apply = { ...defaultSettings.apply, ...(saved?.apply ?? {}) };
  s.about = { ...defaultSettings.about, ...(saved?.about ?? {}) };
  s.mentorship = { ...defaultSettings.mentorship, ...(saved?.mentorship ?? {}) };
  s.projects = (s.projects ?? []).map((p) => ({ ...p, gallery: p.gallery ?? [], tags: p.tags ?? [], award: p.award ?? "" }));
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
