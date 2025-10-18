"use client";

import { Clock, Heart, MapPin, Phone } from "lucide-react";

export function FooterSection() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: "Produtos", href: "#produtos" },
    { label: "Sobre Nós", href: "#sobre" },
    { label: "Depoimentos", href: "#depoimentos" },
    { label: "Contato", href: "#contato" },
  ];

  const handleLinkClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleWhatsApp = () => {
    const message = "Olá! Gostaria de fazer um pedido.";
    const url = `https://wa.me/5591981410052?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, "_blank");
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold text-orange-400 mb-4">
              La Casa di Suco
            </h3>
            <p className="text-gray-300 mb-6 max-w-md">
              Sabores autênticos do Pará e frutas tropicais brasileiras.
              Qualidade, frescor e tradição amazônica em cada gole.
            </p>

            <div className="space-y-3">
              <div className="flex items-center text-gray-300">
                <MapPin className="h-4 w-4 mr-2 text-orange-400" />
                <span className="text-sm">Belém, Pará - Brasil</span>
              </div>

              <div className="flex items-center text-gray-300">
                <Phone className="h-4 w-4 mr-2 text-orange-400" />
                <button
                  onClick={handleWhatsApp}
                  className="text-sm hover:text-orange-400 transition-colors"
                >
                  (91) 98141-0052
                </button>
              </div>

              <div className="flex items-center text-gray-300">
                <Clock className="h-4 w-4 mr-2 text-orange-400" />
                <span className="text-sm">Segunda a Sábado: 8h às 18h</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => handleLinkClick(link.href)}
                    className="text-gray-300 hover:text-orange-400 transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact CTA */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Faça seu Pedido</h4>
            <p className="text-gray-300 text-sm mb-4">
              Entrega gratuita no Guamá e região. Peça agora pelo WhatsApp!
            </p>

            <button
              onClick={handleWhatsApp}
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors w-full"
            >
              Pedir Agora
            </button>

            <div className="mt-4 p-3 bg-gray-800 rounded-lg">
              <p className="text-xs text-gray-400">
                <strong className="text-orange-400">Entrega Grátis</strong>
                <br />
                Pedido mínimo: R$ 15,00
                <br />
                Tempo: 20-30 minutos
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 my-8"></div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 text-sm mb-4 md:mb-0">
            <p className="flex items-center">
              © {currentYear} La Casa di Suco. Feito com
              <Heart className="h-3 w-3 mx-1 text-red-500 fill-current" />
              em Belém do Pará
            </p>
          </div>

          <div className="text-gray-400 text-xs">
            <p>
              Ingredientes naturais • Sem conservantes • Qualidade garantida
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
