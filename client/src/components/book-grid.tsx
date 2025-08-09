import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import BookCard from "./book-card";
import type { Book } from "@shared/schema";

export default function BookGrid() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [visibleCount, setVisibleCount] = useState(12);

  const { data: books, isLoading } = useQuery({
    queryKey: ["/api/books"],
  });

  const categories = [
    { value: "all", label: "All Books" },
    { value: "classics", label: "Classic Literature" },
    { value: "mystery", label: "Mystery & Detective" },
    { value: "adventure", label: "Adventure" },
  ];

  const filteredBooks = useMemo(() => {
    if (!books) return [];
    if (activeCategory === "all") return books;
    return books.filter((book: Book) => book.category === activeCategory);
  }, [books, activeCategory]);

  const visibleBooks = filteredBooks.slice(0, visibleCount);

  if (isLoading) {
    return (
      <section className="py-16 bg-literary-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-pulse">Loading books...</div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-literary-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h3 className="text-3xl md:text-4xl font-heading font-bold text-literary-dark mb-4">
            Complete Catalog
          </h3>
          <p className="text-lg text-literary-gray max-w-2xl mx-auto">
            Browse our full collection of literary works available for wholesale distribution
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category.value}
              variant={activeCategory === category.value ? "default" : "outline"}
              onClick={() => {
                setActiveCategory(category.value);
                setVisibleCount(12); // Reset visible count when changing category
              }}
              className={
                activeCategory === category.value
                  ? "bg-literary-brown text-white hover:bg-literary-brown/90"
                  : "bg-white text-literary-brown border-literary-brown hover:bg-literary-brown hover:text-white"
              }
            >
              {category.label}
            </Button>
          ))}
        </div>

        {/* Books Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {visibleBooks.map((book: Book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>

        {/* Load More Button */}
        {visibleBooks.length < filteredBooks.length && (
          <div className="text-center mt-12">
            <Button 
              onClick={() => setVisibleCount(prev => prev + 12)}
              className="bg-literary-brown text-white hover:bg-literary-brown/90"
            >
              Load More Books
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
