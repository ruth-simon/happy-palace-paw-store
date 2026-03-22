import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductReviews from '@/components/ProductReviews';
import { ShoppingCart, Heart, Truck, Shield, RotateCcw, Minus, Plus, ChevronRight, Loader2, PawPrint } from 'lucide-react';
import { toast } from 'sonner';
import { useCartStore } from '@/stores/cartStore';
import { useWishlist } from '@/context/WishlistContext';
import { storefrontApiRequest, PRODUCT_BY_HANDLE_QUERY, ShopifyProduct } from '@/lib/shopify';

const ProductDetail = () => {
  const navigate = useNavigate();
  const { id: handle } = useParams<{ id: string }>();
  const [quantity, setQuantity] = useState(1);
  const [product, setProduct] = useState<ShopifyProduct['node'] | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [mainImage, setMainImage] = useState(0);

  const addItem = useCartStore(state => state.addItem);
  const cartLoading = useCartStore(state => state.isLoading);
  const { toggleItem, isInWishlist } = useWishlist();

  useEffect(() => {
    if (!handle) return;
    setLoading(true);
    storefrontApiRequest(PRODUCT_BY_HANDLE_QUERY, { handle })
      .then((data) => {
        const p = data?.data?.productByHandle;
        setProduct(p || null);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [handle]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex items-center justify-center py-32">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex flex-col items-center justify-center py-32 text-center">
          <PawPrint className="mb-4 h-12 w-12 text-muted-foreground/40" />
          <p className="text-lg font-bold text-foreground">Product not found</p>
          <button onClick={() => navigate('/shop')} className="mt-4 rounded-full bg-primary px-6 py-2 text-sm font-bold text-primary-foreground">
            Back to Shop
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  const selectedVariant = product.variants.edges[selectedVariantIdx]?.node;
  const price = selectedVariant ? parseFloat(selectedVariant.price.amount) : 0;
  const currency = selectedVariant?.price.currencyCode || 'USD';
  const images = product.images.edges;
  const productId = product.id;
  const wishlisted = isInWishlist(productId);

  const handleAddToCart = async () => {
    if (!selectedVariant) return;
    const shopifyProduct: ShopifyProduct = {
      node: product,
    };
    await addItem({
      product: shopifyProduct,
      variantId: selectedVariant.id,
      variantTitle: selectedVariant.title,
      price: selectedVariant.price,
      quantity,
      selectedOptions: selectedVariant.selectedOptions || [],
    });
    toast.success(`Added ${quantity}x ${product.title} to cart!`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="mb-6 flex items-center gap-1 text-sm text-muted-foreground">
          <button onClick={() => navigate('/')} className="transition-colors hover:text-primary">Home</button>
          <ChevronRight className="h-3.5 w-3.5" />
          <button onClick={() => navigate('/shop')} className="transition-colors hover:text-primary">Shop</button>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-semibold text-foreground">{product.title}</span>
        </nav>

        {/* Product main section */}
        <div className="grid gap-10 md:grid-cols-2">
          {/* Gallery */}
          <div>
            <div className="mb-4 overflow-hidden rounded-2xl bg-muted">
              {images[mainImage] ? (
                <img
                  src={images[mainImage].node.url}
                  alt={images[mainImage].node.altText || product.title}
                  className="h-[400px] w-full object-cover"
                />
              ) : (
                <div className="flex h-[400px] items-center justify-center">
                  <PawPrint className="h-16 w-16 text-muted-foreground/30" />
                </div>
              )}
            </div>
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setMainImage(i)}
                    className={`h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition-all ${mainImage === i ? 'border-primary' : 'border-transparent opacity-60 hover:opacity-100'}`}
                  >
                    <img src={img.node.url} alt={img.node.altText || ''} className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product info */}
          <div>
            {selectedVariant?.availableForSale && (
              <span className="mb-2 inline-block rounded-full bg-soft-green/20 px-3 py-1 text-xs font-bold text-soft-green">
                In Stock
              </span>
            )}

            <h1 className="mb-4 text-3xl font-extrabold text-foreground">{product.title}</h1>

            {/* Price */}
            <div className="mb-6 flex items-baseline gap-3">
              <span className="text-3xl font-extrabold text-primary">{currency} {price.toFixed(2)}</span>
            </div>

            {product.description && (
              <p className="mb-6 leading-relaxed text-muted-foreground">{product.description}</p>
            )}

            {/* Variant selector */}
            {product.variants.edges.length > 1 && (
              <div className="mb-6">
                <p className="mb-3 text-sm font-bold text-foreground">
                  {product.options[0]?.name || 'Variant'}
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.variants.edges.map((v, i) => (
                    <button
                      key={v.node.id}
                      onClick={() => setSelectedVariantIdx(i)}
                      disabled={!v.node.availableForSale}
                      className={`rounded-xl border-2 px-4 py-2 text-sm font-semibold transition-all ${
                        selectedVariantIdx === i
                          ? 'border-primary bg-primary/10 text-primary'
                          : v.node.availableForSale
                          ? 'border-border text-muted-foreground hover:border-primary/40'
                          : 'border-border text-muted-foreground/40 line-through cursor-not-allowed'
                      }`}
                    >
                      {v.node.title} — {v.node.price.currencyCode} {parseFloat(v.node.price.amount).toFixed(2)}
                    </button>
                  ))}
                </div>
              </div>
            )}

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
                disabled={cartLoading || !selectedVariant?.availableForSale}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-primary py-3.5 font-bold text-primary-foreground shadow-lg transition-transform hover:scale-[1.02] disabled:opacity-50"
              >
                {cartLoading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <ShoppingCart className="h-5 w-5" />
                )}
                Add to Cart — {currency} {(price * quantity).toFixed(2)}
              </button>
              <button
                onClick={() => {
                  toggleItem({
                    id: productId,
                    name: product.title,
                    image: images[0]?.node.url || '',
                    price,
                  });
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
                  <Icon className="mb-1 h-5 w-5 text-secondary" />
                  <p className="text-xs font-bold text-foreground">{label}</p>
                  <p className="text-xs text-muted-foreground">{sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <ProductReviews />
      </div>

      <Footer />
    </div>
  );
};

export default ProductDetail;
