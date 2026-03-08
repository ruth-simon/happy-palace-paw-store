import { ShoppingCart, Heart, Star, X, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from '@/components/ui/dialog';

interface QuickViewProduct {
  id: string;
  name: string;
  image: string;
  price: number;
  originalPrice?: number;
  category?: string;
  rating?: number;
  reviewCount?: number;
  description?: string;
}

interface QuickViewModalProps {
  product: QuickViewProduct | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const QuickViewModal = ({ product, open, onOpenChange }: QuickViewModalProps) => {
  const { addItem } = useCart();
  const { toggleItem, isInWishlist } = useWishlist();

  if (!product) return null;

  const wishlisted = isInWishlist(product.id);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl gap-0 overflow-hidden p-0">
        <DialogTitle className="sr-only">{product.name} Quick View</DialogTitle>
        <div className="grid md:grid-cols-2">
          {/* Image */}
          <div className="relative bg-muted">
            <img
              src={product.image}
              alt={product.name}
              className="aspect-square w-full object-cover"
            />
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="absolute left-3 top-3 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">
                -{Math.round((1 - product.price / product.originalPrice) * 100)}%
              </span>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col justify-between p-6">
            <div>
              {product.category && (
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {product.category}
                </span>
              )}
              <h3 className="mt-1 text-xl font-extrabold text-foreground">{product.name}</h3>

              {product.rating && (
                <div className="mt-2 flex items-center gap-2">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${i < Math.round(product.rating!) ? 'fill-amber-400 text-amber-400' : 'text-muted-foreground/30'}`}
                      />
                    ))}
                  </div>
                  {product.reviewCount && (
                    <span className="text-xs text-muted-foreground">({product.reviewCount})</span>
                  )}
                </div>
              )}

              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-2xl font-extrabold text-primary">${product.price.toFixed(2)}</span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="text-sm text-muted-foreground line-through">${product.originalPrice.toFixed(2)}</span>
                )}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {product.description || 'Premium quality product crafted with the finest ingredients for your beloved pet. Vet-approved and pet-tested.'}
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <button
                onClick={() => {
                  addItem({ id: product.id, name: product.name, image: product.image, price: product.price });
                  onOpenChange(false);
                }}
                className="flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <ShoppingCart className="h-4 w-4" />
                Add to Cart
              </button>
              <div className="flex gap-3">
                <button
                  onClick={() => toggleItem({
                    id: product.id,
                    name: product.name,
                    image: product.image,
                    price: product.price,
                    originalPrice: product.originalPrice,
                  })}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-border py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
                >
                  <Heart className={`h-4 w-4 ${wishlisted ? 'fill-primary text-primary' : ''}`} />
                  {wishlisted ? 'In Wishlist' : 'Add to Wishlist'}
                </button>
                <Link
                  to={`/product/${product.id}`}
                  onClick={() => onOpenChange(false)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-border py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

interface QuickViewButtonProps {
  onClick: (e: React.MouseEvent) => void;
}

export const QuickViewButton = ({ onClick }: QuickViewButtonProps) => (
  <button
    onClick={onClick}
    className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-card/90 px-3 py-1.5 text-xs font-semibold text-foreground shadow-md opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100"
    aria-label="Quick view"
  >
    <Eye className="h-3.5 w-3.5" />
    Quick View
  </button>
);