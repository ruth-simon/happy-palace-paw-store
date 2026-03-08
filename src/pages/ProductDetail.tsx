import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useRecentlyViewed } from '@/context/RecentlyViewedContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductGallery from '@/components/ProductGallery';
import ProductReviews from '@/components/ProductReviews';
import { Star, ShoppingCart, Heart, Truck, Shield, RotateCcw, Minus, Plus, PawPrint, ChevronRight } from 'lucide-react';
import { toast } from 'sonner';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';

import productDogFood from '@/assets/product-dog-food.jpg';
import heroPets from '@/assets/hero-pets.jpg';
import productTreats from '@/assets/product-treats.jpg';
import productGrooming from '@/assets/product-grooming.jpg';

const productImages = [productDogFood, heroPets, productTreats, productGrooming];

const ProductDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { addViewed } = useRecentlyViewed();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('5 lb');

  useEffect(() => {
    if (id) addViewed(id);
  }, [id, addViewed]);
  const [selectedSize, setSelectedSize] = useState('5 lb');
  const [selectedTab, setSelectedTab] = useState<'description' | 'ingredients' | 'feeding'>('description');

  const sizes = [
    { label: '2 lb', price: 19.99 },
    { label: '5 lb', price: 34.99 },
    { label: '15 lb', price: 79.99 },
    { label: '30 lb', price: 139.99 },
  ];

  const currentPrice = sizes.find((s) => s.label === selectedSize)!;
  const originalPrice = (currentPrice.price * 1.3).toFixed(2);

  const { addItem } = useCart();
  const { toggleItem, isInWishlist } = useWishlist();
  const productId = `dog-kibble-${selectedSize}`;
  const wishlisted = isInWishlist(productId);

  const handleAddToCart = () => {
    addItem(
      { id: `dog-kibble-${selectedSize}`, name: 'Premium Organic Dog Kibble', image: productDogFood, price: currentPrice.price, size: selectedSize },
      quantity
    );
    toast.success(`Added ${quantity}x Premium Dog Kibble (${selectedSize}) to cart!`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="mb-6 flex items-center gap-1 text-sm text-muted-foreground">
          <button onClick={() => navigate('/')} className="transition-colors hover:text-primary">Home</button>
          <ChevronRight className="h-3.5 w-3.5" />
          <span>Dog Food</span>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-semibold text-foreground">Premium Dog Kibble</span>
        </nav>

        {/* Product main section */}
        <div className="grid gap-10 md:grid-cols-2">
          {/* Gallery */}
          <ProductGallery images={productImages} productName="Premium Dog Kibble" />

          {/* Product info */}
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="rounded-full bg-soft-green/20 px-3 py-1 text-xs font-bold text-soft-green">
                In Stock
              </span>
              <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                -30% OFF
              </span>
            </div>

            <h1 className="mb-2 text-3xl font-extrabold text-foreground">
              Premium Organic Dog Kibble
            </h1>

            <p className="mb-3 text-sm text-muted-foreground">
              By <span className="font-semibold text-teal">PawPalace Nutrition</span>
            </p>

            {/* Rating */}
            <div className="mb-4 flex items-center gap-2">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`h-4 w-4 ${i < 5 ? 'fill-soft-orange text-soft-orange' : 'text-border'}`} />
                ))}
              </div>
              <span className="text-sm font-semibold text-foreground">4.8</span>
              <span className="text-sm text-muted-foreground">(214 reviews)</span>
            </div>

            {/* Price */}
            <div className="mb-6 flex items-baseline gap-3">
              <span className="text-3xl font-extrabold text-primary">${currentPrice.price}</span>
              <span className="text-lg text-muted-foreground line-through">${originalPrice}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-bold text-primary">Save ${(Number(originalPrice) - currentPrice.price).toFixed(2)}</span>
            </div>

            <p className="mb-6 leading-relaxed text-muted-foreground">
              Premium organic kibble made with real chicken, sweet potatoes, and superfoods. Vet-approved formula designed to support healthy digestion, shiny coats, and strong joints. No artificial preservatives, colors, or flavors.
            </p>

            {/* Size selector */}
            <div className="mb-6">
              <p className="mb-3 text-sm font-bold text-foreground">Size</p>
              <div className="flex flex-wrap gap-2">
                {sizes.map((size) => (
                  <button
                    key={size.label}
                    onClick={() => setSelectedSize(size.label)}
                    className={`rounded-xl border-2 px-4 py-2 text-sm font-semibold transition-all ${
                      selectedSize === size.label
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-border text-muted-foreground hover:border-primary/40'
                    }`}
                  >
                    {size.label} — ${size.price}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-6">
              <p className="mb-3 text-sm font-bold text-foreground">Quantity</p>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="rounded-xl border border-border p-2 transition-colors hover:bg-muted"
                >
                  <Minus className="h-4 w-4 text-foreground" />
                </button>
                <span className="w-12 text-center text-lg font-bold text-foreground">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="rounded-xl border border-border p-2 transition-colors hover:bg-muted"
                >
                  <Plus className="h-4 w-4 text-foreground" />
                </button>
              </div>
            </div>

            {/* Action buttons */}
            <div className="mb-6 flex gap-3">
              <button
                onClick={handleAddToCart}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-primary py-3.5 font-bold text-primary-foreground shadow-lg transition-transform hover:scale-[1.02]"
              >
                <ShoppingCart className="h-5 w-5" />
                Add to Cart — ${(currentPrice.price * quantity).toFixed(2)}
              </button>
              <button
                onClick={() => {
                  toggleItem({ id: productId, name: 'Premium Organic Dog Kibble', image: productDogFood, price: currentPrice.price, originalPrice: Number(originalPrice) });
                  toast.success(wishlisted ? 'Removed from wishlist' : 'Added to wishlist!');
                }}
                className={`rounded-full border-2 p-3.5 transition-colors ${wishlisted ? 'border-primary bg-primary/10 text-primary' : 'border-border hover:border-primary hover:text-primary'}`}
              >
                <Heart className={`h-5 w-5 ${wishlisted ? 'fill-primary' : ''}`} />
              </button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: Truck, label: 'Free Shipping', sub: 'Over $50' },
                { icon: Shield, label: '100% Guarantee', sub: 'Money back' },
                { icon: RotateCcw, label: 'Easy Returns', sub: '30 day policy' },
              ].map(({ icon: Icon, label, sub }) => (
                <div key={label} className="flex flex-col items-center rounded-xl bg-muted p-3 text-center">
                  <Icon className="mb-1 h-5 w-5 text-teal" />
                  <p className="text-xs font-bold text-foreground">{label}</p>
                  <p className="text-xs text-muted-foreground">{sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs section */}
        <div className="mt-12 border-t border-border pt-8">
          <div className="mb-6 flex gap-2">
            {(['description', 'ingredients', 'feeding'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedTab(tab)}
                className={`rounded-full px-5 py-2 text-sm font-bold capitalize transition-all ${
                  selectedTab === tab
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:bg-primary/10'
                }`}
              >
                {tab === 'feeding' ? 'Feeding Guide' : tab}
              </button>
            ))}
          </div>

          {selectedTab === 'description' && (
            <div className="max-w-3xl space-y-4 text-muted-foreground leading-relaxed">
              <p>Our Premium Organic Dog Kibble is crafted with the highest quality ingredients to provide complete and balanced nutrition for adult dogs of all breeds and sizes.</p>
              <p>Made with real free-range chicken as the #1 ingredient, combined with wholesome sweet potatoes, blueberries, and spinach for a nutrient-rich meal your dog will love. Enhanced with omega-3 and omega-6 fatty acids for healthy skin and a shiny coat.</p>
              <p>Every batch is slow-cooked in small quantities to preserve nutrients and flavor. AAFCO certified, vet-recommended, and proudly made in the USA with no artificial preservatives, colors, or by-products.</p>
            </div>
          )}

          {selectedTab === 'ingredients' && (
            <div className="max-w-3xl space-y-3 text-muted-foreground leading-relaxed">
              <p className="font-semibold text-foreground">Active Ingredients:</p>
              <p>Deboned Chicken, Chicken Meal, Sweet Potatoes, Peas, Chickpeas, Chicken Fat (preserved with Mixed Tocopherols), Dried Egg, Ground Flaxseed, Natural Flavor, Salmon Oil, Blueberries, Cranberries, Spinach, Carrots, Kelp Meal.</p>
              <p className="font-semibold text-foreground">Supplements:</p>
              <p>Vitamin A, Vitamin D3, Vitamin E, Zinc Sulfate, Iron Proteinate, Copper Proteinate, Manganese Proteinate, Selenium Yeast, Dried Lactobacillus Acidophilus, Dried Bacillus Subtilis.</p>
              <p className="mt-4 rounded-xl bg-muted p-4 text-sm">
                <PawPrint className="mb-1 inline h-4 w-4 text-primary" /> <strong className="text-foreground">No artificial preservatives, colors, flavors, corn, wheat, or soy.</strong>
              </p>
            </div>
          )}

          {selectedTab === 'feeding' && (
            <div className="max-w-3xl">
              <p className="mb-4 text-muted-foreground">Recommended daily feeding amounts based on your dog's weight:</p>
              <div className="overflow-hidden rounded-xl border border-border">
                <table className="w-full text-sm">
                  <thead className="bg-muted">
                    <tr>
                      <th className="px-4 py-3 text-left font-bold text-foreground">Dog Weight</th>
                      <th className="px-4 py-3 text-left font-bold text-foreground">Daily Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {[
                      ['5–15 lbs', '½ – 1 cup'],
                      ['15–30 lbs', '1 – 1½ cups'],
                      ['30–50 lbs', '1½ – 2½ cups'],
                      ['50–80 lbs', '2½ – 3½ cups'],
                      ['80+ lbs', '3½ – 4½ cups'],
                    ].map(([weight, amount]) => (
                      <tr key={weight} className="hover:bg-muted/50">
                        <td className="px-4 py-3 text-muted-foreground">{weight}</td>
                        <td className="px-4 py-3 font-semibold text-foreground">{amount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                * Adjust amounts based on your dog's activity level and body condition. Always provide fresh water.
              </p>
            </div>
          )}
        </div>

        {/* Reviews */}
        <ProductReviews />
      </div>

      <Footer />
    </div>
  );
};

export default ProductDetail;
