"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useParams } from "next/navigation";
import {
  Package,
  Minus,
  Plus,
  CheckCircle,
  Truck,
  XCircle,
  Calculator,
  FileText,
  ArrowLeft,
  ShoppingCart,
} from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { products, useStore, type Branch } from "@/lib/store-context";

const branchIcons: Record<string, React.ReactNode> = {
  available: <CheckCircle className="h-5 w-5 text-primary" />,
  transfer: <Truck className="h-5 w-5 text-accent" />,
  unavailable: <XCircle className="h-5 w-5 text-destructive" />,
};

const branches: Branch[] = ["Virasoro", "Santo Tomé", "Corrientes"];

export default function ProductPage() {
  const params = useParams();
  const slug = params.slug as string;
  const router = useRouter();
  const { addToCart, selectedBranch, isProfessionalPricing } = useStore();
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const [squareMeters, setSquareMeters] = useState("");
  const [needsCut, setNeedsCut] = useState(false);
  const [cutInstructions, setCutInstructions] = useState("");

  const product = useMemo(() => products.find((p) => p.slug === slug), [slug]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    const related = products
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, 4);
    if (related.length < 4) {
      const otherProducts = products
        .filter((p) => p.category !== product.category && p.id !== product.id)
        .slice(0, 4 - related.length);
      related.push(...otherProducts);
    }
    return related;
  }, [product]);

  const handleAddToCart = () => {
    if (!product) return;
    const instructions = needsCut && cutInstructions ? cutInstructions : undefined;
    addToCart(product, quantity, instructions);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const getDisplayPrice = (price: number) => {
    const finalPrice = isProfessionalPricing ? Math.round(price * 0.85) : price;
    return `$${finalPrice.toLocaleString("es-AR")}`;
  };

  const calculateBars = () => {
    if (!squareMeters || Number.isNaN(Number(squareMeters))) return null;
    const sqm = Number(squareMeters);
    return Math.ceil(sqm * 0.6);
  };

  if (!product) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">
              Producto no encontrado
            </h1>
            <Link href="/">
              <Button>Volver al inicio</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const availability = product.availability;

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="border-b border-border bg-muted/30">
          <div className="container mx-auto px-4 py-3">
            <button
              onClick={() => router.back()}
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Volver
            </button>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Product Image */}
            <div className="relative aspect-square rounded-lg bg-muted overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                <Package className="h-32 w-32 opacity-20" />
              </div>
              <Badge className="absolute left-4 top-4 text-sm">
                {product.category}
              </Badge>
            </div>

            {/* Product Info */}
            <div className="flex flex-col">
              <div>
                <h1 className="text-2xl font-bold text-foreground md:text-3xl">
                  {product.name}
                </h1>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  {product.description}
                </p>
                <div className="mt-6">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl font-bold text-primary">
                      {getDisplayPrice(product.priceNumber)}
                    </span>
                    <span className="text-base font-normal text-muted-foreground">
                      / unidad
                    </span>
                  </div>
                  {isProfessionalPricing && (
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="secondary">Precio Mayorista</Badge>
                      <span className="text-sm text-muted-foreground line-through">
                        {product.price}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <Separator className="my-6" />

              {/* Quantity & Add to Cart */}
              <div className="space-y-4">
                <label className="text-sm font-medium text-foreground">
                  Cantidad
                </label>
                <div className="flex items-center gap-4">
                  <div className="flex items-center rounded-md border border-input">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-10 w-10 rounded-r-none"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <Input
                      type="number"
                      min="1"
                      value={quantity}
                      onChange={(e) =>
                        setQuantity(Math.max(1, Number(e.target.value) || 1))
                      }
                      className="h-10 w-16 border-0 text-center [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-10 w-10 rounded-l-none"
                      onClick={() => setQuantity(quantity + 1)}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {/* Cut Service for Iron products */}
                {product.category === "Hierros" && (
                  <div className="rounded-lg border border-border p-4 space-y-3">
                    <div className="flex items-center gap-2">
                      <Checkbox
                        id="needs-cut"
                        checked={needsCut}
                        onCheckedChange={(checked) => setNeedsCut(checked === true)}
                      />
                      <Label htmlFor="needs-cut" className="cursor-pointer font-medium">
                        ¿Necesita corte a medida?
                      </Label>
                    </div>
                    {needsCut && (
                      <div className="space-y-2">
                        <Label htmlFor="cut-instructions" className="text-sm">
                          Instrucciones de corte
                        </Label>
                        <Textarea
                          id="cut-instructions"
                          placeholder="Ej: 4 cortes de 2.5m cada uno"
                          value={cutInstructions}
                          onChange={(e) => setCutInstructions(e.target.value)}
                          rows={3}
                        />
                        <p className="text-xs text-muted-foreground">
                          El servicio de corte tiene un costo adicional que se calculará al momento del retiro.
                        </p>
                      </div>
                    )}
                  </div>
                )}

                <Button
                  size="lg"
                  className="w-full"
                  onClick={handleAddToCart}
                  disabled={!availability[selectedBranch].available}
                >
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  {isAdded ? "Agregado!" : "Agregar al Presupuesto"}
                </Button>
              </div>

              <Separator className="my-6" />

              {/* Availability */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">
                    Disponibilidad por Sucursal
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {branches.map((branch) => {
                    const branchAvail = availability[branch];
                    const iconType = !branchAvail.available
                      ? "unavailable"
                      : branchAvail.message.toLowerCase().includes("traslado")
                        ? "transfer"
                        : "available";

                    return (
                      <div
                        key={branch}
                        className={`flex items-center justify-between rounded-md border p-3 ${
                          branch === selectedBranch
                            ? "border-primary bg-primary/5"
                            : "border-border"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          {branchIcons[iconType]}
                          <span
                            className={`font-medium ${
                              branch === selectedBranch
                                ? "text-primary"
                                : "text-foreground"
                            }`}
                          >
                            {branch}
                          </span>
                        </div>
                        <span
                          className={`text-sm ${
                            branchAvail.available
                              ? "text-muted-foreground"
                              : "text-destructive"
                          }`}
                        >
                          {branchAvail.message}
                        </span>
                      </div>
                    );
                  })}
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Calculator & Technical Data */}
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {/* Weight Calculator */}
            {product.category === "Hierros" && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Calculator className="h-5 w-5 text-primary" />
                    Calculadora de Hierro
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-foreground">
                      Metros cuadrados de losa
                    </label>
                    <Input
                      type="number"
                      placeholder="Ej: 100"
                      value={squareMeters}
                      onChange={(e) => setSquareMeters(e.target.value)}
                      className="mt-2"
                    />
                  </div>
                  {calculateBars() && (
                    <div className="rounded-md bg-primary/10 p-4 text-center">
                      <p className="text-sm text-muted-foreground">
                        Necesitarás aproximadamente
                      </p>
                      <p className="mt-1 text-2xl font-bold text-primary">
                        {calculateBars()} barras
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        *Cálculo estimativo. Consultar con profesional.
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Paint Calculator */}
            {product.category === "Pinturas" && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Calculator className="h-5 w-5 text-primary" />
                    Calculadora de Rendimiento
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-foreground">
                      Metros cuadrados a pintar
                    </label>
                    <Input
                      type="number"
                      placeholder="Ej: 50"
                      value={squareMeters}
                      onChange={(e) => setSquareMeters(e.target.value)}
                      className="mt-2"
                    />
                  </div>
                  {squareMeters && !Number.isNaN(Number(squareMeters)) && (
                    <div className="rounded-md bg-primary/10 p-4 text-center">
                      <p className="text-sm text-muted-foreground">
                        Necesitarás aproximadamente
                      </p>
                      <p className="mt-1 text-2xl font-bold text-primary">
                        {Math.ceil(Number(squareMeters) / 12)} litros
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        *Rendimiento: 12m²/L (1 mano). Para 2 manos duplicar.
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Technical Sheet */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <FileText className="h-5 w-5 text-primary" />
                  Ficha Técnica
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full bg-transparent" onClick={() => alert("Descarga de PDF simulada")}>
                  <FileText className="mr-2 h-4 w-4" />
                  Descargar PDF
                </Button>
                <p className="mt-3 text-xs text-muted-foreground text-center">
                  Especificaciones técnicas y certificaciones del producto
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <section className="mt-16">
              <h2 className="mb-6 text-xl font-bold text-foreground md:text-2xl">
                Productos Relacionados
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {relatedProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
