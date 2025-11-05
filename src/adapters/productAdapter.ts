import type { BackendProductDto } from "../services/api";

// Minimal UI product shape used by components in place of static data
export interface UiProduct {
  id: number;
  name: string;
  price: number;
  stock: number;
  image: string; // URL
  description: string;
  rating: number;
  reviews: number; // backend doesn’t provide; default 0
  brand: string; // name
  category: string; // name
  brandId?: number | null;
  categoryId?: number | null;
  estado?: boolean;
  specifications?: Record<string, string>;
}

const PLACEHOLDER_IMG =
  "https://via.placeholder.com/800x800.png?text=Sin+Imagen";

export function toDataUrlFromBase64(base64?: string | null): string | undefined {
  if (!base64 || base64.trim() === "") return undefined;
  // We don't know the exact content-type; use generic image/* to let the browser infer
  return `data:image/*;base64,${base64}`;
}

export function mapDtoToUi(dto: BackendProductDto): UiProduct {
  const imageUrl = toDataUrlFromBase64(dto.imagenBase64) || PLACEHOLDER_IMG;
  return {
    id: dto.idProducto,
    name: dto.nombreProducto,
    price: dto.precioUnidad,
    stock: dto.unidadesDisponibles,
    image: imageUrl,
    description: dto.descripcion ?? "",
    rating: dto.calificacion ?? 0,
    reviews: 0,
    brand: dto.marcaNombre ?? "",
    category: dto.categoriaNombre ?? "",
    brandId: dto.idMarca ?? null,
    categoryId: dto.idCategoria ?? null,
    estado: dto.estado ?? true,
    specifications: {},
  };
}
