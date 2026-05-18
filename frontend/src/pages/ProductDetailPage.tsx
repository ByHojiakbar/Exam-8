import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, Star, ChevronDown, ChevronUp, Truck, Package, Shield } from 'lucide-react';
import { productApi, reviewApi } from '../services/api';
import { Product, Review } from '../types';
import { useCartStore } from '../store/useCartStore';
import ProductCard from '../components/product/ProductCard';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedStorage, setSelectedStorage] = useState(0);
  const [showMore, setShowMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCartStore();

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    Promise.all([
      productApi.getOne(id),
      productApi.getRelated(id),
      reviewApi.getByProduct(id),
    ]).then(([pRes, rRes, revRes]) => {
      setProduct(pRes.data);
      setRelated(rRes.data);
      setReviews(revRes.data);
    }).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="max-w-7xl mx-auto px-4 py-16 text-center text-muted">Loading...</div>;
  if (!product) return <div className="max-w-7xl mx-auto px-4 py-16 text-center text-muted">Product not found</div>;

  const variant = product.variants[selectedColor] || product.variants[0];
  const images = product.images.length > 0 ? product.images : ['https://via.placeholder.com/500x500?text=No+Image'];

  const handleAddToCart = () => {
    addItem({
      product: product._id,
      name: product.name,
      image: images[0],
      price: variant?.price || 0,
      quantity: 1,
      color: variant?.color,
      storage: variant?.storage,
    });
  };

  const ratingCounts = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => r.rating === star).length,
  }));

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="flex gap-2 text-sm text-muted mb-8">
        <Link to="/">Home</Link><span>›</span>
        <Link to="/products">Catalog</Link><span>›</span>
        <span className="text-primary">{product.name}</span>
      </div>

      {/* Main */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
        {/* Images */}
        <div className="flex gap-4">
          <div className="flex flex-col gap-3">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => setSelectedImage(i)}
                className={`w-16 h-16 border-2 rounded overflow-hidden ${selectedImage === i ? 'border-primary' : 'border-border'}`}
              >
                <img src={img} alt="" className="w-full h-full object-contain p-1" />
              </button>
            ))}
          </div>
          <div className="flex-1 border border-border rounded-lg overflow-hidden bg-secondary">
            <img src={images[selectedImage]} alt={product.name} className="w-full h-full object-contain p-8" />
          </div>
        </div>

        {/* Info */}
        <div>
          <h1 className="text-2xl font-bold mb-2">{product.name}</h1>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl font-bold">${variant?.price}</span>
            {variant?.oldPrice && (
              <span className="text-muted line-through text-lg">${variant.oldPrice}</span>
            )}
          </div>

          {/* Colors */}
          {product.variants.some((v) => v.color) && (
            <div className="mb-4">
              <p className="text-sm font-medium mb-2">Select color</p>
              <div className="flex gap-2">
                {product.variants.map((v, i) => (
                  v.colorHex && (
                    <button
                      key={i}
                      onClick={() => setSelectedColor(i)}
                      style={{ backgroundColor: v.colorHex }}
                      className={`w-6 h-6 rounded-full border-2 ${selectedColor === i ? 'border-primary scale-110' : 'border-transparent'} transition-transform`}
                    />
                  )
                ))}
              </div>
            </div>
          )}

          {/* Storage */}
          {product.variants.some((v) => v.storage) && (
            <div className="mb-6">
              <div className="flex gap-2 flex-wrap">
                {product.variants.map((v, i) => (
                  v.storage && (
                    <button
                      key={i}
                      onClick={() => setSelectedStorage(i)}
                      className={`px-4 py-2 border rounded text-sm font-medium transition-colors ${selectedStorage === i ? 'border-primary bg-primary text-white' : 'border-border hover:border-primary'}`}
                    >
                      {v.storage}
                    </button>
                  )
                ))}
              </div>
            </div>
          )}

          {/* Specs grid */}
          {product.specs.length > 0 && (
            <div className="grid grid-cols-2 gap-2 mb-6">
              {product.specs.slice(0, 4).map((spec) => (
                <div key={spec.key} className="border border-border rounded p-2 text-xs">
                  <p className="text-muted">{spec.key}</p>
                  <p className="font-medium">{spec.value}</p>
                </div>
              ))}
            </div>
          )}

          <p className="text-sm text-muted leading-relaxed mb-6">
            {product.description.slice(0, 200)}...
          </p>

          {/* Buttons */}
          <div className="flex gap-3 mb-6">
            <button className="flex-1 border border-primary py-3 rounded font-medium text-sm hover:bg-secondary transition-colors flex items-center justify-center gap-2">
              <Heart className="w-4 h-4" /> Add to Wishlist
            </button>
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-primary text-white py-3 rounded font-medium text-sm hover:bg-opacity-80 transition-colors"
            >
              Add to Cart
            </button>
          </div>

          {/* Delivery info */}
          <div className="border border-border rounded-lg divide-y divide-border">
            {[
              { icon: <Truck className="w-4 h-4" />, label: 'Free Delivery', sub: '1-2 day' },
              { icon: <Package className="w-4 h-4" />, label: 'In Stock', sub: 'Today' },
              { icon: <Shield className="w-4 h-4" />, label: 'Guaranteed', sub: '1 year' },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3 px-4 py-3 text-sm">
                {item.icon}
                <div>
                  <p className="font-medium">{item.label}</p>
                  <p className="text-muted text-xs">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="border border-border rounded-lg p-6 mb-12">
        <h2 className="font-bold text-lg mb-4">Details</h2>
        <p className="text-sm text-muted leading-relaxed mb-6">{product.description}</p>

        {product.specs.length > 0 && (
          <div>
            {['Screen', 'CPU'].map((group) => {
              const specs = product.specs.filter((s) =>
                group === 'Screen'
                  ? ['Screen diagonal', 'Screen resolution', 'Screen refresh rate', 'Pixel density', 'Screen type'].includes(s.key)
                  : ['CPU', 'Number of cores'].includes(s.key)
              );
              if (specs.length === 0) return null;
              return (
                <div key={group} className="mb-6">
                  <h3 className="font-semibold mb-3">{group}</h3>
                  <div className="space-y-2">
                    {specs.map((spec) => (
                      <div key={spec.key} className="flex justify-between text-sm border-b border-border pb-2">
                        <span className="text-muted">{spec.key}</span>
                        <span className="font-medium">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <button
          onClick={() => setShowMore(!showMore)}
          className="flex items-center gap-1 text-sm font-medium border border-border px-4 py-2 rounded hover:bg-secondary transition-colors"
        >
          {showMore ? 'View Less' : 'View More'}
          {showMore ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>

      {/* Reviews */}
      <div className="mb-12">
        <h2 className="font-bold text-lg mb-6">Reviews</h2>
        <div className="flex gap-8 mb-8">
          <div className="text-center">
            <p className="text-5xl font-bold">{product.rating}</p>
            <div className="flex gap-1 justify-center my-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-4 h-4 ${i < Math.round(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
              ))}
            </div>
            <p className="text-sm text-muted">of {product.reviewCount} reviews</p>
          </div>
          <div className="flex-1 space-y-2">
            {ratingCounts.map(({ star, count }) => (
              <div key={star} className="flex items-center gap-3 text-sm">
                <span className="w-20 text-muted">{star === 5 ? 'Excellent' : star === 4 ? 'Good' : star === 3 ? 'Average' : star === 2 ? 'Below Average' : 'Poor'}</span>
                <div className="flex-1 bg-border rounded-full h-2">
                  <div
                    className="bg-yellow-400 h-2 rounded-full"
                    style={{ width: product.reviewCount > 0 ? `${(count / product.reviewCount) * 100}%` : '0%' }}
                  />
                </div>
                <span className="w-6 text-right">{count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          {reviews.slice(0, 3).map((review) => (
            <div key={review._id} className="border-b border-border pb-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center font-bold text-sm">
                  {review.user.firstName[0]}
                </div>
                <div>
                  <p className="font-medium text-sm">{review.user.firstName} {review.user.lastName}</p>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-3 h-3 ${i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
                    ))}
                  </div>
                </div>
                <span className="ml-auto text-xs text-muted">{new Date(review.createdAt).toLocaleDateString()}</span>
              </div>
              <p className="text-sm text-muted">{review.comment}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div>
          <h2 className="font-bold text-lg mb-6">Related Products</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {related.map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
        </div>
      )}
    </div>
  );
}
