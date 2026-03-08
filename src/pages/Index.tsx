import Header from '@/components/Header';
import HeroBanner from '@/components/HeroBanner';
import ShopByCategory from '@/components/ShopByCategory';
import PromoBannerGrid from '@/components/PromoBannerGrid';
import FeaturedProducts from '@/components/FeaturedProducts';
import WhyChooseUs from '@/components/WhyChooseUs';
import TabbedProducts from '@/components/TabbedProducts';
import Testimonials from '@/components/Testimonials';
import BlogSection from '@/components/BlogSection';
import RecentlyViewed from '@/components/RecentlyViewed';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroBanner />
      <ShopByCategory />
      <PromoBannerGrid />
      <FeaturedProducts />
      <WhyChooseUs />
      <TabbedProducts />
      <Testimonials />
      <BlogSection />
      <RecentlyViewed />
      <Footer />
    </div>
  );
};

export default Index;
