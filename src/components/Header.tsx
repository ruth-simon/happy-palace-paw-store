import { useState, useEffect } from 'react';
import { Search, User, ShoppingCart, Heart, PawPrint, Menu } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useCartStore } from '@/stores/cartStore';
import { useWishlist } from '@/context/WishlistContext';
import SearchBar from '@/components/SearchBar';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Products', to: '/shop' },
  { label: 'Collections', to: '/collections/all' },
  { label: 'Wishlist', to: '/wishlist' },
];

const Header = () => {
  const totalItems = useCartStore(state => state.items.reduce((sum, i) => sum + i.quantity, 0));
  const setIsOpen = useCartStore(state => state.setIsOpen);
  const { totalItems: wishlistCount } = useWishlist();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isActive = (to: string) => to === '/' ? location.pathname === '/' : location.pathname.startsWith(to.split('#')[0]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Announcement Bar */}
      <div
        className={cn(
          'overflow-hidden bg-primary text-center text-sm font-semibold text-primary-foreground transition-all duration-300',
          scrolled ? 'max-h-0 py-0' : 'max-h-12 py-2'
        )}
      >
        🎉 Use code <span className="font-bold underline">PAWLOVE25</span> for 25% off your first order! Free shipping on orders $50+
      </div>

      {/* Main Nav */}
      <nav
        className={cn(
          'relative bg-card transition-all duration-300',
          scrolled ? 'shadow-md' : 'shadow-sm'
        )}
      >
        <div
          className={cn(
            'container mx-auto flex items-center justify-between px-4 transition-all duration-300',
            scrolled ? 'py-2' : 'py-4'
          )}
        >
          {/* Mobile menu trigger */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button className="rounded-full p-2 transition-colors hover:bg-muted md:hidden" aria-label="Menu">
                <Menu className="h-5 w-5 text-foreground" />
              </button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2">
                  <PawPrint className="h-6 w-6 text-primary" />
                  <span className="text-xl font-extrabold text-foreground">
                    Paw<span className="text-primary">Palace</span>
                  </span>
                </SheetTitle>
              </SheetHeader>
              <nav className="mt-6 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-4 py-3 text-base font-semibold text-foreground transition-colors hover:bg-muted hover:text-primary"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-8 flex flex-col gap-1 border-t border-border pt-6">
                <Link
                  to="/wishlist"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                >
                  <Heart className="h-5 w-5" /> Wishlist {wishlistCount > 0 && `(${wishlistCount})`}
                </Link>
                <button onClick={() => { setMobileOpen(false); setIsOpen(true); }} className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted">
                  <ShoppingCart className="h-5 w-5" /> Cart {totalItems > 0 && `(${totalItems})`}
                </button>
              </div>
            </SheetContent>
          </Sheet>

          <Link to="/" className="flex items-center gap-2">
            <PawPrint
              className={cn(
                'text-primary transition-all duration-300',
                scrolled ? 'h-6 w-6' : 'h-8 w-8'
              )}
            />
            <span
              className={cn(
                'font-extrabold text-foreground transition-all duration-300',
                scrolled ? 'text-xl' : 'text-2xl'
              )}
            >
              Paw<span className="text-primary">Palace</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.to}
                  className={cn(
                    'relative pb-1 text-sm font-semibold transition-colors hover:text-primary',
                    'after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-primary after:transition-all after:duration-300',
                    isActive(link.to)
                      ? 'text-primary after:w-full'
                      : 'text-foreground after:w-0 hover:after:w-full'
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <button onClick={() => setSearchOpen(true)} className="rounded-full p-2 transition-colors hover:bg-muted" aria-label="Search">
              <Search className="h-5 w-5 text-foreground" />
            </button>
            <Link to="/wishlist" className="relative hidden rounded-full p-2 transition-colors hover:bg-muted md:block" aria-label="Wishlist">
              <Heart className="h-5 w-5 text-foreground" />
              {wishlistCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <button className="hidden rounded-full p-2 transition-colors hover:bg-muted md:block" aria-label="Account">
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
