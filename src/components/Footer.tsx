import { useState } from 'react';
import { PawPrint, Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin, CreditCard, Send, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      setError('Please enter your email.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed) || trimmed.length > 255) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 4000);
  };

  const socials = [
    { Icon: Facebook, label: 'Facebook' },
    { Icon: Instagram, label: 'Instagram' },
    { Icon: Twitter, label: 'Twitter' },
    { Icon: Youtube, label: 'YouTube' },
  ];

  const serviceLinks = [
    { label: 'Help Center', to: '#' },
    { label: 'Shipping Info', to: '#' },
    { label: 'Returns', to: '#' },
    { label: 'Order Tracking', to: '#' },
    { label: 'FAQ', to: '#' },
  ];

  const accountLinks = [
    { label: 'My Orders', to: '#' },
    { label: 'Wishlist', to: '/wishlist' },
    { label: 'Rewards', to: '#' },
    { label: 'Settings', to: '#' },
    { label: 'Sign In', to: '#' },
  ];

  return (
    <footer className="bg-foreground text-background">
      {/* Newsletter */}
      <div className="border-b border-background/10">
        <div className="container mx-auto flex flex-col items-center gap-6 px-4 py-10 md:flex-row md:justify-between">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-extrabold">Join Our Newsletter</h3>
            <p className="text-sm text-background/70">Get exclusive deals and pet care tips straight to your inbox!</p>
          </div>
          <form onSubmit={handleSubscribe} className="w-full max-w-md" noValidate>
            <div className="flex">
              <input
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError(''); }}
                placeholder="Your email address"
                maxLength={255}
                className={cn(
                  'flex-1 rounded-l-full bg-background/10 px-5 py-3 text-sm text-background placeholder:text-background/40 focus:outline-none focus:ring-2 focus:ring-primary',
                  error && 'ring-2 ring-destructive'
                )}
              />
              <button
                type="submit"
                className="flex items-center gap-2 rounded-r-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                {subscribed ? <CheckCircle className="h-4 w-4" /> : <Send className="h-4 w-4" />}
                {subscribed ? 'Subscribed!' : 'Subscribe'}
              </button>
            </div>
            {error && <p className="mt-2 text-xs text-destructive">{error}</p>}
          </form>
        </div>
      </div>

      {/* Main footer */}
      <div className="container mx-auto grid gap-8 px-4 py-12 sm:grid-cols-2 md:grid-cols-4">
        {/* Brand */}
        <div>
          <Link to="/" className="mb-4 inline-flex items-center gap-2">
            <PawPrint className="h-7 w-7 text-primary" />
            <span className="text-xl font-extrabold">PawPalace</span>
          </Link>
          <p className="mb-4 text-sm text-background/60">
            Your one-stop shop for premium pet supplies. Keeping tails wagging since 2020.
          </p>
          <div className="flex gap-3">
            {socials.map(({ Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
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
            {serviceLinks.map((item) => (
              <li key={item.label}>
                <Link to={item.to} className="transition-colors hover:text-primary">{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* My Account */}
        <div>
          <h4 className="mb-4 font-bold">My Account</h4>
          <ul className="space-y-2 text-sm text-background/60">
            {accountLinks.map((item) => (
              <li key={item.label}>
                <Link to={item.to} className="transition-colors hover:text-primary">{item.label}</Link>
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