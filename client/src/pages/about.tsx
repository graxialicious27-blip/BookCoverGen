import Navigation from "@/components/navigation";
import { Link } from "wouter";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function About() {
  return (
    <div className="min-h-screen bg-literary-cream">
      <Navigation />
      
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-heading font-bold text-literary-dark mb-4">
              About Silent Spark Press
            </h1>
            <p className="text-xl text-literary-gray">Where literature meets legacy</p>
          </div>
          
          <div className="prose prose-lg max-w-none">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
              <div>
                <p className="text-lg text-literary-gray leading-relaxed mb-6">
                  At Silent Spark Press, we believe that the written word possesses the extraordinary power to kindle quiet revolutions within the hearts and minds of readers. Whether through the enduring wisdom of a timeless classic or the raw, resonant voice of a contemporary poet, our mission centers on illuminating the stories that move us—transcending boundaries of time, culture, and geography.
                </p>
                <p className="text-lg text-literary-gray leading-relaxed">
                  Our commitment extends beyond mere publishing; we craft literary journeys that resonate across generations.
                </p>
              </div>
              <div>
                <img 
                  src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                  alt="Elegant bookstore interior" 
                  className="rounded-xl shadow-lg w-full h-auto"
                />
              </div>
            </div>

            <div className="mb-12">
              <h2 className="text-2xl font-heading font-semibold text-literary-dark mb-6">
                A Bridge Between Timeless and Contemporary
              </h2>
              <p className="text-lg text-literary-gray leading-relaxed mb-6">
                Our catalog represents a carefully curated harmony between the traditional and the innovative. We lovingly reintroduce beloved literary classics—featuring masters like Mark Twain, Lewis Carroll, and Bram Stoker—revitalized with care and designed to connect with today's readers while honoring their original spirit. Simultaneously, we champion contemporary voices through vibrant anthologies of poetry and short fiction, providing a platform for both emerging and established writers.
              </p>
            </div>

            <div className="mb-12">
              <h2 className="text-2xl font-heading font-semibold text-literary-dark mb-6">
                Storytelling That Transcends Boundaries
              </h2>
              <p className="text-lg text-literary-gray leading-relaxed mb-6">
                We don't simply publish books—we publish transformative journeys. Our travel series revolutionizes what it means to explore a city. Rather than providing standard lists of attractions, we delve deeper—into the stories behind the storefronts, the people behind the cuisine, and the moments that shaped each neighborhood's soul. Through rich narrative and intimate reportage, we invite readers to meet the restaurateurs, artisans, activists, and dreamers who give each city its heartbeat.
              </p>
            </div>

            <div className="bg-literary-cream rounded-xl p-8 mb-12">
              <h2 className="text-2xl font-heading font-semibold text-literary-dark mb-6">
                Why "Silent Spark"?
              </h2>
              <p className="text-lg text-literary-gray leading-relaxed">
                The name embodies that rare moment when a quiet sentence ignites a fire within you. A whispered truth. A fleeting insight. A spark of connection. Our goal is to produce books that carry these transformative moments—whether you discover them in the hands of a 19th-century satirist or a 21st-century spoken word poet.
              </p>
            </div>

            <div className="text-center">
              <h2 className="text-2xl font-heading font-semibold text-literary-dark mb-6">
                Join Our Literary Community
              </h2>
              <p className="text-lg text-literary-gray leading-relaxed mb-8">
                We're here for the curious. For readers who believe in beauty and depth. For those who seek both the echoes of the past and the voices of the future. Welcome to Silent Spark Press—where every page carries the potential to spark something unforgettable.
              </p>
              <Link href="/contact">
                <Button className="bg-literary-brown text-white hover:bg-literary-brown/90">
                  <Mail className="mr-2 h-4 w-4" />
                  Get in Touch
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
