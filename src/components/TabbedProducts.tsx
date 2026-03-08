import { useState } from 'react';
import productDogFood from '@/assets/product-dog-food.jpg';
import productCatFood from '@/assets/product-cat-food.jpg';
import productToy from '@/assets/product-toy.jpg';
import productTreats from '@/assets/product-treats.jpg';
import productGrooming from '@/assets/product-grooming.jpg';
import { ShoppingCart, PawPrint, Heart } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { QuickViewModal, QuickViewButton } from './QuickView';

const allProducts = {
  'Cat Food': [
    { name: 'Salmon Delight', image: productCatFood, price: 29.99 },
    { name: 'Tuna Supreme', image: productCatFood, price: 32.99 },
    { name: 'Chicken Feast', image: productCatFood, price: 27.99 },
    { name: 'Indoor Formula', image: productCatFood, price: 34.99 },
    { name: 'Kitten Growth', image: productCatFood, price: 28.99 },
    { name: 'Grain-Free Mix', image: productCatFood, price: 36.99 },
    { name: 'Senior Blend', image: productCatFood, price: 31.99 },
    { name: 'Organic Choice', image: productCatFood, price: 39.99 },
  ],
  'Dog Food': [
    { name: 'Beef & Rice', image: productDogFood, price: 44.99 },
    { name: 'Lamb & Veggie', image: productDogFood, price: 47.99 },
    { name: 'Chicken Pro', image: productDogFood, price: 42.99 },
    { name: 'Puppy Formula', image: productDogFood, price: 39.99 },
    { name: 'Weight Control', image: productDogFood, price: 49.99 },
    { name: 'Active Plus', image: productDogFood, price: 52.99 },
    { name: 'Senior Care', image: productDogFood, price: 46.99 },
    { name: 'Grain Free', image: productDogFood, price: 54.99 },
  ],
  'Bird Food': [
    { name: 'Seed Mix Pro', image: productToy, price: 14.99 },
    { name: 'Pellet Blend', image: productTreats, price: 18.99 },
    { name: 'Tropical Mix', image: productToy, price: 16.99 },
    { name: 'Vitamin Seeds', image: productTreats, price: 19.99 },
    { name: 'Canary Special', image: productToy, price: 12.99 },
    { name: 'Parrot Delight', image: productGrooming, price: 21.99 },
    { name: 'Finch Formula', image: productTreats, price: 15.99 },
    { name: 'Organic Seeds', image: productToy, price: 17.99 },
  ],
};

type TabKey = keyof typeof allProducts;

interface QuickViewItem {
  id: string;
  name: string;
  image: string;
  price: number;
  category: string;
}

const TabbedProducts = () => {
  const [activeTab, setActiveTab] = useState<TabKey>('Cat Food');
  const { addItem } = useCart();
  const { toggleItem, isInWishlist } = useWishlist();
  const [quickView, setQuickView] = useState<QuickViewItem | null>(null);

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="paw-divider mb-10">
            <PawPrint className="h-6 w-6 text-primary" />
          </div>
          <h2 className="mb-8 text-center text-3xl font-extrabold text-foreground">
            Browse by <span className="text-primary">Pet Type</span>
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="mb-8 flex justify-center gap-2">
            {(Object.keys(allProducts) as TabKey[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-full px-6 py-2 text-sm font-bold transition-all ${
                  activeTab === tab
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'bg-muted text-muted-foreground hover:bg-primary/10'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </ScrollReveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            className="grid grid-cols-2 gap-4 md:grid-cols-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {allProducts[activeTab].map((product, i) => {
              const productId = `${activeTab}-${i}`;
              return (
                <motion.div
                  key={`${product.name}-${i}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className="group overflow-hidden rounded-2xl bg-card shadow-md transition-all hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative overflow-hidden">
                    <img src={product.image} alt={product.name} className="h-44 w-full object-cover transition-transform group-hover:scale-110" />
                    <button
                      onClick={() => toggleItem({ id: productId, name: product.name, image: product.image, price: product.price })}
                      className="absolute right-3 top-3 rounded-full bg-card/80 p-2 shadow-md transition-transform hover:scale-110"
                      aria-label="Toggle wishlist"
                    >
                      <Heart className={`h-4 w-4 ${isInWishlist(productId) ? 'fill-primary text-primary' : 'text-muted-foreground'}`} />
                    </button>
                    <QuickViewButton onClick={() => setQuickView({ id: productId, name: product.name, image: product.image, price: product.price, category: activeTab })} />
                    <button
                      onClick={() => addItem({ id: productId, name: product.name, image: product.image, price: product.price })}
                      className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-2 bg-primary/90 py-2 text-sm font-bold text-primary-foreground opacity-0 transition-opacity group-hover:opacity-100"
                    >
                      <ShoppingCart className="h-4 w-4" />
                      Add to Cart
                    </button>
                  </div>
                  <div className="p-4">
                    <h3 className="mb-1 text-sm font-bold text-foreground">{product.name}</h3>
                    <p className="text-lg font-extrabold text-primary">${product.price}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      <QuickViewModal
        product={quickView}
        open={!!quickView}
        onOpenChange={(open) => { if (!open) setQuickView(null); }}
      />
    </section>
  );
};

export default TabbedProducts;