import Navigation from "@/components/navigation";
import BookGrid from "@/components/book-grid";

export default function Catalog() {
  return (
    <div className="min-h-screen bg-literary-cream">
      <Navigation />
      <div className="pt-8">
        <BookGrid />
      </div>
    </div>
  );
}
