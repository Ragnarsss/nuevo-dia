import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import styles from "./Features.module.css";
import { featuresList } from "@/data/featuresData";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import {
  fadeInUp,
  scaleIn,
  staggerContainer,
  parallaxLayers,
} from "@/lib/animations";

export const Features = () => {
  const { ref, controls } = useScrollAnimation();
  const sectionRef = useRef<HTMLElement>(null);

  // Parallax effect con zoom
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const containerY = useTransform(
    scrollYProgress,
    [0, 1],
    parallaxLayers.slow.y,
  );

  const circle1Y = useTransform(
    scrollYProgress,
    [0, 1],
    parallaxLayers.middle.y,
  );

  const circle2Y = useTransform(scrollYProgress, [0, 1], parallaxLayers.fast.y);

  const features = featuresList.map((feature) => ({
    icon: <feature.icon size={36} />,
    title: feature.title,
    description: feature.description,
  }));

  return (
    <section id="features" className={styles.features} ref={sectionRef}>
      {/* Círculos decorativos con parallax */}
      <motion.div className={styles.circleAccent1} style={{ y: circle1Y }} />
      <motion.div className={styles.circleAccent2} style={{ y: circle2Y }} />

      <motion.div
        className={styles.container}
        style={{ y: containerY }}
        ref={ref}
      >
        <motion.div
          className={styles.header}
          initial="hidden"
          animate={controls}
          variants={fadeInUp}
        >
          <h2 className={styles.title}>Innovación Natural en Cada Detalle</h2>
          <p className={styles.subtitle}>
            Combinamos ingredientes naturales con cuidado artesanal para
            ofrecerte:
          </p>
        </motion.div>

        <motion.div
          className={styles.grid}
          initial="hidden"
          animate={controls}
          variants={staggerContainer}
        >
          {features.map((feature, index) => (
            <motion.div key={index} className={styles.card} variants={scaleIn}>
              <div className={styles.cardIcon}>{feature.icon}</div>
              <h3 className={styles.cardTitle}>{feature.title}</h3>
              <p className={styles.cardDescription}>{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};
