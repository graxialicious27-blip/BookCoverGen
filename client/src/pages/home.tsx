import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import FeaturedCollections from "@/components/featured-collections";
import BookGrid from "@/components/book-grid";

export default function Home() {
  return (
    <div className="min-h-screen bg-literary-cream">
      <Navigation />
      <HeroSection />
      <FeaturedCollections />
      <BookGrid />
      
      {/* Footer */}
      <footer className="bg-literary-dark text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <h3 className="text-2xl font-heading font-bold mb-4">Silent Spark Press</h3>
              <p className="text-gray-300 leading-relaxed mb-6">
                Curating timeless classics and contemporary voices for the discerning reader. 
                Professional wholesale literary collections for businesses who value exceptional storytelling.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-heading font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="/catalog" className="text-gray-300 hover:text-literary-gold transition-colors">Catalog</a></li>
                <li><a href="/about" className="text-gray-300 hover:text-literary-gold transition-colors">About Us</a></li>
                <li><a href="/contact" className="text-gray-300 hover:text-literary-gold transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-heading font-semibold mb-4">Collections</h4>
              <ul className="space-y-2">
                <li><span className="text-gray-300">Classic Literature</span></li>
                <li><span className="text-gray-300">Contemporary Poetry</span></li>
                <li><span className="text-gray-300">Mystery & Detective</span></li>
                <li><span className="text-gray-300">Travel Narratives</span></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-300 text-sm">&copy; 2024 Silent Spark Press. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
