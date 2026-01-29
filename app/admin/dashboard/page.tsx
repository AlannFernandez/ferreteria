"use client";

import React from "react"

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Package,
  Search,
  MapPin,
  Truck,
  Clock,
  CheckCircle,
  AlertCircle,
  ChevronDown,
  QrCode,
  Plus,
  Minus,
  X,
  Map,
  Weight,
  Building,
  ClipboardList,
  ShoppingBag,
  ArrowRight,
  ExternalLink,
  Printer,
  Home,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { products, type Branch, type Product } from "@/lib/store-context";

// Types
type OrderStatus = "pending" | "picking" | "ready";
type DeliveryMethod = "pickup" | "delivery";

interface OrderItem {
  product: Product;
  quantity: number;
  cutInstructions?: string;
}

interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  items: OrderItem[];
  status: OrderStatus;
  deliveryMethod: DeliveryMethod;
  address?: string;
  branch: Branch;
  totalWeight: number;
  total: number;
  createdAt: Date;
  isConcreteOrder?: boolean;
  concreteDetails?: {
    type: string;
    m3: number;
    needsPump: boolean;
  };
}

// Mock Orders Data
const mockOrders: Order[] = [
  {
    id: "1",
    orderNumber: "1024",
    customerName: "Juan Pérez",
    customerPhone: "3756-456789",
    items: [
      { product: products[1], quantity: 5, cutInstructions: "Cortar a 3m cada barra" },
      { product: products[5], quantity: 2 },
    ],
    status: "pending",
    deliveryMethod: "pickup",
    branch: "Virasoro",
    totalWeight: 43.5,
    total: 28900,
    createdAt: new Date(Date.now() - 1000 * 60 * 30),
  },
  {
    id: "2",
    orderNumber: "1025",
    customerName: "María González",
    customerPhone: "3756-123456",
    items: [
      { product: products[0], quantity: 3 },
      { product: products[6], quantity: 2 },
    ],
    status: "picking",
    deliveryMethod: "delivery",
    address: "Av. San Martín 1520, Virasoro",
    branch: "Virasoro",
    totalWeight: 84.8,
    total: 80600,
    createdAt: new Date(Date.now() - 1000 * 60 * 45),
  },
  {
    id: "3",
    orderNumber: "1026",
    customerName: "Carlos Rodríguez",
    customerPhone: "3756-789012",
    items: [
      { product: products[3], quantity: 20 },
      { product: products[1], quantity: 50, cutInstructions: "Sin corte" },
    ],
    status: "ready",
    deliveryMethod: "delivery",
    address: "Ruta 14 km 82, Obra en construcción",
    branch: "Virasoro",
    totalWeight: 1235,
    total: 385000,
    createdAt: new Date(Date.now() - 1000 * 60 * 120),
  },
  {
    id: "4",
    orderNumber: "1027",
    customerName: "Ana Martínez",
    customerPhone: "3756-345678",
    items: [
      { product: products[2], quantity: 2 },
      { product: products[4], quantity: 5 },
    ],
    status: "pending",
    deliveryMethod: "pickup",
    branch: "Virasoro",
    totalWeight: 7.9,
    total: 56500,
    createdAt: new Date(Date.now() - 1000 * 60 * 15),
  },
  {
    id: "5",
    orderNumber: "1028",
    customerName: "Constructora Norte SRL",
    customerPhone: "3756-999888",
    items: [],
    status: "pending",
    deliveryMethod: "delivery",
    address: "Barrio Los Álamos, Lote 15",
    branch: "Virasoro",
    totalWeight: 0,
    total: 0,
    createdAt: new Date(Date.now() - 1000 * 60 * 60),
    isConcreteOrder: true,
    concreteDetails: {
      type: "H21",
      m3: 25,
      needsPump: true,
    },
  },
];

// Stock data per branch (mock)
const stockByBranch: Record<string, Record<Branch, number>> = {
  "1": { Virasoro: 45, "Santo Tomé": 30, Corrientes: 25 },
  "2": { Virasoro: 200, "Santo Tomé": 150, Corrientes: 0 },
  "3": { Virasoro: 80, "Santo Tomé": 60, Corrientes: 90 },
  "4": { Virasoro: 500, "Santo Tomé": 400, Corrientes: 0 },
  "5": { Virasoro: 120, "Santo Tomé": 80, Corrientes: 100 },
  "6": { Virasoro: 50, "Santo Tomé": 35, Corrientes: 40 },
  "7": { Virasoro: 30, "Santo Tomé": 25, Corrientes: 20 },
  "8": { Virasoro: 200, "Santo Tomé": 180, Corrientes: 150 },
};

