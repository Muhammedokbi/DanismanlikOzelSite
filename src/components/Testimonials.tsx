import Link from "next/link";

type T = { quote: string; name: string; role: string };

export function Testimonials({ items, title = "Veliler ve öğrenciler ne diyor?" }: { items: T[]; title?: string }) {
  const list = items.filter((t) => t.quote);
  if (!list.length) {
    return (
      <section className="sec quote-invite" aria-labelledby="yorumlar">
        <h2 id="yorumlar" className="h-sec">Birlikte çalıştık mı?</h2>
        <p className="lede">Deneyiminizi birkaç cümleyle paylaşın; onaylandıktan sonra burada yayınlanır.</p>
        <div className="actions" style={{ marginTop: 20 }}><Link className="btn btn-alt" href="/yorum">Yorum yaz</Link></div>
      </section>
    );
  }
  return (
    <section className="sec" aria-labelledby="yorumlar">
      <h2 id="yorumlar" className="h-sec" style={{ marginBottom: 32 }}>{title}</h2>
      <ul className="quotes">
        {list.map((t, i) => (
          <li key={i}>
            <blockquote>
              <p>{t.quote}</p>
            </blockquote>
            <p className="quote-by"><b>{t.name}</b>{t.role ? <span>{t.role}</span> : null}</p>
          </li>
        ))}
      </ul>
      <div className="actions" style={{ marginTop: 32 }}><Link className="btn btn-alt" href="/yorum">Siz de yorum yazın</Link></div>
    </section>
  );
}
