import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useWishlist } from '@/context/WishlistContext';
import { useCart } from '@/context/CartContext';
import { Heart, ShoppingCart, Trash2, PawPrint } from 'lucide-react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';

const Wishlist = () => {
  const { items, removeItem } = useWishlist();
  const { addItem: addToCart } = useCart();

  const handleAddToCart = (item: typeof items[0]) => {
    addToCart({ id: item.id, name: item.name, image: item.image, price: item.price });
    toast.success(`${item.name} added to cart!`);
  };

  const handleRemove = (item: typeof items[0]) => {
    removeItem(item.id);
    toast.info(`${item.name} removed from wishlist`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-12">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <Heart className="h-8 w-8 text-primary" />
          </div>
          <h1 className="mb-2 text-3xl font-extrabold text-foreground">
            My <span className="text-primary">Wishlist</span>
          </h1>
          <p className="text-muted-foreground">
            {items.length === 0 ? "Your wishlist is empty" : `${items.length} item${items.length > 1 ? 's' : ''} saved`}
          </p>
        </div>

        {items.length === 0 ? (
          <div className="mx-auto max-w-md py-16 text-center">
            <PawPrint className="mx-auto mb-4 h-16 w-16 text-muted-foreground/30" />
            <p className="mb-6 text-lg text-muted-foreground">
              You haven't added any favorites yet. Browse our products and tap the heart icon to save items!
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3 font-bold text-primary-foreground transition-transform hover:scale-105"
            >
              <ShoppingCart className="h-5 w-5" />
              Browse Products
            </Link>
          </div>
        ) : (
          <AnimatePresence>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {items.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="group overflow-hidden rounded-2xl bg-card shadow-md transition-all hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative overflow-hidden">
                    <img src={item.image} alt={item.name} className="h-48 w-full object-cover transition-transform group-hover:scale-110" />
                    <button
                      onClick={() => handleRemove(item)}
                      className="absolute right-3 top-3 rounded-full bg-destructive/90 p-2 text-destructive-foreground shadow-md transition-transform hover:scale-110"
                      aria-label="Remove from wishlist"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="p-4">
                    <h3 className="mb-2 text-sm font-bold text-foreground">{item.name}</h3>
                    <div className="mb-3 flex items-center gap-2">
                      <span className="text-lg font-extrabold text-primary">${item.price}</span>
                      {item.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">${item.originalPrice}</span>
                      )}
                    </div>
                    <button
                      onClick={() => handleAddToCart(item)}
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-primary py-2 text-sm font-bold text-primary-foreground transition-transform hover:scale-[1.02]"
                    >
                      <ShoppingCart className="h-4 w-4" />
                      Add to Cart
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </AnimatePresence>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Wishlist;
