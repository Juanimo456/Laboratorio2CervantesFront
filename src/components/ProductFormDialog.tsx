import { useEffect, useState } from "react";
import type React from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { productosApi, categoriasApi, marcasApi, type CreateProductDto, type UpdateProductDto, type CategoriaDto, type MarcaDto, getAuthToken } from "../services/api";
import type { UiProduct } from "../adapters/productAdapter";

type Mode = "create" | "edit";

export interface ProductFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: Mode;
  initial?: UiProduct | null;
  token?: string;
  onSaved?: () => void;
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      const base64 = result.split(",")[1] || result; // handle data URL
      resolve(base64);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function ProductFormDialog({ open, onOpenChange, mode, initial, token, onSaved }: ProductFormDialogProps) {
  const [nombreProducto, setNombreProducto] = useState("");
  const [precioUnidad, setPrecioUnidad] = useState<number>(0);
  const [descripcion, setDescripcion] = useState("");
  const [categoriaId, setCategoriaId] = useState<number | undefined>(undefined);
  const [marcaId, setMarcaId] = useState<number | undefined>(undefined);
  const [unidadesDisponibles, setUnidadesDisponibles] = useState<number>(0);
  const [calificacion, setCalificacion] = useState<number | undefined>(undefined);
  const [imagenBase64, setImagenBase64] = useState<string | undefined>(undefined);
  const [estado, setEstado] = useState<boolean>(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setError(null);
      if (mode === "edit" && initial) {
        setNombreProducto(initial.name);
        setPrecioUnidad(initial.price);
        setDescripcion(initial.description || "");
        setCategoriaId(initial.categoryId ?? undefined);
        setMarcaId(initial.brandId ?? undefined);
        setUnidadesDisponibles(initial.stock);
        setCalificacion(initial.rating || undefined);
        setImagenBase64(undefined); // only update if user chooses a new image
        setEstado(initial.estado ?? true);
      } else {
        setNombreProducto("");
        setPrecioUnidad(0);
        setDescripcion("");
        setCategoriaId(undefined);
        setMarcaId(undefined);
        setUnidadesDisponibles(0);
        setCalificacion(undefined);
        setImagenBase64(undefined);
        setEstado(true);
      }
    }
  }, [open, mode, initial]);

  // fetch categories and brands options
  const [cats, setCats] = useState<CategoriaDto[]>([]);
  const [brands, setBrands] = useState<MarcaDto[]>([]);
  useEffect(() => {
    if (!open) return;
    (async () => {
      try {
        const [c, m] = await Promise.all([categoriasApi.getAll(), marcasApi.getAll()]);
        setCats(c);
        setBrands(m);
      } catch {}
    })();
  }, [open]);

  const handleFile = async (file?: File) => {
    if (!file) return setImagenBase64(undefined);
    const base64 = await fileToBase64(file);
    setImagenBase64(base64);
  };

  const onSubmit = async () => {
    try {
      setSaving(true);
      setError(null);
      // Obtiene siempre el token más reciente del almacén
      const token = getAuthToken() || undefined;
      if (mode === "create") {
        const dto: CreateProductDto = {
          nombreProducto,
          precioUnidad: Number(precioUnidad),
          descripcion,
          imagenBase64,
          calificacion,
          unidadesDisponibles: Number(unidadesDisponibles),
          idCategoria: categoriaId,
          idMarca: marcaId,
          estado,
        };
        await productosApi.create(dto, token);
      } else if (mode === "edit" && initial) {
        const dto: UpdateProductDto = {
          idProducto: initial.id,
          nombreProducto,
          precioUnidad: Number(precioUnidad),
          descripcion,
          imagenBase64, // backend only updates if provided
          calificacion,
          unidadesDisponibles: Number(unidadesDisponibles),
          idCategoria: categoriaId,
          idMarca: marcaId,
          estado,
        };
        await productosApi.update(initial.id, dto, token);
      }
      onOpenChange(false);
      onSaved?.();
    } catch (e: any) {
      setError(e.message || "Error guardando el producto");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{mode === "create" ? "Nuevo Producto" : "Editar Producto"}</DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label>Nombre</Label>
            <Input value={nombreProducto} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNombreProducto(e.target.value)} />
          </div>
          <div>
            <Label>Precio</Label>
            <Input type="number" value={precioUnidad} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPrecioUnidad(Number(e.target.value))} />
          </div>
          <div>
            <Label>Categoría</Label>
            <select className="border rounded px-2 h-9 w-full" value={categoriaId ?? ""} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setCategoriaId(e.target.value === "" ? undefined : Number(e.target.value))}>
              <option value="">Seleccionar…</option>
              {cats.map((c: CategoriaDto) => (
                <option key={c.idCategoria} value={c.idCategoria}>{c.descripcion}</option>
              ))}
            </select>
          </div>
          <div>
            <Label>Marca</Label>
            <select className="border rounded px-2 h-9 w-full" value={marcaId ?? ""} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setMarcaId(e.target.value === "" ? undefined : Number(e.target.value))}>
              <option value="">Seleccionar…</option>
              {brands.map((b: MarcaDto) => (
                <option key={b.idMarca} value={b.idMarca}>{b.descripcion}</option>
              ))}
            </select>
          </div>
          <div>
            <Label>Stock</Label>
            <Input type="number" value={unidadesDisponibles} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setUnidadesDisponibles(Number(e.target.value))} />
          </div>
          <div>
            <Label>Calificación (0-5)</Label>
            <Input type="number" step="0.1" value={calificacion ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCalificacion(e.target.value === "" ? undefined : Number(e.target.value))} />
          </div>
          <div className="md:col-span-2">
            <Label>Descripción</Label>
            <Textarea rows={3} value={descripcion} onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setDescripcion(e.target.value)} />
          </div>
          <div className="md:col-span-2">
            <Label>Imagen (archivo)</Label>
            <Input type="file" accept="image/*" onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleFile(e.target.files?.[0])} />
            <p className="text-xs text-muted-foreground mt-1">Se enviará en Base64 al backend.</p>
          </div>
        </div>
        {error && <div className="text-destructive text-sm">{error}</div>}
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={saving}>Cancelar</Button>
          <Button onClick={onSubmit} disabled={saving}>{saving ? "Guardando..." : "Guardar"}</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
