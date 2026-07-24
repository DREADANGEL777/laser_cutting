import "./FAQ.css";

import { useState } from "react";

import { motion } from "framer-motion";

import { useLang } from "../../i18n/useLang";

import Container from "../../common/Container/Container";
import Badge from "../../common/Badge/Badge";

export default function FAQ() {
  const { t } = useLang();

  const [active, setActive] = useState(null);

  return (
    <section className="faq">
      <Container>
        <Badge>{t.faq.badge}</Badge>

        <h2 className="section-title">{t.faq.title}</h2>

        <p className="section-subtitle">{t.faq.description}</p>

        <div className="faq-list">
          {t.faq.items.map((item, index) => (
            <motion.div
              className="faq-item"
              key={item.question}
              onClick={() => setActive(active === index ? null : index)}
            >
              <div className="faq-question">
                <h3>{item.question}</h3>

                <span>{active === index ? "−" : "+"}</span>
              </div>

              {active === index && (
                <motion.p
                  initial={{
                    height: 0,
                    opacity: 0,
                  }}
                  animate={{
                    height: "auto",
                    opacity: 1,
                  }}
                >
                  {item.answer}
                </motion.p>
              )}
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
