import { z } from "zod";

export const ProductSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  price: z.number().positive(),
  image: z.string().url(),
  category: z.enum(["para", "tropical", "citrico"]),
});

export const ContactSchema = z.object({
  name: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
  phone: z.string().regex(/^\d{10,11}$/, "Telefone deve ter 10 ou 11 dígitos"),
  message: z.string().min(10, "Mensagem deve ter pelo menos 10 caracteres"),
});

export const TestimonialSchema = z.object({
  id: z.string(),
  name: z.string(),
  message: z.string(),
  rating: z.number().min(1).max(5),
  avatar: z.string().url().optional(),
});

export type Product = z.infer<typeof ProductSchema>;
export type ContactForm = z.infer<typeof ContactSchema>;
export type Testimonial = z.infer<typeof TestimonialSchema>;
