"use client";

import { categoryLabels, products } from "@/lib/data";
import { Product } from "@/lib/schemas";
import { useState } from "react";
import { Button } from "../ui/button";
import { ProductCard } from "../ui/product-card";

type Category = "all" | "para" | "tropical" | "citrico";

export function ProductsSection() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("all");

  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  const handleOrder = (product: Product) => {
    const message = `Olá! Tenho interesse no ${product.name}. Podem me ajudar?`;
    const url = `https://wa.me/5591981410052?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, "_blank");
  };

  const categories = [
    { key: "all" as Category, label: "Todos" },
    { key: "para" as Category, label: categoryLabels.para },
    { key: "tropical" as Category, label: categoryLabels.tropical },
    { key: "citrico" as Category, label: categoryLabels.citrico },
  ];

  return (
    <section id="produtos" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nossos Sucos Naturais
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Descubra sabores únicos da Amazônia e frutas tropicais brasileiras.
            Todos preparados com ingredientes frescos e naturais.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(({ key, label }) => (
            <Button
              key={key}
              variant={selectedCategory === key ? "default" : "outline"}
              onClick={() => setSelectedCategory(key)}
              className={
                selectedCategory === key
                  ? "bg-orange-500 hover:bg-orange-600 text-white"
                  : "hover:bg-orange-50 hover:border-orange-300"
              }
            >
              {label}
            </Button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOrder={handleOrder}
            />
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <div className="bg-orange-100 rounded-lg p-8 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Não encontrou seu sabor favorito?
            </h3>
            <p className="text-gray-600 mb-6">
              Entre em contato conosco! Temos outros sabores disponíveis e
              podemos preparar misturas especiais para você.
            </p>
            <Button
              size="lg"
              className="bg-orange-500 hover:bg-orange-600 text-white"
              onClick={() => {
                const message =
                  "Olá! Gostaria de saber sobre outros sabores disponíveis.";
                const url = `https://wa.me/5591981410052?text=${encodeURIComponent(
                  message
                )}`;
                window.open(url, "_blank");
              }}
            >
              Falar com Atendente
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
