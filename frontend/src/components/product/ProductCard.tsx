import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { Product } from '../../types';
import { useCartStore } from '../../store/useCartStore';

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const { addItem } = useCartStore();
  const mainVariant = product.variants[0];
  const image = product.images[0] || 'https://via.placeholder.com/300x300?text=No+Image';

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!mainVariant) return;
    addItem({
      product: product._id,
      name: product.name,
      image,
      price: mainVariant.price,
      quantity: 1,
    });
  };

  return (
    <Link to={`/products/${product._id}`} className="group block border border-border rounded-lg overflow-hidden hover:shadow-md transition-shadow bg-white">
      <div className="relative aspect-square bg-secondary overflow-hidden">
        <img
          src={image}
          alt={product.name}
          className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
        />
        <button
          onClick={(e) => { e.preventDefault(); }}
          className="absolute top-3 right-3 p-1.5 rounded-full bg-white shadow hover:bg-secondary transition-colors"
        >
          <Heart className="w-4 h-4" />
        </button>
      </div>
      <div className="p-4">
        <p className="text-sm font-medium line-clamp-2 mb-2">{product.name}</p>
        <div className="flex items-center gap-2">
          <span className="font-bold text-lg">${mainVariant?.price}</span>
          {mainVariant?.oldPrice && (
            <span className="text-muted line-through text-sm">${mainVariant.oldPrice}</span>
          )}
        </div>
        <button
          onClick={handleAddToCart}
          className="mt-3 w-full bg-primary text-white text-sm py-2.5 rounded font-medium hover:bg-opacity-80 transition-colors"
        >
          Buy Now
        </button>
      </div>
    </Link>
  );
}
