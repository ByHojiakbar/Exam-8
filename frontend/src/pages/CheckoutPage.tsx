import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Truck, CreditCard, Check } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { useAuthStore } from '../store/useAuthStore';
import { orderApi } from '../services/api';

const STEPS = [
  { label: 'Address', icon: MapPin },
  { label: 'Shipping', icon: Truck },
  { label: 'Payment', icon: CreditCard },
];

export default function CheckoutPage() {
  const [step, setStep] = useState(1);
  const [selectedAddress, setSelectedAddress] = useState(0);
  const [shipmentMethod, setShipmentMethod] = useState<'free' | 'express' | 'schedule'>('free');
  const [paymentMethod, setPaymentMethod] = useState<'credit_card' | 'paypal' | 'paypal_credit'>('credit_card');
  const [cardData, setCardData] = useState({ name: '', number: '', exp: '', cvv: '' });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const { cart, clearCart } = useCartStore();
  const { user } = useAuthStore();
  const navigate = useNavigate();

  const addresses = user?.addresses || [];
  const TAX = 50;
  const SHIPPING = shipmentMethod === 'express' ? 8.5 : 0;
  const subtotal = cart?.subtotal || 0;
  const total = subtotal + TAX + SHIPPING;

  const handleOrder = async () => {
    if (!cart || !user) return;
    setLoading(true);
    try {
      await orderApi.create({
        items: cart.items.map((i) => ({
          product: i.product,
          name: i.name,
          image: i.image,
          price: i.price,
          quantity: i.quantity,
          color: i.color,
          storage: i.storage,
        })),
        shippingAddress: addresses[selectedAddress] || {
          label: 'Home',
          fullAddress: 'Default Address',
          phone: '+1 000 000 0000',
        },
        shipmentMethod,
        paymentMethod,
      });
      await clearCart();
      setDone(true);
    } catch (err) {
      alert('Order failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (done) return (
    <div className="max-w-lg mx-auto px-4 py-20 text-center">
      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <Check className="w-10 h-10 text-green-600" />
      </div>
      <h2 className="text-2xl font-bold mb-2">Order Placed!</h2>
      <p className="text-muted mb-8">Your order has been confirmed. Check your email for details.</p>
      <button onClick={() => navigate('/')} className="bg-primary text-white px-8 py-3 rounded font-medium">Back to Home</button>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Steps */}
      <div className="flex items-center justify-between max-w-xl mx-auto mb-12">
        {STEPS.map((s, i) => {
          const Icon = s.icon;
          const num = i + 1;
          const active = step === num;
          const done = step > num;
          return (
            <div key={s.label} className="flex items-center gap-2">
              <div className={`flex items-center gap-2 ${active ? 'text-primary' : 'text-muted'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${active ? 'border-primary bg-primary text-white' : done ? 'border-primary bg-primary text-white' : 'border-border'}`}>
                  {done ? <Check className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
                </div>
                <div>
                  <p className="text-xs text-muted">Step {num}</p>
                  <p className={`text-sm font-semibold ${active ? 'text-primary' : 'text-muted'}`}>{s.label}</p>
                </div>
              </div>
              {i < STEPS.length - 1 && <div className="w-24 h-px bg-border mx-4" />}
            </div>
          );
        })}
      </div>

      {/* Step 1: Address */}
      {step === 1 && (
        <div className="max-w-2xl mx-auto">
          <h2 className="text-xl font-bold mb-6">Select Address</h2>
          {addresses.length === 0 ? (
            <p className="text-muted mb-6">No addresses found. Please add one in your profile.</p>
          ) : (
            <div className="space-y-3 mb-6">
              {addresses.map((addr, i) => (
                <label key={i} className={`flex items-start gap-4 p-4 border-2 rounded-lg cursor-pointer transition-colors ${selectedAddress === i ? 'border-primary' : 'border-border'}`}>
                  <input
                    type="radio"
                    checked={selectedAddress === i}
                    onChange={() => setSelectedAddress(i)}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold">{addr.label}</span>
                      <span className="text-xs border border-border px-2 py-0.5 rounded">{addr.label.toUpperCase()}</span>
                    </div>
                    <p className="text-sm text-muted">{addr.fullAddress}</p>
                    <p className="text-sm text-muted">{addr.phone}</p>
                  </div>
                </label>
              ))}
            </div>
          )}
          <button
            onClick={() => {/* add address modal */}}
            className="w-full border-2 border-dashed border-border py-4 rounded-lg text-sm text-muted hover:border-primary hover:text-primary transition-colors flex items-center justify-center gap-2 mb-8"
          >
            + Add New Address
          </button>
          <div className="flex gap-4 justify-end">
            <button onClick={() => navigate('/cart')} className="border border-border px-8 py-3 rounded font-medium hover:bg-secondary">Back</button>
            <button onClick={() => setStep(2)} className="bg-primary text-white px-8 py-3 rounded font-medium hover:bg-opacity-80">Next</button>
          </div>
        </div>
      )}

      {/* Step 2: Shipping */}
      {step === 2 && (
        <div className="max-w-2xl mx-auto">
          <h2 className="text-xl font-bold mb-6">Shipment Method</h2>
          <div className="space-y-3 mb-8">
            {[
              { value: 'free', label: 'Free', sub: 'Regulary shipment', date: '17 Oct, 2025' },
              { value: 'express', label: '$8.50', sub: 'Get your delivery as soon as possible', date: '1 Oct, 2025' },
              { value: 'schedule', label: 'Schedule', sub: 'Pick a date when you want to get your delivery', date: 'Select Date' },
            ].map((opt) => (
              <label key={opt.value} className={`flex items-center gap-4 p-4 border-2 rounded-lg cursor-pointer transition-colors ${shipmentMethod === opt.value ? 'border-primary' : 'border-border'}`}>
                <input
                  type="radio"
                  checked={shipmentMethod === opt.value as any}
                  onChange={() => setShipmentMethod(opt.value as any)}
                />
                <span className="font-semibold">{opt.label}</span>
                <span className="text-sm text-muted flex-1">{opt.sub}</span>
                <span className="text-sm text-muted">{opt.date}</span>
              </label>
            ))}
          </div>
          <div className="flex gap-4 justify-end">
            <button onClick={() => setStep(1)} className="border border-border px-8 py-3 rounded font-medium hover:bg-secondary">Back</button>
            <button onClick={() => setStep(3)} className="bg-primary text-white px-8 py-3 rounded font-medium hover:bg-opacity-80">Next</button>
          </div>
        </div>
      )}

      {/* Step 3: Payment */}
      {step === 3 && (
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Summary */}
          <div className="border border-border rounded-lg p-6">
            <h2 className="font-bold text-lg mb-4">Summary</h2>
            <div className="space-y-3 mb-4">
              {cart?.items.map((item, i) => (
                <div key={i} className="flex items-center gap-3 bg-secondary rounded p-2">
                  <img src={item.image} alt={item.name} className="w-12 h-12 object-contain" />
                  <span className="text-sm flex-1">{item.name}</span>
                  <span className="font-bold">${item.price}</span>
                </div>
              ))}
            </div>
            {addresses[selectedAddress] && (
              <div className="border-t border-border pt-4 text-sm mb-4">
                <p className="text-muted mb-1">Address</p>
                <p>{addresses[selectedAddress].fullAddress}</p>
              </div>
            )}
            <div className="border-t border-border pt-4 text-sm mb-4">
              <p className="text-muted mb-1">Shipment method</p>
              <p className="capitalize">{shipmentMethod}</p>
            </div>
            <div className="space-y-2 text-sm border-t border-border pt-4">
              <div className="flex justify-between"><span className="text-muted">Subtotal</span><span>${subtotal}</span></div>
              <div className="flex justify-between"><span className="text-muted">Estimated Tax</span><span>${TAX}</span></div>
              <div className="flex justify-between"><span className="text-muted">Shipping</span><span>${SHIPPING}</span></div>
              <div className="flex justify-between font-bold text-base pt-2 border-t border-border"><span>Total</span><span>${total.toFixed(2)}</span></div>
            </div>
          </div>

          {/* Payment form */}
          <div>
            <h2 className="font-bold text-lg mb-4">Payment</h2>
            <div className="flex gap-4 mb-6">
              {[
                { value: 'credit_card', label: 'Credit Card' },
                { value: 'paypal', label: 'PayPal' },
                { value: 'paypal_credit', label: 'PayPal Credit' },
              ].map((pm) => (
                <button
                  key={pm.value}
                  onClick={() => setPaymentMethod(pm.value as any)}
                  className={`text-sm font-medium pb-2 border-b-2 transition-colors ${paymentMethod === pm.value ? 'border-primary text-primary' : 'border-transparent text-muted'}`}
                >
                  {pm.label}
                </button>
              ))}
            </div>

            {paymentMethod === 'credit_card' && (
              <>
                {/* Card preview */}
                <div className="bg-primary text-white rounded-xl p-5 mb-6 relative overflow-hidden">
                  <div className="flex gap-2 mb-8">
                    <div className="w-8 h-6 bg-yellow-400 rounded" />
                    <div className="w-6 h-6 border-2 border-white rounded-full" />
                  </div>
                  <p className="font-mono tracking-widest text-lg mb-4">
                    {cardData.number || '#### #### #### ####'}
                  </p>
                  <p className="text-sm text-gray-400">{cardData.name || 'Cardholder'}</p>
                </div>

                <div className="space-y-3">
                  <input
                    value={cardData.name}
                    onChange={(e) => setCardData({ ...cardData, name: e.target.value })}
                    placeholder="Cardholder Name"
                    className="w-full border border-border rounded px-4 py-3 text-sm focus:outline-none focus:border-primary"
                  />
                  <input
                    value={cardData.number}
                    onChange={(e) => setCardData({ ...cardData, number: e.target.value })}
                    placeholder="Card Number"
                    maxLength={19}
                    className="w-full border border-border rounded px-4 py-3 text-sm focus:outline-none focus:border-primary"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      value={cardData.exp}
                      onChange={(e) => setCardData({ ...cardData, exp: e.target.value })}
                      placeholder="Exp. Date"
                      className="border border-border rounded px-4 py-3 text-sm focus:outline-none focus:border-primary"
                    />
                    <input
                      value={cardData.cvv}
                      onChange={(e) => setCardData({ ...cardData, cvv: e.target.value })}
                      placeholder="CVV"
                      className="border border-border rounded px-4 py-3 text-sm focus:outline-none focus:border-primary"
                    />
                  </div>
                  <label className="flex items-center gap-2 text-sm">
                    <input type="checkbox" defaultChecked className="rounded" />
                    Same as billing address
                  </label>
                </div>
              </>
            )}

            <div className="flex gap-4 mt-6">
              <button onClick={() => setStep(2)} className="flex-1 border border-border py-3 rounded font-medium hover:bg-secondary">Back</button>
              <button
                onClick={handleOrder}
                disabled={loading}
                className="flex-1 bg-primary text-white py-3 rounded font-medium hover:bg-opacity-80 disabled:opacity-50"
              >
                {loading ? 'Processing...' : 'Pay'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
