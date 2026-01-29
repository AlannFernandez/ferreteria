"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, ShoppingCart, MapPin, Menu, X, ChevronDown, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useStore, type Branch, products } from "@/lib/store-context";
import { Badge } from "@/components/ui/badge";

const branches: Branch[] = ["Virasoro", "Santo Tomé", "Corrientes"];

const searchSuggestions = [
  { name: "Hierro del 8", slug: "hierro-del-8" },
  { name: "Pintura Blanca 20L", slug: "pintura-latex-blanca-20l" },
  { name: "Cables 2.5mm", slug: "cable-unipolar-2-5mm" },
  { name: "Cemento Portland", slug: "cemento-portland-50kg" },
];

export function Header() {
  const { selectedBranch, setSelectedBranch, cartItemsCount, isProfessionalPricing, setIsProfessionalPricing } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const filteredSuggestions = searchQuery.length > 0 
    ? searchSuggestions.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];
  const filteredProducts = searchQuery.length > 0 
    ? products.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  const getDisplayPrice = (price: number) => {
    const finalPrice = isProfessionalPricing ? Math.round(price * 0.85) : price;
    return `$${finalPrice.toLocaleString("es-AR")}`;
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card shadow-sm">
      {/* Top bar - Branch selector */}
      <div className="bg-primary text-primary-foreground">
        <div className="container mx-auto flex items-center justify-between px-4 py-2 text-sm">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            <span className="hidden sm:inline">Comprando en:</span>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-auto p-0 font-bold text-primary-foreground hover:bg-transparent hover:text-primary-foreground/80"
                >
                  {selectedBranch}
                  <ChevronDown className="ml-1 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                {branches.map((branch) => (
                  <DropdownMenuItem
                    key={branch}
                    onClick={() => setSelectedBranch(branch)}
                    className={selectedBranch === branch ? "bg-primary/10" : ""}
                  >
                    {branch}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <div className="text-xs sm:text-sm">
            Tel: (03756) 123-456
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-lg">
              ER
            </div>
            <div className="hidden sm:block">
              <div className="font-bold text-foreground leading-tight">El Rodeo</div>
              <div className="text-xs text-muted-foreground">SRL - Ferretería Integral</div>
            </div>
          </Link>

          {/* Search - Desktop */}
          <div className="relative hidden flex-1 max-w-xl md:block">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Buscar productos..."
              className="w-full pl-10 pr-4"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setSearchOpen(true)}
              onBlur={() => setTimeout(() => setSearchOpen(false), 200)}
            />
            {searchOpen && filteredProducts.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 rounded-md border border-border bg-card shadow-lg z-50">
                {filteredProducts.map((product) => (
                  <Link
                    key={product.slug}
                    href={`/producto/${product.slug}`}
                    className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-muted transition-colors"
                  >
                    <div className="h-10 w-10 rounded bg-muted flex items-center justify-center shrink-0">
                      <Package className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-foreground truncate">{product.name}</div>
                      <div className="text-xs text-muted-foreground">{product.category}</div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="font-semibold text-primary">{getDisplayPrice(product.priceNumber)}</div>
                      {isProfessionalPricing && (
                        <Badge variant="secondary" className="text-[10px] px-1">Mayorista</Badge>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Search toggle - Mobile */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setSearchOpen(!searchOpen)}
            >
              <Search className="h-5 w-5" />
            </Button>

            {/* Cart */}
            <Link href="/presupuesto">
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {cartItemsCount > 0 && (
                  <Badge className="absolute -right-1 -top-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                    {cartItemsCount}
                  </Badge>
                )}
              </Button>
            </Link>

            {/* Mobile menu toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile search */}
        {searchOpen && (
          <div className="relative mt-3 md:hidden">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Buscar productos..."
              className="w-full pl-10 pr-4"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
            />
            {filteredProducts.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 rounded-md border border-border bg-card shadow-lg z-50">
                {filteredProducts.map((product) => (
                  <Link
                    key={product.slug}
                    href={`/producto/${product.slug}`}
                    className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-muted transition-colors"
                  >
                    <div className="h-8 w-8 rounded bg-muted flex items-center justify-center shrink-0">
                      <Package className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-foreground truncate text-sm">{product.name}</div>
                    </div>
                    <div className="font-semibold text-primary text-sm">{getDisplayPrice(product.priceNumber)}</div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Navigation - Desktop */}
      <nav className="hidden border-t border-border md:block">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <ul className="flex items-center gap-6 text-sm">
              <li>
                <Link href="/" className="block py-3 font-medium text-foreground hover:text-primary transition-colors">
                  Inicio
                </Link>
              </li>
              <li>
                <Link href="/#categorias" className="block py-3 text-muted-foreground hover:text-primary transition-colors">
                  Pinturas
                </Link>
              </li>
              <li>
                <Link href="/#categorias" className="block py-3 text-muted-foreground hover:text-primary transition-colors">
                  Electricidad
                </Link>
              </li>
              <li>
                <Link href="/#categorias" className="block py-3 text-muted-foreground hover:text-primary transition-colors">
                  Hierros y Construcción
                </Link>
              </li>
              <li>
                <Link href="/#categorias" className="block py-3 text-muted-foreground hover:text-primary transition-colors">
                  Herramientas
                </Link>
              </li>
            </ul>
            <div className="flex items-center gap-2 py-2">
              <Switch
                id="professional-pricing"
                checked={isProfessionalPricing}
                onCheckedChange={setIsProfessionalPricing}
              />
              <Label htmlFor="professional-pricing" className="text-sm cursor-pointer flex items-center gap-1.5">
                Precios Gremio/Profesional
                {isProfessionalPricing && <Badge variant="secondary" className="text-[10px]">-15%</Badge>}
              </Label>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <nav className="border-t border-border md:hidden">
          <ul className="container mx-auto px-4 py-2">
            <li>
              <Link
                href="/"
                className="block py-3 font-medium text-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                Inicio
              </Link>
            </li>
            <li>
              <Link
                href="/#categorias"
                className="block py-3 text-muted-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                Pinturas
              </Link>
            </li>
            <li>
              <Link
                href="/#categorias"
                className="block py-3 text-muted-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                Electricidad
              </Link>
            </li>
            <li>
              <Link
                href="/#categorias"
                className="block py-3 text-muted-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                Hierros y Construcción
              </Link>
            </li>
            <li>
              <Link
                href="/#categorias"
                className="block py-3 text-muted-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                Herramientas
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
