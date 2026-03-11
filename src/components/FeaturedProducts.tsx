import { useShopifyProducts } from '@/hooks/useShopifyProducts';
import { useCartStore } from '@/stores/cartStore';
import { PawPrint, ShoppingCart, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import ScrollReveal from './ScrollReveal';
import { toast } from 'sonner';
import type { ShopifyProduct } from '@/lib/shopify';

const FeaturedProducts = () => {
  const { products, loading } = useShopifyProducts(5);
  const addItem = useCartStore(state => state.addItem);
  const isLoading = useCartStore(state => state.isLoading);

  const handleAddToCart = async (product: ShopifyProduct) => {
    const variant = product.node.variants.edges[0]?.node;
    if (!variant) return;
    await addItem({
      product,
      variantId: variant.id,
      variantTitle: variant.title,
      price: variant.price,
      quantity: 1,
      selectedOptions: variant.selectedOptions || [],
    });
    toast.success(`Added ${product.node.title} to cart!`);
  };

  return (
    <section id="products" className="py-16">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="paw-divider mb-10">
            <PawPrint className="h-6 w-6 text-secondary" />
          </div>
          <h2 className="mb-2 text-center text-3xl font-extrabold text-foreground">
            Today's <span className="text-secondary">Fresh Products</span>
          </h2>
          <p className="mb-10 text-center text-muted-foreground">
            Hand-picked healthy options for your beloved pets
          </p>
        </ScrollReveal>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : products.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <PawPrint className="mb-4 h-12 w-12 text-muted-foreground/40" />
            <p className="text-lg font-bold text-foreground">No products yet</p>
            <p className="text-sm text-muted-foreground">Products will appear here once added to the store</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {products.map((product, i) => {
              const price = parseFloat(product.node.priceRange.minVariantPrice.amount);
              const currency = product.node.priceRange.minVariantPrice.currencyCode;
              const image = product.node.images.edges[0]?.node;

              return (
                <ScrollReveal key={product.node.id} delay={i * 0.08}>
                  <div className="group overflow-hidden rounded-2xl bg-card shadow-md transition-all hover:-translate-y-1 hover:shadow-xl">
                    <Link to={`/product/${product.node.handle}`} className="block">
                      <div className="relative overflow-hidden">
                        {image ? (
                          <img src={image.url} alt={image.altText || product.node.title} className="h-48 w-full object-cover transition-transform group-hover:scale-110" />
                        ) : (
                          <div className="flex h-48 items-center justify-center bg-muted">
                            <PawPrint className="h-12 w-12 text-muted-foreground/30" />
                          </div>
                        )}
                      </div>
                    </Link>
                    <div className="p-4">
                      <Link to={`/product/${product.node.handle}`}>
                        <h3 className="mb-2 text-sm font-bold text-foreground hover:text-primary transition-colors">{product.node.title}</h3>
                      </Link>
                      <div className="mb-3 flex items-center gap-2">
                        <span className="text-lg font-extrabold text-primary">{currency} {price.toFixed(2)}</span>
                      </div>
                      <button
                        onClick={() => handleAddToCart(product)}
                        disabled={isLoading}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-2 text-sm font-bold text-primary-foreground transition-transform hover:scale-[1.02] disabled:opacity-50"
                      >
                        {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShoppingCart className="h-4 w-4" />}
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedProducts;
