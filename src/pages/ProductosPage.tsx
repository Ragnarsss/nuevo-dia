import styles from "./ProductosPage.module.css";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export const ProductosPage = () => {
  const products = [
    {
      category: "Jabones Naturales",
      items: [
        { name: "Jabón de Miel y Avena", price: "$8.000", size: "120g" },
        { name: "Jabón de Lavanda", price: "$8.500", size: "120g" },
        { name: "Jabón de Carbón Activado", price: "$9.000", size: "120g" },
      ],
    },
    {
      category: "Cremas y Aceites",
      items: [
        { name: "Crema Facial Hidratante", price: "$15.000", size: "50ml" },
        {
          name: "Aceite Esencial de Árbol de Té",
          price: "$12.000",
          size: "30ml",
        },
        { name: "Aceite de Coco Puro", price: "$10.000", size: "50ml" },
      ],
    },
    {
      category: "Cuidado Capilar",
      items: [
        { name: "Shampoo Herbal", price: "$10.000", size: "250ml" },
        { name: "Acondicionador Natural", price: "$11.000", size: "250ml" },
        { name: "Mascarilla Capilar", price: "$13.000", size: "200ml" },
      ],
    },
  ];

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <div className={styles.container}>
          <h1 className={styles.title}>Nuestros Productos</h1>
          <p className={styles.subtitle}>
            100% naturales, orgánicos y libres de químicos dañinos
          </p>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.container}>
          {products.map((category, idx) => (
            <CategorySection key={idx} category={category} />
          ))}
        </div>
      </div>
    </div>
  );
};

// Componente separado para cada categoría con animaciones
interface CategoryProps {
  category: {
    category: string;
    items: Array<{
      name: string;
      price: string;
      size: string;
    }>;
  };
}

const CategorySection = ({ category }: CategoryProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Movimiento horizontal basado en el número de items
  const itemCount = category.items.length;
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    ["5%", `-${(itemCount - 2) * 30}%`],
  );

  return (
    <div ref={sectionRef} className={styles.category}>
      <h2 className={styles.categoryTitle}>{category.category}</h2>

      {/* Contenedor de scroll horizontal */}
      <div className={styles.horizontalScrollContainer}>
        <motion.div className={styles.items} style={{ x }}>
          {category.items.map((item, itemIndex: number) => (
            <div key={itemIndex} className={styles.productCard}>
              <div className={styles.productInfo}>
                <h3 className={styles.productName}>{item.name}</h3>
                <p className={styles.size}>{item.size}</p>
              </div>
              <div className={styles.price}>{item.price}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};
