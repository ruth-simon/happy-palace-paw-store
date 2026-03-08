import { Link } from 'react-router-dom';
import { useRecentlyViewed } from '@/context/RecentlyViewedContext';
import { products } from '@/data/products';
import { Star } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';

const RecentlyViewed = () => {
  const { viewedIds } = useRecentlyViewed();

  const viewedProducts = viewedIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);

  if (viewedProducts.length === 0) return null;

  return (
    <section className="bg-muted/30 py-12">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h2 className="mb-8 text-center text-2xl font-extrabold text-foreground">
            Recently Viewed
          </h2>
        </ScrollReveal>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {viewedProducts.map((product) => (
            <ScrollReveal key={product!.id}>
              <Link
                to={`/product/${product!.id}`}
                className="group block rounded-xl bg-card p-3 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="mb-3 overflow-hidden rounded-lg">
                  <img
                    src={product!.image}
                    alt={product!.name}
                    className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <p className="truncate text-sm font-semibold text-foreground">{product!.name}</p>
                <div className="mt-1 flex items-center gap-1">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  <span className="text-xs text-muted-foreground">{product!.rating}</span>
                </div>
                <div className="mt-1 flex items-center gap-2">
                  <span className="text-sm font-bold text-primary">${product!.price.toFixed(2)}</span>
                  {product!.originalPrice > product!.price && (
                    <span className="text-xs text-muted-foreground line-through">${product!.originalPrice.toFixed(2)}</span>
                  )}
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentlyViewed;