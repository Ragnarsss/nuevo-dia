/**
 * Barra de progreso que se llena mientras haces scroll
 * Usa Lenis para tracking del progreso
 */

import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import { useLenisScroll } from "@/hooks/useLenisScroll";

export const ScrollProgressBar = () => {
  const { progress } = useLenisScroll();
  const location = useLocation();

  // Solo mostrar en el homepage
  if (location.pathname !== "/") {
    return null;
  }

  return (
    <>
      {/* Fondo de la barra (siempre visible) */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: "4px",
          background: "rgba(162, 173, 61, 0.2)",
          zIndex: 9998,
        }}
      />
      {/* Barra de progreso */}
      <motion.div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: "4px",
          background: "linear-gradient(90deg, #a2ad3d 0%, #d4dd7f 100%)",
          transformOrigin: "0%",
          scaleX: progress,
          zIndex: 9999,
          boxShadow: "0 0 15px rgba(162, 173, 61, 0.4)",
        }}
      />
    </>
  );
};
