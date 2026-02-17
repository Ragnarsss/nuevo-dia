import styles from "./ServiciosPage.module.css";
import { Truck, Shield, CreditCard, HelpCircle } from "lucide-react";

export const ServiciosPage = () => {
  const services = [
    {
      icon: Truck,
      title: "Envíos a Todo el País",
      description:
        "Enviamos tus productos de forma rápida y segura. Envío gratis en compras superiores a $30.000.",
      details: [
        "Envío gratis sobre $30.000",
        "Entrega en 3-5 días hábiles",
        "Seguimiento en tiempo real",
      ],
    },
    {
      icon: Shield,
      title: "Garantía de Satisfacción",
      description:
        "Si no estás 100% satisfecho con tu compra, te devolvemos tu dinero sin preguntas.",
      details: [
        "30 días de garantía",
        "Proceso simple y rápido",
        "Reembolso completo",
      ],
    },
    {
      icon: CreditCard,
      title: "Métodos de Pago",
      description:
        "Aceptamos múltiples formas de pago para tu comodidad y seguridad.",
      details: [
        "Tarjetas de crédito/débito",
        "Transferencia bancaria",
        "Efectivo contra entrega",
      ],
    },
    {
      icon: HelpCircle,
      title: "Atención al Cliente",
      description:
        "Nuestro equipo está disponible para ayudarte con cualquier consulta.",
      details: [
        "Lunes a Viernes 9am - 6pm",
        "Respuesta en menos de 24hrs",
        "WhatsApp y Email",
      ],
    },
  ];

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <div className={styles.container}>
          <h1 className={styles.title}>Nuestros Servicios</h1>
          <p className={styles.subtitle}>
            Tu satisfacción es nuestra prioridad
          </p>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.container}>
          <div className={styles.grid}>
            {services.map((service, index) => (
              <div key={index} className={styles.card}>
                <div className={styles.iconContainer}>
                  <service.icon size={40} />
                </div>
                <h2 className={styles.cardTitle}>{service.title}</h2>
                <p className={styles.cardDescription}>{service.description}</p>
                <ul className={styles.detailsList}>
                  {service.details.map((detail, idx) => (
                    <li key={idx} className={styles.detailItem}>
                      <span className={styles.checkmark}>✓</span>
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className={styles.faq}>
            <h2 className={styles.faqTitle}>Preguntas Frecuentes</h2>
            <div className={styles.faqGrid}>
              <div className={styles.faqItem}>
                <h3 className={styles.question}>
                  ¿Son realmente naturales todos los productos?
                </h3>
                <p className={styles.answer}>
                  Sí, todos nuestros productos están elaborados con ingredientes
                  100% naturales y orgánicos. No utilizamos químicos dañinos,
                  parabenos, ni sulfatos.
                </p>
              </div>
              <div className={styles.faqItem}>
                <h3 className={styles.question}>¿Cuánto dura la entrega?</h3>
                <p className={styles.answer}>
                  El tiempo de entrega es de 3 a 5 días hábiles dependiendo de
                  tu ubicación. Te enviaremos un código de seguimiento para que
                  puedas rastrear tu pedido.
                </p>
              </div>
              <div className={styles.faqItem}>
                <h3 className={styles.question}>
                  ¿Puedo devolver un producto?
                </h3>
                <p className={styles.answer}>
                  Sí, tienes 30 días para devolver cualquier producto si no
                  estás satisfecho. Contacta a nuestro equipo y te ayudaremos
                  con el proceso.
                </p>
              </div>
              <div className={styles.faqItem}>
                <h3 className={styles.question}>
                  ¿Los productos son aptos para todo tipo de piel?
                </h3>
                <p className={styles.answer}>
                  Nuestros productos son naturales y suaves, aptos para la
                  mayoría de tipos de piel. Si tienes alguna condición
                  específica, consulta con tu dermatólogo antes de usar.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
