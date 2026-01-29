"use client";

import { useState } from "react";
import Link from "next/link";
import { Paintbrush, Zap, HardHat, Wrench, Truck, Building, X, CheckCircle } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { products, useStore } from "@/lib/store-context";

const categories = [
  {
    name: "Pinturas",
    icon: Paintbrush,
    description: "Látex, esmaltes, impermeabilizantes",
    color: "bg-blue-500/10 text-blue-600",
  },
  {
    name: "Electricidad",
    icon: Zap,
    description: "Cables, llaves, tableros",
    color: "bg-yellow-500/10 text-yellow-600",
  },
  {
    name: "Hierros y Construcción",
    icon: HardHat,
    description: "Varillas, mallas, perfiles",
    color: "bg-orange-500/10 text-orange-600",
  },
  {
    name: "Herramientas",
    icon: Wrench,
    description: "Manuales y eléctricas",
    color: "bg-gray-500/10 text-gray-600",
  },
];

const services = [
  {
    name: "Hormigón Elaborado",
    icon: Building,
    description: "Entregas programadas para tu obra",
  },
  {
    name: "Fletes y Entregas",
    icon: Truck,
    description: "Llegamos a toda la región",
  },
];

export default function HomePage() {
  const { selectedBranch } = useStore();
  const [showConcreteModal, setShowConcreteModal] = useState(false);
  const [concreteForm, setConcreteForm] = useState({
    type: "",
    m3: "",
    needsPump: false,
    name: "",
    phone: "",
  });
  const [concreteSubmitted, setConcreteSubmitted] = useState(false);

  // Filter products based on availability in selected branch
  const availableProducts = products.filter(
    (p) => p.availability[selectedBranch].available
  );

  const handleConcreteSubmit = () => {
    setConcreteSubmitted(true);
    setTimeout(() => {
      setConcreteSubmitted(false);
      setShowConcreteModal(false);
      setConcreteForm({ type: "", m3: "", needsPump: false, name: "", phone: "" });
    }, 2000);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Banner */}
        <section className="bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 py-12 md:py-20">
            <div className="max-w-2xl">
              <h1 className="text-3xl font-bold md:text-5xl leading-tight text-balance">
                Tu ferretería integral de confianza
              </h1>
              <p className="mt-4 text-lg text-primary-foreground/80">
                Más de 20 años abasteciendo a constructores, contratistas y profesionales con los mejores materiales.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="#productos">
                  <Button size="lg" variant="secondary" className="font-semibold">
                    Ver Productos
                  </Button>
                </Link>
                <Link href="/presupuesto">
                  <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent">
                    Mi Presupuesto
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Promo Banner */}
        <section className="bg-accent text-accent-foreground">
          <div className="container mx-auto px-4 py-4">
            <div className="flex flex-col items-center justify-center gap-2 text-center md:flex-row md:gap-4">
              <span className="font-bold text-lg">10% OFF en Pinturas Alba</span>
              <span className="hidden md:inline">|</span>
              <span>Fletes gratis en compras de Hierros +$50.000</span>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section id="categorias" className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="mb-8 text-center">
              <h2 className="text-2xl font-bold text-foreground md:text-3xl">
                Categorías Principales
              </h2>
              <p className="mt-2 text-muted-foreground">
                Todo lo que necesitás para tu obra
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {categories.map((category) => (
                <Card
                  key={category.name}
                  className="group cursor-pointer transition-all hover:shadow-lg hover:border-primary/50"
                >
                  <CardContent className="p-6 text-center">
                    <div
                      className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full ${category.color}`}
                    >
                      <category.icon className="h-8 w-8" />
                    </div>
                    <h3 className="font-semibold text-foreground">
                      {category.name}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {category.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section id="productos" className="bg-muted/50 py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-foreground md:text-3xl">
                  Productos Destacados
                </h2>
                <p className="mt-1 text-muted-foreground">
                  Disponibles en <span className="font-semibold text-primary">{selectedBranch}</span>
                </p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {availableProducts.slice(0, 8).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="mb-8 text-center">
              <h2 className="text-2xl font-bold text-foreground md:text-3xl">
                Servicios Especiales
              </h2>
              <p className="mt-2 text-muted-foreground">
                Soluciones integrales para tu proyecto
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 max-w-2xl mx-auto">
              {services.map((service) => (
                <Card key={service.name} className="overflow-hidden">
                  <CardContent className="flex items-center gap-4 p-6">
                    <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 text-primary shrink-0">
                      <service.icon className="h-7 w-7" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">
                        {service.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {service.description}
                      </p>
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="ml-auto shrink-0 bg-transparent"
                      onClick={() => service.name === "Hormigón Elaborado" ? setShowConcreteModal(true) : alert("Contactanos al (03756) 123-456")}
                    >
                      Consultar
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-primary text-primary-foreground py-12">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl font-bold md:text-3xl">
              ¿Necesitás un presupuesto?
            </h2>
            <p className="mt-2 text-primary-foreground/80 max-w-xl mx-auto">
              Agregá productos a tu lista y generá un presupuesto al instante. Sin compromiso.
            </p>
            <Link href="/presupuesto">
              <Button size="lg" variant="secondary" className="mt-6 font-semibold">
                Ir a Mi Presupuesto
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />

      {/* Concrete Form Modal */}
      <Dialog open={showConcreteModal} onOpenChange={setShowConcreteModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Building className="h-5 w-5 text-primary" />
              Hormigón Elaborado
            </DialogTitle>
            <DialogDescription>
              Completá el formulario y te contactaremos para coordinar la entrega
            </DialogDescription>
          </DialogHeader>

          {concreteSubmitted ? (
            <div className="py-8 text-center">
              <CheckCircle className="h-16 w-16 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground">Solicitud Enviada</h3>
              <p className="text-muted-foreground mt-2">Te contactaremos a la brevedad</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="concrete-type">Tipo de Hormigón</Label>
                <Select
                  value={concreteForm.type}
                  onValueChange={(v) => setConcreteForm({ ...concreteForm, type: v })}
                >
                  <SelectTrigger id="concrete-type">
                    <SelectValue placeholder="Seleccionar tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="H13">H13 - Hormigón Pobre</SelectItem>
                    <SelectItem value="H17">H17 - Hormigón Estructural</SelectItem>
                    <SelectItem value="H21">H21 - Hormigón Alta Resistencia</SelectItem>
                    <SelectItem value="H25">H25 - Hormigón Especial</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="m3">Metros cúbicos aproximados</Label>
                <Input
                  id="m3"
                  type="number"
                  placeholder="Ej: 15"
                  value={concreteForm.m3}
                  onChange={(e) => setConcreteForm({ ...concreteForm, m3: e.target.value })}
                />
              </div>

              <div className="flex items-center gap-2 rounded-lg border border-border p-3">
                <Checkbox
                  id="needs-pump"
                  checked={concreteForm.needsPump}
                  onCheckedChange={(checked) => setConcreteForm({ ...concreteForm, needsPump: checked === true })}
                />
                <Label htmlFor="needs-pump" className="cursor-pointer">
                  ¿Requiere bomba de lanzado?
                </Label>
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact-name">Nombre</Label>
                <Input
                  id="contact-name"
                  placeholder="Tu nombre"
                  value={concreteForm.name}
                  onChange={(e) => setConcreteForm({ ...concreteForm, name: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact-phone">Teléfono</Label>
                <Input
                  id="contact-phone"
                  placeholder="Ej: 3756-123456"
                  value={concreteForm.phone}
                  onChange={(e) => setConcreteForm({ ...concreteForm, phone: e.target.value })}
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button variant="outline" className="flex-1 bg-transparent" onClick={() => setShowConcreteModal(false)}>
                  Cancelar
                </Button>
                <Button 
                  className="flex-1" 
                  onClick={handleConcreteSubmit}
                  disabled={!concreteForm.type || !concreteForm.m3 || !concreteForm.name || !concreteForm.phone}
                >
                  Enviar Solicitud
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
