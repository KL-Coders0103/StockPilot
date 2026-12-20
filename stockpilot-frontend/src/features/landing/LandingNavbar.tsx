// frontend/src/features/landing/LandingNavbar.tsx
import { Link } from "react-router-dom";
import Button from "../../components/ui/Button";

export default function LandingNavbar() {
  return (
    <header className="sticky top-0 z-50 bg-(--color-surface)/90 backdrop-blur border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-(--color-text)">
          StockPilot
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
          <a href="#features" className="hover:text-orange-600">
            Features
          </a>
          <a href="#portals" className="hover:text-orange-600">
            Portals
          </a>
          <a href="#how-it-works" className="hover:text-orange-600">
            How it works
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/portal/login">
            <Button variant="ghost" size="sm">
              Portal Login
            </Button>
          </Link>
          <Link to="/login">
            <Button variant="secondary" size="sm">
              Sign In
            </Button>
          </Link>
          <Link to="/register" className="hidden sm:block">
            <Button size="sm">Get Started</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
