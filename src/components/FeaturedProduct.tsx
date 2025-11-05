import { useEffect, useState } from "react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { productosApi } from "../services/api";
import { mapDtoToUi, type UiProduct } from "../adapters/productAdapter";

export function FeaturedProduct({ onViewProduct, onAddToCart }: { onViewProduct?: (id: number) => void; onAddToCart?: (id: number, qty?: number) => void }) {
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

  if (loading) return <div className="container mx-auto px-4 py-8">Cargando producto destacado…</div>;
  if (error) return <div className="container mx-auto px-4 py-8 text-destructive">{error}</div>;
  if (!product) return null;

  return (
    <section className="container mx-auto px-4 py-8">
      <Card>
        <CardContent className="p-6 lg:flex lg:gap-6">
          <div className="w-full lg:w-1/3 aspect-square overflow-hidden rounded-lg bg-secondary/30">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          </div>
          <div className="flex-1">
            <h3 className="text-2xl mb-2">{product.name}</h3>
            <p className="text-muted-foreground mb-4">{product.description}</p>
            <div className="flex items-center gap-4">
              <span className="text-3xl text-primary">${product.price.toFixed(2)}</span>
              <Button onClick={() => onViewProduct?.(product.id)}>Ver producto</Button>
              <Button variant="outline" onClick={() => onAddToCart?.(product.id, 1)}>Agregar</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
