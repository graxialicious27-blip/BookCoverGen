export default function FeaturedCollections() {
  const collections = [
    {
      title: "Classic Literature",
      description: "Timeless masterpieces from Dickens, Twain, and other literary giants, carefully restored for modern readers.",
      count: "15+ Titles Available",
      image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
      alt: "Classic literature books"
    },
    {
      title: "Contemporary Poetry",
      description: "Vibrant anthologies featuring emerging and established voices in modern poetry and spoken word.",
      count: "8+ Collections",
      image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
      alt: "Poetry collections"
    },
    {
      title: "Travel Narratives",
      description: "Intimate explorations of cities through the stories of their people, culture, and hidden gems.",
      count: "Coming Soon",
      image: "https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
      alt: "Travel narratives and journals"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h3 className="text-3xl md:text-4xl font-heading font-bold text-literary-dark mb-4">
            Featured Collections
          </h3>
          <p className="text-lg text-literary-gray max-w-2xl mx-auto">
            Discover our carefully curated selections spanning centuries of literary excellence
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {collections.map((collection, index) => (
            <div key={index} className="bg-literary-cream rounded-xl p-8 text-center hover:shadow-lg transition-shadow duration-300">
              <img 
                src={collection.image} 
                alt={collection.alt}
                className="w-full h-48 object-cover rounded-lg mb-6"
              />
              <h4 className="text-2xl font-heading font-semibold text-literary-dark mb-4">
                {collection.title}
              </h4>
              <p className="text-literary-gray mb-6">
                {collection.description}
              </p>
              <div className="text-literary-brown font-medium">
                {collection.count}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
