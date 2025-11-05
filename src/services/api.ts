// Small typed API client for the ASP.NET Core backend
// Defaults to using a Vite dev proxy at /api; override with VITE_API_BASE

export interface ProductDto {
  idProducto: number;
  nombreProducto: string;
  precioUnidad: number;
  descripcion: string | null;
  imagenBase64: string | null;
  calificacion: number | null;
  unidadesDisponibles: number;
  idCategoria?: number | null;
  idMarca?: number | null;
  categoriaNombre?: string | null;
  marcaNombre?: string | null;
  estado?: boolean;
}

export interface CreateProductDto {
  nombreProducto: string;
  precioUnidad: number;
  descripcion?: string | null;
  imagenBase64?: string | null;
  calificacion?: number | null;
  unidadesDisponibles: number;
  idCategoria?: number | null;
  idMarca?: number | null;
  estado?: boolean | null;
}

export interface UpdateProductDto extends CreateProductDto {
  idProducto: number;
}

const API_BASE = (import.meta as any).env?.VITE_API_BASE || "/api";

// Simple auth token store
let authToken: string | null = null;
export function setAuthToken(token: string | null) {
  authToken = token;
  try {
    if (typeof localStorage !== "undefined") {
      if (token) localStorage.setItem("auth_token", token);
      else localStorage.removeItem("auth_token");
    }
  } catch {}
}
export function getAuthToken(): string | null {
  if (authToken) return authToken;
  try {
    if (typeof localStorage !== "undefined") {
      authToken = localStorage.getItem("auth_token");
      return authToken;
    }
  } catch {}
  return null;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const token = getAuthToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
  // Allow callers to add/override headers (e.g., for special cases)
  if (init?.headers) {
    Object.assign(headers, init.headers as Record<string, string>);
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers,
  });

  if (!res.ok) {
    // Improve DX with clearer auth/permission messages
    if (res.status === 401) {
      throw new Error(
        "No autorizado (401). Inicia sesión y vuelve a intentar. Ve al ícono de usuario arriba a la derecha para iniciar sesión como administrador."
      );
    }
    if (res.status === 403) {
      throw new Error(
        "Permisos insuficientes (403). Tu usuario no tiene rol de Administrador para realizar esta acción."
      );
    }
    const text = await res.text().catch(() => "");
    throw new Error(`API ${res.status} ${res.statusText}: ${text}`);
  }

  if (res.status === 204) return undefined as unknown as T;
  return (await res.json()) as T;
}

export const productosApi = {
  getAll: () => request<ProductDto[]>("/Productos"),
  getById: (id: number) => request<ProductDto>(`/Productos/${id}`),
  create: (dto: CreateProductDto, token?: string) =>
    request<{ id: number }>("/Productos", {
      method: "POST",
      body: JSON.stringify(dto),
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    }),
  update: (id: number, dto: UpdateProductDto, token?: string) =>
    request<void>(`/Productos/${id}`, {
      method: "PUT",
      body: JSON.stringify(dto),
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    }),
  delete: (id: number, token?: string) =>
    request<void>(`/Productos/${id}`, {
      method: "DELETE",
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    }),
  // helper to set Estado using the existing update endpoint: fetch current, then update Estado
  setEstado: async (id: number, estado: boolean, token?: string) => {
    const current = await (productosApi.getById(id) as Promise<ProductDto>);
    const dto: UpdateProductDto = {
      idProducto: current.idProducto,
      nombreProducto: current.nombreProducto,
      precioUnidad: current.precioUnidad,
      descripcion: current.descripcion,
      imagenBase64: current.imagenBase64,
      calificacion: current.calificacion ?? undefined,
      unidadesDisponibles: current.unidadesDisponibles,
      idCategoria: current.idCategoria ?? undefined,
      idMarca: current.idMarca ?? undefined,
      estado: estado,
    };
    return productosApi.update(id, dto, token);
  },
};

// Categorías
export interface CategoriaDto { idCategoria: number; descripcion: string }
export interface CreateCategoriaDto { descripcion: string }
export interface UpdateCategoriaDto { idCategoria: number; descripcion: string }

export const categoriasApi = {
  getAll: () => request<CategoriaDto[]>("/Categorias"),
  getById: (id: number) => request<CategoriaDto>(`/Categorias/${id}`),
  create: (dto: CreateCategoriaDto) => request<{ id: number }>("/Categorias", { method: "POST", body: JSON.stringify(dto) }),
  update: (id: number, dto: UpdateCategoriaDto) => request<void>(`/Categorias/${id}`, { method: "PUT", body: JSON.stringify(dto) }),
  delete: (id: number) => request<void>(`/Categorias/${id}`, { method: "DELETE" }),
};

