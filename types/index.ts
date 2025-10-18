import type { ContactForm, Product, Testimonial } from "@/lib/schemas";

export type { ContactForm, Product, Testimonial };

export interface WhatsAppButtonProps {
  phone: string;
  message?: string;
}

export interface CarouselProps {
  images: string[];
  autoplayDelay?: number;
  className?: string;
}

export interface ProductCardProps {
  product: Product;
  onOrder: (product: Product) => void;
}

export type Category = "all" | "para" | "tropical" | "citrico";

export interface CategoryFilter {
  key: Category;
  label: string;
}

export interface NavigationItem {
  label: string;
  href: string;
}

export interface ContactInfo {
  phone: string;
  whatsapp: string;
  hours: string;
  deliveryArea: string[];
}

export interface BusinessInfo {
  name: string;
  description: string;
  address: string;
  phone: string;
  whatsapp: string;
  deliveryArea: string[];
  hours: {
    weekdays: string;
    saturday: string;
    sunday: string;
  };
  specialties: string[];
}
