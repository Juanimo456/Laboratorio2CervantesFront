import { useState, useEffect, useRef } from "react";
import { Search, ShoppingCart, User, Menu, LogOut, Settings, UserCircle, Shield } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { AuthModal } from "./AuthModal";
import { Card } from "./ui/card";
import { Separator } from "./ui/separator";

interface HeaderProps {
  onNavigate: (page: string) => void;
  cartItemCount: number;
  isLoggedIn?: boolean;
  userName?: string;
  isAdmin?: boolean;
  onLogout?: () => void;
  onLoginSuccess?: (userData: { name: string; email: string; isAdmin: boolean }) => void;
}

export function Header({ onNavigate, cartItemCount, isLoggedIn, userName, isAdmin, onLogout, onLoginSuccess }: HeaderProps) {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const handleUserClick = () => {
    if (isLoggedIn) {
      setShowUserMenu(!showUserMenu);
    } else {
      setIsAuthModalOpen(true);
    }
  };

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <header className="border-b sticky top-0 bg-background z-50">
        {/* Top bar */}
        <div className="border-b bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 py-2 flex justify-between items-center">
            <p className="text-sm">🎉 Envío gratis en compras superiores a $100</p>
            <div className="flex gap-4 text-sm">
              <button 
                className="hover:underline"
                onClick={() => onNavigate("contact")}
              >
                Ayuda
              </button>
              <button className="hover:underline">Rastrear pedido</button>
            </div>
          </div>
        </div>

        {/* Main header */}
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-8">
            {/* Logo */}
            <button 
              onClick={() => onNavigate("home")}
              className="flex items-center gap-2"
            >
              <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 32 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect width="32" height="32" rx="4" fill="currentColor" />
                  <path
                    d="M8 16h16M16 8v16M12 12h8v8h-8z"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div>
                <h1 className="font-bold">NetShop</h1>
                <p className="text-xs text-muted-foreground">Equipos de Red</p>
              </div>
            </button>

            {/* Search bar */}
            <div className="flex-1 max-w-2xl">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Buscar routers, switches, cables..."
                  className="pl-10 bg-input-background"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <div className="relative" ref={menuRef}>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleUserClick}
                  className={isLoggedIn ? "bg-primary/10" : ""}
                >
                  {isAdmin ? <Shield className="h-5 w-5 text-primary" /> : <User className="h-5 w-5" />}
                </Button>
                
                {/* User Menu Dropdown */}
                {showUserMenu && isLoggedIn && (
                  <Card className="absolute right-0 top-full mt-2 w-64 p-3 shadow-lg z-50">
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 pb-3 border-b">
                        <div className="bg-primary text-primary-foreground rounded-full p-2">
                          {isAdmin ? <Shield className="h-5 w-5" /> : <UserCircle className="h-5 w-5" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate">{userName}</p>
                          {isAdmin && (
                            <Badge variant="secondary" className="text-xs mt-1">
                              Administrador
                            </Badge>
                          )}
                        </div>
                      </div>
                      
                      <div className="space-y-1">
                        <button
                          onClick={() => {
                            onNavigate("profile");
                            setShowUserMenu(false);
                          }}
                          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-accent text-left"
                        >
                          <UserCircle className="h-4 w-4" />
                          <span>Mi Perfil</span>
                        </button>
                        
                        {isAdmin && (
                          <button
                            onClick={() => {
                              onNavigate("admin");
                              setShowUserMenu(false);
                            }}
                            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-accent text-left"
                          >
                            <Settings className="h-4 w-4" />
                            <span>Panel de Administración</span>
                          </button>
                        )}
                        
                        <Separator className="my-2" />
                        
                        <button
                          onClick={() => {
                            onLogout?.();
                            setShowUserMenu(false);
                          }}
                          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-destructive/10 text-destructive text-left"
                        >
                          <LogOut className="h-4 w-4" />
                          <span>Cerrar Sesión</span>
                        </button>
                      </div>
                    </div>
                  </Card>
                )}
              </div>
              
              <Button 
                variant="ghost" 
                size="icon" 
                className="relative"
                onClick={() => onNavigate("cart")}
              >
                <ShoppingCart className="h-5 w-5" />
                {cartItemCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 rounded-full w-5 h-5 flex items-center justify-center p-0 text-xs">
                    {cartItemCount}
                  </Badge>
                )}
              </Button>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>

      {/* Navigation */}
        <nav className="border-t bg-secondary/30">
          <div className="container mx-auto px-4">
            <ul className="flex gap-6 overflow-x-auto py-3">
              <li>
                <button 
                  className="hover:text-primary whitespace-nowrap"
                  onClick={() => onNavigate("home")}
                >
                  🏠 Inicio
                </button>
              </li>
              <li>
                <button 
                  className="hover:text-primary whitespace-nowrap"
                  onClick={() => onNavigate("catalog")}
                >
                  📦 Catálogo
                </button>
              </li>
              <li>
                <button 
                  className="hover:text-primary whitespace-nowrap"
                  onClick={() => onNavigate("about")}
                >
                  ℹ️ Nosotros
                </button>
              </li>
              <li>
                <button 
                  className="hover:text-primary whitespace-nowrap"
                  onClick={() => onNavigate("contact")}
                >
                  📞 Contacto
                </button>
              </li>
            </ul>
          </div>
        </nav>
      </header>

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLoginSuccess={onLoginSuccess}
      />
    </>
  );
}
