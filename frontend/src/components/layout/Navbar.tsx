import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Heart, User, Search, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useCartStore } from '../../store/useCartStore';
import { useAuthStore } from '../../store/useAuthStore';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();
  const { cart } = useCartStore();
  const { user, logout } = useAuthStore();

  const totalItems = cart?.items.reduce((sum, i) => sum + i.quantity, 0) || 0;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) navigate(`/products?search=${search}`);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-border">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        {/* Logo */}
        <Link to="/" className="font-mono font-bold text-xl tracking-tight">
          cyber
        </Link>

        {/* Search */}
        <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted w-4 h-4" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search"
              className="w-full pl-10 pr-4 py-2 border border-border rounded-full text-sm focus:outline-none focus:border-primary"
            />
          </div>
        </form>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link to="/" className="hover:opacity-60 transition-opacity">Home</Link>
          <Link to="/products" className="hover:opacity-60 transition-opacity">About</Link>
          <Link to="/products" className="hover:opacity-60 transition-opacity">Contact Us</Link>
          <Link to="/products" className="hover:opacity-60 transition-opacity">Blog</Link>
        </div>

        {/* Icons */}
        <div className="flex items-center gap-4 ml-6">
          <Link to="/wishlist" className="hover:opacity-60 transition-opacity">
            <Heart className="w-5 h-5" />
          </Link>
          <Link to="/cart" className="relative hover:opacity-60 transition-opacity">
            <ShoppingCart className="w-5 h-5" />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>
          {user ? (
            <div className="relative group">
              <button className="hover:opacity-60 transition-opacity">
                <User className="w-5 h-5" />
              </button>
              <div className="absolute right-0 top-8 bg-white border border-border rounded-lg shadow-lg p-2 w-40 hidden group-hover:block">
                <Link to="/profile" className="block px-3 py-2 text-sm hover:bg-secondary rounded">Profile</Link>
                <Link to="/orders" className="block px-3 py-2 text-sm hover:bg-secondary rounded">Orders</Link>
                <button onClick={logout} className="block w-full text-left px-3 py-2 text-sm hover:bg-secondary rounded text-red-500">Logout</button>
              </div>
            </div>
          ) : (
            <Link to="/login" className="hover:opacity-60 transition-opacity">
              <User className="w-5 h-5" />
            </Link>
          )}
          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-border px-4 py-4 flex flex-col gap-4 bg-white">
          <form onSubmit={handleSearch}>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted w-4 h-4" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search"
                className="w-full pl-10 pr-4 py-2 border border-border rounded-full text-sm focus:outline-none"
              />
            </div>
          </form>
          <Link to="/" className="text-sm font-medium" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/products" className="text-sm font-medium" onClick={() => setMenuOpen(false)}>Products</Link>
          <Link to="/cart" className="text-sm font-medium" onClick={() => setMenuOpen(false)}>Cart</Link>
        </div>
      )}
    </nav>
  );
}
