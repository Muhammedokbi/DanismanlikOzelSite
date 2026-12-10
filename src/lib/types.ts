export type Achievement = {
  id: string;
  slug: string;
  title: string;
  student: string | null;
  category: string;
  summary: string | null;
  body: string | null;
  image_url: string | null;
  happened_on: string;
  source: "manual" | "instagram" | "linkedin";
  source_url: string | null;
  featured: boolean;
  published: boolean;
};

export type Program = {
  id: string;
  slug: string;
  title: string;
  for_whom: string | null;
  how: string | null;
  duration: string | null;
  summary: string | null;
  body: string | null;
  image_url: string | null;
  sort: number;
  published: boolean;
};

export type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  body: string | null;
  image_url: string | null;
  published_on: string;
  published: boolean;
};

export type AboutItem = {
  id: string;
  kind: "timeline" | "award" | "press";
  year: string | null;
  title: string;
  detail: string | null;
  url: string | null;
  sort: number;
};

export type SocialPost = {
  id: string;
  source: "instagram" | "linkedin";
  external_id: string;
  url: string;
  caption: string | null;
  image_url: string | null;
  posted_at: string | null;
  status: "new" | "achievement" | "hidden";
  achievement_id: string | null;
};

export type Application = {
  id: string;
  student_name: string;
  parent_name: string;
  phone: string;
  email: string | null;
  grade: string | null;
  program: string | null;
  message: string | null;
  kvkk_consent: boolean;
  parent_consent: boolean;
  status: "new" | "contacted" | "done";
  created_at: string;
};

export type MenuKey = "anasayfa" | "iletisim" | "projeler" | "galeri" | "yorum" | "mentorluk" | "egitim" | "basinda" | "basarilar" | "hakkimda" | "blog" | "basvur" | "uluslararasi";
export type HomeSectionKey = "potentials" | "international" | "press" | "contact" | "motto" | "testimonials" | "projects" | "manifesto" | "parents" | "achievements" | "programs" | "posts" | "apply";

export type ProjectItem = { title: string; tagline: string; text: string; image: string; url: string; gallery: string[]; tags: string[]; award: string; hidden?: boolean; education?: boolean;
  /** Projeler sayfasındaki grup (ör. Bilimsel Araştırmalar) */
  category?: string;
  /** Bağlantı için sabit adres (çeviride başlık değişse de link aynı kalır) */
  slug?: string;
  /** Detay sayfasında başlıklı alanlar; boş olan gösterilmez */
  goal?: string; problem?: string; method?: string; tech?: string; myRole?: string; students?: string; results?: string;
};
export const PROJECT_CATEGORIES = ["Eğitim Teknolojileri", "Yapay Zekâ", "Robotik ve Kodlama", "Bilimsel Araştırmalar", "Uluslararası Projeler", "Sosyal Sorumluluk", "Öğrenci Projeleri"];
export const GALLERY_CATEGORIES = ["Eğitim faaliyetleri", "Öğrenci çalışmaları", "Proje etkinlikleri", "Uluslararası faaliyetler", "Konferanslar ve sunumlar", "Ödül ve törenler"];
export type InternationalItem = { title: string; place: string; date: string; org: string; role: string; text: string; url: string };

export type EnglishContent = {
  role: string;
  heroTitle: string;
  heroText: string;
  stats: string[];
  mottoLine: string;
  aboutTitle: string;
  aboutText: string;
  manifestoTitle: string;
  manifestoLines: string[];
  manifestoClosing: string;
  projectTaglines: Record<string, string>;
  awards: Record<string, string>;
  contactTitle: string;
  contactText: string;
  projectTitles: Record<string, string>;
  internationalTitle: string;
  internationalItems: { title: string; place: string; date: string; role: string }[];
};

export type Settings = {
  name: string;
  shortName: string;
  role: string;
  accent: string;
  theme: import("./themes").Theme;
  whatsapp: string; // 905xxxxxxxxx
  instagram: string;
  linkedin: string;
  email: string;
  location: string;
  portrait: string;
  signature: string;
  footerRole: string;
  profileStrip: string[];
  hero: { title: string; text: string; note: string };
  stats: { value: string; label: string }[];
  motto: { words: string; sub: string; line: string };
  manifesto: { title: string; lines: string[]; closing: string };
  projects: ProjectItem[];
  projectPhotos: boolean;
  gallery: { url: string; caption: string; category?: string }[];
  testimonials: { quote: string; name: string; role: string }[];
  en: EnglishContent;
  parents: { title: string; items: { q: string; a: string }[] };
  apply: { title: string; text: string };
  about: { title: string; text: string };
  mentorship: { title: string; text: string; steps: { title: string; text: string }[] };
  education: { title: string; intro: string; sections: { title: string; sub: string; text: string }[] };
  potentials: { title: string; sub: string; idea: string; concepts: string[]; sections: { title: string; text: string }[]; status: string };
  international: { title: string; intro: string; items: InternationalItem[] };
  contact: { title: string; intro: string; topics: string[] };
  menu: { key: MenuKey; label: string; visible: boolean }[];
  home: { key: HomeSectionKey; label: string; visible: boolean }[];
  categories: string[];
  links: { label: string; url: string }[];
  kvkk: string;
};
