// Panel menüsü ve ikonları (sunucu ve istemci bileşenleri birlikte kullanır)
const I = {
  home: <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />,
  star: <path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1L3.2 9.4l6.1-.8z" />,
  inbox: <path d="M3 13h5l1.5 3h5L16 13h5M5 5h14l2 8v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-6z" />,
  form: <path d="M7 3h10a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm2 5h6M9 12h6m-6 4h4" />,
  more: <path d="M4 6h16M4 12h16M4 18h16" />,
  book: <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zm0 0v16M8 7h7" />,
  pen: <path d="M4 20h4L19 9l-4-4L4 16zM14 6l4 4" />,
  user: <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-8 9a8 8 0 0 1 16 0" />,
  gear: <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm8.5-3a8.5 8.5 0 0 0-.1-1.3l2-1.6-2-3.4-2.4 1a8 8 0 0 0-2.2-1.3L15.5 3h-4l-.4 2.4a8 8 0 0 0-2.2 1.3l-2.4-1-2 3.4 2 1.6a8.5 8.5 0 0 0 0 2.6l-2 1.6 2 3.4 2.4-1a8 8 0 0 0 2.2 1.3l.4 2.4h4l.4-2.4a8 8 0 0 0 2.2-1.3l2.4 1 2-3.4-2-1.6c.1-.4.1-.9.1-1.3z" />,
};

export type IconName = keyof typeof I;

export function Icon({ name }: { name: IconName }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {I[name]}
    </svg>
  );
}

export const mainLinks: { href: string; label: string; icon: IconName }[] = [
  { href: "/panel", label: "Özet", icon: "home" },
  { href: "/panel/projeler-duzenle", label: "Projeler", icon: "star" },
  { href: "/panel/sosyal", label: "Gelenler", icon: "inbox" },
  { href: "/panel/basvurular", label: "Başvurular", icon: "form" },
];
export const extraLinks: { href: string; label: string; icon: IconName }[] = [
  { href: "/panel/asistan", label: "Asistan", icon: "pen" },
  { href: "/panel/haberler", label: "Haber önerileri", icon: "inbox" },
  { href: "/panel/yorumlar", label: "Yorumlar", icon: "pen" },
  { href: "/panel/programlar", label: "Programlar", icon: "book" },
  { href: "/panel/blog", label: "Blog", icon: "pen" },
  { href: "/panel/hakkimda", label: "Hakkımda", icon: "user" },
  { href: "/panel/ayarlar", label: "Görünüm ve metinler", icon: "gear" },
  { href: "/panel/kullanicilar", label: "Kullanıcılar", icon: "user" },
];

