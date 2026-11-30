import type { Metadata, Viewport } from "next";
import "./panel.css";

export const metadata: Metadata = {
  title: { default: "Panel", template: "%s · Panel" },
  robots: { index: false, follow: false },
  manifest: "/panel.webmanifest",
  appleWebApp: { capable: true, title: "Panel", statusBarStyle: "default" },
};

export const viewport: Viewport = { themeColor: "#F6F3ED" };

export default function PanelRoot({ children }: LayoutProps<"/panel">) {
  return <div className="pn">{children}</div>;
}
