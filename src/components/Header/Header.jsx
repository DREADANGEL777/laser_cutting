import { useState } from "react";
import "./Header.css";

import { useLang } from "../../i18n/useLang";

export default function Header() {

  const { lang, setLang, t } = useLang();

  const [menuOpen, setMenuOpen] = useState(false);

  const changeLanguage = (language) => {
    setLang(language);
  };


  return (
    <header className="header">
      <div className="container header-container">
       <a href="#" className="logo">
          Laser<span>Cut</span>
        </a>

        <nav className={`nav ${menuOpen ? "active" : ""}`}>
          <a href="#home">
            {t.nav.home}
          </a>
          <a href="#services">
            {t.nav.services}
          </a>
          <a href="#gallery">
            {t.nav.gallery}
          </a>
          <a href="#faq">
            {t.nav.faq}
          </a>
        <a href="#contact">
            {t.nav.contact}
          </a>
        </nav>

        <div className="header-actions">
          <div className="language-switch">
            <button
              className={lang === "ua" ? "active" : ""}
              onClick={() => changeLanguage("ua")}
            >
              UA
            </button>
            <button
              className={lang === "en" ? "active" : ""}
              onClick={() => changeLanguage("en")}
            >
              EN
            </button>
          </div>

          <a
            href="#contact"
            className="btn header-btn"
          >
            {t.nav.order}
          </a>

          <button
            className="burger"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
}