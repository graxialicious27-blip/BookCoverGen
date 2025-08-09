// This file contains book data and utilities for the Silent Spark Press catalog
// All book descriptions are professionally written for wholesale distribution

export interface BookCategory {
  value: string;
  label: string;
}

export const bookCategories: BookCategory[] = [
  { value: "all", label: "All Books" },
  { value: "classics", label: "Classic Literature" },
  { value: "mystery", label: "Mystery & Detective" },
  { value: "adventure", label: "Adventure" },
];

// Enhanced book descriptions for wholesale presentation
export const enhancedBookDescriptions: Record<string, string> = {
  "sign-of-four": "Arthur Conan Doyle's second Sherlock Holmes novel presents a complex treasure hunt mystery that takes readers from the foggy streets of London to the exotic landscapes of colonial India. When Mary Morstan seeks Holmes' help regarding her father's mysterious disappearance and a strange annual gift of pearls, the detective and Watson find themselves entangled in a web of greed, betrayal, and murder spanning decades. This masterfully crafted tale showcases Doyle's ability to blend logical deduction with thrilling adventure, while exploring themes of empire, justice, and the consequences of past actions.",
  
  "reign-of-greed": "José Rizal's powerful sequel to 'Noli Me Tangere' delivers a searing indictment of colonial corruption and social injustice in 19th-century Philippines. Through the character of Simoun, a mysterious jeweler plotting revolution, Rizal exposes the systemic oppression and moral decay that characterized Spanish colonial rule. This politically charged novel explores themes of revolution, reform, and the price of social change, while painting a vivid portrait of a society on the brink of transformation.",
  
  "putnam-tradition": "A comprehensive exploration of American publishing heritage and the literary traditions that shaped modern storytelling. This meticulously researched work traces the evolution of American literature through the lens of one of its most influential publishing houses, revealing the intricate relationships between authors, editors, and the cultural movements that defined generations of readers.",
  
  "curiosity-shop": "Charles Dickens' beloved tale follows Little Nell and her grandfather as they flee London's dark streets for the English countryside. Through their journey, Dickens weaves a rich tapestry of Victorian society, exploring themes of innocence, greed, and redemption. The novel's vivid characters and atmospheric descriptions create an unforgettable portrait of 19th-century England.",
  
  "scarlet-letter": "Nathaniel Hawthorne's masterpiece explores themes of guilt, redemption, and the complex nature of sin in Puritan New England. Through Hester Prynne's story, Hawthorne examines the tension between individual desire and social conformity, creating a profound meditation on moral judgment and human compassion.",
  
  "secret-garden": "Frances Hodgson Burnett's timeless story follows Mary Lennox as she discovers a hidden garden at her uncle's Yorkshire estate. Through tending the neglected garden with her cousin Colin and friend Dickon, Mary learns valuable lessons about friendship, healing, and the restorative power of nature.",
  
  "scarlet-pimpernel": "Baroness Orczy's thrilling tale introduces the enigmatic Scarlet Pimpernel, a mysterious English nobleman who rescues French aristocrats from the guillotine during the Reign of Terror. Set against the backdrop of the French Revolution, this swashbuckling adventure combines romance, intrigue, and heroism.",
  
  "planet-savers": "Marion Zimmer Bradley's science fiction adventure explores themes of identity and survival on the alien world of Darkover. When a deadly plague threatens the human colonists, Dr. Jay Allison must undergo a radical psychological transformation to save his people.",
  
  "republic": "Plato's foundational work on justice, government, and the ideal state remains one of the most influential texts in Western philosophy. Through Socratic dialogues, Plato explores fundamental questions about reality, knowledge, and the nature of the good life.",
  
  "queen-hearts": "Wilkie Collins' collection of interconnected tales weaves together mystery, romance, and Victorian intrigue. Each story reveals different facets of human nature while building toward a surprising conclusion that ties all the narratives together.",
  
  "right-time": "A compelling narrative exploring timing, destiny, and the crucial moments that shape our lives and relationships. This thoughtful novel examines how seemingly small decisions can have profound consequences, weaving together multiple storylines that illuminate the interconnectedness of human experience.",
  
  "red-badge": "Stephen Crane's powerful Civil War novel follows young Henry Fleming as he grapples with fear, courage, and the brutal realities of combat. Through Henry's psychological journey, Crane explores the nature of heroism and the gap between romantic notions of war and its harsh reality.",
  
  "people-black-circle": "Robert E. Howard's Conan adventure takes the barbarian hero to the mysterious mountain kingdom of Vendhya, where political intrigue and dark sorcery threaten the realm. When the king falls under a deadly spell, Conan must navigate treacherous court politics and face powerful wizards.",
  
  "prince-pauper": "Mark Twain's tale of mistaken identity follows Prince Edward and pauper Tom Canty as they accidentally switch places in Tudor England. Through their experiences in each other's worlds, Twain explores themes of social inequality, justice, and the arbitrary nature of class distinctions.",
  
  "secret-ninth-planet": "Donald A. Wollheim's space adventure follows young Rick Brant as he joins a desperate mission to save Earth from mysterious cosmic forces. When the sun begins to dim, Rick and his team must journey to the outer reaches of the solar system to uncover the secret behind the phenomenon.",
  
  "seven-dials-mystery": "Agatha Christie's mystery featuring the adventurous Bundle Brent takes readers into a world of secret societies and international intrigue. When Bundle discovers a mysterious organization called the Seven Dials, she becomes embroiled in a dangerous conspiracy that threatens national security.",
  
  "quest-silver-fleece": "W.E.B. Du Bois's novel explores the economic and social realities of the post-Reconstruction South through the story of Blessed Alwyn and Zora Cresswell's cotton farm. The novel examines themes of education, economic justice, and racial equality.",
  
  "portrait-lady-vol1": "Henry James's masterpiece follows Isabel Archer, a spirited young American woman who inherits a fortune and travels to Europe. Through Isabel's encounters with various suitors and her navigation of European society, James creates a complex psychological portrait.",
  
  "phantom-opera": "Gaston Leroux's gothic masterpiece tells the haunting story of the mysterious Opera Ghost who becomes obsessed with the beautiful soprano Christine Daaé. Set in the opulent Paris Opera House, the novel weaves together elements of mystery, romance, and horror.",
  
  "pilgrims-progress": "John Bunyan's timeless allegory follows Christian's journey from the City of Destruction to the Celestial City, serving as a metaphor for the soul's progression toward salvation. Through Christian's encounters with various characters and obstacles, Bunyan creates a rich symbolic narrative.",
  
  "origin-species": "Charles Darwin's revolutionary work fundamentally changed our understanding of life on Earth through his theory of evolution by natural selection. Darwin presents compelling evidence from his observations to support his groundbreaking ideas that transformed biology and philosophy.",
  
  "secret-adversary": "Agatha Christie's first Tommy and Tuppence mystery introduces the charming detective duo as they search for a missing woman and uncover a dangerous conspiracy. Set in post-World War I England, the novel combines elements of spy fiction with Christie's trademark puzzle-solving.",
  
  "railway-children": "E. Nesbit's beloved children's novel follows Bobbie, Peter, and Phyllis as they adjust to life in the countryside after their father's mysterious disappearance. The children's adventures around the local railway station lead to friendships, discoveries, and ultimately the truth.",
  
  "possessed-devils": "Fyodor Dostoevsky's complex political novel explores the dangerous allure of revolutionary ideology in 19th-century Russia. Through the story of Nikolai Stavrogin and his involvement with a radical political group, Dostoevsky examines themes of nihilism, faith, and political extremism."
};

