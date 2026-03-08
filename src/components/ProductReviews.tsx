import { Star, ThumbsUp } from 'lucide-react';

interface Review {
  id: number;
  author: string;
  rating: number;
  date: string;
  title: string;
  text: string;
  helpful: number;
  verified: boolean;
}

const reviews: Review[] = [
  {
    id: 1,
    author: 'Sarah M.',
    rating: 5,
    date: 'March 3, 2026',
    title: 'My dog absolutely loves this!',
    text: 'We switched to this food about a month ago and the difference is incredible. Our golden retriever has more energy, shinier coat, and actually gets excited at meal time. Highly recommend!',
    helpful: 24,
    verified: true,
  },
  {
    id: 2,
    author: 'James K.',
    rating: 4,
    date: 'February 25, 2026',
    title: 'Great quality, slightly pricey',
    text: 'The ingredients are top-notch and my pup loves the taste. Only reason for 4 stars is the price is a bit high, but you get what you pay for. Will continue buying.',
    helpful: 18,
    verified: true,
  },
  {
    id: 3,
    author: 'Emma L.',
    rating: 5,
    date: 'February 20, 2026',
    title: 'Vet recommended and approved!',
    text: 'Our vet specifically recommended this brand for our senior dog with digestive issues. After switching, his stomach problems completely cleared up. Worth every penny.',
    helpful: 31,
    verified: true,
  },
  {
    id: 4,
    author: 'Michael R.',
    rating: 5,
    date: 'February 14, 2026',
    title: 'Best food we\'ve tried',
    text: 'After trying many brands, this is the one our picky eater finally loves. The organic ingredients give us peace of mind and the results speak for themselves.',
    helpful: 12,
    verified: false,
  },
];

const ratingDistribution = [
  { stars: 5, count: 156 },
  { stars: 4, count: 42 },
  { stars: 3, count: 12 },
  { stars: 2, count: 3 },
  { stars: 1, count: 1 },
];

const totalReviews = ratingDistribution.reduce((sum, r) => sum + r.count, 0);
const avgRating = (
  ratingDistribution.reduce((sum, r) => sum + r.stars * r.count, 0) / totalReviews
).toFixed(1);

const ProductReviews = () => {
  return (
    <section className="py-12">
      <h2 className="mb-8 text-2xl font-extrabold text-foreground">
        Customer Reviews
      </h2>

      <div className="mb-10 grid gap-8 md:grid-cols-3">
        {/* Rating summary */}
        <div className="rounded-2xl bg-muted p-6">
          <div className="mb-4 text-center">
            <p className="text-5xl font-extrabold text-foreground">{avgRating}</p>
            <div className="mt-2 flex justify-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-5 w-5 ${i < Math.round(Number(avgRating)) ? 'fill-soft-orange text-soft-orange' : 'text-border'}`}
                />
              ))}
            </div>
            <p className="mt-1 text-sm text-muted-foreground">Based on {totalReviews} reviews</p>
          </div>

          {/* Distribution bars */}
          <div className="space-y-2">
            {ratingDistribution.map((r) => (
              <div key={r.stars} className="flex items-center gap-2 text-sm">
                <span className="w-8 text-right font-semibold text-foreground">{r.stars}★</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-border">
                  <div
                    className="h-full rounded-full bg-soft-orange"
                    style={{ width: `${(r.count / totalReviews) * 100}%` }}
                  />
                </div>
                <span className="w-8 text-muted-foreground">{r.count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Review list */}
        <div className="space-y-6 md:col-span-2">
          {reviews.map((review) => (
            <div key={review.id} className="rounded-2xl bg-card p-6 shadow-sm">
              <div className="mb-2 flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-bold text-foreground">{review.author}</p>
                    {review.verified && (
                      <span className="rounded-full bg-soft-green/20 px-2 py-0.5 text-xs font-semibold text-soft-green">
                        Verified
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">{review.date}</p>
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${i < review.rating ? 'fill-soft-orange text-soft-orange' : 'text-border'}`}
                    />
                  ))}
                </div>
              </div>
              <h4 className="mb-1 font-bold text-foreground">{review.title}</h4>
              <p className="mb-3 text-sm leading-relaxed text-muted-foreground">{review.text}</p>
              <button className="flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground">
                <ThumbsUp className="h-3.5 w-3.5" />
                Helpful ({review.helpful})
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductReviews;
