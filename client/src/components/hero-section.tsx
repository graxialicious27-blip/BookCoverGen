import { Link } from "wouter";
import { BookOpen, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-literary-cream to-white">
      <div className="absolute inset-0 bg-cover bg-center opacity-10" 
           style={{backgroundImage: "url('https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080')"}} />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="text-center">
          <h2 className="text-4xl md:text-6xl font-heading font-bold text-literary-dark mb-6 leading-tight">
            Where Words <span className="text-literary-brown">Ignite</span> Quiet Revolutions
          </h2>
          <p className="text-xl md:text-2xl text-literary-gray mb-8 max-w-3xl mx-auto leading-relaxed">
            Curating timeless classics and contemporary voices for the discerning reader. 
            Wholesale literary collections for businesses who value exceptional storytelling.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/catalog">
              <Button size="lg" className="bg-literary-brown text-white hover:bg-literary-brown/90">
                <BookOpen className="mr-2 h-4 w-4" />
                Explore Catalog
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="border-literary-brown text-literary-brown hover:bg-literary-brown hover:text-white">
                <Mail className="mr-2 h-4 w-4" />
                Wholesale Inquiry
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
