"use client";

import React from "react"

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Save,
  Trash2,
  Upload,
  Package,
  ImageIcon,
  AlertTriangle,
  X,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Alert,
  AlertDescription,
} from "@/components/ui/alert";

// Mock product data
const mockProducts: Record<string, {
  id: string;
  sku: string;
  name: string;
  description: string;
  category: string;
  unitType: string;
  basePrice: number;
  weightKg: number;
  lengthM: number;
  safetyStock: number;
  canBeCut: boolean;
  branches: {
    Virasoro: { price: number; stock: number };
    "Santo Tomé": { price: number; stock: number };
    Corrientes: { price: number; stock: number };
  };
  hasWholesalePrice: boolean;
  wholesaleDiscount: number;
}> = {
  "1": {
    id: "1",
    sku: "PIN-LAT-20L-BLA",
    name: "Pintura Látex Interior Blanca 20L",
    description: "Pintura látex interior de alta calidad. Rendimiento: 12m²/L. Secado al tacto: 1 hora.",
    category: "Pinturas",
    unitType: "Unidad",
    basePrice: 25000,
    weightKg: 28,
    lengthM: 0,
    safetyStock: 10,
    canBeCut: false,
    branches: {
      Virasoro: { price: 25000, stock: 45 },
      "Santo Tomé": { price: 25500, stock: 32 },
      Corrientes: { price: 25200, stock: 28 },
    },
    hasWholesalePrice: true,
    wholesaleDiscount: 15,
  },
  "2": {
    id: "2",
    sku: "HIE-8MM-12M",
    name: "Hierro del 8 - Barras de 12mts",
    description: "Varilla de acero para construcción. Norma IRAM-IAS U 500-528. Diámetro: 8mm. Largo: 12 metros.",
    category: "Hierros",
    unitType: "Unidad",
    basePrice: 4500,
    weightKg: 4.7,
    lengthM: 12,
    safetyStock: 50,
    canBeCut: true,
    branches: {
      Virasoro: { price: 4500, stock: 150 },
      "Santo Tomé": { price: 4600, stock: 85 },
      Corrientes: { price: 4550, stock: 0 },
    },
    hasWholesalePrice: true,
    wholesaleDiscount: 12,
  },
  "3": {
    id: "3",
    sku: "CAB-UNI-2.5-100",
    name: "Cable Unipolar 2.5mm Rojo (100mts)",
    description: "Cable unipolar de cobre, aislamiento de PVC. Sección: 2.5mm². Rollo de 100 metros.",
    category: "Electricidad",
    unitType: "Unidad",
    basePrice: 12000,
    weightKg: 3.2,
    lengthM: 100,
    safetyStock: 20,
    canBeCut: false,
    branches: {
      Virasoro: { price: 12000, stock: 65 },
      "Santo Tomé": { price: 12200, stock: 42 },
      Corrientes: { price: 12100, stock: 38 },
    },
    hasWholesalePrice: true,
    wholesaleDiscount: 10,
  },
};

const categories = [
  "Hierros",
  "Pinturas",
  "Electricidad",
  "Materiales",
  "Herramientas",
  "Plomería",
  "Ferretería General",
];

const unitTypes = [
  "Unidad",
  "Kilogramo",
  "Metro Lineal",
  "Metro Cúbico",
  "Litro",
  "Rollo",
  "Bolsa",
];

