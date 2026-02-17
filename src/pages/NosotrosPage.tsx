import styles from "./NosotrosPage.module.css";
import { Leaf, Heart, Sparkles, Users } from "lucide-react";

export const NosotrosPage = () => {
  const values = [
    {
      icon: Leaf,
      title: "100% Natural",
      description:
        "Todos nuestros productos están elaborados con ingredientes naturales y orgánicos, sin químicos dañinos.",
    },
    {
      icon: Heart,
      title: "Con Amor",
      description:
        "Cada producto es elaborado artesanalmente con dedicación y cuidado para garantizar la mejor calidad.",
    },
    {
      icon: Sparkles,
      title: "Calidad Premium",
      description:
        "Utilizamos únicamente los mejores ingredientes seleccionados cuidadosamente para tu bienestar.",
    },
    {
      icon: Users,
      title: "Comunidad",
      description:
        "Formamos parte de una comunidad comprometida con el cuidado del medio ambiente y la vida sustentable.",
    },
  ];

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <div className={styles.container}>
          <h1 className={styles.title}>Sobre Nuevo Día</h1>
          <p className={styles.subtitle}>
            Una nueva forma de cuidarte, naturalmente
          </p>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.container}>
          <div className={styles.story}>
            <h2 className={styles.sectionTitle}>Nuestra Historia</h2>
            <p className={styles.text}>
              Nuevo Día nació de la pasión por ofrecer alternativas naturales y
              saludables para el cuidado personal. Creemos que lo que ponemos en
              nuestra piel es tan importante como lo que comemos.
            </p>
            <p className={styles.text}>
              Cada producto que elaboramos está pensado para nutrir tu piel de
              manera natural, utilizando ingredientes orgánicos y procesos
              artesanales que respetan tanto tu cuerpo como el medio ambiente.
            </p>
          </div>

          <div className={styles.values}>
            <h2 className={styles.sectionTitle}>Nuestros Valores</h2>
            <div className={styles.grid}>
              {values.map((value, index) => (
                <div key={index} className={styles.card}>
                  <div className={styles.iconContainer}>
                    <value.icon size={32} />
                  </div>
                  <h3 className={styles.cardTitle}>{value.title}</h3>
                  <p className={styles.cardDescription}>{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.mission}>
            <h2 className={styles.sectionTitle}>Nuestra Misión</h2>
            <p className={styles.text}>
              Queremos que cada persona pueda acceder a productos de cuidado
              personal que sean seguros, efectivos y amigables con el planeta.
              Trabajamos día a día para crear productos que no solo cuiden tu
              piel, sino que también reflejen nuestro compromiso con un futuro
              más sostenible.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
