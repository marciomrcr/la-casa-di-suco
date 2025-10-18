import { categoryColors, categoryLabels } from "@/lib/data";
import { Product } from "@/lib/schemas";
import Image from "next/image";
import { Badge } from "./badge";
import { Button } from "./button";

interface ProductCardProps {
  product: Product;
  onOrder: (product: Product) => void;
}

export function ProductCard({ product, onOrder }: ProductCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(price);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="relative h-48 w-full">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
        />
        <div className="absolute top-3 left-3">
          <Badge className={categoryColors[product.category]}>
            {categoryLabels[product.category]}
          </Badge>
        </div>
      </div>

      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          {product.name}
        </h3>

        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-orange-600">
            {formatPrice(product.price)}
          </span>

          <Button
            onClick={() => onOrder(product)}
            className="bg-orange-500 hover:bg-orange-600 text-white"
            size="sm"
          >
            Pedir Agora
          </Button>
        </div>
      </div>
    </div>
  );
}