export default function ProductEditPage() {
  const params = useParams();
  const router = useRouter();
  const productId = params.id as string;
  
  const initialProduct = mockProducts[productId] || mockProducts["2"];
  
  const [formData, setFormData] = useState({
    name: initialProduct.name,
    sku: initialProduct.sku,
    description: initialProduct.description,
    category: initialProduct.category,
    unitType: initialProduct.unitType,
    basePrice: initialProduct.basePrice,
    weightKg: initialProduct.weightKg,
    lengthM: initialProduct.lengthM,
    safetyStock: initialProduct.safetyStock,
    canBeCut: initialProduct.canBeCut,
    branches: { ...initialProduct.branches },
    hasWholesalePrice: initialProduct.hasWholesalePrice,
    wholesaleDiscount: initialProduct.wholesaleDiscount,
  });

  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showSaveSuccess, setShowSaveSuccess] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);

  const handleSave = () => {
    setShowSaveSuccess(true);
    setTimeout(() => setShowSaveSuccess(false), 3000);
  };

  const handleDelete = () => {
    setShowDeleteDialog(false);
    router.push("/admin/dashboard");
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    // Simulate image upload
    setUploadedImage("/placeholder-uploaded.jpg");
  };

  const handleFileSelect = () => {
    // Simulate file selection
    setUploadedImage("/placeholder-uploaded.jpg");
  };

  const updateBranchData = (
    branch: "Virasoro" | "Santo Tomé" | "Corrientes",
    field: "price" | "stock",
    value: number
  ) => {
    setFormData((prev) => ({
      ...prev,
      branches: {
        ...prev.branches,
        [branch]: {
          ...prev.branches[branch],
          [field]: value,
        },
      },
    }));
  };

  const isLowStock = (stock: number) => stock <= formData.safetyStock;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <Link href="/admin/dashboard">
                <Button variant="ghost" size="icon" className="shrink-0">
                  <ArrowLeft className="h-5 w-5" />
                </Button>
              </Link>
              <div className="min-w-0">
                <h1 className="text-lg font-bold text-foreground truncate">
                  Editar Producto
                </h1>
                <p className="text-sm text-muted-foreground truncate">
                  {formData.name}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Link href="/admin/dashboard">
                <Button variant="outline" className="bg-transparent">
                  <X className="mr-2 h-4 w-4" />
                  Cancelar
                </Button>
              </Link>
              <Button onClick={handleSave}>
                <Save className="mr-2 h-4 w-4" />
                Guardar Cambios
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Success Alert */}
      {showSaveSuccess && (
        <div className="container mx-auto px-4 pt-4">
          <Alert className="border-primary bg-primary/10">
            <Check className="h-4 w-4 text-primary" />
            <AlertDescription className="text-primary">
              Cambios guardados exitosamente
            </AlertDescription>
          </Alert>
        </div>
      )}

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left Column - Main Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Información General */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="h-5 w-5 text-primary" />
                  Información General
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-base">
                    Nombre del Producto
                  </Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="h-12 text-base"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="sku" className="text-base">
                      SKU
                    </Label>
                    <Input
                      id="sku"
                      value={formData.sku}
                      disabled
                      className="h-12 text-base bg-muted"
                    />
                    <p className="text-xs text-muted-foreground">
                      El SKU no puede modificarse
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category" className="text-base">
                      Categoría
                    </Label>
                    <Select
                      value={formData.category}
                      onValueChange={(v) =>
                        setFormData({ ...formData, category: v })
                      }
                    >
                      <SelectTrigger id="category" className="h-12 text-base">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((cat) => (
                          <SelectItem key={cat} value={cat}>
                            {cat}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description" className="text-base">
                    Descripción
                  </Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    rows={4}
                    className="text-base"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="unitType" className="text-base">
                    Tipo de Unidad
                  </Label>
                  <Select
                    value={formData.unitType}
                    onValueChange={(v) =>
                      setFormData({ ...formData, unitType: v })
                    }
                  >
                    <SelectTrigger id="unitType" className="h-12 text-base">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {unitTypes.map((unit) => (
                        <SelectItem key={unit} value={unit}>
                          {unit}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Precios y Stock */}
            <Card>
              <CardHeader>
                <CardTitle>Precios y Stock por Sucursal</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="basePrice" className="text-base">
                    Precio Base (ARS)
                  </Label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
                      $
                    </span>
                    <Input
                      id="basePrice"
                      type="number"
                      value={formData.basePrice}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          basePrice: Number(e.target.value),
                        })
                      }
                      className="h-12 text-base pl-8"
                    />
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <Label className="text-base">Precios y Stock por Sucursal</Label>
                  
                  {(["Virasoro", "Santo Tomé", "Corrientes"] as const).map(
                    (branch) => (
                      <div
                        key={branch}
                        className="rounded-lg border border-border p-4 space-y-4"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-foreground">
                            {branch}
                          </span>
                          {isLowStock(formData.branches[branch].stock) && (
                            <Badge variant="destructive" className="text-xs">
                              Stock Bajo
                            </Badge>
                          )}
                        </div>
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div className="space-y-2">
                            <Label className="text-sm text-muted-foreground">
                              Precio
                            </Label>
                            <div className="relative">
                              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">
                                $
                              </span>
                              <Input
                                type="number"
                                value={formData.branches[branch].price}
                                onChange={(e) =>
                                  updateBranchData(
                                    branch,
                                    "price",
                                    Number(e.target.value)
                                  )
                                }
                                className="h-11 pl-7"
                              />
                            </div>
                          </div>
                          <div className="space-y-2">
                            <Label className="text-sm text-muted-foreground">
                              Stock Actual
                            </Label>
                            <Input
                              type="number"
                              value={formData.branches[branch].stock}
                              onChange={(e) =>
                                updateBranchData(
                                  branch,
                                  "stock",
                                  Number(e.target.value)
                                )
                              }
                              className={`h-11 ${
                                isLowStock(formData.branches[branch].stock)
                                  ? "border-destructive focus-visible:ring-destructive"
                                  : ""
                              }`}
                            />
                          </div>
                        </div>
                      </div>
                    )
                  )}
                </div>

                <Separator />

                {/* Wholesale Pricing */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Checkbox
                      id="hasWholesalePrice"
                      checked={formData.hasWholesalePrice}
                      onCheckedChange={(checked) =>
                        setFormData({
                          ...formData,
                          hasWholesalePrice: checked === true,
                        })
                      }
                    />
                    <Label
                      htmlFor="hasWholesalePrice"
                      className="text-base cursor-pointer"
                    >
                      Aplicar precio Gremio/Mayorista
                    </Label>
                  </div>

                  {formData.hasWholesalePrice && (
                    <div className="ml-7 space-y-2">
                      <Label htmlFor="wholesaleDiscount" className="text-sm">
                        Porcentaje de Descuento (%)
                      </Label>
                      <Input
                        id="wholesaleDiscount"
                        type="number"
                        min="0"
                        max="100"
                        value={formData.wholesaleDiscount}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            wholesaleDiscount: Number(e.target.value),
                          })
                        }
                        className="h-11 w-32"
                      />
                      <p className="text-xs text-muted-foreground">
                        Precio mayorista:{" "}
                        <span className="font-medium text-primary">
                          $
                          {Math.round(
                            formData.basePrice *
                              (1 - formData.wholesaleDiscount / 100)
                          ).toLocaleString("es-AR")}
                        </span>
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Detalles Técnicos */}
            <Card>
              <CardHeader>
                <CardTitle>Detalles Técnicos y Logísticos</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="weightKg" className="text-base">
                      Peso por Unidad (kg)
                    </Label>
                    <Input
                      id="weightKg"
                      type="number"
                      step="0.1"
                      value={formData.weightKg}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          weightKg: Number(e.target.value),
                        })
                      }
                      className="h-12 text-base"
                    />
                    <p className="text-xs text-muted-foreground">
                      Importante para calcular fletes
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lengthM" className="text-base">
                      Largo por Unidad (m)
                    </Label>
                    <Input
                      id="lengthM"
                      type="number"
                      step="0.1"
                      value={formData.lengthM}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          lengthM: Number(e.target.value),
                        })
                      }
                      className="h-12 text-base"
                    />
                    <p className="text-xs text-muted-foreground">
                      Para hierros y materiales lineales
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="safetyStock" className="text-base">
                    Stock de Seguridad
                  </Label>
                  <Input
                    id="safetyStock"
                    type="number"
                    value={formData.safetyStock}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        safetyStock: Number(e.target.value),
                      })
                    }
                    className="h-12 text-base w-40"
                  />
                  <p className="text-xs text-muted-foreground">
                    Se mostrará una alerta cuando el stock sea menor a este valor
                  </p>
                </div>

                <Separator />

                <div className="flex items-center gap-3">
                  <Checkbox
                    id="canBeCut"
                    checked={formData.canBeCut}
                    onCheckedChange={(checked) =>
                      setFormData({ ...formData, canBeCut: checked === true })
                    }
                  />
                  <Label htmlFor="canBeCut" className="text-base cursor-pointer">
                    Apto para Corte a Medida
                  </Label>
                </div>
                {formData.canBeCut && (
                  <p className="text-sm text-muted-foreground ml-7">
                    Los clientes podrán solicitar corte a medida al agregar este
                    producto al presupuesto.
                  </p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Image & Actions */}
          <div className="space-y-6">
            {/* Imagen */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ImageIcon className="h-5 w-5 text-primary" />
                  Imagen del Producto
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div
                  className={`relative aspect-square rounded-lg border-2 border-dashed transition-colors ${
                    isDragging
                      ? "border-primary bg-primary/5"
                      : "border-border bg-muted/50"
                  }`}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                >
                  {uploadedImage ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                      <div className="relative w-full h-full flex items-center justify-center">
                        <Package className="h-24 w-24 text-primary opacity-50" />
                        <Badge className="absolute top-2 right-2">Nueva</Badge>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        className="mt-4 bg-transparent"
                        onClick={() => setUploadedImage(null)}
                      >
                        Quitar imagen
                      </Button>
                    </div>
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                      <Package className="h-16 w-16 text-muted-foreground opacity-30 mb-4" />
                      <p className="text-sm text-muted-foreground mb-4">
                        Arrastrá una imagen aquí o
                      </p>
                      <Button
                        variant="outline"
                        onClick={handleFileSelect}
                        className="bg-transparent"
                      >
                        <Upload className="mr-2 h-4 w-4" />
                        Subir Imagen
                      </Button>
                    </div>
                  )}
                </div>
                <p className="text-xs text-muted-foreground mt-3 text-center">
                  Formatos: JPG, PNG. Máximo 2MB.
                </p>
              </CardContent>
            </Card>

            {/* Quick Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Resumen</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">SKU</span>
                  <span className="font-mono">{formData.sku}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Categoría</span>
                  <span>{formData.category}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Precio Base</span>
                  <span className="font-semibold text-primary">
                    ${formData.basePrice.toLocaleString("es-AR")}
                  </span>
                </div>
                {formData.hasWholesalePrice && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Precio Mayorista</span>
                    <span className="font-semibold">
                      $
                      {Math.round(
                        formData.basePrice *
                          (1 - formData.wholesaleDiscount / 100)
                      ).toLocaleString("es-AR")}
                    </span>
                  </div>
                )}
                <Separator />
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Stock Total</span>
                  <span className="font-semibold">
                    {Object.values(formData.branches).reduce(
                      (sum, b) => sum + b.stock,
                      0
                    )}{" "}
                    unidades
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Delete Action */}
            <Card className="border-destructive/30">
              <CardHeader>
                <CardTitle className="text-base text-destructive flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4" />
                  Zona de Peligro
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Eliminar este producto lo quitará permanentemente del catálogo
                  de todas las sucursales.
                </p>
                <Button
                  variant="destructive"
                  className="w-full"
                  onClick={() => setShowDeleteDialog(true)}
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Eliminar Producto
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Delete Confirmation Dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-destructive">
              <AlertTriangle className="h-5 w-5" />
              Confirmar Eliminación
            </DialogTitle>
            <DialogDescription>
              ¿Estás seguro de que querés eliminar &quot;{formData.name}&quot;?
              Esta acción no se puede deshacer.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button
              variant="outline"
              onClick={() => setShowDeleteDialog(false)}
              className="bg-transparent"
            >
              Cancelar
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Sí, Eliminar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
