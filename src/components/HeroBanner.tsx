import heroPets from '@/assets/hero-pets.jpg';
import { PawPrint } from 'lucide-react';
import { motion } from 'framer-motion';

const HeroBanner = () => {
  return (
    <section className="relative overflow-hidden bg-soft-peach">
      <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-primary/10" />
      <div className="absolute -bottom-10 right-1/3 h-40 w-40 rounded-full bg-teal/10" />
      <div className="absolute right-10 top-10 text-primary/10">
        <PawPrint className="h-32 w-32" />
      </div>

      <div className="container mx-auto flex flex-col items-center gap-8 px-4 py-16 md:flex-row md:py-20">
        <motion.div
          className="z-10 flex-1 text-center md:text-left"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-2 text-sm font-bold text-primary">
            🎁 Use Code: PAWLOVE25
          </div>
          <h1 className="mb-4 text-4xl font-extrabold leading-tight text-foreground md:text-5xl lg:text-6xl">
            Healthy Food{' '}
            <span className="text-primary">Your Pet</span>{' '}
            Will Love
          </h1>
          <p className="mb-8 max-w-lg text-lg text-muted-foreground">
            Premium nutrition for your furry friends. Discover organic, vet-approved food and supplies that keep tails wagging and purrs going.
          </p>
          <div className="flex flex-wrap justify-center gap-4 md:justify-start">
            <a href="#products" className="rounded-full bg-primary px-8 py-3 font-bold text-primary-foreground shadow-lg transition-transform hover:scale-105">
              Shop Now
            </a>
            <a href="#deals" className="rounded-full border-2 border-secondary bg-secondary/10 px-8 py-3 font-bold text-secondary transition-transform hover:scale-105">
              View Deals
            </a>
          </div>
        </motion.div>

        <motion.div
          className="relative z-10 flex-1"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <img src={heroPets} alt="Happy dog and cat with premium pet food" className="mx-auto w-full max-w-lg rounded-3xl shadow-2xl" />
          <div className="absolute -bottom-4 -left-4 animate-bounce-gentle rounded-2xl bg-card px-4 py-3 shadow-lg">
            <div className="flex items-center gap-2">
              <PawPrint className="h-6 w-6 text-teal" />
              <div>
                <p className="text-xs font-semibold text-muted-foreground">Trusted by</p>
                <p className="text-sm font-extrabold text-foreground">50K+ Pet Parents</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroBanner;
