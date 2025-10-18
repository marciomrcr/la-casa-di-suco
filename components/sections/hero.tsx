"use client";

import { heroImages } from "@/lib/data";
import { MapPin, MessageCircle } from "lucide-react";
import { Button } from "../ui/button";
import { Carousel } from "../ui/carousel";

export function HeroSection() {
  const handleWhatsApp = () => {
    const message = "Olá! Gostaria de conhecer os sucos da La Casa di Suco";
    const url = `https://wa.me/5591981410052?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, "_blank");
  };

  return (
    <section className="relative">
      <Carousel images={heroImages} />

      {/* Hero Content */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center text-white px-4 max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">
            La Casa di Suco
          </h1>

          <p className="text-xl md:text-2xl mb-6 drop-shadow-md max-w-2xl mx-auto">
            Sabores autênticos do Pará e do Brasil em cada gole
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6">
            <Button
              size="lg"
              className="bg-orange-500 hover:bg-orange-600 text-white text-lg px-8 py-3 shadow-lg"
              onClick={handleWhatsApp}
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              Peça pelo WhatsApp
            </Button>

            <div className="flex items-center text-white bg-black/30 rounded-full px-4 py-2">
              <MapPin className="mr-2 h-4 w-4" />
              <span className="text-sm font-medium">
                Entrega grátis no Guamá
              </span>
            </div>
          </div>

          <div className="text-center">
            <p className="text-lg font-medium mb-2">
              Frutas frescas • Tradição amazônica • Qualidade garantida
            </p>
            <p className="text-sm opacity-90">(91) 98141-0052</p>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}
