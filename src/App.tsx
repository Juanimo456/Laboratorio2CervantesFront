import { useEffect, useState } from "react";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { ProductsSection } from "./components/ProductsSection";
import { Footer } from "./components/Footer";
import { ProductCatalog } from "./components/ProductCatalog";
import { ProductDetail } from "./components/ProductDetail";
import { ShoppingCart, CartItem } from "./components/ShoppingCart";
import { UserProfile } from "./components/UserProfile";
import { Contact } from "./components/Contact";
import { About } from "./components/About";
import { AdminDashboard } from "./components/AdminDashboard";
import { toast } from "sonner";
import { setAuthToken, getAuthToken, authApi, usuariosApi } from "./services/api";
import { Toaster } from "./components/ui/sonner";

type Page = "home" | "catalog" | "product" | "cart" | "profile" | "contact" | "about" | "admin";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);

  // Decode JWT helper (client-side best-effort)
  function decodeJwt<T = any>(token: string): T | null {
    try {
      const [, payload] = token.split(".");
      if (!payload) return null;
      const json = atob(payload.replace(/-/g, "+").replace(/_/g, "/"));
      return JSON.parse(json) as T;
    } catch {
      return null;
    }
  }

  // Restore session if token exists
  useEffect(() => {
    const token = getAuthToken();
    if (token) {
      const p: any = decodeJwt(token);
      const adminById = p?.idRol === 1 || p?.IdRol === 1;
      const role = p?.role ?? p?.roles ?? p?.RolNombre ?? p?.rolNombre;
      const adminByName = Array.isArray(role)
        ? role.some((r: string) => String(r).toLowerCase().includes("admin"))
        : (typeof role === "string" && role.toLowerCase().includes("admin"));
      setIsLoggedIn(true);
      const email = p?.email || "";
      const prelimIsAdmin = Boolean(adminById || adminByName);
      setIsAdmin(prelimIsAdmin);
      setUserName(p?.nombre || p?.name || p?.unique_name || "Usuario");
      setUserEmail(email);
      if (!prelimIsAdmin && email) {
        // Fallback: consultar usuarios para verificar rol 1
        (async () => {
          try {
            const users = await usuariosApi.getAll();
            const u = users.find(u => u.email?.toLowerCase() === email.toLowerCase());
            if (u) setIsAdmin((u.idRol === 1) || (u.rolNombre?.toLowerCase().includes("admin") ?? false));
          } catch {}
        })();
      }
    }
  }, []);

  const handleNavigate = (page: string) => {
    setCurrentPage(page as Page);
  };

  const handleLoginSuccess = (userData: { name: string; email: string; isAdmin: boolean }) => {
    setIsLoggedIn(true);
    setUserName(userData.name);
    setUserEmail(userData.email);
    setIsAdmin(userData.isAdmin);
    
    if (userData.isAdmin) {
      toast.success("¡Bienvenido Administrador!");
      setCurrentPage("admin");
    } else {
      toast.success(`¡Bienvenido ${userData.name}!`);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserName("");
    setUserEmail("");
    setIsAdmin(false);
    setAuthToken(null);
    setCurrentPage("home");
    toast.success("Sesión cerrada correctamente");
  };

  const handleViewProduct = (productId: number) => {
    setSelectedProductId(productId);
    setCurrentPage("product");
  };

  const handleEditProduct = (productId: number) => {
    setSelectedProductId(productId);
    setCurrentPage("admin");
  };

  const handleAddToCart = (productId: number, quantity: number = 1) => {
    const existingItem = cartItems.find((item: CartItem) => item.productId === productId);
    
    if (existingItem) {
      setCartItems(cartItems.map((item: CartItem) =>
        item.productId === productId
          ? { ...item, quantity: item.quantity + quantity }
          : item
      ));
    } else {
      setCartItems([...cartItems, { productId, quantity }]);
    }
    
    toast.success("Producto agregado al carrito");
  };

  const handleUpdateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(productId);
      return;
    }
    
    setCartItems(cartItems.map((item: CartItem) =>
      item.productId === productId ? { ...item, quantity } : item
    ));
  };

  const handleRemoveItem = (productId: number) => {
    setCartItems(cartItems.filter((item: CartItem) => item.productId !== productId));
    toast.success("Producto eliminado del carrito");
  };

  const cartItemCount = cartItems.reduce((sum: number, item: CartItem) => sum + item.quantity, 0);

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return (
          <>
            <HeroSection />
          </>
        );
      
      case "catalog":
        return (
          <ProductCatalog
            onViewProduct={handleViewProduct}
            onAddToCart={handleAddToCart}
            isAdmin={isAdmin}
            onEditProduct={handleEditProduct}
          />
        );
      
      case "product":
        return selectedProductId ? (
          <ProductDetail
            productId={selectedProductId}
            onBack={() => setCurrentPage("catalog")}
            onAddToCart={handleAddToCart}
          />
        ) : (
          <div className="container mx-auto px-4 py-8">
            <p>Producto no encontrado</p>
          </div>
        );
      
      case "cart":
        return (
          <ShoppingCart
            cartItems={cartItems}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onBack={() => setCurrentPage("catalog")}
          />
        );
      
      case "profile":
        return (
          <UserProfile
            onBack={() => setCurrentPage("home")}
            userName={userName}
          />
        );
      
      case "contact":
        return (
          <Contact onBack={() => setCurrentPage("home")} />
        );
      
      case "about":
        return (
          <About onBack={() => setCurrentPage("home")} />
        );
      
      case "admin":
        return (
          <AdminDashboard onBack={() => setCurrentPage("home")} />
        );
      
      default:
        return (
          <>
            <HeroSection />
            <ProductsSection />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        onNavigate={handleNavigate}
        cartItemCount={cartItemCount}
        isLoggedIn={isLoggedIn}
        userName={userName}
        isAdmin={isAdmin}
        onLogout={handleLogout}
        onLoginSuccess={handleLoginSuccess}
      />
      <main className="flex-1">
        {renderPage()}
      </main>
      <Footer onNavigate={handleNavigate} />
      <Toaster />
    </div>
  );
}
