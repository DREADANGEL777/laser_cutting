import "./Hero.css";
import { useLang } from "../../i18n/useLang";

export default function Hero() {
  const { t } = useLang();

  return (
    <section className="hero">

      <div className="hero-bg"></div>

      <div className="container hero-container">

        <div className="hero-content">

          <span className="hero-badge">
            {t.hero.badge}
          </span>

          <h1>
            {t.hero.title1}
            <span> {t.hero.title2} </span>
            {t.hero.title3}
          </h1>

          <p>
            {t.hero.description}
          </p>

          <div className="hero-buttons">

            <a href="#contact" className="btn">
              {t.hero.buttonPrimary}
            </a>

            <a href="#gallery" className="btn btn-outline">
              {t.hero.buttonSecondary}
            </a>

          </div>

          <div className="hero-features">

            <div>
              <strong>0.1 мм</strong>
              <span>{t.hero.stat1}</span>
            </div>

            <div>
              <strong>1–3</strong>
              <span>{t.hero.stat2}</span>
            </div>

            <div>
              <strong>1000+</strong>
              <span>{t.hero.stat3}</span>
            </div>

          </div>

        </div>

        <div className="hero-image">

          <div className="machine-card">

            <div className="machine-placeholder">

              <h3>Laser CNC</h3>

              <p>Photo / Video</p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}