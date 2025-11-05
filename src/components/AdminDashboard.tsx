import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
import { 
  ArrowLeft, 
  Package, 
  Users, 
  TrendingUp,
  Plus,
  Edit,
  Trash2,
  Search
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Textarea } from "./ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { productosApi, categoriasApi, marcasApi, usuariosApi } from "../services/api";
import { mapDtoToUi, type UiProduct } from "../adapters/productAdapter";
import { ProductFormDialog } from "./ProductFormDialog";

interface AdminDashboardProps {
  onBack: () => void;
}

export function AdminDashboard({ onBack }: AdminDashboardProps) {
  const [showProductDialog, setShowProductDialog] = useState(false);
  const [editingProduct, setEditingProduct] = useState<UiProduct | null>(null);
  const [products, setProducts] = useState<UiProduct[]>([]);
  const [categories, setCategories] = useState<{ idCategoria: number; descripcion: string }[]>([]);
  const [brands, setBrands] = useState<{ idMarca: number; descripcion: string }[]>([]);
  const [users, setUsers] = useState<{ idUsuario: number; nombre: string; email: string; idRol?: number | null }[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const refreshAll = async () => {
    setError(null);
    const [prods, cats, mks, usrs] = await Promise.all([
      productosApi.getAll().then(list => list.map(mapDtoToUi).filter(p => p.estado !== false)),
      categoriasApi.getAll(),
      marcasApi.getAll(),
      usuariosApi.getAll().catch(() => []), // si no existe el controlador, evitar romper
    ]);
    setProducts(prods);
    setCategories(cats);
    setBrands(mks);
    setUsers(usrs as any);
  };

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setLoading(true);
        await refreshAll();
      } catch (e: any) {
        if (mounted) setError(e.message || "Error cargando datos");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  // Stats básicas dinámicas
  const stats = [
    { label: "Total Productos", value: String(products.length), icon: Package, change: "" },
    { label: "Total Usuarios", value: String(users.length), icon: Users, change: "" },
    { label: "Total Categorías", value: String(categories.length), icon: TrendingUp, change: "" },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <Button variant="ghost" onClick={onBack} className="mb-6">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Salir del panel
      </Button>

      <div className="mb-8">
        <h1 className="mb-2">Panel de Administración</h1>
        <p className="text-muted-foreground">
          Gestiona productos, usuarios, pedidos y más
        </p>
      </div>

      <Tabs defaultValue="products" className="space-y-6">
        <TabsList>
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="products">Productos</TabsTrigger>
          <TabsTrigger value="categories">Categorías</TabsTrigger>
          <TabsTrigger value="brands">Marcas</TabsTrigger>
          <TabsTrigger value="users">Usuarios</TabsTrigger>
        </TabsList>

        {/* Dashboard */}
        <TabsContent value="dashboard" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, idx) => (
              <Card key={idx}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <stat.icon className="w-5 h-5 text-muted-foreground" />
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      {stat.change}
                    </Badge>
                  </div>
                  <p className="text-3xl mb-1">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Se quita la sección de pedidos recientes */}
        </TabsContent>

        {/* Gestión de Productos */}
        <TabsContent value="products" className="space-y-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2>Gestión de Productos</h2>
                <Button onClick={() => { setEditingProduct(null); setShowProductDialog(true); }}>
                  <Plus className="w-4 h-4 mr-2" />
                  Nuevo Producto
                </Button>
              </div>

              <div className="mb-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Buscar productos..."
                    className="pl-10"
                  />
                </div>
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Nombre</TableHead>
                    <TableHead>Categoría</TableHead>
                    <TableHead>Precio</TableHead>
                    <TableHead>Stock</TableHead>
                    <TableHead>Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {products.map((product) => (
                    <TableRow key={product.id}>
                      <TableCell>{product.id}</TableCell>
                      <TableCell>{product.name}</TableCell>
                      <TableCell>
                        <Badge variant="secondary">{product.category || "-"}</Badge>
                      </TableCell>
                      <TableCell>${product.price.toFixed(2)}</TableCell>
                      <TableCell>{product.stock}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm" onClick={() => { setEditingProduct(product); setShowProductDialog(true); }}>
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant={product.estado ? "destructive" : "secondary"} size="sm" onClick={async () => { await productosApi.setEstado(product.id, !product.estado); await refreshAll(); }}>
                            {product.estado ? "Desactivar" : "Activar"}
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <ProductFormDialog
                open={showProductDialog}
                onOpenChange={(o) => { setShowProductDialog(o); if (!o) setEditingProduct(null); }}
                mode={editingProduct ? "edit" : "create"}
                initial={editingProduct}
                onSaved={async () => { await refreshAll(); setShowProductDialog(false); setEditingProduct(null); }}
              />
            </CardContent>
          </Card>
        </TabsContent>

        {/* Gestión de Categorías */}
        <TabsContent value="categories" className="space-y-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2>Gestión de Categorías</h2>
                <CreateOrEditCategory onSaved={refreshAll} />
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Descripción</TableHead>
                    <TableHead>Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {categories.map((c) => (
                    <TableRow key={c.idCategoria}>
                      <TableCell>{c.idCategoria}</TableCell>
                      <TableCell>{c.descripcion}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <CreateOrEditCategory initial={c} onSaved={refreshAll} />
                          <Button variant="ghost" size="sm" onClick={async () => { await categoriasApi.delete(c.idCategoria); await refreshAll(); }}>
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Gestión de Marcas */}
        <TabsContent value="brands" className="space-y-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2>Gestión de Marcas</h2>
                <CreateOrEditBrand onSaved={refreshAll} />
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Descripción</TableHead>
                    <TableHead>Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {brands.map((b) => (
                    <TableRow key={b.idMarca}>
                      <TableCell>{b.idMarca}</TableCell>
                      <TableCell>{b.descripcion}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <CreateOrEditBrand initial={b} onSaved={refreshAll} />
                          <Button variant="ghost" size="sm" onClick={async () => { await marcasApi.delete(b.idMarca); await refreshAll(); }}>
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Gestión de Usuarios */}
        <TabsContent value="users" className="space-y-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2>Gestión de Usuarios</h2>
                <CreateOrEditUser onSaved={refreshAll} />
              </div>
              <div className="mb-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Buscar usuarios..."
                    className="pl-10"
                  />
                </div>
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Nombre</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Pedidos</TableHead>
                    <TableHead>Registro</TableHead>
                    <TableHead>Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((u) => (
                    <TableRow key={u.idUsuario}>
                      <TableCell>{u.idUsuario}</TableCell>
                      <TableCell>{u.nombre}</TableCell>
                      <TableCell>{u.email}</TableCell>
                      <TableCell>{u.idRol ?? "-"}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <CreateOrEditUser initial={u} onSaved={refreshAll} />
                          <Button variant="ghost" size="sm" onClick={async () => { await usuariosApi.delete(u.idUsuario); await refreshAll(); }}>
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// Componentes pequeños para CRUD de categorías, marcas y usuarios
function CreateOrEditCategory({ initial, onSaved }: { initial?: { idCategoria: number; descripcion: string }, onSaved: () => Promise<void> | void }) {
  const [open, setOpen] = useState(false);
  const [descripcion, setDescripcion] = useState(initial?.descripcion || "");
  useEffect(() => { if (open) setDescripcion(initial?.descripcion || ""); }, [open, initial]);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {initial ? (
          <Button variant="ghost" size="sm"><Edit className="w-4 h-4" /></Button>
        ) : (
          <Button><Plus className="w-4 h-4 mr-2" />Nueva Categoría</Button>
        )}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{initial ? "Editar Categoría" : "Nueva Categoría"}</DialogTitle>
        </DialogHeader>
        <div className="space-y-3">
          <Label>Descripción</Label>
          <Input value={descripcion} onChange={e => setDescripcion(e.target.value)} />
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setOpen(false)}>Cancelar</Button>
            <Button onClick={async () => {
              if (initial) await categoriasApi.update(initial.idCategoria, { idCategoria: initial.idCategoria, descripcion });
              else await categoriasApi.create({ descripcion });
              setOpen(false); await onSaved();
            }}>Guardar</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function CreateOrEditBrand({ initial, onSaved }: { initial?: { idMarca: number; descripcion: string }, onSaved: () => Promise<void> | void }) {
  const [open, setOpen] = useState(false);
  const [descripcion, setDescripcion] = useState(initial?.descripcion || "");
  useEffect(() => { if (open) setDescripcion(initial?.descripcion || ""); }, [open, initial]);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {initial ? (
          <Button variant="ghost" size="sm"><Edit className="w-4 h-4" /></Button>
        ) : (
          <Button><Plus className="w-4 h-4 mr-2" />Nueva Marca</Button>
        )}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{initial ? "Editar Marca" : "Nueva Marca"}</DialogTitle>
        </DialogHeader>
        <div className="space-y-3">
          <Label>Descripción</Label>
          <Input value={descripcion} onChange={e => setDescripcion(e.target.value)} />
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setOpen(false)}>Cancelar</Button>
            <Button onClick={async () => {
              if (initial) await marcasApi.update(initial.idMarca, { idMarca: initial.idMarca, descripcion });
              else await marcasApi.create({ descripcion });
              setOpen(false); await onSaved();
            }}>Guardar</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function CreateOrEditUser({ initial, onSaved }: { initial?: { idUsuario: number; nombre: string; email: string; idRol?: number | null }, onSaved: () => Promise<void> | void }) {
  const [open, setOpen] = useState(false);
  const [nombre, setNombre] = useState(initial?.nombre || "");
  const [email, setEmail] = useState(initial?.email || "");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [idRol, setIdRol] = useState<number | undefined>(initial?.idRol ?? undefined);
  const [formError, setFormError] = useState<string | null>(null);
  useEffect(() => { if (open) { setNombre(initial?.nombre || ""); setEmail(initial?.email || ""); setPassword(""); setConfirmPassword(""); setIdRol(initial?.idRol ?? undefined); setFormError(null); } }, [open, initial]);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {initial ? (
          <Button variant="ghost" size="sm"><Edit className="w-4 h-4" /></Button>
        ) : (
          <Button><Plus className="w-4 h-4 mr-2" />Nuevo Usuario</Button>
        )}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{initial ? "Editar Usuario" : "Nuevo Usuario"}</DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label>Nombre</Label>
            <Input value={nombre} onChange={e => setNombre(e.target.value)} />
          </div>
          <div>
            <Label>Email</Label>
            <Input type="email" value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div>
            <Label>Contraseña {initial && <span className="text-xs text-muted-foreground">(dejar en blanco para no cambiar)</span>}</Label>
            <Input type="password" value={password} onChange={e => setPassword(e.target.value)} />
          </div>
          <div>
            <Label>Confirmar contraseña</Label>
            <Input type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />
          </div>
          <div>
            <Label>Id Rol</Label>
            <Input type="number" value={idRol ?? ""} onChange={e => setIdRol(e.target.value === "" ? undefined : Number(e.target.value))} />
          </div>
        </div>
        {formError && <div className="text-destructive text-sm mt-2">{formError}</div>}
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => setOpen(false)}>Cancelar</Button>
          <Button onClick={async () => {
            // Validaciones
            setFormError(null);
            if (!initial) {
              if (!password) { setFormError("La contraseña es obligatoria"); return; }
              if (password !== confirmPassword) { setFormError("Las contraseñas no coinciden"); return; }
              await usuariosApi.create({ nombre, email, password, idRol });
            } else {
              if (password || confirmPassword) {
                if (password !== confirmPassword) { setFormError("Las contraseñas no coinciden"); return; }
                await usuariosApi.update(initial.idUsuario, { idUsuario: initial.idUsuario, nombre, email, password, idRol });
              } else {
                await usuariosApi.update(initial.idUsuario, { idUsuario: initial.idUsuario, nombre, email, idRol });
              }
            }
            setOpen(false); await onSaved();
          }}>Guardar</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
