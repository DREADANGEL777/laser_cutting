import "./About.css";

import { motion } from "framer-motion";

import { useLang } from "../../i18n/useLang";

import Container from "../../common/Container/Container";
import Badge from "../../common/Badge/Badge";

export default function About() {
  const { t } = useLang();

  return (
    <section className="about" id="about">
      <Container>
        <div className="about-grid">
          <motion.div
            className="about-content"
            initial={{
              opacity: 0,
              x: -40,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.7,
            }}
          >
            <Badge>{t.about.badge}</Badge>

            <h2 className="section-title">{t.about.title}</h2>

            <p className="section-subtitle">{t.about.description}</p>

            <div className="about-stats">
              {t.about.stats.map((item) => (
                <div className="about-stat" key={item.label}>
                  <strong>{item.value}</strong>

                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="about-image"
            initial={{
              opacity: 0,
              scale: 0.9,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.8,
            }}
          >
            <div className="about-image-box">
              <div>
                <h3>{t.about.imageTitle}</h3>

                <p>{t.about.imageText}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
