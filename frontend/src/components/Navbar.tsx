import { Link, useLocation } from "react-router-dom";
import { ShoppingCart, User, LogOut } from "lucide-react";
import Logo from "../components/Logo";
import { useEffect, useState } from "react";
import { getCartCount } from "../utils/cartUtils";
import { Button } from "../components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";
import { Badge } from "../components/ui/badge";
import { getUser, isLoggedIn, logout } from "@/lib/auth";

interface NavbarProps {
  onLoginClick: () => void;
}

const Navbar = ({ onLoginClick }: NavbarProps) => {
  const [cartCount, setCartCount] = useState(0);
  const [loggedIn, setLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");
  const location = useLocation();

  // Update cart count when location changes (user navigates)
  useEffect(() => {
    const updateState = () => {
      setCartCount(getCartCount());
      setLoggedIn(isLoggedIn());
      const user = getUser();
      if (user) {
        setUserName(user.name);
      }
    };

    updateState();

    // Listen for custom event to update cart count immediately
    window.addEventListener('cart-updated', updateState);
    window.addEventListener('auth-updated', updateState);

    return () => {
      window.removeEventListener('cart-updated', updateState);
      window.removeEventListener('auth-updated', updateState);
    };
  }, [location]);

  const handleLogout = () => {
    logout();
    setLoggedIn(false);
    setUserName("");
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-primary hover:opacity-80 transition-opacity">
          <Logo className="h-8 w-8" />
          <span className="bg-gradient-to-r from-primary to-orange-600 bg-clip-text text-transparent">GoFood</span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            to="/"
            className={`text-sm font-medium transition-colors hover:text-primary ${location.pathname === "/" ? "text-primary" : "text-foreground"
              }`}
          >
            Home
          </Link>
          <Link
            to="/explore"
            className={`text-sm font-medium transition-colors hover:text-primary ${location.pathname === "/explore" ? "text-primary" : "text-foreground"
              }`}
          >
            Explore Food
          </Link>
          {loggedIn && (
            <Link
              to="/orders"
              className={`text-sm font-medium transition-colors hover:text-primary ${location.pathname === "/orders" ? "text-primary" : "text-foreground"
                }`}
            >
              Orders
            </Link>
          )}
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-4">
          {/* Cart Icon */}
          <Link to="/cart" className="relative">
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs">
                  {cartCount}
                </Badge>
              )}
            </Button>
          </Link>

          {/* User Menu */}
          {loggedIn ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <User className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem disabled className="font-medium">
                  {userName}
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/orders" className="cursor-pointer">
                    My Orders
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-destructive">
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button onClick={onLoginClick} size="sm">
              Login
            </Button>
          )}
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden border-t border-border px-4 py-2 flex justify-around">
        <Link
          to="/"
          className={`text-xs font-medium ${location.pathname === "/" ? "text-primary" : "text-foreground"}`}
        >
          Home
        </Link>
        <Link
          to="/explore"
          className={`text-xs font-medium ${location.pathname === "/explore" ? "text-primary" : "text-foreground"}`}
        >
          Explore
        </Link>
        {loggedIn && (
          <Link
            to="/orders"
            className={`text-xs font-medium ${location.pathname === "/orders" ? "text-primary" : "text-foreground"}`}
          >
            Orders
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
