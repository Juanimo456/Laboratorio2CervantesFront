import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Star, ShoppingCart, Heart, ChevronLeft, ChevronRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const products = [
  {
    id: 1,
    name: "Router WiFi 6 Pro",
    category: "Routers",
    price: 299.99,
    originalPrice: 399.99,
    rating: 4.8,
    reviews: 234,
    image:
      "https://images.unsplash.com/photo-1750710583720-8b3bdd0f658a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXR3b3JrJTIwcm91dGVyJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NTk5NTU3Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    badge: "25% OFF",
    stock: "En stock",
  },
  {
    id: 2,
    name: "Switch Gigabit 24 Puertos",
    category: "Switches",
    price: 189.99,
    originalPrice: null,
    rating: 4.6,
    reviews: 156,
    image:
      "https://images.unsplash.com/photo-1624965439943-09e0238644e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXR3b3JrJTIwc3dpdGNoJTIwZXF1aXBtZW50fGVufDF8fHx8MTc1OTk1NTc4MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    badge: "Nuevo",
    stock: "En stock",
  },
  {
    id: 3,
    name: "Cable Ethernet Cat 6A 10m",
    category: "Cables",
    price: 24.99,
    originalPrice: 34.99,
    rating: 4.9,
    reviews: 445,
    image:
      "https://images.unsplash.com/photo-1681770678332-3a190df72091?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxldGhlcm5ldCUyMGNhYmxlcyUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzU5OTU1NzgxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    badge: "Más vendido",
    stock: "En stock",
  },
  {
    id: 4,
    name: "Adaptador USB WiFi",
    category: "Accesorios",
    price: 39.99,
    originalPrice: null,
    rating: 4.5,
    reviews: 328,
    image:
      "https://images.unsplash.com/photo-1577375729078-820d5283031c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMGFjY2Vzc29yaWVzfGVufDF8fHx8MTc1OTk1NTc4MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    badge: null,
    stock: "En stock",
  },
  {
    id: 5,
    name: "Router Mesh WiFi 6E",
    category: "Routers",
    price: 449.99,
    originalPrice: 549.99,
    rating: 4.9,
    reviews: 189,
    image:
      "https://images.unsplash.com/photo-1750710583720-8b3bdd0f658a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXR3b3JrJTIwcm91dGVyJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NTk5NTU3Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    badge: "Premium",
    stock: "Pocas unidades",
  },
  {
    id: 6,
    name: "Switch PoE+ 16 Puertos",
    category: "Switches",
    price: 349.99,
    originalPrice: null,
    rating: 4.7,
    reviews: 98,
    image:
      "https://images.unsplash.com/photo-1624965439943-09e0238644e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXR3b3JrJTIwc3dpdGNoJTIwZXF1aXBtZW50fGVufDF8fHx8MTc1OTk1NTc4MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    badge: "Nuevo",
    stock: "En stock",
  },
];

export function ProductsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const productsPerView = 4;

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev + productsPerView >= products.length ? 0 : prev + productsPerView
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev - productsPerView < 0
        ? Math.max(0, products.length - productsPerView)
        : prev - productsPerView
    );
  };

  const visibleProducts = products.slice(
    currentIndex,
    currentIndex + productsPerView
  );

  return (
    <section className="py-16 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-3xl mb-3">Productos Destacados</h2>
            <p className="text-muted-foreground">
              Los productos más populares y mejor valorados
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={prevSlide}
              disabled={currentIndex === 0}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={nextSlide}
              disabled={currentIndex + productsPerView >= products.length}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleProducts.map((product) => (
            <Card
              key={product.id}
              className="group overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              <div className="relative overflow-hidden bg-secondary/30">
                {product.badge && (
                  <Badge className="absolute top-3 left-3 z-10">
                    {product.badge}
                  </Badge>
                )}
                <button className="absolute top-3 right-3 z-10 bg-background/80 backdrop-blur-sm p-2 rounded-full hover:bg-background transition-colors">
                  <Heart className="h-4 w-4" />
                </button>
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>

              <div className="p-4 space-y-3">
                <div className="text-xs text-muted-foreground">
                  {product.category}
                </div>
                <h3 className="line-clamp-2">{product.name}</h3>

                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm">{product.rating}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    ({product.reviews} reseñas)
                  </span>
                </div>

                <div className="flex items-baseline gap-2">
                  <span className="text-2xl text-primary">
                    ${product.price}
                  </span>
                  {product.originalPrice && (
                    <span className="text-sm text-muted-foreground line-through">
                      ${product.originalPrice}
                    </span>
                  )}
                </div>

                <div className="text-xs text-green-600">{product.stock}</div>

                <Button className="w-full" size="sm">
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Agregar al carrito
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8">
          <Button variant="outline" size="lg">
            Ver Todos los Productos
          </Button>
        </div>
      </div>
    </section>
  );
}