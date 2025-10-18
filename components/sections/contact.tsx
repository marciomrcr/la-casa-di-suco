"use client";

import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { Button } from "../ui/button";

export function ContactSection() {
  const deliveryAreas = [
    "Guamá",
    "Terra Firme",
    "Condor",
    "Canudos",
    "Universitário",
    "Marambaia",
    "Benguí",
  ];

  return (
    <section id="contato" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Fale Conosco
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Entre em contato para fazer seu pedido ou tirar dúvidas. Estamos
            prontos para atender você!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Direct Contact */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Contato Direto
            </h3>

            <div className="space-y-6">
              <div className="flex items-center justify-center flex-col text-center">
                <div className="bg-orange-100 p-4 rounded-full mb-4">
                  <Phone className="h-8 w-8 text-orange-500" />
                </div>
                <p className="text-2xl font-bold text-gray-900">
                  (91) 98141-0052
                </p>
                <p className="text-gray-600">WhatsApp e ligações</p>
              </div>

              <div className="flex items-center justify-center flex-col text-center">
                <div className="bg-orange-100 p-4 rounded-full mb-4">
                  <Clock className="h-8 w-8 text-orange-500" />
                </div>
                <p className="text-lg font-bold text-gray-900">
                  Segunda a Sábado
                </p>
                <p className="text-gray-600">8h às 18h</p>
              </div>
            </div>

            <Button
              onClick={() => {
                const message = "Olá! Gostaria de fazer um pedido.";
                const url = `https://wa.me/5591981410052?text=${encodeURIComponent(
                  message
                )}`;
                window.open(url, "_blank");
              }}
              className="w-full mt-6 bg-green-500 hover:bg-green-600 text-white"
              size="lg"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              Chamar no WhatsApp
            </Button>
          </div>

          {/* Delivery Area */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              <MapPin className="h-6 w-6 text-orange-500 inline mr-2" />
              Entrega Gratuita
            </h3>

            <p className="text-gray-600 mb-6 text-center">
              Entregamos gratuitamente nos seguintes bairros de Belém:
            </p>

            <div className="grid grid-cols-1 gap-3 mb-6">
              {deliveryAreas.map((area, index) => (
                <div key={index} className="flex items-center justify-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  <span className="text-gray-700 font-medium">{area}</span>
                </div>
              ))}
            </div>

            <div className="bg-orange-50 rounded-lg p-4 text-center">
              <p className="text-orange-800 font-medium mb-2">
                ⏱️ Tempo de entrega: 20-30 minutos
              </p>
              <p className="text-orange-700 text-sm">
                💰 Pedido mínimo: R$ 15,00
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action Central */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-orange-500 to-yellow-500 rounded-lg p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Pronto para experimentar?
            </h3>
            <p className="text-white mb-6 text-lg">
              Faça seu pedido agora e receba em casa fresquinho e natural!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => {
                  const message =
                    "Olá! Gostaria de fazer um pedido na La Casa di Suco!";
                  const url = `https://wa.me/5591981410052?text=${encodeURIComponent(
                    message
                  )}`;
                  window.open(url, "_blank");
                }}
                className="bg-white hover:bg-gray-100 text-orange-600 font-bold"
                size="lg"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Fazer Pedido Agora
              </Button>
              <Button
                onClick={() => {
                  const element = document.querySelector("#produtos");
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                variant="outline"
                className="border-white text-white hover:bg-white/20"
                size="lg"
              >
                Ver Cardápio
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
