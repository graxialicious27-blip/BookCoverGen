import { Link } from "wouter";
import { Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Book } from "@shared/schema";

interface BookCardProps {
  book: Book;
}

export default function BookCard({ book }: BookCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group">
      <Link href={`/book/${book.id}`}>
        <div className="aspect-[3/4] overflow-hidden rounded-t-lg">
          <img 
            src={book.imageUrl} 
            alt={book.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="p-4">
          <h4 className="font-heading font-semibold text-literary-dark mb-2 line-clamp-2">
            {book.title}
          </h4>
          <p className="text-sm text-literary-gray mb-3 line-clamp-3">
            {book.description}
          </p>
          <div className="flex items-center justify-between">
            <span className="text-xs text-literary-brown font-medium">
              {book.subcategory}
            </span>
            <Button variant="ghost" size="sm" className="text-literary-brown hover:text-literary-dark p-1">
              <Info className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Link>
    </div>
  );
}
