import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScrollReveal from '@/components/ScrollReveal';
import { products, categories } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { ShoppingCart, Star, SlidersHorizontal, X, PawPrint, ChevronRight } from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { motion, AnimatePresence } from 'framer-motion';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'name';

const Shop = () => {
  const { addItem } = useCart();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState([0, 80]);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [showFilters, setShowFilters] = useState(false);
  const [onlyOnSale, setOnlyOnSale] = useState(false);

  const maxPrice = 80;

  const filtered = useMemo(() => {
    let result = products.filter((p) => {
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
      if (p.price < priceRange[0] || p.price > priceRange[1]) return false;
      if (onlyOnSale && !p.badge) return false;
      return true;
    });

    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    return result;
  }, [selectedCategory, priceRange, sortBy, onlyOnSale]);

  const activeFilterCount = (selectedCategory !== 'All' ? 1 : 0) + (onlyOnSale ? 1 : 0) + (priceRange[0] > 0 || priceRange[1] < maxPrice ? 1 : 0);

  const clearFilters = () => {
    setSelectedCategory('All');
    setPriceRange([0, maxPrice]);
    setOnlyOnSale(false);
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
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              maxPrice={maxPrice}
              onlyOnSale={onlyOnSale}
              setOnlyOnSale={setOnlyOnSale}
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
                    <SelectItem value="rating">Top Rated</SelectItem>
                    <SelectItem value="name">Name A–Z</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Active filters chips */}
            {activeFilterCount > 0 && (
              <div className="mb-4 flex flex-wrap items-center gap-2">
                {selectedCategory !== 'All' && (
                  <span className="flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                    {selectedCategory}
                    <button onClick={() => setSelectedCategory('All')}><X className="h-3 w-3" /></button>
                  </span>
                )}
                {(priceRange[0] > 0 || priceRange[1] < maxPrice) && (
                  <span className="flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                    ${priceRange[0]} – ${priceRange[1]}
                    <button onClick={() => setPriceRange([0, maxPrice])}><X className="h-3 w-3" /></button>
                  </span>
                )}
                {onlyOnSale && (
                  <span className="flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                    On Sale
                    <button onClick={() => setOnlyOnSale(false)}><X className="h-3 w-3" /></button>
                  </span>
                )}
                <button onClick={clearFilters} className="text-xs font-semibold text-muted-foreground hover:text-primary">
                  Clear all
                </button>
              </div>
            )}

            {/* Product Grid */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${selectedCategory}-${sortBy}-${priceRange.join('-')}-${onlyOnSale}`}
                className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
              >
                {filtered.map((product, i) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.03 }}
                    className="group overflow-hidden rounded-2xl bg-card shadow-md transition-all hover:-translate-y-1 hover:shadow-xl"
                  >
                    <Link to={`/product/${product.id}`} className="block">
                      <div className="relative overflow-hidden">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-48 w-full object-cover transition-transform group-hover:scale-110"
                          loading="lazy"
                        />
                        {product.badge && (
                          <span className="absolute left-2 top-2 rounded-full bg-primary px-2.5 py-0.5 text-xs font-bold text-primary-foreground">
                            {product.badge}
                          </span>
                        )}
                      </div>
                    </Link>
                    <div className="p-4">
                      <Link to={`/product/${product.id}`}>
                        <h3 className="mb-1 text-sm font-bold text-foreground line-clamp-2 hover:text-primary transition-colors">
                          {product.name}
                        </h3>
                      </Link>
                      <div className="mb-2 flex items-center gap-1">
                        <Star className="h-3.5 w-3.5 fill-soft-orange text-soft-orange" />
                        <span className="text-xs font-semibold text-foreground">{product.rating}</span>
                        <span className="text-xs text-muted-foreground">({product.reviewCount})</span>
                      </div>
                      <div className="mb-3 flex items-baseline gap-2">
                        <span className="text-lg font-extrabold text-primary">${product.price}</span>
                        <span className="text-xs text-muted-foreground line-through">${product.originalPrice}</span>
                      </div>
                      <button
                        onClick={() => addItem({ id: product.id, name: product.name, image: product.image, price: product.price })}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-2 text-sm font-bold text-primary-foreground transition-transform hover:scale-[1.02]"
                      >
                        <ShoppingCart className="h-4 w-4" />
                        Add to Cart
                      </button>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>

            {filtered.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <PawPrint className="mb-4 h-12 w-12 text-muted-foreground/40" />
                <p className="text-lg font-bold text-foreground">No products found</p>
                <p className="text-sm text-muted-foreground">Try adjusting your filters</p>
                <button onClick={clearFilters} className="mt-4 rounded-full bg-primary px-6 py-2 text-sm font-bold text-primary-foreground">
                  Clear Filters
                </button>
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
                selectedCategory={selectedCategory}
                setSelectedCategory={(c) => { setSelectedCategory(c); }}
                priceRange={priceRange}
                setPriceRange={setPriceRange}
                maxPrice={maxPrice}
                onlyOnSale={onlyOnSale}
                setOnlyOnSale={setOnlyOnSale}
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
  selectedCategory: string;
  setSelectedCategory: (c: string) => void;
  priceRange: number[];
  setPriceRange: (r: number[]) => void;
  maxPrice: number;
  onlyOnSale: boolean;
  setOnlyOnSale: (v: boolean) => void;
}

const FilterPanel = ({ selectedCategory, setSelectedCategory, priceRange, setPriceRange, maxPrice, onlyOnSale, setOnlyOnSale }: FilterPanelProps) => (
  <div className="space-y-6">
    {/* Category */}
    <div>
      <h4 className="mb-3 text-sm font-extrabold text-foreground">Category</h4>
      <div className="space-y-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`block w-full rounded-lg px-3 py-2 text-left text-sm font-semibold transition-colors ${
              selectedCategory === cat
                ? 'bg-primary/10 text-primary'
                : 'text-muted-foreground hover:bg-muted'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>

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

    {/* On Sale */}
    <div className="flex items-center gap-2">
      <Checkbox
        id="on-sale"
        checked={onlyOnSale}
        onCheckedChange={(v) => setOnlyOnSale(v === true)}
      />
      <label htmlFor="on-sale" className="text-sm font-semibold text-foreground cursor-pointer">
        On Sale Only
      </label>
    </div>
  </div>
);

export default Shop;
