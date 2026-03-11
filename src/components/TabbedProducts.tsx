import { useShopifyProducts } from '@/hooks/useShopifyProducts';
import { useCartStore } from '@/stores/cartStore';
import { ShoppingCart, PawPrint, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import ScrollReveal from './ScrollReveal';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import type { ShopifyProduct } from '@/lib/shopify';

const TabbedProducts = () => {
  const { products, loading } = useShopifyProducts(8);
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
    <section className="py-16">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="paw-divider mb-10">
            <PawPrint className="h-6 w-6 text-primary" />
          </div>
          <h2 className="mb-8 text-center text-3xl font-extrabold text-foreground">
            Browse Our <span className="text-primary">Products</span>
          </h2>
        </ScrollReveal>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : products.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <PawPrint className="mb-4 h-12 w-12 text-muted-foreground/40" />
            <p className="text-lg font-bold text-foreground">No products found</p>
            <p className="text-sm text-muted-foreground">Products will appear here once added to your store</p>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              className="grid grid-cols-2 gap-4 md:grid-cols-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {products.map((product, i) => {
                const price = parseFloat(product.node.priceRange.minVariantPrice.amount);
                const currency = product.node.priceRange.minVariantPrice.currencyCode;
                const image = product.node.images.edges[0]?.node;

                return (
                  <motion.div
                    key={product.node.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                    className="group overflow-hidden rounded-2xl bg-card shadow-md transition-all hover:-translate-y-1 hover:shadow-xl"
                  >
                    <Link to={`/product/${product.node.handle}`} className="block">
                      <div className="relative overflow-hidden">
                        {image ? (
                          <img src={image.url} alt={image.altText || product.node.title} className="h-44 w-full object-cover transition-transform group-hover:scale-110" />
                        ) : (
                          <div className="flex h-44 items-center justify-center bg-muted">
                            <PawPrint className="h-10 w-10 text-muted-foreground/30" />
                          </div>
                        )}
                      </div>
                    </Link>
                    <div className="p-4">
                      <Link to={`/product/${product.node.handle}`}>
                        <h3 className="mb-1 text-sm font-bold text-foreground hover:text-primary transition-colors">{product.node.title}</h3>
                      </Link>
                      <p className="mb-3 text-lg font-extrabold text-primary">{currency} {price.toFixed(2)}</p>
                      <button
                        onClick={() => handleAddToCart(product)}
                        disabled={isLoading}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary/90 py-2 text-sm font-bold text-primary-foreground transition-all hover:bg-primary disabled:opacity-50"
                      >
                        {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShoppingCart className="h-4 w-4" />}
                        Add to Cart
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </section>
  );
};

export default TabbedProducts;
