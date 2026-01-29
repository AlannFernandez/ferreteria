"use client";

import Link from "next/link";
import { Package } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useStore, type Product } from "@/lib/store-context";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { selectedBranch, isProfessionalPricing } = useStore();
  const availability = product.availability[selectedBranch];

  const displayPrice = isProfessionalPricing 
    ? Math.round(product.priceNumber * 0.85) 
    : product.priceNumber;

  return (
    <Card className="group overflow-hidden transition-all hover:shadow-lg">
      <div className="relative aspect-square bg-muted">
        <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
          <Package className="h-16 w-16 opacity-30" />
        </div>
        <Badge
          variant={availability.available ? "default" : "destructive"}
          className="absolute right-2 top-2"
        >
          {availability.available ? "Disponible" : "Sin stock"}
        </Badge>
        {isProfessionalPricing && (
          <Badge variant="secondary" className="absolute left-2 top-2">
            Precio Mayorista
          </Badge>
        )}
      </div>
      <CardContent className="p-4">
        <div className="mb-2 text-xs font-medium text-primary uppercase tracking-wide">
          {product.category}
        </div>
        <h3 className="mb-2 font-semibold text-foreground line-clamp-2 leading-tight">
          {product.name}
        </h3>
        <div className="mb-4">
          <div className="text-lg font-bold text-primary">
            ${displayPrice.toLocaleString("es-AR")}
          </div>
          {isProfessionalPricing && (
            <div className="text-xs text-muted-foreground line-through">
              {product.price}
            </div>
          )}
        </div>
        <Link href={`/producto/${product.slug}`}>
          <Button className="w-full bg-transparent" variant="outline">
            Ver Producto
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
