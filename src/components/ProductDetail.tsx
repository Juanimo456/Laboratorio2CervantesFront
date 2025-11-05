import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";
import { Separator } from "./ui/separator";
import { Star, ShoppingCart, Minus, Plus, ArrowLeft, Package, Shield, Truck } from "lucide-react";
import { productosApi } from "../services/api";
import { mapDtoToUi, type UiProduct } from "../adapters/productAdapter";

interface ProductDetailProps {
  productId: number;
  onBack: () => void;
  onAddToCart: (productId: number, quantity: number) => void;
}

export function ProductDetail({ productId, onBack, onAddToCart }: ProductDetailProps) {
  const [product, setProduct] = useState<UiProduct | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setLoading(true);
        const data = await productosApi.getById(productId);
        if (mounted) setProduct(mapDtoToUi(data));
      } catch (e: any) {
        if (mounted) setError(e.message || "Error cargando producto");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [productId]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p>Cargando…</p>
        <Button onClick={onBack} className="mt-4">Volver</Button>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p>{error ?? "Producto no encontrado"}</p>
        <Button onClick={onBack} className="mt-4">Volver</Button>
      </div>
    );
  }

  // Productos relacionados (misma categoría)
  const relatedProducts: UiProduct[] = [];

  const images = [product.image, product.image, product.image]; // Simulando galería

  return (
    <div className="container mx-auto px-4 py-8">
      <Button variant="ghost" onClick={onBack} className="mb-6">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Volver al catálogo
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Galería de imágenes */}
        <div>
          <div className="aspect-square mb-4 rounded-lg overflow-hidden bg-secondary/30">
            <img
              src={images[selectedImage]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-3 gap-4">
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImage(idx)}
                className={`aspect-square rounded-lg overflow-hidden border-2 ${
                  selectedImage === idx ? "border-primary" : "border-transparent"
                }`}
              >
                <img src={img} alt={`${product.name} ${idx + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Información del producto */}
        <div>
          <Badge variant="secondary" className="mb-2">
            {product.brand}
          </Badge>
          <h1 className="mb-4">{product.name}</h1>

          <div className="flex items-center gap-2 mb-4">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < Math.floor(product.rating)
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-gray-300"
                  }`}
                />
              ))}
            </div>
            <span>{product.rating}</span>
            <span className="text-muted-foreground">({product.reviews} reseñas)</span>
          </div>

          <p className="mb-4">{product.description}</p>

          <div className="mb-6">
            <span className="text-4xl">${product.price.toFixed(2)}</span>
          </div>

          <div className="mb-6">
            {product.stock > 0 ? (
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                <Package className="w-4 h-4 mr-1" />
                {product.stock} unidades disponibles
              </Badge>
            ) : (
              <Badge variant="destructive">Sin stock</Badge>
            )}
          </div>

          <Separator className="my-6" />

          {/* Selector de cantidad */}
          <div className="mb-6">
            <label className="block mb-2">Cantidad</label>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                <Minus className="w-4 h-4" />
              </Button>
              <span className="w-16 text-center">{quantity}</span>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <Button
            className="w-full mb-4"
            size="lg"
            onClick={() => onAddToCart(product.id, quantity)}
            disabled={product.stock === 0}
          >
            <ShoppingCart className="w-5 h-5 mr-2" />
            Agregar al carrito
          </Button>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="flex items-center gap-2 text-sm">
              <Truck className="w-5 h-5 text-primary" />
              <span>Envío gratis +$100</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Shield className="w-5 h-5 text-primary" />
              <span>Garantía 2 años</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Package className="w-5 h-5 text-primary" />
              <span>Devolución 30 días</span>
            </div>
          </div>
        </div>
      </div>

      {/* Especificaciones técnicas */}
      <Card className="mb-12">
        <CardContent className="p-6">
          <h2 className="mb-4">Especificaciones Técnicas</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(product.specifications).map(([key, value]) => (
              <div key={key} className="flex border-b pb-2">
                <span className="w-1/2">{key}:</span>
                <span className="w-1/2 text-muted-foreground">{value}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Productos relacionados */}
      {relatedProducts.length > 0 && (
        <div>
          <h2 className="mb-6">Productos Relacionados</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map(relatedProduct => (
              <Card key={relatedProduct.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-square relative overflow-hidden bg-secondary/30">
                  <img
                    src={relatedProduct.image}
                    alt={relatedProduct.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-4">
                  <h4 className="mb-2 line-clamp-2">{relatedProduct.name}</h4>
                  <p className="mb-2">${relatedProduct.price.toFixed(2)}</p>
                  <Button variant="outline" className="w-full" size="sm">
                    Ver detalles
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
