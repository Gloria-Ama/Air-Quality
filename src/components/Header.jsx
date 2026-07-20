export default function Header({ t, lang, setLang }) {
  return (
    <header className="header">
      <div>
        <p className="header__eyebrow">{t.eyebrow}</p>
        <h1 className="header__title">{t.title}</h1>
        <p className="header__subtitle">{t.subtitle}</p>
      </div>

      <div className="lang-toggle" role="group" aria-label="Language selector / Sélecteur de langue">
        <button
          type="button"
          aria-pressed={lang === "fr"}
          onClick={() => setLang("fr")}
        >
          FR
        </button>
        <button
          type="button"
          aria-pressed={lang === "en"}
          onClick={() => setLang("en")}
        >
          EN
        </button>
      </div>
    </header>
  );
}
