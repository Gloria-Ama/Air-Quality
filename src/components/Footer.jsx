export default function Footer({ t }) {
  return (
    <footer className="footer">
      <p>
        <strong>{t.footerSynthetic}</strong>
      </p>
      <p>{t.footerSource}</p>
      <p>{t.footerBuiltWith}</p>
    </footer>
  );
}
