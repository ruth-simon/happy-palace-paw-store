const promos = [
  {
    title: 'Fresh Dog Food',
    subtitle: 'Up to 30% off premium kibble',
    bg: 'bg-soft-green',
    emoji: '🐕',
  },
  {
    title: 'Cat Essentials',
    subtitle: 'New arrivals just landed',
    bg: 'bg-soft-orange',
    emoji: '🐱',
  },
  {
    title: 'Pet Accessories',
    subtitle: 'Collars, leashes & more',
    bg: 'bg-teal',
    emoji: '🦴',
  },
  {
    title: 'Health & Wellness',
    subtitle: 'Vet-approved supplements',
    bg: 'bg-primary',
    emoji: '💊',
  },
];

const PromoBannerGrid = () => {
  return (
    <section className="py-8">
      <div className="container mx-auto grid grid-cols-1 gap-4 px-4 sm:grid-cols-2 lg:grid-cols-4">
        {promos.map((promo) => (
          <div
            key={promo.title}
            className={`${promo.bg} group relative overflow-hidden rounded-2xl p-6 text-primary-foreground shadow-md transition-transform hover:scale-[1.02]`}
          >
            <span className="absolute -right-4 -top-4 text-6xl opacity-20">
              {promo.emoji}
            </span>
            <h3 className="relative z-10 mb-1 text-lg font-extrabold">{promo.title}</h3>
            <p className="relative z-10 mb-4 text-sm opacity-90">{promo.subtitle}</p>
            <a
              href="#"
              className="relative z-10 inline-block rounded-full bg-card px-5 py-2 text-sm font-bold text-foreground transition-colors hover:bg-muted"
            >
              Shop Now
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PromoBannerGrid;
