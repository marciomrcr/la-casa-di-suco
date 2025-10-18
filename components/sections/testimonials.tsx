"use client";

import { testimonials } from "@/lib/data";
import { Testimonial } from "@/lib/schemas";
import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

export function TestimonialsSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "center" },
    [Autoplay({ delay: 5000, stopOnInteraction: false })]
  );

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? "text-yellow-400 fill-current" : "text-gray-300"
        }`}
      />
    ));
  };

  const TestimonialCard = ({ testimonial }: { testimonial: Testimonial }) => (
    <div className="bg-white rounded-lg shadow-lg p-6 mx-2 min-h-[280px] flex flex-col">
      <Quote className="w-8 h-8 text-orange-500 mb-4" />

      <p className="text-gray-700 mb-6 flex-grow italic">
        &ldquo;{testimonial.message}&rdquo;
      </p>

      <div className="flex items-center justify-between">
        <div className="flex items-center">
          {testimonial.avatar && (
            <div className="relative w-12 h-12 rounded-full overflow-hidden mr-3">
              <Image
                src={testimonial.avatar}
                alt={testimonial.name}
                fill
                className="object-cover"
              />
            </div>
          )}
          <div>
            <p className="font-semibold text-gray-900">{testimonial.name}</p>
            <div className="flex">{renderStars(testimonial.rating)}</div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <section
      id="depoimentos"
      className="py-16 bg-gradient-to-br from-orange-50 to-yellow-50"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            O que nossos clientes dizem
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Mais de 500 clientes já experimentaram e aprovaram nossos sucos
            naturais. Veja o que eles têm a dizer sobre nossa qualidade e
            atendimento.
          </p>
        </div>

        <div className="relative max-w-6xl mx-auto">
          {/* Carousel */}
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.333%] min-w-0"
                >
                  <TestimonialCard testimonial={testimonial} />
                </div>
              ))}
            </div>
          </div>

          {/* Navigation buttons */}
          <button
            className={`absolute left-2 top-1/2 transform -translate-y-1/2 bg-white hover:bg-gray-50 p-2 rounded-full shadow-md transition-all z-10 ${
              canScrollPrev ? "opacity-100" : "opacity-50 cursor-not-allowed"
            }`}
            onClick={scrollPrev}
            disabled={!canScrollPrev}
            aria-label="Depoimento anterior"
          >
            <ChevronLeft size={20} className="text-gray-600" />
          </button>

          <button
            className={`absolute right-2 top-1/2 transform -translate-y-1/2 bg-white hover:bg-gray-50 p-2 rounded-full shadow-md transition-all z-10 ${
              canScrollNext ? "opacity-100" : "opacity-50 cursor-not-allowed"
            }`}
            onClick={scrollNext}
            disabled={!canScrollNext}
            aria-label="Próximo depoimento"
          >
            <ChevronRight size={20} className="text-gray-600" />
          </button>

          {/* Dots indicators */}
          <div className="flex justify-center mt-6 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === selectedIndex ? "bg-orange-500 w-6" : "bg-gray-300"
                }`}
                onClick={() => emblaApi?.scrollTo(index)}
                aria-label={`Ir para depoimento ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Call to action */}
        <div className="text-center mt-12">
          <div className="bg-white rounded-lg shadow-md p-8 max-w-2xl mx-auto">
            <div className="flex justify-center mb-4">{renderStars(5)}</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Avaliação média: 5.0 estrelas
            </h3>
            <p className="text-gray-600 mb-4">
              Junte-se aos nossos clientes satisfeitos e experimente a
              diferença!
            </p>
            <button
              onClick={() => {
                const message =
                  "Olá! Vi os depoimentos e gostaria de experimentar os sucos!";
                const url = `https://wa.me/5591981410052?text=${encodeURIComponent(
                  message
                )}`;
                window.open(url, "_blank");
              }}
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-medium transition-colors"
            >
              Quero experimentar também!
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
