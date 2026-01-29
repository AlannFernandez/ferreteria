import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-lg">
                ER
              </div>
              <div>
                <div className="font-bold text-foreground">El Rodeo SRL</div>
                <div className="text-xs text-muted-foreground">Ferretería Integral</div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Tu ferretería de confianza con más de 20 años de experiencia en materiales de construcción.
            </p>
          </div>

          {/* Sucursales */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Sucursales</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                <span><strong>Virasoro:</strong> Av. San Martín 1234</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                <span><strong>Santo Tomé:</strong> Calle Corrientes 567</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                <span><strong>Corrientes:</strong> Ruta 12 Km 5</span>
              </li>
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Contacto</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <span>(03756) 123-456</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                <span>ventas@elrodeo.com.ar</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                <span>Lun a Vie: 7:30 - 18:00<br />Sáb: 8:00 - 13:00</span>
              </li>
            </ul>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Categorías</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/#categorias" className="text-muted-foreground hover:text-primary transition-colors">
                  Pinturas
                </Link>
              </li>
              <li>
                <Link href="/#categorias" className="text-muted-foreground hover:text-primary transition-colors">
                  Electricidad
                </Link>
              </li>
              <li>
                <Link href="/#categorias" className="text-muted-foreground hover:text-primary transition-colors">
                  Hierros y Construcción
                </Link>
              </li>
              <li>
                <Link href="/#categorias" className="text-muted-foreground hover:text-primary transition-colors">
                  Herramientas
                </Link>
              </li>
              <li>
                <Link href="/#categorias" className="text-muted-foreground hover:text-primary transition-colors">
                  Materiales
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>© 2026 El Rodeo SRL. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
