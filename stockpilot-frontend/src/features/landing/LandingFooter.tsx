// frontend/src/features/landing/LandingFooter.tsx
import { Link } from 'react-router-dom';

export default function LandingFooter() {
  return (
    <footer className="bg-espresso text-cream py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-lg font-bold mb-2">StockPilot</h3>
          <p className="text-sm text-cream/70">
            Smart inventory, POS, purchasing, GST and multi-portal business management for modern retailers.
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-2 text-sm">Product</h4>
          <ul className="space-y-1 text-sm text-cream/70">
            <li><a href="#features" className="hover:underline">Features</a></li>
            <li><a href="#portals" className="hover:underline">Portals</a></li>
            <li><a href="#how-it-works" className="hover:underline">How it works</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-2 text-sm">Access</h4>
          <ul className="space-y-1 text-sm text-cream/70">
            <li><Link to="/login" className="hover:underline">Business Login</Link></li>
            <li><Link to="/register" className="hover:underline">Create Business</Link></li>
            <li><Link to="/portal/login" className="hover:underline">Supplier / Customer Portal</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-2 text-sm">Support</h4>
          <ul className="space-y-1 text-sm text-cream/70">
            <li><Link to="/forgot-password" className="hover:underline">Reset Password</Link></li>
            <li>support@stockpilot.local</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 pt-6 border-t border-cream/10 text-center text-xs text-cream/50">
        © {new Date().getFullYear()} StockPilot. All rights reserved.
      </div>
    </footer>
  );
}