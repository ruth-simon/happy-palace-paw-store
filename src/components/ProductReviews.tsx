import { useState } from 'react';
import { Star, MessageSquare } from 'lucide-react';

const ProductReviews = () => {
  const [selectedRating, setSelectedRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  return (
    <section className="py-12">
      <h2 className="mb-8 text-2xl font-extrabold text-foreground">
        Customer Reviews
      </h2>

      <div className="mb-10 grid gap-8 md:grid-cols-3">
        {/* Rating summary - empty state */}
        <div className="rounded-2xl bg-muted p-6">
          <div className="mb-4 text-center">
            <p className="text-5xl font-extrabold text-foreground">0.0</p>
            <div className="mt-2 flex justify-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-5 w-5 text-border" />
              ))}
            </div>
            <p className="mt-1 text-sm text-muted-foreground">No reviews yet</p>
          </div>

          {/* Empty distribution bars */}
          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map((stars) => (
              <div key={stars} className="flex items-center gap-2 text-sm">
                <span className="w-8 text-right font-semibold text-foreground">{stars}★</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-border">
                  <div className="h-full rounded-full bg-accent" style={{ width: '0%' }} />
                </div>
                <span className="w-8 text-muted-foreground">0</span>
              </div>
            ))}
          </div>
        </div>

        {/* Empty review list + write prompt */}
        <div className="md:col-span-2">
          <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-border py-16 text-center">
            <MessageSquare className="mb-4 h-12 w-12 text-muted-foreground/30" />
            <p className="mb-2 text-lg font-bold text-foreground">No reviews yet</p>
            <p className="mb-6 max-w-sm text-sm text-muted-foreground">
              Be the first to share your experience with this product!
            </p>

            {/* Star rating prompt */}
            <div className="mb-3 flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <button
                  key={i}
                  onMouseEnter={() => setHoverRating(i + 1)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => setSelectedRating(i + 1)}
                  className="transition-transform hover:scale-125"
                >
                  <Star
                    className={`h-6 w-6 ${
                      i < (hoverRating || selectedRating)
                        ? 'fill-accent text-accent'
                        : 'text-border'
                    }`}
                  />
                </button>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              {selectedRating > 0
                ? `You selected ${selectedRating} star${selectedRating > 1 ? 's' : ''}`
                : 'Tap a star to rate'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductReviews;
