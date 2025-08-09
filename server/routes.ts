import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all books
  app.get("/api/books", async (req, res) => {
    try {
      const books = await storage.getAllBooks();
      res.json(books);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch books" });
    }
  });

  // Get book by ID
  app.get("/api/books/:id", async (req, res) => {
    try {
      const book = await storage.getBookById(req.params.id);
      if (!book) {
        return res.status(404).json({ message: "Book not found" });
      }
      res.json(book);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch book" });
    }
  });

  // Get books by category
  app.get("/api/books/category/:category", async (req, res) => {
    try {
      const books = await storage.getBooksByCategory(req.params.category);
      res.json(books);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch books by category" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
