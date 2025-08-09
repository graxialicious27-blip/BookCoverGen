import { type User, type InsertUser, type Book, type InsertBook } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getAllBooks(): Promise<Book[]>;
  getBookById(id: string): Promise<Book | undefined>;
  getBooksByCategory(category: string): Promise<Book[]>;
  createBook(book: InsertBook): Promise<Book>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private books: Map<string, Book>;

  constructor() {
    this.users = new Map();
    this.books = new Map();
    this.initializeBooks();
  }

  private initializeBooks() {
    const books: Book[] = [
      {
        id: "sign-of-four",
        title: "The Sign of Four",
        imageUrl: "https://cdn.shopify.com/s/files/1/0729/8580/4836/files/thesignoffour.png?v=1754715816",
        category: "mystery",
        subcategory: "Classic Mystery",
        description: "Arthur Conan Doyle's second Sherlock Holmes novel presents a complex treasure hunt mystery that takes readers from the foggy streets of London to the exotic landscapes of colonial India. When Mary Morstan seeks Holmes' help regarding her father's mysterious disappearance and a strange annual gift of pearls, the detective and Watson find themselves entangled in a web of greed, betrayal, and murder spanning decades. This masterfully crafted tale showcases Doyle's ability to blend logical deduction with thrilling adventure, while exploring themes of empire, justice, and the consequences of past actions."
      },
      {
        id: "reign-of-greed",
        title: "The Reign of Greed",
        imageUrl: "https://cdn.shopify.com/s/files/1/0729/8580/4836/files/The_Reign_of_Greed.png?v=1754688403",
        category: "classics",
        subcategory: "Political Fiction",
        description: "José Rizal's powerful sequel to 'Noli Me Tangere' delivers a searing indictment of colonial corruption and social injustice in 19th-century Philippines. Through the character of Simoun, a mysterious jeweler plotting revolution, Rizal exposes the systemic oppression and moral decay that characterized Spanish colonial rule. This politically charged novel explores themes of revolution, reform, and the price of social change, while painting a vivid portrait of a society on the brink of transformation."
      },
      {
        id: "putnam-tradition",
        title: "The Putnam Tradition",
        imageUrl: "https://cdn.shopify.com/s/files/1/0729/8580/4836/files/The_Putnam_Tradition.png?v=1754688403",
        category: "classics",
        subcategory: "Literary History",
        description: "A comprehensive exploration of American publishing heritage and the literary traditions that shaped modern storytelling. This meticulously researched work traces the evolution of American literature through the lens of one of its most influential publishing houses, revealing the intricate relationships between authors, editors, and the cultural movements that defined generations of readers."
      },
      {
        id: "curiosity-shop",
        title: "The Old Curiosity Shop",
        imageUrl: "https://cdn.shopify.com/s/files/1/0729/8580/4836/files/The_Old_Curiosity_Shop.png?v=1754688403",
        category: "classics",
        subcategory: "Victorian Fiction",
        description: "Charles Dickens' beloved tale follows Little Nell and her grandfather as they flee London's dark streets for the English countryside. Through their journey, Dickens weaves a rich tapestry of Victorian society, exploring themes of innocence, greed, and redemption. The novel's vivid characters and atmospheric descriptions create an unforgettable portrait of 19th-century England, showcasing Dickens' masterful ability to blend social commentary with deeply human storytelling."
      },
      {
        id: "scarlet-letter",
        title: "The Scarlet Letter",
        imageUrl: "https://cdn.shopify.com/s/files/1/0729/8580/4836/files/the_scarlet_letter.png?v=1754688403",
        category: "classics",
        subcategory: "American Classic",
        description: "Nathaniel Hawthorne's masterpiece explores themes of guilt, redemption, and the complex nature of sin in Puritan New England. Through Hester Prynne's story, Hawthorne examines the tension between individual desire and social conformity, creating a profound meditation on moral judgment and human compassion. The novel's rich symbolism and psychological depth continue to resonate with readers, offering timeless insights into the human condition."
      },
      {
        id: "secret-garden",
        title: "The Secret Garden",
        imageUrl: "https://cdn.shopify.com/s/files/1/0729/8580/4836/files/the_secret_garden.png?v=1754688403",
        category: "classics",
        subcategory: "Children's Classic",
        description: "Frances Hodgson Burnett's timeless story of transformation follows Mary Lennox as she discovers a hidden garden at her uncle's Yorkshire estate. Through tending the neglected garden with her cousin Colin and friend Dickon, Mary learns valuable lessons about friendship, healing, and the restorative power of nature. This beloved classic continues to inspire readers with its message of growth, renewal, and the magic found in unexpected places."
      },
      {
        id: "scarlet-pimpernel",
        title: "The Scarlet Pimpernel",
        imageUrl: "https://cdn.shopify.com/s/files/1/0729/8580/4836/files/The_Scarlet_Pimpernel.png?v=1754688403",
        category: "adventure",
        subcategory: "Historical Adventure",
        description: "Baroness Orczy's thrilling tale introduces the enigmatic Scarlet Pimpernel, a mysterious English nobleman who rescues French aristocrats from the guillotine during the Reign of Terror. Set against the backdrop of the French Revolution, this swashbuckling adventure combines romance, intrigue, and heroism in a story that helped define the modern superhero genre. The novel's blend of historical detail and romantic adventure continues to captivate readers."
      },
      {
        id: "planet-savers",
        title: "The Planet Savers",
        imageUrl: "https://cdn.shopify.com/s/files/1/0729/8580/4836/files/The_Planet_Savers.png?v=1754688403",
        category: "adventure",
        subcategory: "Science Fiction",
        description: "Marion Zimmer Bradley's science fiction adventure explores themes of identity and survival on the alien world of Darkover. When a deadly plague threatens the human colonists, Dr. Jay Allison must undergo a radical psychological transformation to save his people. This compelling tale examines the nature of consciousness and the lengths one will go to protect those they love, set against the backdrop of Bradley's richly imagined alien world."
      },
      {
        id: "republic",
        title: "The Republic",
        imageUrl: "https://cdn.shopify.com/s/files/1/0729/8580/4836/files/the_republic.png?v=1754688403",
        category: "classics",
        subcategory: "Philosophy",
        description: "Plato's foundational work on justice, government, and the ideal state remains one of the most influential texts in Western philosophy. Through Socratic dialogues, Plato explores fundamental questions about reality, knowledge, and the nature of the good life. The famous Allegory of the Cave and discussions of philosopher-kings continue to shape political and philosophical discourse, making this essential reading for understanding Western thought."
      },
      {
        id: "queen-hearts",
        title: "The Queen of Hearts",
        imageUrl: "https://cdn.shopify.com/s/files/1/0729/8580/4836/files/the_queen_of_hearts.png?v=1754688403",
        category: "mystery",
        subcategory: "Mystery Collection",
        description: "Wilkie Collins' collection of interconnected tales weaves together mystery, romance, and Victorian intrigue. Each story reveals different facets of human nature while building toward a surprising conclusion that ties all the narratives together. Collins' masterful storytelling and psychological insight create a compelling exploration of secrets, deception, and the unexpected connections that bind people together."
      },
      {
        id: "right-time",
        title: "The Right Time",
        imageUrl: "https://cdn.shopify.com/s/files/1/0729/8580/4836/files/The_Right_Time.png?v=1754688403",
        category: "classics",
        subcategory: "Contemporary Fiction",
        description: "A compelling narrative exploring timing, destiny, and the crucial moments that shape our lives and relationships. This thoughtful novel examines how seemingly small decisions can have profound consequences, weaving together multiple storylines that illuminate the interconnectedness of human experience. The author's nuanced portrayal of character development and emotional depth creates a deeply resonant reading experience."
      },
      {
        id: "red-badge",
        title: "The Red Badge of Courage",
        imageUrl: "https://cdn.shopify.com/s/files/1/0729/8580/4836/files/The_Red_Badge_of_Courage-_An_Episode_of_the_American_Civil_War.png?v=1754688403",
        category: "classics",
        subcategory: "War Literature",
        description: "Stephen Crane's powerful Civil War novel follows young Henry Fleming as he grapples with fear, courage, and the brutal realities of combat. Through Henry's psychological journey, Crane explores the nature of heroism and the gap between romantic notions of war and its harsh reality. The novel's impressionistic style and unflinching examination of human psychology under extreme stress make it a landmark work of American literature."
      },
      {
        id: "people-black-circle",
        title: "The People of the Black Circle",
        imageUrl: "https://cdn.shopify.com/s/files/1/0729/8580/4836/files/The_People_of_the_Black_Circle.png?v=1754688403",
        category: "adventure",
        subcategory: "Fantasy Adventure",
        description: "Robert E. Howard's Conan adventure takes the barbarian hero to the mysterious mountain kingdom of Vendhya, where political intrigue and dark sorcery threaten the realm. When the king falls under a deadly spell, Conan must navigate treacherous court politics and face powerful wizards to save the kingdom. Howard's vivid world-building and dynamic action sequences create an unforgettable tale of sword and sorcery."
      },
      {
        id: "prince-pauper",
        title: "The Prince and the Pauper",
        imageUrl: "https://cdn.shopify.com/s/files/1/0729/8580/4836/files/The_Prince_and_the_Pauper.png?v=1754688401",
        category: "classics",
        subcategory: "Historical Fiction",
        description: "Mark Twain's tale of mistaken identity follows Prince Edward and pauper Tom Canty as they accidentally switch places in Tudor England. Through their experiences in each other's worlds, Twain explores themes of social inequality, justice, and the arbitrary nature of class distinctions. The novel's blend of adventure and social commentary showcases Twain's ability to entertain while delivering pointed criticism of society's inequities."
      },
      {
        id: "secret-ninth-planet",
        title: "The Secret of the Ninth Planet",
        imageUrl: "https://cdn.shopify.com/s/files/1/0729/8580/4836/files/The_Secret_of_the_Ninth_Planet.png?v=1754688402",
        category: "adventure",
        subcategory: "Science Fiction",
        description: "Donald A. Wollheim's space adventure follows young Rick Brant as he joins a desperate mission to save Earth from mysterious cosmic forces. When the sun begins to dim, Rick and his team must journey to the outer reaches of the solar system to uncover the secret behind the phenomenon. This thrilling tale combines scientific speculation with classic adventure storytelling, exploring themes of courage and discovery."
      },
      {
        id: "seven-dials-mystery",
        title: "The Seven Dials Mystery",
        imageUrl: "https://cdn.shopify.com/s/files/1/0729/8580/4836/files/the_seven_dials_mystery.png?v=1754688402",
        category: "mystery",
        subcategory: "Detective Fiction",
        description: "Agatha Christie's mystery featuring the adventurous Bundle Brent takes readers into a world of secret societies and international intrigue. When Bundle discovers a mysterious organization called the Seven Dials, she becomes embroiled in a dangerous conspiracy that threatens national security. Christie's trademark plotting and memorable characters create a suspenseful tale that keeps readers guessing until the final revelation."
      },
      {
        id: "quest-silver-fleece",
        title: "The Quest of the Silver Fleece",
        imageUrl: "https://cdn.shopify.com/s/files/1/0729/8580/4836/files/the_quest_of_the_silver_fleece.png?v=1754688403",
        category: "classics",
        subcategory: "Social Drama",
        description: "W.E.B. Du Bois's novel explores the economic and social realities of the post-Reconstruction South through the story of Blessed Alwyn and Zora Cresswell's cotton farm. The novel examines themes of education, economic justice, and racial equality while following the characters' personal growth and romantic relationship. Du Bois's scholarly background and social activism inform this powerful work of literary fiction."
      },
      {
        id: "portrait-lady-vol1",
        title: "The Portrait of a Lady Volume 1",
        imageUrl: "https://cdn.shopify.com/s/files/1/0729/8580/4836/files/The_Portrait_of_a_Lady_Volume_1.png?v=1754688402",
        category: "classics",
        subcategory: "Psychological Fiction",
        description: "Henry James's masterpiece follows Isabel Archer, a spirited young American woman who inherits a fortune and travels to Europe. Through Isabel's encounters with various suitors and her navigation of European society, James creates a complex psychological portrait of a woman seeking independence and self-determination. The novel's exploration of American and European cultural differences and its sophisticated character development make it a cornerstone of literary realism."
      },
      {
        id: "phantom-opera",
        title: "The Phantom of the Opera",
        imageUrl: "https://cdn.shopify.com/s/files/1/0729/8580/4836/files/the_phantom_of_the_opera.png?v=1754688402",
        category: "classics",
        subcategory: "Gothic Romance",
        description: "Gaston Leroux's gothic masterpiece tells the haunting story of the mysterious Opera Ghost who becomes obsessed with the beautiful soprano Christine Daaé. Set in the opulent Paris Opera House, the novel weaves together elements of mystery, romance, and horror in a tale that explores themes of beauty, love, and the price of artistic perfection. The Phantom's tragic story continues to captivate readers with its blend of Gothic atmosphere and emotional depth."
      },
      {
        id: "pilgrims-progress",
        title: "The Pilgrim's Progress",
        imageUrl: "https://cdn.shopify.com/s/files/1/0729/8580/4836/files/The_Pilgrim_s_Progress_from_this_world_to_that_which_is_to_come.png?v=1754688401",
        category: "classics",
        subcategory: "Allegory",
        description: "John Bunyan's timeless allegory follows Christian's journey from the City of Destruction to the Celestial City, serving as a metaphor for the soul's progression toward salvation. Through Christian's encounters with various characters and obstacles, Bunyan creates a rich symbolic narrative that explores themes of faith, perseverance, and spiritual growth. This influential work has inspired countless readers and writers throughout the centuries."
      },
      {
        id: "origin-species",
        title: "The Origin of Species",
        imageUrl: "https://cdn.shopify.com/s/files/1/0729/8580/4836/files/the_origin_of_species.png?v=1754688401",
        category: "classics",
        subcategory: "Scientific Literature",
        description: "Charles Darwin's revolutionary work fundamentally changed our understanding of life on Earth through his theory of evolution by natural selection. Darwin presents compelling evidence from his observations during the voyage of the Beagle and extensive research to support his groundbreaking ideas. This seminal text not only transformed biology but also had profound implications for philosophy, religion, and our understanding of humanity's place in the natural world."
      },
      {
        id: "secret-adversary",
        title: "The Secret Adversary",
        imageUrl: "https://cdn.shopify.com/s/files/1/0729/8580/4836/files/The_Secret_Adversary.png?v=1754688401",
        category: "mystery",
        subcategory: "Spy Thriller",
        description: "Agatha Christie's first Tommy and Tuppence mystery introduces the charming detective duo as they search for a missing woman and uncover a dangerous conspiracy. Set in post-World War I England, the novel combines elements of spy fiction with Christie's trademark puzzle-solving as Tommy and Tuppence navigate a world of secret documents and international intrigue. This exciting adventure showcases Christie's versatility beyond her famous Poirot and Miss Marple series."
      },
      {
        id: "railway-children",
        title: "The Railway Children",
        imageUrl: "https://cdn.shopify.com/s/files/1/0729/8580/4836/files/The_Railway_Children.png?v=1754688401",
        category: "classics",
        subcategory: "Children's Literature",
        description: "E. Nesbit's beloved children's novel follows Bobbie, Peter, and Phyllis as they adjust to life in the countryside after their father's mysterious disappearance. The children's adventures around the local railway station lead to friendships, discoveries, and ultimately the truth about their father's situation. Nesbit's warm storytelling and realistic portrayal of childhood emotions create a timeless tale about family, resilience, and the power of hope."
      },
      {
        id: "possessed-devils",
        title: "The Possessed (The Devils)",
        imageUrl: "https://cdn.shopify.com/s/files/1/0729/8580/4836/files/The_Possessed-_or_The_Devils.png?v=1754688401",
        category: "classics",
        subcategory: "Russian Literature",
        description: "Fyodor Dostoevsky's complex political novel explores the dangerous allure of revolutionary ideology in 19th-century Russia. Through the story of Nikolai Stavrogin and his involvement with a radical political group, Dostoevsky examines themes of nihilism, faith, and the corruption of idealistic movements. The novel's psychological depth and philosophical complexity make it essential reading for understanding both Russian literature and the broader questions about political extremism and human nature."
      }
    ];

    books.forEach(book => {
      this.books.set(book.id, book);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getAllBooks(): Promise<Book[]> {
    return Array.from(this.books.values());
  }

  async getBookById(id: string): Promise<Book | undefined> {
    return this.books.get(id);
  }

  async getBooksByCategory(category: string): Promise<Book[]> {
    return Array.from(this.books.values()).filter(book => 
      category === 'all' || book.category === category
    );
  }

  async createBook(insertBook: InsertBook): Promise<Book> {
    const book: Book = { ...insertBook };
    this.books.set(book.id, book);
    return book;
  }
}

export const storage = new MemStorage();
