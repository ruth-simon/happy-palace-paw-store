import { useState } from 'react';
import { Search, User, ShoppingCart, Heart, PawPrint } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import SearchBar from '@/components/SearchBar';

const Header = () => {
  const { totalItems, setIsOpen } = useCart();
  const { totalItems: wishlistCount } = useWishlist();
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="w-full">
      {/* Announcement Bar */}
      <div className="bg-primary py-2 text-center text-sm font-semibold text-primary-foreground">
        🎉 Use code <span className="font-bold underline">PAWLOVE25</span> for 25% off your first order! Free shipping on orders $50+
      </div>

      {/* Main Nav */}
      <nav className="relative bg-card shadow-sm">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <a href="/" className="flex items-center gap-2">
            <PawPrint className="h-8 w-8 text-primary" />
            <span className="text-2xl font-extrabold text-foreground">
              Paw<span className="text-primary">Palace</span>
            </span>
          </a>

          <ul className="hidden items-center gap-8 md:flex">
            <li><a href="/" className="text-sm font-semibold text-foreground transition-colors hover:text-primary">Home</a></li>
            <li><a href="/shop" className="text-sm font-semibold text-foreground transition-colors hover:text-primary">Products</a></li>
            <li><a href="#" className="text-sm font-semibold text-foreground transition-colors hover:text-primary">Collections</a></li>
            <li><a href="#" className="text-sm font-semibold text-foreground transition-colors hover:text-primary">Blog</a></li>
          </ul>

          <div className="flex items-center gap-4">
            <button onClick={() => setSearchOpen(true)} className="rounded-full p-2 transition-colors hover:bg-muted" aria-label="Search">
              <Search className="h-5 w-5 text-foreground" />
            </button>
            <a href="/wishlist" className="relative rounded-full p-2 transition-colors hover:bg-muted" aria-label="Wishlist">
              <Heart className="h-5 w-5 text-foreground" />
              {wishlistCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  {wishlistCount}
                </span>
              )}
            </a>
            <button className="rounded-full p-2 transition-colors hover:bg-muted" aria-label="Account">
              <User className="h-5 w-5 text-foreground" />
            </button>
            <button
              onClick={() => setIsOpen(true)}
              className="relative rounded-full p-2 transition-colors hover:bg-muted"
              aria-label="Cart"
            >
              <ShoppingCart className="h-5 w-5 text-foreground" />
              {totalItems > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
        <SearchBar isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      </nav>
    </header>
  );
};

export default Header;
