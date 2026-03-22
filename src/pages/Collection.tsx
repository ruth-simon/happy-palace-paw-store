import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScrollReveal from '@/components/ScrollReveal';
import { useShopifyProducts } from '@/hooks/useShopifyProducts';
import { useCartStore } from '@/stores/cartStore';
import { useWishlist } from '@/context/WishlistContext';
import { ShoppingCart, PawPrint, ChevronRight, Loader2, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

const Collection = () => {
  const { type } = useParams<{ type: string }>();
  const collectionTitle = type ? type.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) : 'All';
  const { products, loading } = useShopifyProducts(50, type ? `product_type:${type}` : undefined);
  const addItem = useCartStore(state => state.addItem);
  const isLoading = useCartStore(state => state.isLoading);
  const { toggleItem, isInWishlist } = useWishlist();

  const handleAddToCart = async (product: typeof products[0]) => {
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
    <div className="min-h-screen bg-background">
      <Header />

      <section className="bg-gradient-to-r from-primary/10 to-secondary/10 py-12">
        <div className="container mx-auto px-4 text-center">
          <ScrollReveal>
            <h1 className="mb-2 text-4xl font-extrabold text-foreground">
              <span className="text-primary">{collectionTitle}</span> Collection
            </h1>
            <p className="text-muted-foreground">Browse our curated selection</p>
          </ScrollReveal>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        <nav className="mb-6 flex items-center gap-1 text-sm text-muted-foreground">
          <Link to="/" className="transition-colors hover:text-primary">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link to="/shop" className="transition-colors hover:text-primary">Shop</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-semibold text-foreground">{collectionTitle}</span>
        </nav>

        {loading && (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        )}

        {!loading && products.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <PawPrint className="mb-4 h-12 w-12 text-muted-foreground/40" />
            <p className="text-lg font-bold text-foreground">No products in this collection</p>
            <p className="text-sm text-muted-foreground">Check back soon or browse all products</p>
            <Link to="/shop" className="mt-4 rounded-full bg-primary px-6 py-2 text-sm font-bold text-primary-foreground">
              Browse All
            </Link>
          </div>
        )}

        {!loading && products.length > 0 && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
            {products.map((product, i) => {
              const price = parseFloat(product.node.priceRange.minVariantPrice.amount);
              const currency = product.node.priceRange.minVariantPrice.currencyCode;
              const image = product.node.images.edges[0]?.node;
              const wishlisted = isInWishlist(product.node.id);

              return (
                <motion.div
                  key={product.node.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.03 }}
                  className="group overflow-hidden rounded-2xl bg-card shadow-md transition-all hover:-translate-y-1 hover:shadow-xl"
                >
                  <Link to={`/product/${product.node.handle}`} className="block">
                    <div className="relative overflow-hidden">
                      {image ? (
                        <img src={image.url} alt={image.altText || product.node.title} className="h-48 w-full object-cover transition-transform group-hover:scale-110" loading="lazy" />
                      ) : (
                        <div className="flex h-48 items-center justify-center bg-muted">
                          <PawPrint className="h-12 w-12 text-muted-foreground/30" />
                        </div>
                      )}
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          toggleItem({ id: product.node.id, name: product.node.title, image: image?.url || '', price });
                        }}
                        className={`absolute right-3 top-3 rounded-full p-2 shadow-md transition-all hover:scale-110 ${
                          wishlisted ? 'bg-primary/90 text-primary-foreground' : 'bg-card/80 text-muted-foreground backdrop-blur-sm hover:text-primary'
                        }`}
                      >
                        <Heart className={`h-4 w-4 ${wishlisted ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                  </Link>
                  <div className="p-4">
                    <Link to={`/product/${product.node.handle}`}>
                      <h3 className="mb-1 text-sm font-bold text-foreground line-clamp-2 hover:text-primary transition-colors">{product.node.title}</h3>
                    </Link>
                    <div className="mb-3 flex items-baseline gap-2">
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
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Collection;
