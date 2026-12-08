import { getDictionary, type Locale } from "@/lib/i18n";

export function Principles({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).principles;

  return (
    <section id="principles" aria-labelledby="principles-title" className="principles-section">
      <div className="section-shell principles-layout">
        <h2 id="principles-title" className="section-title">
          {t.title}
        </h2>
        <ul className="principles-grid">
          {t.items.map((item) => (
            <li key={item.title} className="principle">
              <h3 className="principle-title">{item.title}</h3>
              <p className="principle-text">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
