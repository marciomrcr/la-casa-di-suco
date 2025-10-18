import { Product, Testimonial } from "./schemas";

export const products: Product[] = [
  {
    id: "1",
    name: "Açaí Tradicional",
    description:
      "Açaí puro do Pará, cremoso e nutritivo. Rico em antioxidantes e energia natural.",
    price: 12.0,
    image: "/suco1.jpg",
    category: "para",
  },
  {
    id: "2",
    name: "Cupuaçu Refrescante",
    description:
      "Polpa de cupuaçu fresca, sabor único da Amazônia. Cremoso e refrescante.",
    price: 10.0,
    image: "/suco2.jpg",
    category: "para",
  },
  {
    id: "3",
    name: "Caju Gelado",
    description:
      "Suco de caju natural, doce e refrescante. Sabor autêntico do Pará.",
    price: 8.0,
    image: "/suco3.jpg",
    category: "para",
  },
  {
    id: "4",
    name: "Bacuri Cremoso",
    description:
      "Fruta amazônica exclusiva, sabor doce e cremoso. Uma experiência única.",
    price: 14.0,
    image: "/suco4.jpg",
    category: "para",
  },
  {
    id: "5",
    name: "Manga Tropical",
    description: "Manga madura batida com água gelada. Doce e refrescante.",
    price: 9.0,
    image: "/suco5.jpg",
    category: "tropical",
  },
  {
    id: "6",
    name: "Maracujá Energy",
    description:
      "Maracujá natural com energia revigorante. Sabor marcante e nutritivo.",
    price: 9.5,
    image: "/suco6.jpg",
    category: "citrico",
  },
  {
    id: "7",
    name: "Laranja Fresh",
    description: "Laranja espremida na hora, vitamina C pura. Energia natural.",
    price: 7.0,
    image: "/suco7.jpg",
    category: "citrico",
  },
];

export const heroImages = ["/hero1.jpg", "/hero2.jpg", "/hero3.jpg"];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Maria Silva",
    message:
      "O açaí é maravilhoso! Cremoso e com sabor autêntico do Pará. Entrega rápida no Guamá!",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
  },
  {
    id: "2",
    name: "João Santos",
    message:
      "Cupuaçu delicioso! Nunca tinha experimentado algo tão fresco e saboroso. Recomendo!",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
  },
  {
    id: "3",
    name: "Ana Costa",
    message:
      "Atendimento excelente e sucos de qualidade. O caju é meu favorito! Entrega sempre no horário.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
  },
  {
    id: "4",
    name: "Carlos Oliveira",
    message:
      "Sabores únicos da Amazônia! O bacuri é incrível. Vale muito a pena experimentar.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
  },
];

export const categoryLabels = {
  para: "Frutas do Pará",
  tropical: "Tropicais",
  citrico: "Cítricos",
};

export const categoryColors = {
  para: "bg-green-100 text-green-800",
  tropical: "bg-orange-100 text-orange-800",
  citrico: "bg-yellow-100 text-yellow-800",
};