// Utility functions for book management
export function getCategoryDisplayName(category: string): string {
  const categoryMap: Record<string, string> = {
    classics: "Classic Literature",
    mystery: "Mystery & Detective",
    adventure: "Adventure & Science Fiction",
    all: "All Categories"
  };
  return categoryMap[category] || category;
}

export function getSubcategoryColor(subcategory: string): string {
  const colorMap: Record<string, string> = {
    "Classic Mystery": "bg-purple-100 text-purple-800",
    "Political Fiction": "bg-red-100 text-red-800",
    "Literary History": "bg-blue-100 text-blue-800",
    "Victorian Fiction": "bg-amber-100 text-amber-800",
    "American Classic": "bg-green-100 text-green-800",
    "Children's Classic": "bg-pink-100 text-pink-800",
    "Historical Adventure": "bg-orange-100 text-orange-800",
    "Science Fiction": "bg-cyan-100 text-cyan-800",
    "Philosophy": "bg-indigo-100 text-indigo-800",
    "Mystery Collection": "bg-violet-100 text-violet-800",
    "Contemporary Fiction": "bg-emerald-100 text-emerald-800",
    "War Literature": "bg-slate-100 text-slate-800",
    "Fantasy Adventure": "bg-rose-100 text-rose-800",
    "Historical Fiction": "bg-yellow-100 text-yellow-800",
    "Detective Fiction": "bg-teal-100 text-teal-800",
    "Social Drama": "bg-lime-100 text-lime-800",
    "Psychological Fiction": "bg-fuchsia-100 text-fuchsia-800",
    "Gothic Romance": "bg-neutral-100 text-neutral-800",
    "Allegory": "bg-sky-100 text-sky-800",
    "Scientific Literature": "bg-stone-100 text-stone-800",
    "Spy Thriller": "bg-gray-100 text-gray-800",
    "Children's Literature": "bg-pastel-100 text-pastel-800",
    "Russian Literature": "bg-burgundy-100 text-burgundy-800"
  };
  return colorMap[subcategory] || "bg-gray-100 text-gray-800";
}

