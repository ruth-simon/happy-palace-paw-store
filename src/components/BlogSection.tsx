import blog1 from '@/assets/blog-1.jpg';
import blog2 from '@/assets/blog-2.jpg';
import blog3 from '@/assets/blog-3.jpg';
import { PawPrint, Calendar } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const posts = [
  {
    image: blog1,
    date: 'March 5, 2026',
    title: '10 Tips for Keeping Your Dog Active and Happy',
    excerpt: 'Discover simple ways to boost your dog\'s physical and mental health through daily activities and play.',
  },
  {
    image: blog2,
    date: 'March 2, 2026',
    title: 'Understanding Your Cat\'s Nutritional Needs',
    excerpt: 'A comprehensive guide to choosing the right food for your feline companion at every life stage.',
  },
  {
    image: blog3,
    date: 'February 28, 2026',
    title: 'When to Visit the Vet: Essential Health Checkup Guide',
    excerpt: 'Learn the signs that indicate your pet needs professional medical attention and preventive care tips.',
  },
];

const BlogSection = () => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="paw-divider mb-10">
            <PawPrint className="h-6 w-6 text-teal" />
          </div>
          <h2 className="mb-2 text-center text-3xl font-extrabold text-foreground">
            Recent <span className="text-teal">Blog Posts</span>
          </h2>
          <p className="mb-12 text-center text-muted-foreground">
            Tips, guides, and stories from the pet world
          </p>
        </ScrollReveal>

        <div className="grid gap-6 md:grid-cols-3">
          {posts.map((post, i) => (
            <ScrollReveal key={post.title} delay={i * 0.15}>
              <a
                href="#"
                className="group block overflow-hidden rounded-2xl bg-card shadow-md transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="overflow-hidden">
                  <img src={post.image} alt={post.title} className="h-52 w-full object-cover transition-transform group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <div className="mb-3 flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    {post.date}
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-foreground group-hover:text-primary">
                    {post.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{post.excerpt}</p>
                </div>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
