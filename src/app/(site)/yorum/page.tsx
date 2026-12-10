import type { Metadata } from "next";
import { CommentForm } from "./CommentForm";

export const metadata: Metadata = {
  alternates: { canonical: "/yorum" },
  title: "Yorum yaz",
  description: "Deneyiminizi paylaşın. Yorumlar onaylandıktan sonra yayınlanır.",
};

export default function Page() {
  return (
    <>
      <header className="page-head">
        <h1 className="h-page">Deneyiminizi paylaşın</h1>
        <p className="lede">Veli ya da öğrenci olarak birkaç cümle yazın. Yorumunuz okunup onaylandıktan sonra sitede yayınlanır.</p>
      </header>
      <div className="wrap" style={{ maxWidth: 860, paddingBottom: 40 }}>
        <CommentForm />
      </div>
    </>
  );
}
