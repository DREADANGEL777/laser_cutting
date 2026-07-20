import "./Hero.css";

import { motion } from "framer-motion";

import { useLang } from "../../i18n/useLang";

import Container from "../../common/Container/Container";
import Badge from "../../common/Badge/Badge";
import Button from "../../common/Button/Button";


export default function Hero() {

  const { t } = useLang();


  return (

    <section className="hero" id="home">

      <div className="hero-glow"></div>


      <Container>

        <div className="hero-grid">


          <motion.div
            className="hero-content"

            initial={{
              opacity:0,
              y:40
            }}

            animate={{
              opacity:1,
              y:0
            }}

            transition={{
              duration:.8
            }}

          >


            <Badge>
              {t.hero.badge}
            </Badge>



            <h1>

              {t.hero.title1}

              <span>
                {t.hero.title2}
              </span>

              {t.hero.title3}

            </h1>



            <p>
              {t.hero.description}
            </p>



            <div className="hero-buttons">


              <Button>
                {t.hero.buttonPrimary}
              </Button>


              <Button outline>
                {t.hero.buttonSecondary}
              </Button>


            </div>



            <div className="hero-stats">


              <div>
                <strong>
                  0.1 мм
                </strong>

                <span>
                  {t.hero.stat1}
                </span>
              </div>



              <div>

                <strong>
                  1-3 дні
                </strong>

                <span>
                  {t.hero.stat2}
                </span>

              </div>



              <div>

                <strong>
                  1000+
                </strong>

                <span>
                  {t.hero.stat3}
                </span>

              </div>


            </div>



          </motion.div>





          <motion.div

            className="hero-visual"

            initial={{
              opacity:0,
              scale:.9
            }}

            animate={{
              opacity:1,
              scale:1
            }}

            transition={{
              duration:1
            }}

          >


            <div className="machine-box">


              <div className="machine-placeholder">

                <span>
                  CNC
                </span>

                <h3>
                  Laser Machine
                </h3>

                <p>
                  Photo / Video
                </p>


              </div>


            </div>


          </motion.div>


        </div>


      </Container>


    </section>

  );
}