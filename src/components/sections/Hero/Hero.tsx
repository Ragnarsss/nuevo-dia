import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import styles from "./Hero.module.css";
import { heroBenefits } from "@/data/heroData";
import {
  fadeInUp,
  fadeInLeft,
  staggerContainer,
  parallaxLayers,
} from "@/lib/animations";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  // Parallax effect para múltiples capas
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Círculos principales - capa media
  const circlesY = useTransform(
    scrollYProgress,
    [0, 1],
    parallaxLayers.middle.y,
  );

  // Capas decorativas de fondo - más lentas
  const bgLayerY = useTransform(
    scrollYProgress,
    [0, 1],
    parallaxLayers.background.y,
  );
  const bgLayerScale = useTransform(
    scrollYProgress,
    [0, 1],
    parallaxLayers.background.scale,
  );

  // Capa superior - más rápida
  const fgLayerY = useTransform(scrollYProgress, [0, 1], parallaxLayers.fast.y);
  const fgLayerX = useTransform(scrollYProgress, [0, 1], parallaxLayers.fast.x);

  const benefits = heroBenefits.map((benefit) => ({
    icon: <benefit.icon size={24} />,
    text: benefit.text,
  }));

  return (
    <motion.section
      id="hero"
      ref={sectionRef}
      className={styles.hero}
      initial="hidden"
      animate="visible"
      variants={staggerContainer}
    >
      {/* Capa de fondo - círculos con opacidad reducida */}
      <motion.div
        className={styles.leftCircleBackground}
        style={{ y: bgLayerY, scale: bgLayerScale }}
      ></motion.div>
      <motion.div
        className={styles.rightCircleBackground}
        style={{ y: bgLayerY, scale: bgLayerScale }}
      ></motion.div>

      {/* Capa principal - círculos principales */}
      <motion.div
        className={styles.leftCircle}
        style={{ y: circlesY }}
      ></motion.div>
      <motion.div
        className={styles.rightCircle}
        style={{ y: circlesY }}
      ></motion.div>

      {/* Capa frontal - pequeños círculos decorativos */}
      <motion.div
        className={styles.leftCircleForeground}
        style={{ y: fgLayerY, x: fgLayerX }}
      ></motion.div>
      <motion.div
        className={styles.rightCircleForeground}
        style={{ y: fgLayerY, x: fgLayerX }}
      ></motion.div>

      <div className={styles.container}>
        <div className={styles.content}>
          <motion.h1 className={styles.title} variants={fadeInUp}>
            Naturaleza y Bienestar
            <br />
            en Cada Producto
          </motion.h1>
          <motion.p className={styles.subtitle} variants={fadeInUp}>
            Descubre nuestra línea de productos naturales cuidadosamente
            seleccionados para tu cuidado personal. Calidad premium que respeta
            tu piel y el medio ambiente.
          </motion.p>

          <motion.div className={styles.benefits} variants={staggerContainer}>
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                className={styles.benefit}
                variants={fadeInLeft}
              >
                <div className={styles.benefitIcon}>{benefit.icon}</div>
                <p className={styles.benefitText}>{benefit.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
