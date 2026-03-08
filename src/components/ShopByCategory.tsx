import dogPhoto from '@/assets/cat-dog-1.jpg';
import catPhoto from '@/assets/cat-photo.jpg';
import birdPhoto from '@/assets/bird-photo.jpg';
import rabbitPhoto from '@/assets/rabbit-photo.jpg';
import hamsterPhoto from '@/assets/hamster-photo.jpg';
import turtlePhoto from '@/assets/turtle-photo.jpg';
import { PawPrint } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const categories = [
  { name: 'Dog', image: dogPhoto, count: 245 },
  { name: 'Cat', image: catPhoto, count: 198 },
  { name: 'Bird', image: birdPhoto, count: 87 },
  { name: 'Rabbit', image: rabbitPhoto, count: 64 },
  { name: 'Hamster', image: hamsterPhoto, count: 42 },
  { name: 'Turtle', image: turtlePhoto, count: 31 },
];

const ShopByCategory = () => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="paw-divider mb-10">
            <PawPrint className="h-6 w-6 text-primary" />
          </div>
          <h2 className="mb-2 text-center text-3xl font-extrabold text-foreground">
            Shop by <span className="text-primary">Category</span>
          </h2>
          <p className="mb-10 text-center text-muted-foreground">
            Find everything your pet needs
          </p>
        </ScrollReveal>
        <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
          {categories.map((cat, i) => (
            <ScrollReveal key={cat.name} delay={i * 0.1} direction="up">
              <a
                href="#"
                className="group flex flex-shrink-0 flex-col items-center gap-3 transition-transform hover:scale-105"
              >
                <div className="h-28 w-28 overflow-hidden rounded-full border-4 border-primary/20 shadow-md transition-all group-hover:border-primary">
                  <img src={cat.image} alt={cat.name} className="h-full w-full object-cover" />
                </div>
                <span className="text-sm font-bold text-foreground">{cat.name}</span>
                <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
                  {cat.count} Products
                </span>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ShopByCategory;
