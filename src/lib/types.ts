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

export type MenuKey = "anasayfa" | "iletisim" | "projeler" | "galeri" | "yorum" | "mentorluk" | "egitim" | "basinda" | "basarilar" | "hakkimda" | "blog" | "basvur";
export type HomeSectionKey = "motto" | "testimonials" | "projects" | "manifesto" | "parents" | "achievements" | "programs" | "posts" | "apply";

export type ProjectItem = { title: string; tagline: string; text: string; image: string; url: string; gallery: string[]; tags: string[]; award: string; hidden?: boolean; education?: boolean };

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
  hero: { title: string; text: string; note: string };
  stats: { value: string; label: string }[];
  motto: { words: string; sub: string; line: string };
  manifesto: { title: string; lines: string[]; closing: string };
  projects: ProjectItem[];
  projectPhotos: boolean;
  gallery: { url: string; caption: string }[];
  testimonials: { quote: string; name: string; role: string }[];
  en: EnglishContent;
  parents: { title: string; items: { q: string; a: string }[] };
  apply: { title: string; text: string };
  about: { title: string; text: string };
  mentorship: { title: string; text: string; steps: { title: string; text: string }[] };
  education: { title: string; intro: string; sections: { title: string; sub: string; text: string }[] };
  menu: { key: MenuKey; label: string; visible: boolean }[];
  home: { key: HomeSectionKey; label: string; visible: boolean }[];
  categories: string[];
  links: { label: string; url: string }[];
  kvkk: string;
};
