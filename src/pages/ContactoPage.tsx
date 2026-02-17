import styles from "./ContactoPage.module.css";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export const ContactoPage = () => {
  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <div className={styles.container}>
          <h1 className={styles.title}>Contáctanos</h1>
          <p className={styles.subtitle}>
            Estamos aquí para ayudarte con cualquier consulta
          </p>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.container}>
          <div className={styles.grid}>
            <div className={styles.info}>
              <div className={styles.section}>
                <div className={styles.iconWrapper}>
                  <MapPin size={24} />
                </div>
                <div>
                  <h2 className={styles.sectionTitle}>Dirección</h2>
                  <p className={styles.text}>
                    Av. Principal #456
                    <br />
                    Centro, Santiago
                    <br />
                    Región Metropolitana
                  </p>
                </div>
              </div>

              <div className={styles.section}>
                <div className={styles.iconWrapper}>
                  <Clock size={24} />
                </div>
                <div>
                  <h2 className={styles.sectionTitle}>Horarios de Atención</h2>
                  <div className={styles.schedule}>
                    <div className={styles.scheduleRow}>
                      <span>Lunes - Viernes</span>
                      <span>9:00 AM - 6:00 PM</span>
                    </div>
                    <div className={styles.scheduleRow}>
                      <span>Sábado</span>
                      <span>10:00 AM - 2:00 PM</span>
                    </div>
                    <div className={styles.scheduleRow}>
                      <span>Domingo</span>
                      <span>Cerrado</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className={styles.section}>
                <div className={styles.iconWrapper}>
                  <Phone size={24} />
                </div>
                <div>
                  <h2 className={styles.sectionTitle}>Teléfono</h2>
                  <p className={styles.text}>
                    <strong>Principal:</strong> +56 9 1234 5678
                    <br />
                    <strong>WhatsApp:</strong> +56 9 1234 5678
                  </p>
                </div>
              </div>

              <div className={styles.section}>
                <div className={styles.iconWrapper}>
                  <Mail size={24} />
                </div>
                <div>
                  <h2 className={styles.sectionTitle}>Email</h2>
                  <p className={styles.text}>
                    <strong>General:</strong> contacto@nuevodia.cl
                    <br />
                    <strong>Ventas:</strong> ventas@nuevodia.cl
                    <br />
                    <strong>Soporte:</strong> soporte@nuevodia.cl
                  </p>
                </div>
              </div>
            </div>

            <div className={styles.formContainer}>
              <h2 className={styles.formTitle}>Envíanos un Mensaje</h2>
              <form className={styles.form}>
                <div className={styles.formGroup}>
                  <label htmlFor="name" className={styles.label}>
                    Nombre Completo
                  </label>
                  <input
                    type="text"
                    id="name"
                    className={styles.input}
                    placeholder="Tu nombre"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="email" className={styles.label}>
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    className={styles.input}
                    placeholder="tu@email.com"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="phone" className={styles.label}>
                    Teléfono
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    className={styles.input}
                    placeholder="+56 9 1234 5678"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="message" className={styles.label}>
                    Mensaje
                  </label>
                  <textarea
                    id="message"
                    className={styles.textarea}
                    placeholder="Cuéntanos en qué podemos ayudarte..."
                    rows={5}
                  ></textarea>
                </div>

                <button type="submit" className={styles.submitButton}>
                  Enviar Mensaje
                </button>
              </form>
            </div>
          </div>

          <div className={styles.mapContainer}>
            <div className={styles.mapPlaceholder}>
              <MapPin size={48} />
              <span>Google Maps</span>
              <p>Mapa integrado aquí</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
