import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { productApi, categoryApi } from '../services/api';
import { Product, Category } from '../types';
import ProductCard from '../components/product/ProductCard';

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [activeTab, setActiveTab] = useState<'new' | 'bestseller' | 'featured'>('new');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      productApi.getAll({ limit: 8 }),
      categoryApi.getAll(),
    ]).then(([pRes, cRes]) => {
      setProducts(pRes.data.products || []);
      setCategories(cRes.data || []);
    }).finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="bg-primary text-white min-h-[480px] flex items-center relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-16 w-full">
          <div className="max-w-lg">
            <p className="text-gray-400 text-sm mb-2">Pro.Beyond.</p>
            <h1 className="text-5xl md:text-7xl font-bold mb-4 leading-tight">
              IPhone 14 <span className="font-black">Pro</span>
            </h1>
            <p className="text-gray-400 mb-8 text-sm">Created to change everything for the better. For everyone.</p>
            <Link
              to="/products"
              className="inline-block border border-white text-white px-6 py-3 text-sm font-medium hover:bg-white hover:text-primary transition-colors"
            >
              Shop Now
            </Link>
          </div>
        </div>
        <div className="absolute right-0 top-0 bottom-0 w-1/2 hidden md:block opacity-30 bg-gradient-to-l from-gray-800" />
      </section>

      {/* Featured banners */}
      <section className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { title: 'Playstation 5', sub: 'Incredible power, endless potential', bg: 'bg-gray-100' },
          { title: 'Macbook Air', sub: 'The new 15-inch Macbook Air makes room for more', bg: 'bg-gray-50' },
          { title: 'Apple Vision Pro', sub: 'An immersive way to experience entertainment', bg: 'bg-primary text-white' },
        ].map((item) => (
          <div key={item.title} className={`${item.bg} rounded-lg p-6 flex flex-col justify-between min-h-[160px] cursor-pointer hover:opacity-90 transition-opacity`}>
            <div>
              <h3 className="font-bold text-xl">{item.title}</h3>
              <p className={`text-sm mt-1 ${item.bg === 'bg-primary text-white' ? 'text-gray-300' : 'text-muted'}`}>{item.sub}</p>
            </div>
            <Link to="/products" className={`text-sm font-medium underline mt-4 ${item.bg === 'bg-primary text-white' ? 'text-gray-300' : ''}`}>
              Shop Now
            </Link>
          </div>
        ))}
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-bold text-lg">Browse By Category</h2>
          <div className="flex gap-2">
            <button className="p-2 border border-border rounded hover:bg-secondary transition-colors"><ChevronLeft className="w-4 h-4" /></button>
            <button className="p-2 border border-border rounded hover:bg-secondary transition-colors"><ChevronRight className="w-4 h-4" /></button>
          </div>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-2">
          {categories.length > 0 ? categories.map((cat) => (
            <Link
              key={cat._id}
              to={`/products?category=${cat._id}`}
              className="flex flex-col items-center gap-2 min-w-[80px] p-3 border border-border rounded-lg hover:border-primary transition-colors"
            >
              <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center text-lg">
                {cat.icon || '📱'}
              </div>
              <span className="text-xs text-center font-medium">{cat.name}</span>
            </Link>
          )) : ['Phones', 'Smart Watches', 'Cameras', 'Headphones', 'Computers', 'Gaming'].map((name) => (
            <Link
              key={name}
              to={`/products?search=${name}`}
              className="flex flex-col items-center gap-2 min-w-[80px] p-3 border border-border rounded-lg hover:border-primary transition-colors"
            >
              <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center text-lg">
                {name === 'Phones' ? '📱' : name === 'Smart Watches' ? '⌚' : name === 'Cameras' ? '📷' : name === 'Headphones' ? '🎧' : name === 'Computers' ? '💻' : '🎮'}
              </div>
              <span className="text-xs text-center font-medium">{name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Products */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-6 border-b border-border mb-6">
          {(['new', 'bestseller', 'featured'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 text-sm font-medium capitalize transition-colors ${activeTab === tab ? 'border-b-2 border-primary' : 'text-muted hover:text-primary'}`}
            >
              {tab === 'new' ? 'New Arrival' : tab === 'bestseller' ? 'Bestseller' : 'Featured Products'}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="border border-border rounded-lg aspect-square animate-pulse bg-secondary" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {products.map((p) => <ProductCard key={p._id} product={p} />)}
            {products.length === 0 && (
              <p className="col-span-4 text-center text-muted py-12">Mahsulotlar topilmadi</p>
            )}
          </div>
        )}
      </section>

      {/* Popular */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="font-bold text-lg mb-6">Popular Products</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {['Popular Products', 'Ipad Pro', 'Samsung Galaxy', 'Macbook Pro'].map((name) => (
            <div key={name} className={`rounded-lg p-6 min-h-[200px] flex flex-col justify-end cursor-pointer hover:opacity-90 transition-opacity ${name === 'Macbook Pro' ? 'bg-primary text-white' : 'bg-secondary'}`}>
              <h3 className="font-bold">{name}</h3>
              <p className={`text-xs mt-1 ${name === 'Macbook Pro' ? 'text-gray-400' : 'text-muted'}`}>iPad combines a magnificent...</p>
              <Link to="/products" className="text-xs underline mt-3 font-medium">Shop Now</Link>
            </div>
          ))}
        </div>
      </section>

      {/* Discounts */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="font-bold text-lg mb-6">Discounts up to -50%</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {products.slice(0, 4).map((p) => <ProductCard key={p._id} product={p} />)}
        </div>
      </section>

      {/* Big Sale Banner */}
      <section className="bg-primary text-white py-16 text-center my-8">
        <p className="text-muted text-sm mb-2">Celebrate summer with great deals</p>
        <h2 className="text-4xl md:text-6xl font-bold mb-6">
          Big Summer <span className="italic">Sale</span>
        </h2>
        <Link
          to="/products"
          className="inline-block border border-white text-white px-8 py-3 text-sm font-medium hover:bg-white hover:text-primary transition-colors"
        >
          Shop Now
        </Link>
      </section>
    </div>
  );
}
