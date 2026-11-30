import type { Settings } from "./types";

// Panelde hiç ayar kaydedilmemişse kullanılan başlangıç değerleri.
// Hepsi panelden değiştirilebilir.
export const defaultSettings: Settings = {
  name: "Müzeyyen Merve Bakangöz",
  shortName: "Müzeyyen Merve",
  role: "BİLSEM Bilişim Teknolojileri Öğretmeni",
  accent: "#E46A1E",
  whatsapp: "905411301980",
  instagram: "https://www.instagram.com/muzeyyen.merve",
  linkedin: "https://www.linkedin.com/in/m%C3%BCzeyyen-merve-bakang%C3%B6z-11a255197",
  email: "iletisim@muzeyyenmerve.com",
  location: "Kdz. Ereğli, Zonguldak",
  portrait: "",
  signature: "Merve",
  hero: {
    title: "Çocuğunuzun merakı bir projeye dönüşsün.",
    text: "BİLSEM öğretmeniyim. Öğrencilere TÜBİTAK ve TEKNOFEST yolunda birebir mentörlük yapıyorum.",
    note: "2025 Yılın Öğretmeni",
  },
  parents: {
    title: "Veliler için kısaca",
    items: [
      { q: "Kimler için?", a: "Proje yapmak isteyen ortaokul ve lise öğrencileri." },
      { q: "Nasıl?", a: "Haftalık birebir görüşme, fikirden sunuma kadar." },
      { q: "Ne kadar sürer?", a: "Yarışma takvimine göre 3 ile 6 ay." },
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
    text: "Fikri birlikte netleştiriyor, yarışma takvimine göre adım adım ilerliyoruz.",
    steps: [
      { title: "Ön görüşme", text: "Öğrenci ve veliyle tanışıyor, ilgi alanını konuşuyoruz." },
      { title: "Fikir ve plan", text: "Uygun yarışmayı seçip proje planını çıkarıyoruz." },
      { title: "Geliştirme", text: "Haftalık görüşmelerle prototip ve raporu hazırlıyoruz." },
      { title: "Sunum ve başvuru", text: "Jüri sunumuna ve son başvuruya hazırlanıyoruz." },
    ],
  },
  menu: [
    { key: "mentorluk", label: "Mentörlük", visible: true },
    { key: "basarilar", label: "Başarılar", visible: true },
    { key: "hakkimda", label: "Hakkımda", visible: true },
    { key: "blog", label: "Blog", visible: false },
    { key: "basvur", label: "Başvur", visible: true },
  ],
  home: [
    { key: "parents", label: "Veliler için kısaca", visible: true },
    { key: "achievements", label: "Son başarılar", visible: true },
    { key: "programs", label: "Programlar", visible: true },
    { key: "posts", label: "Blog yazıları", visible: false },
    { key: "apply", label: "Başvuru çağrısı", visible: true },
  ],
  categories: ["TÜBİTAK", "TEKNOFEST", "Robotik", "Ödül", "Proje", "Uluslararası"],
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

18 yaşından küçük öğrenciler için başvuru, veli veya yasal temsilci tarafından ya da onun izniyle yapılmalıdır. Başarı Duvarı'nda öğrenci adı veya fotoğrafı yalnızca velinin izniyle yayınlanır.`,
};

export function mergeSettings(saved: Partial<Settings> | null | undefined): Settings {
  const s = { ...defaultSettings, ...(saved ?? {}) } as Settings;
  // İç içe nesneleri de tamamla
  s.hero = { ...defaultSettings.hero, ...(saved?.hero ?? {}) };
  s.parents = { ...defaultSettings.parents, ...(saved?.parents ?? {}) };
  s.apply = { ...defaultSettings.apply, ...(saved?.apply ?? {}) };
  s.about = { ...defaultSettings.about, ...(saved?.about ?? {}) };
  s.mentorship = { ...defaultSettings.mentorship, ...(saved?.mentorship ?? {}) };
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
