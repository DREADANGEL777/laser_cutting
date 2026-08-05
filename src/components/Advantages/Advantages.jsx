import "./Advantages.css";

import { motion } from "framer-motion";

import {
  FaBullseye,
  FaClock,
  FaFileCode,
  FaIndustry,
  FaCheckCircle,
  FaHandsHelping,
} from "react-icons/fa";

import { useLang } from "../../i18n/useLang";

import Container from "../../common/Container/Container";
import Badge from "../../common/Badge/Badge";
import cnc from "../../assets/images/cnc-prod.webp";

const icons = [
  FaBullseye,
  FaClock,
  FaFileCode,
  FaIndustry,
  FaCheckCircle,
  FaHandsHelping,
];

export default function Advantages() {
  const { t } = useLang();

  return (
    <section className="advantages">
      <Container>
        <Badge>{t.advantages.badge}</Badge>

        <h2 className="section-title">{t.advantages.title}</h2>

        <p className="section-subtitle">{t.advantages.description}</p>

        <div className="advantages-layout">
          <div className="advantages-grid">
            {t.advantages.items.map((item, index) => {
              const Icon = icons[index];

              return (
                <motion.article
                  className="advantage-card"
                  key={item.title}
                  initial={{
                    opacity: 0,
                    y: 30,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    delay: index * 0.08,
                  }}
                >
                  <div className="advantage-icon">
                    <Icon />
                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.text}</p>
                </motion.article>
              );
            })}
          </div>

          <div className="advantages-image">
            <img src={cnc} alt="advantage img" />
          </div>
        </div>
      </Container>
    </section>
  );
}
