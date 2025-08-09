import { useQuery } from "@tanstack/react-query";
import { useRoute } from "wouter";
import Navigation from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Mail, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import type { Book } from "@shared/schema";

export default function BookDetail() {
  const [, params] = useRoute("/book/:id");
  const bookId = params?.id;

  const { data: book, isLoading, error } = useQuery({
    queryKey: ["/api/books", bookId],
    enabled: !!bookId,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-literary-cream">
        <Navigation />
        <div className="flex items-center justify-center min-h-[50vh]">
          <div className="animate-pulse text-literary-gray">Loading book details...</div>
        </div>
      </div>
    );
  }

  if (error || !book) {
    return (
      <div className="min-h-screen bg-literary-cream">
        <Navigation />
        <div className="flex items-center justify-center min-h-[50vh]">
          <div className="text-center">
            <h1 className="text-2xl font-heading font-bold text-literary-dark mb-4">Book Not Found</h1>
            <p className="text-literary-gray mb-6">The book you're looking for doesn't exist.</p>
            <Link href="/catalog">
              <Button className="bg-literary-brown text-white hover:bg-literary-brown/90">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Catalog
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-literary-cream">
      <Navigation />
      
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Link href="/catalog">
              <Button variant="ghost" className="text-literary-brown hover:text-literary-dark">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Catalog
              </Button>
            </Link>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="grid md:grid-cols-2 gap-8 p-8">
              <div className="flex justify-center">
                <img 
                  src={book.imageUrl} 
                  alt={book.title}
                  className="max-w-md w-full h-auto rounded-lg shadow-md"
                />
              </div>
              
              <div className="flex flex-col justify-center">
                <div className="mb-4">
                  <span className="bg-literary-brown text-white px-3 py-1 rounded-full text-sm font-medium">
                    {book.subcategory}
                  </span>
                </div>
                
                <h1 className="text-3xl md:text-4xl font-heading font-bold text-literary-dark mb-6">
                  {book.title}
                </h1>
                
                <p className="text-literary-gray leading-relaxed mb-8 text-lg">
                  {book.description}
                </p>
                
                <div className="space-y-6">
                  <div className="bg-literary-cream rounded-lg p-6">
                    <h2 className="font-heading font-semibold text-literary-dark mb-3">
                      Wholesale Information
                    </h2>
                    <p className="text-sm text-literary-gray mb-4">
                      This title is available for wholesale distribution. Contact our logistics team for pricing and minimum order quantities.
                    </p>
                    <a 
                      href="mailto:logistics@silentsparkprojects.com?subject=Wholesale Inquiry - {book.title}"
                      className="inline-block"
                    >
                      <Button className="bg-literary-brown text-white hover:bg-literary-brown/90">
                        <Mail className="mr-2 h-4 w-4" />
                        Request Wholesale Info
                      </Button>
                    </a>
                  </div>
                  
                  <div className="border-t pt-6">
                    <h3 className="font-heading font-semibold text-literary-dark mb-3">
                      Book Details
                    </h3>
                    <dl className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <dt className="text-literary-gray">Category</dt>
                        <dd className="text-literary-dark font-medium">{book.category}</dd>
                      </div>
                      <div>
                        <dt className="text-literary-gray">Subcategory</dt>
                        <dd className="text-literary-dark font-medium">{book.subcategory}</dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
