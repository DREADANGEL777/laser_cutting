import "./Products.css";

import { motion } from "framer-motion";

import { useLang } from "../../i18n/useLang";

import Container from "../../common/Container/Container";
import Badge from "../../common/Badge/Badge";

import img1 from "../../assets/images/service-1.webp";
import img2 from "../../assets/images/service-2.webp";
import img3 from "../../assets/images/service-3.webp";
import img4 from "../../assets/images/service-4.webp";
import img5 from "../../assets/images/service-5.webp";
import img6 from "../../assets/images/service-6.webp";

const images = [img1, img2, img3, img4, img5, img6];

export default function Products() {
  const { t } = useLang();

  return (
    <section className="products">
      <Container>
        <Badge>{t.products.badge}</Badge>

        <h2 className="section-title">{t.products.title}</h2>

        <p className="section-subtitle">{t.products.description}</p>

        <div className="products-grid">
          {t.products.items.map((item, index) => (
            <motion.article
              className="product-card"
              key={item.title}
              whileHover={{ y: -10 }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
            >
              <div className="product-image">
                <img src={images[index]} alt={item.title} />
              </div>

              <h3>{item.title}</h3>

              <p>{item.text}</p>

              <span>→</span>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
