import { useState } from 'react';
import productDogFood from '@/assets/product-dog-food.jpg';
import productCatFood from '@/assets/product-cat-food.jpg';
import productToy from '@/assets/product-toy.jpg';
import productTreats from '@/assets/product-treats.jpg';
import productGrooming from '@/assets/product-grooming.jpg';
import { PawPrint, ShoppingCart, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import ScrollReveal from './ScrollReveal';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { QuickViewModal, QuickViewButton } from './QuickView';

const products = [
  { id: 'featured-0', name: 'Premium Dog Kibble', image: productDogFood, price: 49.99, sale: 34.99, discount: 30, category: 'Dog Food' },
  { id: 'featured-1', name: 'Gourmet Cat Food', image: productCatFood, price: 39.99, sale: 29.99, discount: 25, category: 'Cat Food' },
  { id: 'featured-2', name: 'Interactive Toy Set', image: productToy, price: 24.99, sale: 18.99, discount: 24, category: 'Toys' },
  { id: 'featured-3', name: 'Organic Dog Treats', image: productTreats, price: 19.99, sale: 14.99, discount: 25, category: 'Treats' },
  { id: 'featured-4', name: 'Grooming Essentials', image: productGrooming, price: 34.99, sale: 27.99, discount: 20, category: 'Grooming' },
];

const FeaturedProducts = () => {
  const { addItem } = useCart();
  const { toggleItem, isInWishlist } = useWishlist();
  const [quickView, setQuickView] = useState<typeof products[0] | null>(null);

  return (
    <section id="products" className="py-16">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="paw-divider mb-10">
            <PawPrint className="h-6 w-6 text-teal" />
          </div>
          <h2 className="mb-2 text-center text-3xl font-extrabold text-foreground">
            Today's <span className="text-teal">Fresh Products</span>
          </h2>
          <p className="mb-10 text-center text-muted-foreground">
            Hand-picked healthy options for your beloved pets
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {products.map((product, i) => (
            <ScrollReveal key={product.name} delay={i * 0.08}>
              <Link
                to="/product/1"
                className="group block overflow-hidden rounded-2xl bg-card shadow-md transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative overflow-hidden">
                  <img src={product.image} alt={product.name} className="h-48 w-full object-cover transition-transform group-hover:scale-110" />
                  <span className="absolute left-3 top-3 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">
                    -{product.discount}%
                  </span>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      toggleItem({ id: product.id, name: product.name, image: product.image, price: product.sale, originalPrice: product.price });
                    }}
                    className="absolute right-3 top-3 rounded-full bg-card/80 p-2 shadow-md transition-transform hover:scale-110"
                    aria-label="Toggle wishlist"
                  >
                    <Heart className={`h-4 w-4 ${isInWishlist(product.id) ? 'fill-primary text-primary' : 'text-muted-foreground'}`} />
                  </button>
                  <QuickViewButton onClick={(e) => { e.preventDefault(); setQuickView(product); }} />
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      addItem({ id: product.id, name: product.name, image: product.image, price: product.sale });
                    }}
                    className="absolute bottom-3 right-3 rounded-full bg-teal p-2 text-primary-foreground opacity-0 shadow-md transition-opacity group-hover:opacity-100"
                  >
                    <ShoppingCart className="h-4 w-4" />
                  </button>
                </div>
                <div className="p-4">
                  <h3 className="mb-2 text-sm font-bold text-foreground">{product.name}</h3>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-extrabold text-primary">${product.sale}</span>
                    <span className="text-sm text-muted-foreground line-through">${product.price}</span>
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <QuickViewModal
        product={quickView ? { id: quickView.id, name: quickView.name, image: quickView.image, price: quickView.sale, originalPrice: quickView.price, category: quickView.category } : null}
        open={!!quickView}
        onOpenChange={(open) => { if (!open) setQuickView(null); }}
      />
    </section>
  );
};

export default FeaturedProducts;