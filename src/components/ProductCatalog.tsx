import { useEffect, useState, useMemo } from "react";
import { Button } from "./ui/button";
import { Slider } from "./ui/slider";
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Star, ShoppingCart, Eye } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Separator } from "./ui/separator";
import { productosApi, categoriasApi, marcasApi, type CategoriaDto, type MarcaDto, getAuthToken } from "../services/api";
import { mapDtoToUi, type UiProduct } from "../adapters/productAdapter";
import { ProductFormDialog } from "./ProductFormDialog";

interface ProductCatalogProps {
  onViewProduct: (productId: number) => void;
  onAddToCart: (productId: number) => void;
  isAdmin?: boolean;
  onEditProduct?: (productId: number) => void;
}

export function ProductCatalog({ onViewProduct, onAddToCart, isAdmin, onEditProduct }: ProductCatalogProps) {
  const [allProducts, setAllProducts] = useState<UiProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<number[]>([]);
  const [selectedBrandIds, setSelectedBrandIds] = useState<number[]>([]);
  const [priceRange, setPriceRange] = useState<number[]>([0, 500]);
  const [sortBy, setSortBy] = useState("featured");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<UiProduct | null>(null);
  const [categories, setCategories] = useState<CategoriaDto[]>([]);
  const [brands, setBrands] = useState<MarcaDto[]>([]);

  const refresh = async () => {
    const data = await productosApi.getAll();
    const mapped = data.map(mapDtoToUi).filter(p => p.estado !== false);
    setAllProducts(mapped);
    const maxPrice = mapped.reduce((m, p) => Math.max(m, p.price), 0);
    setPriceRange([0, Math.ceil(maxPrice || 500)]);
  };

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setLoading(true);
        await refresh();
        // fetch categories and brands for filters (independent from products)
        const [cats, mks] = await Promise.all([categoriasApi.getAll(), marcasApi.getAll()]);
        if (mounted) {
          setCategories(cats);
          setBrands(mks);
        }
      } catch (e: any) {
        if (mounted) setError(e.message || "Error cargando productos");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const toggleCategory = (categoryId: number) => {
    setSelectedCategoryIds((prev: number[]) =>
      prev.includes(categoryId)
        ? prev.filter((c: number) => c !== categoryId)
        : [...prev, categoryId]
    );
  };

  const toggleBrand = (brandId: number) => {
    setSelectedBrandIds((prev: number[]) =>
      prev.includes(brandId)
        ? prev.filter((b: number) => b !== brandId)
        : [...prev, brandId]
    );
  };

  // Filtrar productos
  let filteredProducts = allProducts.filter((product: UiProduct) => {
    const categoryMatch = selectedCategoryIds.length === 0 || (product.categoryId != null && selectedCategoryIds.includes(product.categoryId));
    const brandMatch = selectedBrandIds.length === 0 || (product.brandId != null && selectedBrandIds.includes(product.brandId));
    const priceMatch = product.price >= priceRange[0] && product.price <= priceRange[1];
    return categoryMatch && brandMatch && priceMatch;
  });

  // Ordenar productos
  if (sortBy === "price-asc") {
    filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-desc") {
    filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
  } else if (sortBy === "rating") {
    filteredProducts = [...filteredProducts].sort((a, b) => b.rating - a.rating);
  }

  // available categories and brands fetched from API

  return (
    <div className="container mx-auto px-4 py-8">
      {loading && (
        <div className="text-center py-12">Cargando productos…</div>
      )}
      {error && (
        <div className="text-center py-12 text-destructive">{error}</div>
      )}
      <div className="flex gap-8">
        {/* Sidebar con filtros */}
        <aside className="w-64 shrink-0">
          <Card>
            <CardContent className="p-6">
              <h3 className="mb-4">Filtros</h3>

              {/* Categorías */}
              <div className="mb-6">
                <h4 className="mb-3">Categorías</h4>
                <div className="space-y-2">
                  {categories.map((c: CategoriaDto) => (
                    <div key={c.idCategoria} className="flex items-center space-x-2">
                      <Checkbox
                        id={`category-${c.idCategoria}`}
                        checked={selectedCategoryIds.includes(c.idCategoria)}
                        onCheckedChange={() => toggleCategory(c.idCategoria)}
                      />
                      <Label
                        htmlFor={`category-${c.idCategoria}`}
                        className="cursor-pointer"
                      >
                        {c.descripcion}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <Separator className="my-4" />

              {/* Marcas */}
              <div className="mb-6">
                <h4 className="mb-3">Marcas</h4>
                <div className="space-y-2">
                  {brands.map((b: MarcaDto) => (
                    <div key={b.idMarca} className="flex items-center space-x-2">
                      <Checkbox
                        id={`brand-${b.idMarca}`}
                        checked={selectedBrandIds.includes(b.idMarca)}
                        onCheckedChange={() => toggleBrand(b.idMarca)}
                      />
                      <Label
                        htmlFor={`brand-${b.idMarca}`}
                        className="cursor-pointer"
                      >
                        {b.descripcion}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <Separator className="my-4" />

              {/* Rango de precio */}
              <div>
                <h4 className="mb-3">Precio</h4>
                <div className="space-y-4">
                  <Slider
                    min={0}
                    max={500}
                    step={10}
                    value={priceRange}
                    onValueChange={setPriceRange}
                    className="mb-2"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>${priceRange[0]}</span>
                    <span>${priceRange[1]}</span>
                  </div>
                </div>
              </div>

              <Button
                variant="outline"
                className="w-full mt-6"
                onClick={() => {
                  setSelectedCategoryIds([]);
                  setSelectedBrandIds([]);
                  setPriceRange([0, 500]);
                }}
              >
                Limpiar filtros
              </Button>
            </CardContent>
          </Card>
        </aside>

        {/* Productos */}
        <div className="flex-1">
          {isAdmin && (
            <div className="flex justify-end mb-4">
              <Button onClick={() => { setEditing(null); setDialogOpen(true); }}>
                Nuevo Producto
              </Button>
            </div>
          )}
          <div className="flex justify-between items-center mb-6">
            <p className="text-muted-foreground">
              {filteredProducts.length} productos encontrados
            </p>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Ordenar por" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Destacados</SelectItem>
                <SelectItem value="price-asc">Precio: Menor a Mayor</SelectItem>
                <SelectItem value="price-desc">Precio: Mayor a Menor</SelectItem>
                <SelectItem value="rating">Mejor Valorados</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.map(product => (
              <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-square relative overflow-hidden bg-secondary/30">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  {product.stock < 20 && (
                    <Badge className="absolute top-2 right-2" variant="destructive">
                      ¡Últimas unidades!
                    </Badge>
                  )}
                </div>
                <CardContent className="p-4">
                  <div className="mb-2">
                    <Badge variant="secondary">{product.category ?? "Producto"}</Badge>
                  </div>
                  <h3 className="mb-2 line-clamp-2">{product.name}</h3>
                  <div className="flex items-center gap-1 mb-2">
                    <div className="flex">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(product.rating)
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground">({product.reviews})</span>
                  </div>
                  <p className="mb-4">${product.price.toFixed(2)}</p>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() => onViewProduct(product.id)}
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      Ver
                    </Button>
                    <Button
                      className="flex-1"
                      onClick={() => onAddToCart(product.id)}
                      disabled={product.stock === 0}
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Agregar
                    </Button>
                    {isAdmin && (
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm" onClick={() => { setEditing(product); setDialogOpen(true); }}>
                          Editar
                        </Button>
                        <Button
                          variant={product.estado ? "destructive" : "secondary"}
                          size="sm"
                          onClick={async () => {
                            try {
                              await productosApi.setEstado(product.id, !product.estado, getAuthToken() || undefined);
                              setAllProducts(prev => prev.map(p => p.id === product.id ? { ...p, estado: !p.estado } : p));
                            } catch (e: any) {
                              setError(e.message || "Error al actualizar estado");
                            }
                          }}
                        >
                          {product.estado ? "Desactivar" : "Activar"}
                        </Button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredProducts.length === 0 && !loading && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No se encontraron productos con estos filtros.</p>
            </div>
          )}
        </div>
      </div>
      {isAdmin && (
        <ProductFormDialog
          open={dialogOpen}
          onOpenChange={setDialogOpen}
          mode={editing ? "edit" : "create"}
          initial={editing}
          onSaved={async () => { await refresh(); }}
        />
      )}
    </div>
  );
}
