import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { productosApi } from "../services/api";
import { mapDtoToUi, type UiProduct } from "../adapters/productAdapter";

export function HeroSection() {
  const [product, setProduct] = useState<UiProduct | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setLoading(true);
        const all = await productosApi.getAll();
        const mapped = all.map(mapDtoToUi).filter(p => p.estado !== false);
        if (!mounted) return;
        setProduct(mapped[0] ?? null);
      } catch (e: any) {
        if (mounted) setError(e.message || "Error cargando producto destacado");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  return (
    <section className="bg-gradient-to-r from-primary/10 to-secondary/30 py-12 md:py-20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Content */}
          <div className="space-y-6">
            <Badge variant="secondary" className="w-fit">
              ⚡ Oferta Especial - Hasta 40% OFF
            </Badge>
            <h1 className="text-4xl md:text-5xl">
              Equipamiento de Red Profesional
            </h1>
            <p className="text-muted-foreground text-lg">
              Las mejores marcas en routers, switches y accesorios de red.
              Envío gratis y garantía extendida en productos seleccionados.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="px-8">
                Ver Ofertas
              </Button>
              <Button size="lg" variant="outline">
                Explorar Catálogo
              </Button>
            </div>
          </div>

          {/* Image y tarjeta del producto real */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              {loading ? (
                <div className="w-full h-[400px] bg-secondary/30 flex items-center justify-center">Cargando…</div>
              ) : error ? (
                <div className="w-full h-[400px] bg-secondary/30 flex items-center justify-center text-destructive">{error}</div>
              ) : product ? (
                <img src={product.image} alt={product.name} className="w-full h-[400px] object-cover" />
              ) : (
                <div className="w-full h-[400px] bg-secondary/30" />
              )}
              {/* Floating card con datos reales */}
              {product && (
                <div className="absolute top-4 right-4 bg-background p-4 rounded-lg shadow-lg">
                  <p className="text-sm text-muted-foreground">Nuevo</p>
                  <p className="text-lg max-w-[14rem] line-clamp-2">{product.name}</p>
                  <p className="text-xl text-primary">${product.price.toFixed(2)}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}