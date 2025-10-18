"use client";

import { Clock, Heart, Leaf, Truck } from "lucide-react";
import Image from "next/image";

export function AboutSection() {
  const features = [
    {
      icon: Leaf,
      title: "Ingredientes Naturais",
      description:
        "Frutas selecionadas sem conservantes ou aditivos artificiais",
    },
    {
      icon: Heart,
      title: "Sabor Autêntico",
      description:
        "Receitas tradicionais que preservam o sabor original das frutas",
    },
    {
      icon: Truck,
      title: "Entrega Rápida",
      description: "Entrega gratuita no Guamá em até 30 minutos",
    },
    {
      icon: Clock,
      title: "Sempre Fresco",
      description:
        "Preparados na hora para garantir máximo frescor e qualidade",
    },
  ];

  return (
    <section id="sobre" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Tradição Amazônica em Cada Gole
            </h2>

            <div className="space-y-4 mb-8">
              <p className="text-lg text-gray-600">
                A <strong>La Casa di Suco</strong> nasceu da paixão pelas frutas
                amazônicas e pela tradição familiar de preparar sucos naturais.
                Nosso compromisso é levar até você o verdadeiro sabor do Pará.
              </p>

              <p className="text-gray-600">
                Trabalhamos apenas com frutas frescas, selecionadas diariamente,
                para garantir que cada suco tenha o sabor autêntico e a
                qualidade nutricional que você merece. Do açaí cremoso ao
                cupuaçu refrescante, cada produto é preparado com amor e
                cuidado.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600">500+</div>
                <div className="text-sm text-gray-600">
                  Clientes Satisfeitos
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600">100%</div>
                <div className="text-sm text-gray-600">
                  Ingredientes Naturais
                </div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative h-96 rounded-lg overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop"
                alt="Preparo de sucos naturais"
                fill
                className="object-cover"
              />
            </div>

            {/* Floating card */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-lg shadow-lg max-w-64">
              <div className="flex items-center mb-2">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                <span className="font-semibold text-sm">Aberto Agora</span>
              </div>
              <p className="text-sm text-gray-600">
                Segunda a Sábado
                <br />
                8h às 18h
              </p>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="mt-20">
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-12">
            Por que escolher a La Casa di Suco?
          </h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-4">
                  <feature.icon className="h-8 w-8 text-orange-600" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h4>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
