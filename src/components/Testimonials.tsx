import { Quote, Star } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const reviews = [
  {
    text: "PawPalace changed how we feed our pets. The quality is incredible and our golden retriever has never been healthier!",
    name: 'Sarah Johnson',
    title: 'Dog Mom of 2',
    rating: 5,
  },
  {
    text: "Finally found a store that truly understands pet nutrition. The cat food selection is amazing and my cats absolutely love it.",
    name: 'Michael Chen',
    title: 'Cat Parent',
    rating: 5,
  },
  {
    text: "Fast shipping, great prices, and premium quality products. I've been ordering for 6 months and couldn't be happier!",
    name: 'Emily Rodriguez',
    title: 'Multi-Pet Owner',
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="bg-muted/50 py-16">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h2 className="mb-2 text-center text-3xl font-extrabold text-foreground">
            What Pet Parents <span className="text-teal">Say</span>
          </h2>
          <p className="mb-12 text-center text-muted-foreground">
            Join thousands of happy customers
          </p>
        </ScrollReveal>

        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((review, i) => (
            <ScrollReveal key={review.name} delay={i * 0.15}>
              <div className="rounded-2xl bg-card p-8 shadow-md transition-transform hover:-translate-y-1">
                <Quote className="mb-4 h-10 w-10 text-primary/30" />
                <p className="mb-6 text-foreground leading-relaxed">{review.text}</p>
                <div className="mb-3 flex gap-1">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-soft-orange text-soft-orange" />
                  ))}
                </div>
                <p className="font-bold text-foreground">{review.name}</p>
                <p className="text-sm text-muted-foreground">{review.title}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
