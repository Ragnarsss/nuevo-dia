import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import styles from "./CTA1.module.css";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { fadeInLeft, fadeInRight, parallaxLayers } from "@/lib/animations";

export const CTA1 = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { ref, controls } = useScrollAnimation();

  // Parallax effect para múltiples capas de círculos
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Círculos principales - capa media
  const circlesY = useTransform(
    scrollYProgress,
    [0, 1],
    parallaxLayers.middle.y,
  );

  // Capas decorativas de fondo - más lentas
  const bgLayerY = useTransform(scrollYProgress, [0, 1], parallaxLayers.slow.y);
  const bgLayerX = useTransform(scrollYProgress, [0, 1], parallaxLayers.slow.x);

  // Capa superior - más rápida
  const fgLayerY = useTransform(scrollYProgress, [0, 1], parallaxLayers.fast.y);
  const fgLayerX = useTransform(scrollYProgress, [0, 1], parallaxLayers.fast.x);

  return (
    <section id="cta-1" className={styles.cta} ref={sectionRef}>
      {/* Capa de fondo - círculos con opacidad reducida */}
      <motion.div
        className={styles.textCircleBackground}
        style={{ y: bgLayerY, x: bgLayerX }}
      ></motion.div>
      <motion.div
        className={styles.imageCircleBackground}
        style={{ y: bgLayerY, x: bgLayerX }}
      ></motion.div>

      {/* Capa principal - círculos principales */}
      <motion.div
        className={styles.textCircle}
        style={{ y: circlesY }}
      ></motion.div>
      <motion.div
        className={styles.imageCircle}
        style={{ y: circlesY }}
      ></motion.div>

      {/* Capa frontal - círculos pequeños decorativos */}
      <motion.div
        className={styles.textCircleForeground}
        style={{ y: fgLayerY, x: fgLayerX }}
      ></motion.div>
      <motion.div
        className={styles.imageCircleForeground}
        style={{ y: fgLayerY, x: fgLayerX }}
      ></motion.div>

      <div className={styles.container} ref={ref}>
        <motion.div
          className={styles.content}
          initial="hidden"
          animate={controls}
          variants={fadeInLeft}
        >
          <div className={styles.textContent}>
            <h2 className={styles.title}>
              Descubre
              <br />
              El Poder
              <br />
              De lo Natural.
            </h2>
            <p className={styles.subtitle}>
              ¿Listo para transformar tu rutina con productos 100% naturales?
              Descubre nuestra colección y siente la diferencia en tu piel.
            </p>
            <Button className={styles.ctaButton} size="lg">
              <ShoppingBag size={20} />
              Ver Productos
            </Button>
          </div>
        </motion.div>

        <motion.div
          className={styles.imageContent}
          initial="hidden"
          animate={controls}
          variants={fadeInRight}
        ></motion.div>
      </div>
    </section>
  );
};
