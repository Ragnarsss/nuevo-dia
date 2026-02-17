import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import styles from "./CTA2.module.css";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useLenisScroll } from "@/hooks/useLenisScroll";
import { scaleIn, parallaxLayers } from "@/lib/animations";

export const CTA2 = () => {
  const { ref, controls } = useScrollAnimation();
  const sectionRef = useRef<HTMLElement>(null);
  const { direction } = useLenisScroll();

  // Parallax effect con zoom
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], parallaxLayers.slow.y);

  // Escala de círculo decorativo basada en scroll
  const circleScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [1, 1.15, 1.3],
  );

  return (
    <section id="cta-2" ref={sectionRef} className={styles.cta}>
      {/* Círculo decorativo animado */}
      <motion.div
        className={styles.decorativeCircle}
        style={{
          scale: circleScale,
          filter: direction === 1 ? "brightness(1)" : "brightness(0.95)",
        }}
      />
      <div className={styles.overlay}></div>
      <motion.div
        className={styles.content}
        ref={ref}
        initial="hidden"
        animate={controls}
        variants={scaleIn}
        style={{ y: contentY }}
      >
        <h2 className={styles.title}>
          ¿Ya estás listo para el cambio natural?
        </h2>
        <p className={styles.subtitle}>
          <strong>Compra ahora y transforma tu rutina.</strong> Nuestros
          productos naturales están volando de las estancias, gracias a que
          nuestros clientes tienen{" "}
          <strong>confianza absoluta en nuestra calidad y compromiso.</strong>
        </p>
        <Button className={styles.ctaButton} size="lg">
          <ShoppingBag size={20} />
          Comprar Ahora
        </Button>
      </motion.div>
    </section>
  );
};
