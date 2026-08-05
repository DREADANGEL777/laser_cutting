import "./Footer.css";

import { useLang } from "../../i18n/useLang";

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div>
          <h3 className="footer-logo">POLYFORGE</h3>

          <p>{t.footer.description}</p>
        </div>

        <div>
          <h4>{t.footer.nav}</h4>

          <a href="#services">{t.footer.services}</a>

          <a href="#gallery">{t.footer.gallery}</a>

          <a href="#contact">{t.footer.contact}</a>
        </div>

        <div>
          <h4>{t.footer.contacts}</h4>

          <p>lasercuttingadmin4225@gmail.com</p>
        </div>
      </div>

      <div className="copyright">© 2026 POLYFORGE. {t.footer.rights}. {t.footer.developer}</div>
    </footer>
  );
}
