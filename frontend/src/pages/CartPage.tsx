import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, X } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { useAuthStore } from '../store/useAuthStore';

export default function CartPage() {
  const { cart, fetchCart, updateItem, removeItem, applyDiscount } = useCartStore();
  const { token } = useAuthStore();
  const [discountCode, setDiscountCode] = useState('');
  const [bonusCard, setBonusCard] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (token) fetchCart();
  }, [token]);

  const TAX = 50;
  const SHIPPING = 29;
  const subtotal = cart?.subtotal || 0;
  const discount = cart?.discountAmount || 0;
  const total = subtotal - discount + TAX + SHIPPING;

  const handleCheckout = () => {
    if (!token) { navigate('/login'); return; }
    navigate('/checkout');
  };

  if (!token) return (
    <div className="max-w-7xl mx-auto px-4 py-20 text-center">
      <h2 className="text-2xl font-bold mb-4">Shopping Cart</h2>
      <p className="text-muted mb-6">Please login to view your cart</p>
      <Link to="/login" className="bg-primary text-white px-8 py-3 rounded font-medium">Login</Link>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-8">Shopping Cart</h1>

      {(!cart || cart.items.length === 0) ? (
        <div className="text-center py-20">
          <p className="text-muted mb-6">Your cart is empty</p>
          <Link to="/products" className="bg-primary text-white px-8 py-3 rounded font-medium">Shop Now</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.items.map((item, i) => (
              <div key={i} className="flex items-center gap-4 border-b border-border pb-4">
                <div className="w-20 h-20 bg-secondary rounded overflow-hidden shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-contain p-2" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm">{item.name}</p>
                  {item.color && <p className="text-xs text-muted">{item.color}</p>}
                  <p className="text-xs text-muted">#{Math.random().toString().slice(2, 16)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateItem(item.product, Math.max(1, item.quantity - 1))}
                    className="w-7 h-7 border border-border rounded flex items-center justify-center hover:bg-secondary"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                  <button
                    onClick={() => updateItem(item.product, item.quantity + 1)}
                    className="w-7 h-7 border border-border rounded flex items-center justify-center hover:bg-secondary"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
                <span className="font-bold w-20 text-right">${item.price * item.quantity}</span>
                <button
                  onClick={() => removeItem(item.product)}
                  className="text-muted hover:text-primary transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="border border-border rounded-lg p-6 h-fit">
            <h2 className="font-bold text-lg mb-6">Order Summary</h2>

            <div className="mb-4">
              <label className="text-sm text-muted mb-1 block">Discount code / Promo code</label>
              <div className="flex gap-2">
                <input
                  value={discountCode}
                  onChange={(e) => setDiscountCode(e.target.value)}
                  placeholder="Code"
                  className="flex-1 border border-border rounded px-3 py-2 text-sm focus:outline-none"
                />
                <button
                  onClick={() => applyDiscount(discountCode)}
                  className="border border-border px-3 py-2 rounded text-sm font-medium hover:bg-secondary"
                >
                  Apply
                </button>
              </div>
            </div>

            <div className="mb-6">
              <label className="text-sm text-muted mb-1 block">Your bonus card number</label>
              <div className="flex gap-2">
                <input
                  value={bonusCard}
                  onChange={(e) => setBonusCard(e.target.value)}
                  placeholder="Enter Card Number"
                  className="flex-1 border border-border rounded px-3 py-2 text-sm focus:outline-none"
                />
                <button className="border border-border px-3 py-2 rounded text-sm font-medium hover:bg-secondary">Apply</button>
              </div>
            </div>

            <div className="space-y-3 mb-6 text-sm">
              <div className="flex justify-between">
                <span className="text-muted">Subtotal</span>
                <span className="font-medium">${subtotal}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Discount</span>
                  <span>-${discount}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-muted">Estimated Tax</span>
                <span>${TAX}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Estimated shipping & Handling</span>
                <span>${SHIPPING}</span>
              </div>
              <div className="flex justify-between font-bold text-base border-t border-border pt-3">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full bg-primary text-white py-3 rounded font-medium hover:bg-opacity-80 transition-colors"
            >
              Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
