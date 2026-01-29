"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import {
  Package,
  Minus,
  Plus,
  Trash2,
  MapPin,
  Truck,
  FileText,
  CreditCard,
  ShoppingBag,
  ArrowLeft,
  Weight,
  Printer,
  X,
  Scissors,
} from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { useStore, type Branch } from "@/lib/store-context";

const branches: Branch[] = ["Virasoro", "Santo Tomé", "Corrientes"];

export default function QuotePage() {
  const { cart, updateQuantity, removeFromCart, cartTotal, cartTotalWeight, selectedBranch, isProfessionalPricing } =
    useStore();
  const [deliveryMethod, setDeliveryMethod] = useState<"pickup" | "delivery">(
    "pickup"
  );
  const [pickupBranch, setPickupBranch] = useState<Branch>(selectedBranch);
  const [address, setAddress] = useState("");
  const [showPDFModal, setShowPDFModal] = useState(false);
  const printRef = useRef<HTMLDivElement>(null);

  // Shipping cost logic based on weight
  const isHeavyOrder = cartTotalWeight > 500;
  const baseShippingCost = isHeavyOrder ? 8500 : 1200;
  const shippingCost = deliveryMethod === "delivery" ? baseShippingCost : 0;
  const shippingLabel = isHeavyOrder ? "Envío en Camión con Pluma" : "Envío a Domicilio";
  
  // Apply professional pricing discount
  const adjustedCartTotal = isProfessionalPricing ? Math.round(cartTotal * 0.85) : cartTotal;
  const total = adjustedCartTotal + shippingCost;

  const getDisplayPrice = (price: number) => {
    const finalPrice = isProfessionalPricing ? Math.round(price * 0.85) : price;
    return finalPrice;
  };

  const handleGeneratePDF = () => {
    setShowPDFModal(true);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCheckout = () => {
    alert(
      "Redirigiendo al checkout...\n\nEsta funcionalidad estará disponible próximamente."
    );
  };

  if (cart.length === 0) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          <div className="container mx-auto px-4 py-16">
            <div className="max-w-md mx-auto text-center">
              <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-muted">
                <ShoppingBag className="h-12 w-12 text-muted-foreground" />
              </div>
              <h1 className="text-2xl font-bold text-foreground mb-2">
                Tu presupuesto está vacío
              </h1>
              <p className="text-muted-foreground mb-8">
                Agregá productos desde nuestro catálogo para comenzar tu presupuesto.
              </p>
              <Link href="/">
                <Button size="lg">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Ver Productos
                </Button>
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 bg-muted/30">
        <div className="container mx-auto px-4 py-8">
          {/* Back button */}
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Seguir comprando
          </Link>

          <h1 className="text-2xl font-bold text-foreground md:text-3xl mb-8">
            Mi Presupuesto
          </h1>

          <div className="grid gap-8 lg:grid-cols-3">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">
                    Productos ({cart.length})
                  </CardTitle>
                </CardHeader>
                <CardContent className="divide-y divide-border">
                  {cart.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex gap-4 py-4 first:pt-0 last:pb-0"
                    >
                      {/* Product Image */}
                      <div className="relative h-20 w-20 shrink-0 rounded-md bg-muted overflow-hidden">
                        <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                          <Package className="h-8 w-8 opacity-30" />
                        </div>
                      </div>

                      {/* Product Info */}
                      <div className="flex flex-1 flex-col min-w-0">
                        <Link
                          href={`/producto/${item.product.slug}`}
                          className="font-medium text-foreground hover:text-primary transition-colors line-clamp-2"
                        >
                          {item.product.name}
                        </Link>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-muted-foreground">
                            {item.product.category}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            • {(item.product.weightKg * item.quantity).toFixed(1)} kg
                          </span>
                          {isProfessionalPricing && (
                            <Badge variant="secondary" className="text-[10px] px-1">Mayorista</Badge>
                          )}
                        </div>
                        {item.cutInstructions && (
                          <div className="flex items-center gap-1 mt-1 text-xs text-accent">
                            <Scissors className="h-3 w-3" />
                            <span>Corte: {item.cutInstructions}</span>
                          </div>
                        )}
                        <div className="mt-auto flex items-center justify-between gap-4">
                          {/* Quantity controls */}
                          <div className="flex items-center rounded-md border border-input">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 rounded-r-none"
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.quantity - 1
                                )
                              }
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="w-10 text-center text-sm font-medium">
                              {item.quantity}
                            </span>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 rounded-l-none"
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.quantity + 1
                                )
                              }
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>

                          {/* Price & Remove */}
                          <div className="flex items-center gap-3">
                            <span className="font-semibold text-foreground">
                              $
                              {getDisplayPrice(
                                item.product.priceNumber * item.quantity
                              ).toLocaleString("es-AR")}
                            </span>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-muted-foreground hover:text-destructive"
                              onClick={() => removeFromCart(item.product.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Delivery Options */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Opciones de Entrega</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <RadioGroup
                    value={deliveryMethod}
                    onValueChange={(v) =>
                      setDeliveryMethod(v as "pickup" | "delivery")
                    }
                  >
                    <div className="flex items-start gap-3 rounded-lg border border-border p-4 cursor-pointer hover:border-primary/50 transition-colors">
                      <RadioGroupItem value="pickup" id="pickup" className="mt-1" />
                      <div className="flex-1">
                        <Label
                          htmlFor="pickup"
                          className="flex items-center gap-2 font-medium cursor-pointer"
                        >
                          <MapPin className="h-4 w-4 text-primary" />
                          Retiro en Sucursal
                        </Label>
                        <p className="text-sm text-muted-foreground mt-1">
                          Retirá tu pedido sin costo de envío
                        </p>
                        {deliveryMethod === "pickup" && (
                          <div className="mt-4">
                            <Label className="text-sm">Sucursal de retiro</Label>
                            <Select
                              value={pickupBranch}
                              onValueChange={(v) => setPickupBranch(v as Branch)}
                            >
                              <SelectTrigger className="mt-2">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {branches.map((branch) => (
                                  <SelectItem key={branch} value={branch}>
                                    {branch}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        )}
                      </div>
                      <span className="font-semibold text-primary">Gratis</span>
                    </div>

                    <div className="flex items-start gap-3 rounded-lg border border-border p-4 cursor-pointer hover:border-primary/50 transition-colors">
                      <RadioGroupItem
                        value="delivery"
                        id="delivery"
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <Label
                          htmlFor="delivery"
                          className="flex items-center gap-2 font-medium cursor-pointer"
                        >
                          <Truck className="h-4 w-4 text-primary" />
                          {shippingLabel}
                        </Label>
                        <p className="text-sm text-muted-foreground mt-1">
                          {isHeavyOrder 
                            ? "Tu pedido supera los 500kg y requiere camión con pluma"
                            : "Recibí tu pedido en la dirección de tu obra"}
                        </p>
                        {deliveryMethod === "delivery" && (
                          <div className="mt-4">
                            <Label className="text-sm">Dirección de Obra</Label>
                            <Input
                              placeholder="Ej: Calle Falsa 123, Virasoro"
                              value={address}
                              onChange={(e) => setAddress(e.target.value)}
                              className="mt-2"
                            />
                            <p className="text-xs text-muted-foreground mt-2">
                              Costo de envío calculado para {selectedBranch}
                            </p>
                          </div>
                        )}
                      </div>
                      <span className="font-semibold text-foreground">
                        ${baseShippingCost.toLocaleString("es-AR")}
                      </span>
                    </div>
                  </RadioGroup>
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-32">
                <CardHeader>
                  <CardTitle className="text-lg">Resumen</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Weight indicator */}
                  <div className="flex items-center justify-between rounded-md bg-muted p-3">
                    <div className="flex items-center gap-2">
                      <Weight className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium">Peso Total</span>
                    </div>
                    <span className={`font-bold ${isHeavyOrder ? "text-accent" : "text-foreground"}`}>
                      {cartTotalWeight.toFixed(1)} kg
                    </span>
                  </div>
                  {isHeavyOrder && (
                    <p className="text-xs text-accent flex items-center gap-1">
                      <Truck className="h-3 w-3" />
                      Pedido pesado: requiere camión con pluma
                    </p>
                  )}
                  
                  <Separator />
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      Subtotal ({cart.length} productos)
                    </span>
                    <span className="font-medium">
                      ${adjustedCartTotal.toLocaleString("es-AR")}
                    </span>
                  </div>
                  {isProfessionalPricing && (
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Descuento Gremio</span>
                      <span className="font-medium text-primary">
                        -${(cartTotal - adjustedCartTotal).toLocaleString("es-AR")}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      {deliveryMethod === "delivery" ? shippingLabel : "Envío"}
                    </span>
                    <span className="font-medium">
                      {shippingCost === 0
                        ? "Gratis"
                        : `$${shippingCost.toLocaleString("es-AR")}`}
                    </span>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <span className="font-semibold text-foreground">Total</span>
                    <span className="text-xl font-bold text-primary">
                      ${total.toLocaleString("es-AR")}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Precios incluyen IVA
                  </p>

                  <div className="space-y-3 pt-4">
                    <Button
                      variant="outline"
                      className="w-full bg-transparent"
                      onClick={handleGeneratePDF}
                    >
                      <FileText className="mr-2 h-4 w-4" />
                      Generar Presupuesto PDF
                    </Button>
                    <Button className="w-full" onClick={handleCheckout}>
                      <CreditCard className="mr-2 h-4 w-4" />
                      Comprar Ahora
                    </Button>
                  </div>

                  <p className="text-xs text-center text-muted-foreground pt-2">
                    Al continuar, aceptás nuestros términos y condiciones
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />

      {/* PDF Preview Modal */}
      <Dialog open={showPDFModal} onOpenChange={setShowPDFModal}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Vista Previa del Presupuesto</DialogTitle>
          </DialogHeader>
          
          <div ref={printRef} className="bg-card p-6 rounded-lg print:p-0">
            {/* Header */}
            <div className="flex items-start justify-between border-b border-border pb-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-xl">
                  ER
                </div>
                <div>
                  <div className="font-bold text-lg text-foreground">El Rodeo SRL</div>
                  <div className="text-sm text-muted-foreground">Ferretería Integral</div>
                </div>
              </div>
              <div className="text-right text-sm text-muted-foreground">
                <div>Presupuesto N° {Math.floor(Math.random() * 10000).toString().padStart(4, '0')}</div>
                <div>{new Date().toLocaleDateString('es-AR')}</div>
              </div>
            </div>

            {/* Branch info */}
            <div className="mb-6 p-3 bg-muted rounded-md">
              <div className="text-sm">
                <span className="text-muted-foreground">Sucursal: </span>
                <span className="font-medium">{selectedBranch}</span>
              </div>
              {deliveryMethod === "delivery" && address && (
                <div className="text-sm mt-1">
                  <span className="text-muted-foreground">Dirección de entrega: </span>
                  <span className="font-medium">{address}</span>
                </div>
              )}
            </div>

            {/* Items table */}
            <table className="w-full text-sm mb-6">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 font-medium">Producto</th>
                  <th className="text-center py-2 font-medium">Cant.</th>
                  <th className="text-right py-2 font-medium">P. Unit.</th>
                  <th className="text-right py-2 font-medium">Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {cart.map((item) => (
                  <tr key={item.product.id} className="border-b border-border/50">
                    <td className="py-2">
                      <div>{item.product.name}</div>
                      {item.cutInstructions && (
                        <div className="text-xs text-muted-foreground">Corte: {item.cutInstructions}</div>
                      )}
                    </td>
                    <td className="text-center py-2">{item.quantity}</td>
                    <td className="text-right py-2">${getDisplayPrice(item.product.priceNumber).toLocaleString("es-AR")}</td>
                    <td className="text-right py-2 font-medium">${getDisplayPrice(item.product.priceNumber * item.quantity).toLocaleString("es-AR")}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Totals */}
            <div className="border-t border-border pt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span>Subtotal</span>
                <span>${adjustedCartTotal.toLocaleString("es-AR")}</span>
              </div>
              {isProfessionalPricing && (
                <div className="flex justify-between text-sm text-primary">
                  <span>Descuento Gremio (15%)</span>
                  <span>-${(cartTotal - adjustedCartTotal).toLocaleString("es-AR")}</span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span>{deliveryMethod === "delivery" ? shippingLabel : "Envío"}</span>
                <span>{shippingCost === 0 ? "Gratis" : `$${shippingCost.toLocaleString("es-AR")}`}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Peso total</span>
                <span>{cartTotalWeight.toFixed(1)} kg</span>
              </div>
              <Separator />
              <div className="flex justify-between font-bold text-lg">
                <span>TOTAL</span>
                <span className="text-primary">${total.toLocaleString("es-AR")}</span>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-8 pt-4 border-t border-border text-center text-xs text-muted-foreground">
              <p className="font-medium text-foreground mb-1">Este presupuesto tiene validez por 48 horas.</p>
              <p>El Rodeo SRL - Tel: (03756) 123-456 - info@elrodeo.com.ar</p>
              <p>Virasoro | Santo Tomé | Corrientes</p>
            </div>
          </div>

          <div className="flex gap-3 mt-4 print:hidden">
            <Button variant="outline" className="flex-1 bg-transparent" onClick={() => setShowPDFModal(false)}>
              <X className="mr-2 h-4 w-4" />
              Cerrar
            </Button>
            <Button className="flex-1" onClick={handlePrint}>
              <Printer className="mr-2 h-4 w-4" />
              Imprimir
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