// Marcas
export interface MarcaDto { idMarca: number; descripcion: string }
export interface CreateMarcaDto { descripcion: string }
export interface UpdateMarcaDto { idMarca: number; descripcion: string }

export const marcasApi = {
  getAll: () => request<MarcaDto[]>("/Marcas"),
  getById: (id: number) => request<MarcaDto>(`/Marcas/${id}`),
  create: (dto: CreateMarcaDto) => request<{ id: number }>("/Marcas", { method: "POST", body: JSON.stringify(dto) }),
  update: (id: number, dto: UpdateMarcaDto) => request<void>(`/Marcas/${id}`, { method: "PUT", body: JSON.stringify(dto) }),
  delete: (id: number) => request<void>(`/Marcas/${id}`, { method: "DELETE" }),
};

export type { ProductDto as BackendProductDto };

// Usuarios
export interface UsuarioDto {
  idUsuario: number;
  nombre: string;
  email: string;
  password?: string | null;
  idRol?: number | null;
  rolNombre?: string | null;
  estado?: boolean | null;
}

export interface CreateUsuarioDto {
  nombre: string;
  email: string;
  password: string;
  idRol?: number | null;
}

export interface UpdateUsuarioDto {
  idUsuario: number;
  nombre: string;
  email: string;
  password?: string | null; // opcional al editar
  idRol?: number | null;
}

export const usuariosApi = {
  getAll: () => request<UsuarioDto[]>("/Usuarios"),
  getById: (id: number) => request<UsuarioDto>(`/Usuarios/${id}`),
  create: (dto: CreateUsuarioDto) => request<{ id: number }>("/Usuarios", { method: "POST", body: JSON.stringify(dto) }),
  update: (id: number, dto: UpdateUsuarioDto) => request<void>(`/Usuarios/${id}`, { method: "PUT", body: JSON.stringify(dto) }),
  delete: (id: number) => request<void>(`/Usuarios/${id}`, { method: "DELETE" }),
  setEstado: (id: number, estado: boolean) => request<void>(`/Usuarios/${id}/estado?estado=${encodeURIComponent(String(estado))}`, { method: "PUT" }),
};

// Auth
export interface LoginDto { email: string; password: string }
export interface LoginResponse { token: string; nombre?: string; email?: string; idRol?: number; rolNombre?: string }
export interface RegisterDto {
  nombre?: string; // ES variant
  name?: string;   // EN variant
  email: string;
  password: string;
  confirmPassword?: string;
  idRol?: number | null;
  roleId?: number | null;
}
export interface RegisterResponse { id: number }

// Intenta extraer un JWT de cualquier forma común en la respuesta
function extractJwtFromAny(obj: any): string | null {
  if (!obj) return null;
  const candidates = [
    obj?.token,
    obj?.Token,
    obj?.access_token,
    obj?.accessToken,
    obj?.jwt,
    obj?.JWT,
  ];
  for (const c of candidates) {
    if (typeof c === "string" && c.includes(".")) return c;
  }
  // Búsqueda profunda por un string con formato JWT
  const stack: any[] = [obj];
  const seen = new Set<any>();
  while (stack.length) {
    const current = stack.pop();
    if (!current || typeof current !== "object" || seen.has(current)) continue;
    seen.add(current);
    for (const key of Object.keys(current)) {
      const value = (current as any)[key];
      if (typeof value === "string" && value.split(".").length === 3 && value.length > 20) {
        return value;
      }
      if (value && typeof value === "object") stack.push(value);
    }
  }
  return null;
}

export const authApi = {
  login: async (dto: LoginDto): Promise<LoginResponse> => {
    const res = await request<any>(`/Auth/login`, { method: "POST", body: JSON.stringify(dto) });
    const token = extractJwtFromAny(res);
    if (token) setAuthToken(token);
    return res as LoginResponse;
  },
  register: (dto: RegisterDto) => {
    const payload: any = {
      // nombre/name: manda ambas variantes para máxima compatibilidad
      nombre: dto.nombre ?? dto.name,
      name: dto.name ?? dto.nombre,
      email: dto.email,
      // password/contrasena
      password: dto.password,
      contrasena: dto.password,
      // confirmar si el backend lo requiere
      confirmPassword: dto.confirmPassword ?? dto.password,
      // rol: posibles nombres
      idRol: dto.idRol ?? dto.roleId ?? null,
      roleId: dto.roleId ?? dto.idRol ?? null,
    };
    return request<RegisterResponse>(`/Auth/register`, { method: "POST", body: JSON.stringify(payload) });
  },
  logout: () => { setAuthToken(null); },
};
