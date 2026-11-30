type T = { quote: string; name: string; role: string };

export function Testimonials({ items, title = "Veliler ve öğrenciler ne diyor?" }: { items: T[]; title?: string }) {
  const list = items.filter((t) => t.quote);
  if (!list.length) return null;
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
    </section>
  );
}
