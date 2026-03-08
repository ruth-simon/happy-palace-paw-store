import whyChooseUsImg from '@/assets/why-choose-us.jpg';
import { Heart, Leaf, Shield, Truck, Award, Star } from 'lucide-react';

const features = [
  { icon: Heart, title: 'Pet Nutritionists', desc: 'Expert-formulated meals' },
  { icon: Leaf, title: 'Premium Ingredients', desc: 'Organic & natural' },
  { icon: Shield, title: '100% Healthy Food', desc: 'No artificial additives' },
  { icon: Truck, title: 'Free Shipping', desc: 'On orders over $50' },
  { icon: Award, title: 'Standards Foods', desc: 'AAFCO approved' },
  { icon: Star, title: 'Best Quality', desc: 'Vet recommended' },
];

const WhyChooseUs = () => {
  return (
    <section className="bg-muted py-16">
      <div className="container mx-auto px-4">
        <h2 className="mb-2 text-center text-3xl font-extrabold text-foreground">
          Why Choose <span className="text-primary">PawPalace</span>?
        </h2>
        <p className="mb-12 text-center text-muted-foreground">
          We care about your pets as much as you do
        </p>

        <div className="grid items-center gap-8 md:grid-cols-3">
          {/* Left features */}
          <div className="space-y-8">
            {features.slice(0, 3).map((f) => (
              <div key={f.title} className="flex items-start gap-4 text-right md:flex-row-reverse md:text-right">
                <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-primary/10">
                  <f.icon className="h-7 w-7 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground">{f.title}</h3>
                  <p className="text-sm text-muted-foreground">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Center image */}
          <div className="flex justify-center">
            <img
              src={whyChooseUsImg}
              alt="Happy pets with owner"
              className="h-80 w-80 rounded-full border-4 border-primary/20 object-cover shadow-xl"
            />
          </div>

          {/* Right features */}
          <div className="space-y-8">
            {features.slice(3).map((f) => (
              <div key={f.title} className="flex items-start gap-4">
                <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-teal/10">
                  <f.icon className="h-7 w-7 text-teal" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground">{f.title}</h3>
                  <p className="text-sm text-muted-foreground">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
