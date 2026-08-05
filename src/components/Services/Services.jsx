import "./Services.css";

import { motion } from "framer-motion";

import { useLang } from "../../i18n/useLang";

import Container from "../../common/Container/Container";
import Badge from "../../common/Badge/Badge";

import laserImg from "../../assets/images/3.webp";
import cncImg from "../../assets/images/4.webp";

const imgs = {
  "Laser Cutting": laserImg,
  "Лазерне різання фанери": laserImg,
  "CNC Routing": cncImg,
  "ЧПУ фрезерування": cncImg,
};
export default function Services() {
  const { t } = useLang();

  return (
    <section className="services" id="services">
      <Container>
        <Badge>{t.services.badge}</Badge>

        <h2 className="section-title">{t.services.title}</h2>

        <p className="section-subtitle">{t.services.description}</p>

        <div className="services-list">
          {t.services.items.map((item) => (
            <motion.article
              className="service-block"
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="service-image">
                <img src={imgs[item.title]} alt={item.title} />
              </div>

              <div className="service-content">
                <h3>{item.title}</h3>

                <p>{item.text}</p>

                <ul>
                  {item.features.map((feature) => (
                    <li key={feature}>✓ {feature}</li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