// Contact information for wholesale inquiries
export const contactInfo = {
  wholesale: {
    email: "logistics@silentsparkprojects.com",
    subject: "Wholesale Inquiry",
    responseTime: "1-2 business days"
  },
  press: {
    email: "ink@silentsparkprojects.com",
    subject: "Press Inquiry",
    responseTime: "2-3 business days"
  },
  general: {
    email: "hello@silentsparkprojects.com",
    subject: "General Inquiry",
    responseTime: "3-5 business days"
  }
};

// About section content (rewritten from original)
export const aboutContent = {
  mission: "At Silent Spark Press, we believe that the written word possesses the extraordinary power to kindle quiet revolutions within the hearts and minds of readers. Whether through the enduring wisdom of a timeless classic or the raw, resonant voice of a contemporary poet, our mission centers on illuminating the stories that move us—transcending boundaries of time, culture, and geography.",
  
  bridgeSection: {
    title: "A Bridge Between Timeless and Contemporary",
    content: "Our catalog represents a carefully curated harmony between the traditional and the innovative. We lovingly reintroduce beloved literary classics—featuring masters like Mark Twain, Lewis Carroll, and Bram Stoker—revitalized with care and designed to connect with today's readers while honoring their original spirit. Simultaneously, we champion contemporary voices through vibrant anthologies of poetry and short fiction, providing a platform for both emerging and established writers."
  },
  
  storytellingSection: {
    title: "Storytelling That Transcends Boundaries", 
    content: "We don't simply publish books—we publish transformative journeys. Our travel series revolutionizes what it means to explore a city. Rather than providing standard lists of attractions, we delve deeper—into the stories behind the storefronts, the people behind the cuisine, and the moments that shaped each neighborhood's soul. Through rich narrative and intimate reportage, we invite readers to meet the restaurateurs, artisans, activists, and dreamers who give each city its heartbeat."
  },
  
  nameSection: {
    title: "Why 'Silent Spark'?",
    content: "The name embodies that rare moment when a quiet sentence ignites a fire within you. A whispered truth. A fleeting insight. A spark of connection. Our goal is to produce books that carry these transformative moments—whether you discover them in the hands of a 19th-century satirist or a 21st-century spoken word poet."
  },
  
  joinSection: {
    title: "Join Our Literary Community",
    content: "We're here for the curious. For readers who believe in beauty and depth. For those who seek both the echoes of the past and the voices of the future. Welcome to Silent Spark Press—where every page carries the potential to spark something unforgettable."
  }
};
