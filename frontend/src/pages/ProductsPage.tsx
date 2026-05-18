import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { productApi, categoryApi } from '../services/api';
import { Product, Category } from '../types';
import ProductCard from '../components/product/ProductCard';

const BRANDS = ['Apple', 'Samsung', 'Xiaomi', 'Poco', 'OPPO', 'Honor', 'Motorola', 'Nokia', 'Realme'];

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [openFilters, setOpenFilters] = useState<Record<string, boolean>>({ brand: true });
  const [sortBy, setSortBy] = useState('newest');
  const page = Number(searchParams.get('page') || 1);

  useEffect(() => {
    categoryApi.getAll().then((res) => setCategories(res.data));
  }, []);

  useEffect(() => {
    setLoading(true);
    const params: any = {
      page,
      limit: 9,
      sortBy,
      search: searchParams.get('search') || undefined,
      category: searchParams.get('category') || undefined,
    };
    if (selectedBrands.length > 0) params.brand = selectedBrands;

    productApi.getAll(params).then((res) => {
      setProducts(res.data.products || []);
      setTotal(res.data.total || 0);
      setTotalPages(res.data.totalPages || 1);
    }).finally(() => setLoading(false));
  }, [page, sortBy, selectedBrands, searchParams]);

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const toggleFilter = (key: string) =>
    setOpenFilters((prev) => ({ ...prev, [key]: !prev[key] }));

  const setPage = (p: number) => {
    setSearchParams((prev) => { prev.set('page', String(p)); return prev; });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="flex gap-2 text-sm text-muted mb-6">
        <span>Home</span><span>›</span><span>Catalog</span><span>›</span>
        <span className="text-primary font-medium">
          {searchParams.get('search') || 'All Products'}
        </span>
      </div>

      <div className="flex gap-8">
        {/* Sidebar */}
        <aside className="w-56 shrink-0 hidden md:block">
          {/* Brand filter */}
          <div className="border-b border-border pb-4 mb-4">
            <button
              className="flex items-center justify-between w-full font-semibold text-sm mb-3"
              onClick={() => toggleFilter('brand')}
            >
              Brand {openFilters.brand ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            {openFilters.brand && (
              <div className="space-y-2">
                <input placeholder="Search" className="w-full border border-border rounded px-3 py-1.5 text-sm focus:outline-none mb-2" />
                {BRANDS.map((brand) => (
                  <label key={brand} className="flex items-center gap-2 text-sm cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(brand)}
                      onChange={() => toggleBrand(brand)}
                      className="rounded"
                    />
                    <span>{brand}</span>
                  </label>
                ))}
              </div>
            )}
          </div>

          {['Battery capacity', 'Screen type', 'Screen diagonal', 'Protection class', 'Built-in memory'].map((f) => (
            <div key={f} className="border-b border-border pb-4 mb-4">
              <button
                className="flex items-center justify-between w-full font-semibold text-sm"
                onClick={() => toggleFilter(f)}
              >
                {f} {openFilters[f] ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
            </div>
          ))}
        </aside>

        {/* Products */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-muted">Selected Products: <span className="font-semibold text-primary">{total}</span></p>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-border rounded px-3 py-2 text-sm focus:outline-none"
            >
              <option value="newest">By rating</option>
              <option value="rating">Top rated</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[...Array(9)].map((_, i) => (
                <div key={i} className="border border-border rounded-lg aspect-square animate-pulse bg-secondary" />
              ))}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {products.map((p) => <ProductCard key={p._id} product={p} />)}
                {products.length === 0 && (
                  <p className="col-span-3 text-center text-muted py-16">Mahsulotlar topilmadi</p>
                )}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-8">
                  <button
                    onClick={() => setPage(page - 1)}
                    disabled={page === 1}
                    className="p-2 border border-border rounded hover:bg-secondary disabled:opacity-30"
                  >‹</button>
                  {[...Array(Math.min(totalPages, 5))].map((_, i) => {
                    const p = i + 1;
                    return (
                      <button
                        key={p}
                        onClick={() => setPage(p)}
                        className={`w-8 h-8 rounded text-sm font-medium ${page === p ? 'bg-primary text-white' : 'border border-border hover:bg-secondary'}`}
                      >{p}</button>
                    );
                  })}
                  {totalPages > 5 && <span className="text-muted">...</span>}
                  {totalPages > 5 && (
                    <button onClick={() => setPage(totalPages)} className="w-8 h-8 rounded text-sm font-medium border border-border hover:bg-secondary">{totalPages}</button>
                  )}
                  <button
                    onClick={() => setPage(page + 1)}
                    disabled={page === totalPages}
                    className="p-2 border border-border rounded hover:bg-secondary disabled:opacity-30"
                  >›</button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