const statusConfig: Record<OrderStatus, { label: string; color: string; icon: React.ReactNode }> = {
  pending: {
    label: "Pendiente",
    color: "bg-red-500/10 text-red-600 border-red-200",
    icon: <AlertCircle className="h-4 w-4" />,
  },
  picking: {
    label: "En Preparación",
    color: "bg-yellow-500/10 text-yellow-600 border-yellow-200",
    icon: <Clock className="h-4 w-4" />,
  },
  ready: {
    label: "Listo para Retiro",
    color: "bg-green-500/10 text-green-600 border-green-200",
    icon: <CheckCircle className="h-4 w-4" />,
  },
};

export default function AdminDashboard() {
  const [adminBranch, setAdminBranch] = useState<Branch>("Virasoro");
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [activeTab, setActiveTab] = useState("orders");
  const [stockSearch, setStockSearch] = useState("");
  const [showMapModal, setShowMapModal] = useState(false);
  const [selectedDeliveryOrder, setSelectedDeliveryOrder] = useState<Order | null>(null);
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const [quoteItems, setQuoteItems] = useState<OrderItem[]>([]);
  const [quoteSearch, setQuoteSearch] = useState("");
  const [showQRModal, setShowQRModal] = useState(false);
  const [generatedQuoteNumber, setGeneratedQuoteNumber] = useState("");

  // Filter orders by branch
  const branchOrders = useMemo(
    () => orders.filter((o) => o.branch === adminBranch),
    [orders, adminBranch]
  );

  const pendingOrders = branchOrders.filter((o) => o.status === "pending");
  const pickingOrders = branchOrders.filter((o) => o.status === "picking");
  const readyOrders = branchOrders.filter((o) => o.status === "ready");

  // Delivery orders for logistics
  const deliveryOrders = branchOrders.filter((o) => o.deliveryMethod === "delivery");

  // Stock search results
  const stockResults = useMemo(() => {
    if (!stockSearch.trim()) return [];
    return products.filter((p) =>
      p.name.toLowerCase().includes(stockSearch.toLowerCase())
    );
  }, [stockSearch]);

  // Quote search results
  const quoteSearchResults = useMemo(() => {
    if (!quoteSearch.trim()) return [];
    return products.filter((p) =>
      p.name.toLowerCase().includes(quoteSearch.toLowerCase())
    );
  }, [quoteSearch]);

  const updateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
  };

  const addToQuote = (product: Product) => {
    setQuoteItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setQuoteSearch("");
  };

  const updateQuoteQuantity = (productId: string, delta: number) => {
    setQuoteItems((prev) =>
      prev
        .map((i) =>
          i.product.id === productId
            ? { ...i, quantity: Math.max(0, i.quantity + delta) }
            : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const quoteTotal = quoteItems.reduce(
    (sum, i) => sum + i.product.priceNumber * i.quantity,
    0
  );

  const generateQuote = () => {
    const quoteNum = `P${Date.now().toString().slice(-6)}`;
    setGeneratedQuoteNumber(quoteNum);
    setShowQRModal(true);
  };

  const openMap = (order: Order) => {
    setSelectedDeliveryOrder(order);
    setShowMapModal(true);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Admin Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-sidebar text-sidebar-foreground">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            {/* Logo & Title */}
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold">
                ER
              </div>
              <div>
                <div className="font-bold text-lg">Panel de Gestión</div>
                <div className="text-xs text-sidebar-foreground/70">El Rodeo SRL</div>
              </div>
            </div>

            {/* Branch Selector */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2 bg-sidebar-accent border-sidebar-border text-sidebar-foreground">
                  <MapPin className="h-4 w-4" />
                  <span className="font-semibold">{adminBranch}</span>
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {(["Virasoro", "Santo Tomé", "Corrientes"] as Branch[]).map((branch) => (
                  <DropdownMenuItem
                    key={branch}
                    onClick={() => setAdminBranch(branch)}
                    className={adminBranch === branch ? "bg-primary/10" : ""}
                  >
                    <MapPin className="mr-2 h-4 w-4" />
                    {branch}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Back to Store */}
            <Link href="/">
              <Button variant="ghost" size="sm" className="text-sidebar-foreground/70 hover:text-sidebar-foreground">
                <Home className="mr-2 h-4 w-4" />
                Volver a Tienda
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="h-12 w-12 rounded-lg bg-red-500/10 flex items-center justify-center">
                <AlertCircle className="h-6 w-6 text-red-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">{pendingOrders.length}</div>
                <div className="text-sm text-muted-foreground">Pendientes</div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="h-12 w-12 rounded-lg bg-yellow-500/10 flex items-center justify-center">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">{pickingOrders.length}</div>
                <div className="text-sm text-muted-foreground">En Preparación</div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="h-12 w-12 rounded-lg bg-green-500/10 flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">{readyOrders.length}</div>
                <div className="text-sm text-muted-foreground">Listos</div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Truck className="h-6 w-6 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">{deliveryOrders.length}</div>
                <div className="text-sm text-muted-foreground">Envíos</div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 h-auto p-1">
            <TabsTrigger value="orders" className="py-3 text-base gap-2">
              <ClipboardList className="h-4 w-4" />
              <span className="hidden sm:inline">Órdenes</span>
            </TabsTrigger>
            <TabsTrigger value="logistics" className="py-3 text-base gap-2">
              <Truck className="h-4 w-4" />
              <span className="hidden sm:inline">Logística</span>
            </TabsTrigger>
            <TabsTrigger value="stock" className="py-3 text-base gap-2">
              <Package className="h-4 w-4" />
              <span className="hidden sm:inline">Stock</span>
            </TabsTrigger>
            <TabsTrigger value="quote" className="py-3 text-base gap-2">
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Presupuesto</span>
            </TabsTrigger>
          </TabsList>

          {/* Orders Tab */}
          <TabsContent value="orders" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Pending Column */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-500" />
                  <h2 className="font-semibold text-lg text-foreground">Pendientes ({pendingOrders.length})</h2>
                </div>
                <div className="space-y-3">
                  {pendingOrders.map((order) => (
                    <OrderCard
                      key={order.id}
                      order={order}
                      onStatusChange={updateOrderStatus}
                    />
                  ))}
                  {pendingOrders.length === 0 && (
                    <div className="rounded-lg border-2 border-dashed border-border p-8 text-center text-muted-foreground">
                      Sin pedidos pendientes
                    </div>
                  )}
                </div>
              </div>

              {/* Picking Column */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-yellow-500" />
                  <h2 className="font-semibold text-lg text-foreground">En Preparación ({pickingOrders.length})</h2>
                </div>
                <div className="space-y-3">
                  {pickingOrders.map((order) => (
                    <OrderCard
                      key={order.id}
                      order={order}
                      onStatusChange={updateOrderStatus}
                    />
                  ))}
                  {pickingOrders.length === 0 && (
                    <div className="rounded-lg border-2 border-dashed border-border p-8 text-center text-muted-foreground">
                      Sin pedidos en preparación
                    </div>
                  )}
                </div>
              </div>

              {/* Ready Column */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-green-500" />
                  <h2 className="font-semibold text-lg text-foreground">Listos ({readyOrders.length})</h2>
                </div>
                <div className="space-y-3">
                  {readyOrders.map((order) => (
                    <OrderCard
                      key={order.id}
                      order={order}
                      onStatusChange={updateOrderStatus}
                    />
                  ))}
                  {readyOrders.length === 0 && (
                    <div className="rounded-lg border-2 border-dashed border-border p-8 text-center text-muted-foreground">
                      Sin pedidos listos
                    </div>
                  )}
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Logistics Tab */}
          <TabsContent value="logistics" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Truck className="h-5 w-5" />
                  Hoja de Ruta - Envíos del Día
                </CardTitle>
              </CardHeader>
              <CardContent>
                {deliveryOrders.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    No hay envíos programados para hoy
                  </div>
                ) : (
                  <div className="space-y-4">
                    {deliveryOrders.map((order, index) => (
                      <div
                        key={order.id}
                        className="flex items-start gap-4 p-4 rounded-lg border border-border bg-card"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold shrink-0">
                          {index + 1}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-semibold text-foreground">
                              Pedido #{order.orderNumber}
                            </span>
                            <Badge className={statusConfig[order.status].color}>
                              {statusConfig[order.status].label}
                            </Badge>
                          </div>
                          <div className="text-sm text-muted-foreground mb-2">
                            {order.customerName} - {order.customerPhone}
                          </div>
                          <div className="flex items-center gap-1 text-sm text-foreground mb-2">
                            <MapPin className="h-4 w-4 text-primary" />
                            {order.address}
                          </div>
                          <div className="flex items-center gap-4 text-sm">
                            <span className="flex items-center gap-1 text-muted-foreground">
                              <Package className="h-4 w-4" />
                              {order.items.length} items
                            </span>
                            <span className={`flex items-center gap-1 font-medium ${order.totalWeight > 500 ? "text-accent" : "text-muted-foreground"}`}>
                              <Weight className="h-4 w-4" />
                              {order.totalWeight.toFixed(1)} kg
                              {order.totalWeight > 500 && " (Camión c/Pluma)"}
                            </span>
                          </div>
                          {/* Items list */}
                          <div className="mt-3 pt-3 border-t border-border">
                            <div className="text-xs text-muted-foreground uppercase tracking-wide mb-2">
                              Productos a cargar:
                            </div>
                            <ul className="text-sm space-y-1">
                              {order.items.map((item, i) => (
                                <li key={i} className="flex justify-between">
                                  <span>
                                    {item.quantity}x {item.product.name}
                                  </span>
                                  <span className="text-muted-foreground">
                                    {(item.product.weightKg * item.quantity).toFixed(1)} kg
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          className="shrink-0 gap-1 bg-transparent"
                          onClick={() => openMap(order)}
                        >
                          <Map className="h-4 w-4" />
                          Ver Mapa
                        </Button>
                      </div>
                    ))}
                    {/* Total weight summary */}
                    <div className="flex items-center justify-between p-4 rounded-lg bg-muted">
                      <span className="font-medium text-foreground">Peso Total de Carga:</span>
                      <span className="text-xl font-bold text-primary">
                        {deliveryOrders.reduce((sum, o) => sum + o.totalWeight, 0).toFixed(1)} kg
                      </span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Stock Tab */}
          <TabsContent value="stock" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Search className="h-5 w-5" />
                  Consulta de Stock Rápido
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative mb-6">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    placeholder="Buscar producto (ej: hierro, cemento, pintura...)"
                    value={stockSearch}
                    onChange={(e) => setStockSearch(e.target.value)}
                    className="pl-10 h-14 text-lg"
                  />
                </div>

                {stockResults.length > 0 ? (
                  <div className="space-y-3">
                    {stockResults.map((product) => (
                      <div
                        key={product.id}
                        className="p-4 rounded-lg border border-border bg-card"
                      >
                        <div className="flex items-start justify-between gap-4 mb-3">
                          <div>
                            <div className="font-semibold text-foreground text-lg">
                              {product.name}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {product.category} | {product.price}
                            </div>
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-3">
                          {(["Virasoro", "Santo Tomé", "Corrientes"] as Branch[]).map((branch) => {
                            const stock = stockByBranch[product.id]?.[branch] ?? 0;
                            const isCurrent = branch === adminBranch;
                            return (
                              <div
                                key={branch}
                                className={`p-3 rounded-lg text-center ${
                                  isCurrent
                                    ? "bg-primary/10 border-2 border-primary"
                                    : "bg-muted"
                                }`}
                              >
                                <div className="text-xs text-muted-foreground mb-1">
                                  {branch}
                                  {isCurrent && " (Tu sucursal)"}
                                </div>
                                <div
                                  className={`text-2xl font-bold ${
                                    stock === 0
                                      ? "text-destructive"
                                      : stock < 20
                                      ? "text-yellow-600"
                                      : "text-primary"
                                  }`}
                                >
                                  {stock}
                                </div>
                                <div className="text-xs text-muted-foreground">unidades</div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : stockSearch ? (
                  <div className="text-center py-12 text-muted-foreground">
                    No se encontraron productos para &ldquo;{stockSearch}&rdquo;
                  </div>
                ) : (
                  <div className="text-center py-12 text-muted-foreground">
                    Escribí el nombre del producto para ver disponibilidad
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Quote Tab */}
          <TabsContent value="quote" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Product Search */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Search className="h-5 w-5" />
                    Buscar Productos
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="relative mb-4">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                      placeholder="Buscar para agregar al presupuesto..."
                      value={quoteSearch}
                      onChange={(e) => setQuoteSearch(e.target.value)}
                      className="pl-10 h-12 text-lg"
                    />
                  </div>
                  {quoteSearchResults.length > 0 && (
                    <div className="space-y-2 max-h-80 overflow-y-auto">
                      {quoteSearchResults.map((product) => (
                        <button
                          key={product.id}
                          type="button"
                          className="w-full flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-muted transition-colors text-left"
                          onClick={() => addToQuote(product)}
                        >
                          <div className="h-10 w-10 rounded bg-muted flex items-center justify-center shrink-0">
                            <Package className="h-5 w-5 text-muted-foreground" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-medium text-foreground truncate">
                              {product.name}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {product.category}
                            </div>
                          </div>
                          <div className="text-right shrink-0">
                            <div className="font-semibold text-primary">
                              {product.price}
                            </div>
                          </div>
                          <Plus className="h-5 w-5 text-primary shrink-0" />
                        </button>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Quote Summary */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ShoppingBag className="h-5 w-5" />
                    Presupuesto Manual
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {quoteItems.length === 0 ? (
                    <div className="text-center py-12 text-muted-foreground">
                      Buscá productos para agregarlos al presupuesto
                    </div>
                  ) : (
                    <>
                      <div className="space-y-3 mb-6 max-h-60 overflow-y-auto">
                        {quoteItems.map((item) => (
                          <div
                            key={item.product.id}
                            className="flex items-center gap-3 p-3 rounded-lg bg-muted"
                          >
                            <div className="flex-1 min-w-0">
                              <div className="font-medium text-foreground text-sm truncate">
                                {item.product.name}
                              </div>
                              <div className="text-xs text-muted-foreground">
                                {item.product.price} c/u
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8 bg-transparent"
                                onClick={() => updateQuoteQuantity(item.product.id, -1)}
                              >
                                <Minus className="h-3 w-3" />
                              </Button>
                              <span className="w-8 text-center font-semibold">
                                {item.quantity}
                              </span>
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8 bg-transparent"
                                onClick={() => updateQuoteQuantity(item.product.id, 1)}
                              >
                                <Plus className="h-3 w-3" />
                              </Button>
                            </div>
                            <div className="font-semibold text-foreground w-24 text-right">
                              ${(item.product.priceNumber * item.quantity).toLocaleString("es-AR")}
                            </div>
                          </div>
                        ))}
                      </div>
                      <Separator className="my-4" />
                      <div className="flex items-center justify-between mb-6">
                        <span className="text-lg font-semibold text-foreground">Total</span>
                        <span className="text-2xl font-bold text-primary">
                          ${quoteTotal.toLocaleString("es-AR")}
                        </span>
                      </div>
                      <div className="flex gap-3">
                        <Button
                          variant="outline"
                          className="flex-1 bg-transparent"
                          onClick={() => setQuoteItems([])}
                        >
                          <X className="mr-2 h-4 w-4" />
                          Limpiar
                        </Button>
                        <Button className="flex-1" onClick={generateQuote}>
                          <QrCode className="mr-2 h-4 w-4" />
                          Generar QR
                        </Button>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>

      {/* Map Modal */}
      <Dialog open={showMapModal} onOpenChange={setShowMapModal}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Map className="h-5 w-5" />
              Ruta de Entrega
            </DialogTitle>
          </DialogHeader>
          {selectedDeliveryOrder && (
            <div className="space-y-4">
              <div className="rounded-lg bg-muted p-4">
                <div className="text-sm text-muted-foreground mb-1">Dirección</div>
                <div className="font-medium text-foreground">
                  {selectedDeliveryOrder.address}
                </div>
              </div>
              <div className="aspect-video rounded-lg bg-muted flex items-center justify-center border border-border">
                <div className="text-center text-muted-foreground">
                  <Map className="h-12 w-12 mx-auto mb-2 opacity-30" />
                  <p>Vista del mapa simulada</p>
                  <p className="text-sm">Integración con Google Maps pendiente</p>
                </div>
              </div>
              <Button
                className="w-full"
                onClick={() =>
                  window.open(
                    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      selectedDeliveryOrder.address || ""
                    )}`,
                    "_blank"
                  )
                }
              >
                <ExternalLink className="mr-2 h-4 w-4" />
                Abrir en Google Maps
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* QR Code Modal */}
      <Dialog open={showQRModal} onOpenChange={setShowQRModal}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-center">Presupuesto Generado</DialogTitle>
            <DialogDescription className="text-center">
              El cliente puede escanear para pagar o llevarse el PDF
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6">
            <div className="text-center">
              <div className="inline-block p-4 bg-card border border-border rounded-lg">
                {/* Simulated QR Code */}
                <div className="w-48 h-48 bg-foreground/5 rounded flex items-center justify-center mx-auto">
                  <QrCode className="h-32 w-32 text-foreground" />
                </div>
              </div>
              <div className="mt-4 text-lg font-mono font-bold text-foreground">
                {generatedQuoteNumber}
              </div>
              <div className="text-2xl font-bold text-primary mt-2">
                ${quoteTotal.toLocaleString("es-AR")}
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="flex-1 bg-transparent" onClick={() => window.print()}>
                <Printer className="mr-2 h-4 w-4" />
                Imprimir
              </Button>
              <Button
                className="flex-1"
                onClick={() => {
                  setShowQRModal(false);
                  setQuoteItems([]);
                }}
              >
                Listo
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Order Card Component
function OrderCard({
  order,
  onStatusChange,
}: {
  order: Order;
  onStatusChange: (id: string, status: OrderStatus) => void;
}) {
  const status = statusConfig[order.status];
  const timeAgo = getTimeAgo(order.createdAt);

  return (
    <Card className="overflow-hidden">
      <CardContent className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg text-foreground">
                #{order.orderNumber}
              </span>
              {order.isConcreteOrder && (
                <Badge variant="outline" className="text-xs border-accent text-accent">
                  <Building className="h-3 w-3 mr-1" />
                  Hormigón
                </Badge>
              )}
            </div>
            <div className="text-sm text-muted-foreground">{order.customerName}</div>
          </div>
          <Badge className={`${status.color} shrink-0`}>
            {status.icon}
            <span className="ml-1">{status.label}</span>
          </Badge>
        </div>

        {/* Concrete Order Special */}
        {order.isConcreteOrder && order.concreteDetails && (
          <div className="mb-3 p-3 rounded-lg bg-accent/10 border border-accent/20">
            <div className="text-sm font-medium text-accent mb-1">
              Pendiente de Cotización Técnica
            </div>
            <div className="text-sm text-foreground">
              {order.concreteDetails.type} - {order.concreteDetails.m3} m³
              {order.concreteDetails.needsPump && " + Bomba de Lanzado"}
            </div>
          </div>
        )}

        {/* Items */}
        {!order.isConcreteOrder && (
          <div className="space-y-1 mb-3">
            {order.items.slice(0, 2).map((item, i) => (
              <div key={i} className="text-sm text-foreground">
                {item.quantity}x {item.product.name}
                {item.cutInstructions && (
                  <span className="text-xs text-accent ml-1">({item.cutInstructions})</span>
                )}
              </div>
            ))}
            {order.items.length > 2 && (
              <div className="text-sm text-muted-foreground">
                +{order.items.length - 2} productos más
              </div>
            )}
          </div>
        )}

        {/* Meta */}
        <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
          <span className="flex items-center gap-1">
            {order.deliveryMethod === "delivery" ? (
              <>
                <Truck className="h-3 w-3" />
                Envío
              </>
            ) : (
              <>
                <MapPin className="h-3 w-3" />
                Retiro
              </>
            )}
          </span>
          {!order.isConcreteOrder && (
            <span className="flex items-center gap-1">
              <Weight className="h-3 w-3" />
              {order.totalWeight.toFixed(1)} kg
            </span>
          )}
          <span>{timeAgo}</span>
        </div>

        {/* Actions */}
        {!order.isConcreteOrder && (
          <div className="flex gap-2">
            {order.status === "pending" && (
              <Button
                size="sm"
                className="flex-1"
                onClick={() => onStatusChange(order.id, "picking")}
              >
                Iniciar Preparación
                <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            )}
            {order.status === "picking" && (
              <Button
                size="sm"
                className="flex-1"
                onClick={() => onStatusChange(order.id, "ready")}
              >
                Marcar Listo
                <CheckCircle className="ml-1 h-4 w-4" />
              </Button>
            )}
            {order.status === "ready" && (
              <Button size="sm" variant="outline" className="flex-1 bg-transparent" disabled>
                Esperando cliente
              </Button>
            )}
          </div>
        )}
        {order.isConcreteOrder && (
          <Button size="sm" variant="outline" className="w-full bg-transparent">
            Cotizar Pedido
          </Button>
        )}
      </CardContent>
    </Card>
  );
}

function getTimeAgo(date: Date): string {
  const minutes = Math.floor((Date.now() - date.getTime()) / 1000 / 60);
  if (minutes < 60) return `hace ${minutes}min`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `hace ${hours}h`;
  return `hace ${Math.floor(hours / 24)}d`;
}
