import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScrollReveal from '@/components/ScrollReveal';
import { useShopifyProducts } from '@/hooks/useShopifyProducts';
import { useCartStore } from '@/stores/cartStore';
import { useWishlist } from '@/context/WishlistContext';
import { ShoppingCart, SlidersHorizontal, X, PawPrint, ChevronRight, Loader2, Heart } from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name';

const Shop = () => {
  const { products, loading } = useShopifyProducts(50);
  const addItem = useCartStore(state => state.addItem);
  const isLoading = useCartStore(state => state.isLoading);
  const { toggleItem, isInWishlist } = useWishlist();
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [showFilters, setShowFilters] = useState(false);

  const maxPrice = 500;

  const filtered = useMemo(() => {
    let result = products.filter((p) => {
      const price = parseFloat(p.node.priceRange.minVariantPrice.amount);
      return price >= priceRange[0] && price <= priceRange[1];
    });

    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => parseFloat(a.node.priceRange.minVariantPrice.amount) - parseFloat(b.node.priceRange.minVariantPrice.amount));
        break;
      case 'price-desc':
        result.sort((a, b) => parseFloat(b.node.priceRange.minVariantPrice.amount) - parseFloat(a.node.priceRange.minVariantPrice.amount));
        break;
      case 'name':
        result.sort((a, b) => a.node.title.localeCompare(b.node.title));
        break;
    }

    return result;
  }, [products, priceRange, sortBy]);

  const activeFilterCount = (priceRange[0] > 0 || priceRange[1] < maxPrice ? 1 : 0);

  const clearFilters = () => {
    setPriceRange([0, maxPrice]);
  };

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

      {/* Hero */}
      <section className="bg-gradient-to-r from-primary/10 to-secondary/10 py-12">
        <div className="container mx-auto px-4 text-center">
          <ScrollReveal>
            <h1 className="mb-2 text-4xl font-extrabold text-foreground">
              Shop All <span className="text-primary">Products</span>
            </h1>
            <p className="text-muted-foreground">Find everything your furry friend needs</p>
          </ScrollReveal>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="mb-6 flex items-center gap-1 text-sm text-muted-foreground">
          <Link to="/" className="transition-colors hover:text-primary">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-semibold text-foreground">Shop</span>
        </nav>

        <div className="flex gap-8">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden w-64 shrink-0 lg:block">
            <FilterPanel
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              maxPrice={maxPrice}
            />
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowFilters(true)}
                  className="flex items-center gap-2 rounded-xl border border-border px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-muted lg:hidden"
                >
                  <SlidersHorizontal className="h-4 w-4" />
                  Filters
                  {activeFilterCount > 0 && (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                      {activeFilterCount}
                    </span>
                  )}
                </button>
                <p className="text-sm text-muted-foreground">
                  <span className="font-bold text-foreground">{filtered.length}</span> products
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Sort by:</span>
                <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortOption)}>
                  <SelectTrigger className="w-[160px] rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="featured">Featured</SelectItem>
                    <SelectItem value="price-asc">Price: Low → High</SelectItem>
                    <SelectItem value="price-desc">Price: High → Low</SelectItem>
                    <SelectItem value="name">Name A–Z</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Active filters chips */}
            {activeFilterCount > 0 && (
              <div className="mb-4 flex flex-wrap items-center gap-2">
                {(priceRange[0] > 0 || priceRange[1] < maxPrice) && (
                  <span className="flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                    ${priceRange[0]} – ${priceRange[1]}
                    <button onClick={() => setPriceRange([0, maxPrice])}><X className="h-3 w-3" /></button>
                  </span>
                )}
                <button onClick={clearFilters} className="text-xs font-semibold text-muted-foreground hover:text-primary">
                  Clear all
                </button>
              </div>
            )}

            {/* Loading */}
            {loading && (
              <div className="flex items-center justify-center py-20">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            )}

            {/* Product Grid */}
            {!loading && (
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${sortBy}-${priceRange.join('-')}`}
                  className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                >
                  {filtered.map((product, i) => {
                    const price = parseFloat(product.node.priceRange.minVariantPrice.amount);
                    const currency = product.node.priceRange.minVariantPrice.currencyCode;
                    const image = product.node.images.edges[0]?.node;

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
                              <img
                                src={image.url}
                                alt={image.altText || product.node.title}
                                className="h-48 w-full object-cover transition-transform group-hover:scale-110"
                                loading="lazy"
                              />
                            ) : (
                              <div className="flex h-48 items-center justify-center bg-muted">
                                <PawPrint className="h-12 w-12 text-muted-foreground/30" />
                              </div>
                            )}
                            <button
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                toggleItem({
                                  id: product.node.id,
                                  name: product.node.title,
                                  image: image?.url || '',
                                  price,
                                });
                              }}
                              className={`absolute right-3 top-3 rounded-full p-2 shadow-md transition-all hover:scale-110 ${
                                isInWishlist(product.node.id)
                                  ? 'bg-primary/90 text-primary-foreground'
                                  : 'bg-card/80 text-muted-foreground backdrop-blur-sm hover:text-primary'
                              }`}
                              aria-label="Toggle wishlist"
                            >
                              <Heart className={`h-4 w-4 ${isInWishlist(product.node.id) ? 'fill-current' : ''}`} />
                            </button>
                          </div>
                        </Link>
                        <div className="p-4">
                          <Link to={`/product/${product.node.handle}`}>
                            <h3 className="mb-1 text-sm font-bold text-foreground line-clamp-2 hover:text-primary transition-colors">
                              {product.node.title}
                            </h3>
                          </Link>
                          <div className="mb-3 flex items-baseline gap-2">
                            <span className="text-lg font-extrabold text-primary">
                              {currency} {price.toFixed(2)}
                            </span>
                          </div>
                          <button
                            onClick={() => handleAddToCart(product)}
                            disabled={isLoading}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-2 text-sm font-bold text-primary-foreground transition-transform hover:scale-[1.02] disabled:opacity-50"
                          >
                            {isLoading ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <ShoppingCart className="h-4 w-4" />
                            )}
                            Add to Cart
                          </button>
                        </div>
                      </motion.div>
                    );
                  })}
                </motion.div>
              </AnimatePresence>
            )}

            {!loading && filtered.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <PawPrint className="mb-4 h-12 w-12 text-muted-foreground/40" />
                <p className="text-lg font-bold text-foreground">No products found</p>
                <p className="text-sm text-muted-foreground">Try adjusting your filters or add products to your store</p>
                {activeFilterCount > 0 && (
                  <button onClick={clearFilters} className="mt-4 rounded-full bg-primary px-6 py-2 text-sm font-bold text-primary-foreground">
                    Clear Filters
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {showFilters && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-foreground/40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowFilters(false)}
            />
            <motion.div
              className="fixed inset-y-0 left-0 z-50 w-80 overflow-y-auto bg-card p-6 shadow-xl"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            >
              <div className="mb-6 flex items-center justify-between">
                <h3 className="text-lg font-extrabold text-foreground">Filters</h3>
                <button onClick={() => setShowFilters(false)}>
                  <X className="h-5 w-5 text-muted-foreground" />
                </button>
              </div>
              <FilterPanel
                priceRange={priceRange}
                setPriceRange={setPriceRange}
                maxPrice={maxPrice}
              />
              <button
                onClick={() => setShowFilters(false)}
                className="mt-6 w-full rounded-xl bg-primary py-3 text-sm font-bold text-primary-foreground"
              >
                Show {filtered.length} Results
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

interface FilterPanelProps {
  priceRange: number[];
  setPriceRange: (r: number[]) => void;
  maxPrice: number;
}

const FilterPanel = ({ priceRange, setPriceRange, maxPrice }: FilterPanelProps) => (
  <div className="space-y-6">
    {/* Price Range */}
    <div>
      <h4 className="mb-3 text-sm font-extrabold text-foreground">Price Range</h4>
      <Slider
        value={priceRange}
        onValueChange={setPriceRange}
        max={maxPrice}
        min={0}
        step={1}
        className="mb-3"
      />
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span className="font-semibold">${priceRange[0]}</span>
        <span className="font-semibold">${priceRange[1]}</span>
      </div>
    </div>
  </div>
);

export default Shop;
