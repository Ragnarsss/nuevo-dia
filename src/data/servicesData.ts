export interface Service {
  name: string;
  description: string;
  price: string;
  duration: string;
  includes: string;
  image: string;
}

export const servicesList: Service[] = [
  {
    name: "JABÓN NATURAL",
    description:
      "Jabones artesanales elaborados con aceites esenciales y ingredientes orgánicos. Perfectos para todo tipo de piel, limpian sin resecar.",
    price: "$8.000",
    duration: "100g",
    includes: "Vegano",
    image:
      "https://images.unsplash.com/photo-1600857062241-98e5dba7f214?w=400&h=300&fit=crop",
  },
  {
    name: "CREMA FACIAL",
    description:
      "Hidratación profunda con extractos botánicos. Nutre, suaviza y protege tu piel de forma natural sin parabenos.",
    price: "$15.000",
    duration: "50ml",
    includes: "Orgánico",
    image:
      "https://images.unsplash.com/photo-1556228852-80f3c6b79e04?w=400&h=300&fit=crop",
  },
  {
    name: "ACEITE ESENCIAL",
    description:
      "Aceites puros 100% naturales para aromaterapia y cuidado personal. Calma la mente y equilibra las emociones.",
    price: "$12.000",
    duration: "30ml",
    includes: "Puro",
    image:
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400&h=300&fit=crop",
  },
  {
    name: "SHAMPOO HERBAL",
    description:
      "Limpieza suave con extractos de plantas. Fortalece el cabello desde la raíz y le da brillo natural.",
    price: "$10.000",
    duration: "250ml",
    includes: "Sin sulfatos",
    image:
      "https://images.unsplash.com/photo-1571875257727-256c39da42af?w=400&h=300&fit=crop",
  },
];
