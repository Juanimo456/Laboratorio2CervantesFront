import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Separator } from "./ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
import { ArrowLeft, User, Package, MapPin, CreditCard } from "lucide-react";

interface UserProfileProps {
  onBack: () => void;
  userName: string;
}

export function UserProfile({ onBack, userName }: UserProfileProps) {
  const [editMode, setEditMode] = useState(false);

  // Datos de ejemplo del usuario
  const mockOrders = [
    {
      id: "ORD-001",
      date: "2025-10-01",
      status: "Entregado",
      total: 179.98,
      items: ["Router TP-Link Archer AX50", "Cable Cat 6"]
    },
    {
      id: "ORD-002",
      date: "2025-09-15",
      status: "En tránsito",
      total: 449.99,
      items: ["Switch Cisco SG350-28"]
    },
    {
      id: "ORD-003",
      date: "2025-09-01",
      status: "Entregado",
      total: 89.99,
      items: ["Powerline Adapter AV2000"]
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <Button variant="ghost" onClick={onBack} className="mb-6">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Volver
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-24 h-24 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-4">
                <User className="w-12 h-12" />
              </div>
              <h3 className="mb-1">{userName}</h3>
              <p className="text-sm text-muted-foreground mb-4">cliente@netshop.com</p>
              <Badge variant="secondary">Cliente Premium</Badge>
            </CardContent>
          </Card>
        </div>

        {/* Contenido principal */}
        <div className="lg:col-span-3">
          <Tabs defaultValue="profile">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="profile">
                <User className="w-4 h-4 mr-2" />
                Perfil
              </TabsTrigger>
              <TabsTrigger value="orders">
                <Package className="w-4 h-4 mr-2" />
                Pedidos
              </TabsTrigger>
              <TabsTrigger value="addresses">
                <MapPin className="w-4 h-4 mr-2" />
                Direcciones
              </TabsTrigger>
            </TabsList>

            {/* Pestaña de Perfil */}
            <TabsContent value="profile">
              <Card>
                <CardContent className="p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h2>Información Personal</h2>
                    <Button
                      variant={editMode ? "default" : "outline"}
                      onClick={() => setEditMode(!editMode)}
                    >
                      {editMode ? "Guardar cambios" : "Editar"}
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">Nombre</Label>
                      <Input
                        id="firstName"
                        defaultValue="Juan"
                        disabled={!editMode}
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Apellido</Label>
                      <Input
                        id="lastName"
                        defaultValue="Pérez"
                        disabled={!editMode}
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        defaultValue="cliente@netshop.com"
                        disabled={!editMode}
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Teléfono</Label>
                      <Input
                        id="phone"
                        defaultValue="+34 600 123 456"
                        disabled={!editMode}
                      />
                    </div>
                  </div>

                  <Separator className="my-6" />

                  <h3 className="mb-4">Cambiar Contraseña</h3>
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <Label htmlFor="currentPassword">Contraseña Actual</Label>
                      <Input
                        id="currentPassword"
                        type="password"
                        disabled={!editMode}
                      />
                    </div>
                    <div>
                      <Label htmlFor="newPassword">Nueva Contraseña</Label>
                      <Input
                        id="newPassword"
                        type="password"
                        disabled={!editMode}
                      />
                    </div>
                    <div>
                      <Label htmlFor="confirmPassword">Confirmar Contraseña</Label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        disabled={!editMode}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Pestaña de Pedidos */}
            <TabsContent value="orders">
              <Card>
                <CardContent className="p-6">
                  <h2 className="mb-6">Historial de Pedidos</h2>
                  <div className="space-y-4">
                    {mockOrders.map(order => (
                      <Card key={order.id}>
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <h3 className="mb-1">Pedido {order.id}</h3>
                              <p className="text-sm text-muted-foreground">
                                Fecha: {new Date(order.date).toLocaleDateString('es-ES')}
                              </p>
                            </div>
                            <Badge
                              variant={order.status === "Entregado" ? "default" : "secondary"}
                            >
                              {order.status}
                            </Badge>
                          </div>
                          <div className="mb-3">
                            <p className="text-sm mb-2">Productos:</p>
                            <ul className="list-disc list-inside text-sm text-muted-foreground">
                              {order.items.map((item, idx) => (
                                <li key={idx}>{item}</li>
                              ))}
                            </ul>
                          </div>
                          <div className="flex justify-between items-center">
                            <span>Total: ${order.total.toFixed(2)}</span>
                            <Button variant="outline" size="sm">Ver detalles</Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Pestaña de Direcciones */}
            <TabsContent value="addresses">
              <Card>
                <CardContent className="p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h2>Mis Direcciones</h2>
                    <Button>Agregar dirección</Button>
                  </div>

                  <div className="space-y-4">
                    <Card>
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-2">
                          <h4>Dirección Principal</h4>
                          <Badge>Predeterminada</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-1">
                          Juan Pérez
                        </p>
                        <p className="text-sm text-muted-foreground mb-1">
                          Calle Mayor 123, 3º A
                        </p>
                        <p className="text-sm text-muted-foreground mb-4">
                          28013 Madrid, España
                        </p>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">Editar</Button>
                          <Button variant="outline" size="sm">Eliminar</Button>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="p-4">
                        <h4 className="mb-2">Dirección de Trabajo</h4>
                        <p className="text-sm text-muted-foreground mb-1">
                          Oficina NetShop
                        </p>
                        <p className="text-sm text-muted-foreground mb-1">
                          Paseo de la Castellana 100
                        </p>
                        <p className="text-sm text-muted-foreground mb-4">
                          28046 Madrid, España
                        </p>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">Editar</Button>
                          <Button variant="outline" size="sm">Eliminar</Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
