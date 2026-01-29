"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

export type Branch = "Virasoro" | "Santo Tomé" | "Corrientes";

export interface Product {
  id: string;
  name: string;
  slug: string;
  price: string;
  priceNumber: number;
  weightKg: number;
  category: string;
  description: string;
  image: string;
  availability: {
    [key in Branch]: {
      available: boolean;
      message: string;
    };
  };
}

export interface CartItem {
  product: Product;
  quantity: number;
  cutInstructions?: string;
}

interface StoreContextType {
  selectedBranch: Branch;
  setSelectedBranch: (branch: Branch) => void;
  cart: CartItem[];
  addToCart: (product: Product, quantity: number, cutInstructions?: string) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  cartTotal: number;
  cartItemsCount: number;
  cartTotalWeight: number;
  isProfessionalPricing: boolean;
  setIsProfessionalPricing: (value: boolean) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const products: Product[] = [
  {
    id: "1",
    name: "Pintura Látex Interior Blanca 20L",
    slug: "pintura-latex-blanca-20l",
    price: "$25.000 ARS",
    priceNumber: 25000,
    weightKg: 28,
    category: "Pinturas",
    description: "Pintura látex interior de alta calidad. Rendimiento: 12m²/L. Secado al tacto: 1 hora.",
    image: "/placeholder-paint.jpg",
    availability: {
      Virasoro: { available: true, message: "Retiro en 2 horas" },
      "Santo Tomé": { available: true, message: "Disponible en 48hs" },
      Corrientes: { available: true, message: "Retiro en 4 horas" },
    },
  },
  {
    id: "2",
    name: "Hierro del 8 - Barras de 12mts",
    slug: "hierro-del-8",
    price: "$4.500 ARS",
    priceNumber: 4500,
    weightKg: 4.7,
    category: "Hierros",
    description: "Varilla de acero para construcción. Norma IRAM-IAS U 500-528. Diámetro: 8mm. Largo: 12 metros.",
    image: "/placeholder-iron.jpg",
    availability: {
      Virasoro: { available: true, message: "Retiro en 2 horas" },
      "Santo Tomé": { available: true, message: "Con traslado en 48hs" },
      Corrientes: { available: false, message: "Sin stock" },
    },
  },
  {
    id: "3",
    name: "Cable Unipolar 2.5mm Rojo (100mts)",
    slug: "cable-unipolar-2-5mm",
    price: "$12.000 ARS",
    priceNumber: 12000,
    weightKg: 3.2,
    category: "Electricidad",
    description: "Cable unipolar de cobre, aislamiento de PVC. Sección: 2.5mm². Rollo de 100 metros.",
    image: "/placeholder-cable.jpg",
    availability: {
      Virasoro: { available: true, message: "Retiro en 2 horas" },
      "Santo Tomé": { available: true, message: "Retiro en 4 horas" },
      Corrientes: { available: true, message: "Retiro en 2 horas" },
    },
  },
  {
    id: "4",
    name: "Cemento Portland Avellaneda (50kg)",
    slug: "cemento-portland-50kg",
    price: "$8.000 ARS",
    priceNumber: 8000,
    weightKg: 50,
    category: "Materiales",
    description: "Cemento Portland normal. Bolsa de 50kg. Ideal para construcción general.",
    image: "/placeholder-cement.jpg",
    availability: {
      Virasoro: { available: true, message: "Retiro inmediato" },
      "Santo Tomé": { available: true, message: "Retiro en 2 horas" },
      Corrientes: { available: false, message: "Sin stock" },
    },
  },
  {
    id: "5",
    name: "Llave Térmica Bipolar 20A",
    slug: "llave-termica-bipolar-20a",
    price: "$6.500 ARS",
    priceNumber: 6500,
    weightKg: 0.3,
    category: "Electricidad",
    description: "Llave térmica bipolar de 20 Amperes. Curva C. Norma IEC 60898.",
    image: "/placeholder-switch.jpg",
    availability: {
      Virasoro: { available: true, message: "Retiro en 2 horas" },
      "Santo Tomé": { available: true, message: "Retiro en 4 horas" },
      Corrientes: { available: true, message: "Retiro en 2 horas" },
    },
  },
  {
    id: "6",
    name: "Alambre de Fardo (10kg)",
    slug: "alambre-de-fardo-10kg",
    price: "$3.200 ARS",
    priceNumber: 3200,
    weightKg: 10,
    category: "Hierros",
    description: "Alambre de fardo galvanizado. Rollo de 10kg. Calibre 17.",
    image: "/placeholder-wire.jpg",
    availability: {
      Virasoro: { available: true, message: "Retiro inmediato" },
      "Santo Tomé": { available: true, message: "Retiro en 2 horas" },
      Corrientes: { available: true, message: "Retiro en 4 horas" },
    },
  },
  {
    id: "7",
    name: "Rodillo de Lana 22cm",
    slug: "rodillo-lana-22cm",
    price: "$2.800 ARS",
    priceNumber: 2800,
    weightKg: 0.4,
    category: "Pinturas",
    description: "Rodillo de lana para pintura látex. Ancho: 22cm. Incluye mango.",
    image: "/placeholder-roller.jpg",
    availability: {
      Virasoro: { available: true, message: "Retiro en 2 horas" },
      "Santo Tomé": { available: true, message: "Retiro en 2 horas" },
      Corrientes: { available: true, message: "Retiro en 2 horas" },
    },
  },
  {
    id: "8",
    name: "Disco de Corte 115mm",
    slug: "disco-corte-115mm",
    price: "$850 ARS",
    priceNumber: 850,
    weightKg: 0.1,
    category: "Herramientas",
    description: "Disco de corte para metal. Diámetro: 115mm. Espesor: 1mm.",
    image: "/placeholder-disc.jpg",
    availability: {
      Virasoro: { available: true, message: "Retiro inmediato" },
      "Santo Tomé": { available: true, message: "Retiro inmediato" },
      Corrientes: { available: true, message: "Retiro inmediato" },
    },
  },
];

export function StoreProvider({ children }: { children: ReactNode }) {
  const [selectedBranch, setSelectedBranch] = useState<Branch>("Virasoro");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isProfessionalPricing, setIsProfessionalPricing] = useState(false);

  const addToCart = (product: Product, quantity: number, cutInstructions?: string) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity, cutInstructions: cutInstructions || item.cutInstructions }
            : item
        );
      }
      return [...prev, { product, quantity, cutInstructions }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const cartTotal = cart.reduce(
    (sum, item) => sum + item.product.priceNumber * item.quantity,
    0
  );

  const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const cartTotalWeight = cart.reduce(
    (sum, item) => sum + item.product.weightKg * item.quantity,
    0
  );

  return (
    <StoreContext.Provider
      value={{
        selectedBranch,
        setSelectedBranch,
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        cartTotal,
        cartItemsCount,
        cartTotalWeight,
        isProfessionalPricing,
        setIsProfessionalPricing,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return context;
}
