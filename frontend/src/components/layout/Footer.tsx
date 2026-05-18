import { Link } from 'react-router-dom';
import { Twitter, Facebook, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <p className="font-mono font-bold text-xl mb-3">cyber</p>
            <p className="text-sm text-gray-400 leading-relaxed">
              We are a residential interior design firm located in Portland. Our boutique-studio offers more than
            </p>
            <div className="flex gap-4 mt-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter className="w-4 h-4" /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Facebook className="w-4 h-4" /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Youtube className="w-4 h-4" /></a>
            </div>
          </div>

          <div>
            <p className="font-semibold mb-4">Services</p>
            <ul className="space-y-2 text-sm text-gray-400">
              {['Bonus program', 'Gift cards', 'Credit and payment', 'Service contracts', 'Non-cash account', 'Payment'].map(item => (
                <li key={item}><a href="#" className="hover:text-white transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-semibold mb-4">Assistance to the buyer</p>
            <ul className="space-y-2 text-sm text-gray-400">
              {['Find an order', 'Terms of delivery', 'Exchange and return of goods', 'Guarantee', 'Frequently asked questions', 'Terms of use of the site'].map(item => (
                <li key={item}><a href="#" className="hover:text-white transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-semibold mb-4">Quick Links</p>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/products" className="hover:text-white transition-colors">Products</Link></li>
              <li><Link to="/cart" className="hover:text-white transition-colors">Cart</Link></li>
              <li><Link to="/login" className="hover:text-white transition-colors">Login</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
