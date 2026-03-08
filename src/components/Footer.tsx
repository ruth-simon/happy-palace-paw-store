import { PawPrint, Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin, CreditCard } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      {/* Newsletter */}
      <div className="border-b border-background/10">
        <div className="container mx-auto flex flex-col items-center gap-6 px-4 py-10 md:flex-row md:justify-between">
          <div>
            <h3 className="text-xl font-extrabold">Join Our Newsletter</h3>
            <p className="text-sm text-background/70">Get exclusive deals and pet care tips straight to your inbox!</p>
          </div>
          <div className="flex w-full max-w-md">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 rounded-l-full bg-background/10 px-5 py-3 text-sm text-background placeholder:text-background/40 focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button className="rounded-r-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="container mx-auto grid gap-8 px-4 py-12 md:grid-cols-4">
        {/* Brand */}
        <div>
          <div className="mb-4 flex items-center gap-2">
            <PawPrint className="h-7 w-7 text-primary" />
            <span className="text-xl font-extrabold">PawPalace</span>
          </div>
          <p className="mb-4 text-sm text-background/60">
            Your one-stop shop for premium pet supplies. Keeping tails wagging since 2020.
          </p>
          <div className="flex gap-3">
            {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-background/10 transition-colors hover:bg-primary"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Customer Service */}
        <div>
          <h4 className="mb-4 font-bold">Customer Service</h4>
          <ul className="space-y-2 text-sm text-background/60">
            {['Help Center', 'Shipping Info', 'Returns', 'Order Tracking', 'FAQ'].map((item) => (
              <li key={item}>
                <a href="#" className="transition-colors hover:text-primary">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* My Account */}
        <div>
          <h4 className="mb-4 font-bold">My Account</h4>
          <ul className="space-y-2 text-sm text-background/60">
            {['My Orders', 'Wishlist', 'Rewards', 'Settings', 'Sign In'].map((item) => (
              <li key={item}>
                <a href="#" className="transition-colors hover:text-primary">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="mb-4 font-bold">Contact Info</h4>
          <ul className="space-y-3 text-sm text-background/60">
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-primary" />
              +1 (555) 123-4567
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-primary" />
              hello@pawpalace.com
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="h-4 w-4 flex-shrink-0 text-primary" />
              123 Pet Street, Furville, CA 90210
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-background/10">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-6 md:flex-row">
          <p className="text-xs text-background/40">
            © 2026 PawPalace. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-background/40">
            <CreditCard className="h-8 w-8" />
            <span className="text-xs">Visa • Mastercard • PayPal • Apple Pay</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
