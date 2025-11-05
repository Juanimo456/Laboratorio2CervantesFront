import { useEffect, useMemo, useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Separator } from "./ui/separator";
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from "lucide-react";
import { productosApi } from "../services/api";
import { mapDtoToUi, type UiProduct } from "../adapters/productAdapter";

export interface CartItem {
  productId: number;
  quantity: number;
}

interface ShoppingCartProps {
  cartItems: CartItem[];
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemoveItem: (productId: number) => void;
  onBack: () => void;
}

export function ShoppingCart({ cartItems, onUpdateQuantity, onRemoveItem, onBack }: ShoppingCartProps) {
  const [byId, setById] = useState<Record<number, UiProduct>>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const missingIds = cartItems
      .map(ci => ci.productId)
      .filter((id, idx, arr) => arr.indexOf(id) === idx)
      .filter(id => !byId[id]);
    if (missingIds.length === 0) return;

    setLoading(true);
    Promise.all(missingIds.map(id => productosApi.getById(id).then(mapDtoToUi)))
      .then(list => {
        setById(prev => {
          const next = { ...prev } as Record<number, UiProduct>;
          for (const p of list) next[p.id] = p;
          return next;
        });
      })
      .finally(() => setLoading(false));
  }, [cartItems, byId]);

  const cartProducts = useMemo(() => {
    return cartItems
      .map(item => {
        const p = byId[item.productId];
        if (!p) return null;
        return { ...p, quantity: item.quantity } as UiProduct & { quantity: number };
      })
      .filter(Boolean) as Array<UiProduct & { quantity: number }>;
  }, [cartItems, byId]);

  const subtotal = cartProducts.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 100 ? 0 : 15;
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax;

  return (
    <div className="container mx-auto px-4 py-8">
      <Button variant="ghost" onClick={onBack} className="mb-6">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Continuar comprando
      </Button>

      <h1 className="mb-8">Carrito de Compras</h1>

      {loading && (
        <div className="mb-4 text-muted-foreground">Cargando productos del carrito…</div>
      )}

      {cartItems.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <ShoppingBag className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
            <h2 className="mb-2">Tu carrito está vacío</h2>
            <p className="text-muted-foreground mb-6">
              Agrega productos para comenzar tu compra
            </p>
            <Button onClick={onBack}>Ver productos</Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Lista de productos */}
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {cartProducts.map(item => (
                    <div key={item.id}>
                      <div className="flex gap-4">
                        <div className="w-24 h-24 rounded-lg overflow-hidden bg-secondary/30 shrink-0">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <h3 className="mb-1">{item.name}</h3>
                          <p className="text-sm text-muted-foreground mb-2">{item.brand}</p>
                          <p className="">${item.price.toFixed(2)}</p>
                        </div>
                        <div className="flex flex-col items-end justify-between">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => onRemoveItem(item.id)}
                          >
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </Button>
                          <div className="flex items-center gap-2">
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                            >
                              <Minus className="w-4 h-4" />
                            </Button>
                            <span className="w-8 text-center">{item.quantity}</span>
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                              disabled={item.quantity >= item.stock}
                            >
                              <Plus className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                      <Separator className="mt-4" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Resumen de compra */}
          <div>
            <Card>
              <CardContent className="p-6">
                <h3 className="mb-4">Resumen de Compra</h3>
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Envío</span>
                    <span>{shipping === 0 ? "Gratis" : `$${shipping.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">IVA (10%)</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <span>Total</span>
                    <span className="text-2xl">${total.toFixed(2)}</span>
                  </div>
                </div>

                {subtotal < 100 && (
                  <p className="text-sm text-muted-foreground mb-4">
                    Agrega ${(100 - subtotal).toFixed(2)} más para envío gratis
                  </p>
                )}

                <Button className="w-full mb-2" size="lg">
                  Finalizar Compra
                </Button>
                <Button variant="outline" className="w-full" onClick={onBack}>
                  Continuar comprando
                </Button>
              </CardContent>
            </Card>

            <Card className="mt-4">
              <CardContent className="p-4">
                <h4 className="mb-2">Métodos de pago aceptados</h4>
                <div className="flex gap-2 flex-wrap">
                  <div className="px-3 py-1 bg-secondary rounded text-sm">💳 Visa</div>
                  <div className="px-3 py-1 bg-secondary rounded text-sm">💳 Mastercard</div>
                  <div className="px-3 py-1 bg-secondary rounded text-sm">💰 PayPal</div>
                  <div className="px-3 py-1 bg-secondary rounded text-sm">🏦 Transferencia</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
