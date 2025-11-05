import {
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Separator } from "./ui/separator";

interface FooterProps {
  onNavigate?: (page: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-primary-foreground text-primary p-2 rounded-lg">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 32 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect width="32" height="32" rx="4" fill="currentColor" />
                  <path
                    d="M8 16h16M16 8v16M12 12h8v8h-8z"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <h3>NetShop</h3>
            </div>
            <p className="text-sm opacity-80">
              Tu tienda de confianza para equipos de red profesionales. Calidad
              garantizada y el mejor servicio al cliente.
            </p>
            <div className="flex gap-3">
              <Button
                variant="ghost"
                size="icon"
                className="hover:bg-primary-foreground/10"
              >
                <Facebook className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="hover:bg-primary-foreground/10"
              >
                <Twitter className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="hover:bg-primary-foreground/10"
              >
                <Instagram className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="hover:bg-primary-foreground/10"
              >
                <Youtube className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>
                <button 
                  className="hover:underline"
                  onClick={() => onNavigate?.("about")}
                >
                  Sobre Nosotros
                </button>
              </li>
              <li>
                <button 
                  className="hover:underline"
                  onClick={() => onNavigate?.("catalog")}
                >
                  Catálogo
                </button>
              </li>
              <li>
                <button className="hover:underline">Ofertas</button>
              </li>
              <li>
                <button className="hover:underline">Blog</button>
              </li>
              <li>
                <button 
                  className="hover:underline"
                  onClick={() => onNavigate?.("contact")}
                >
                  Contacto
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="mb-4">Atención al Cliente</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>
                <button 
                  className="hover:underline"
                  onClick={() => onNavigate?.("contact")}
                >
                  Centro de Ayuda
                </button>
              </li>
              <li>
                <button className="hover:underline">
                  Política de Devoluciones
                </button>
              </li>
              <li>
                <button className="hover:underline">
                  Términos y Condiciones
                </button>
              </li>
              <li>
                <button className="hover:underline">
                  Política de Privacidad
                </button>
              </li>
              <li>
                <button className="hover:underline">Preguntas Frecuentes</button>
              </li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="space-y-4">
            <h4>Contacto</h4>
            <div className="space-y-3 text-sm opacity-80">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                <span>Calle Principal 123, Ciudad, País</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0" />
                <span>info@netshop.com</span>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm">Newsletter</h4>
              <div className="flex gap-2">
                <Input
                  type="email"
                  placeholder="Tu email"
                  className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50"
                />
                <Button
                  variant="secondary"
                  size="icon"
                  className="shrink-0"
                >
                  <Mail className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-primary-foreground/20" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm opacity-80">
          <p>© 2025 NetShop. Todos los derechos reservados.</p>
          <div className="flex gap-4">
            <button className="hover:underline">Mapa del Sitio</button>
            <button className="hover:underline">Accesibilidad</button>
            <button className="hover:underline">Cookies</button>
          </div>
        </div>
      </div>
    </footer>
  );
}