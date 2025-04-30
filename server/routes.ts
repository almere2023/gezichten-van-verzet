import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";
import { insertMemorialSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // API routes
  
  // Get all stories
  app.get('/api/stories', async (req, res) => {
    try {
      const stories = await storage.getAllStories();
      res.json(stories);
    } catch (error) {
      console.error('Error fetching stories:', error);
      res.status(500).json({ message: 'Error fetching stories' });
    }
  });

  // Get story by ID
  app.get('/api/stories/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: 'Invalid story ID' });
      }
      
      const story = await storage.getStory(id);
      if (!story) {
        return res.status(404).json({ message: 'Story not found' });
      }
      
      res.json(story);
    } catch (error) {
      console.error('Error fetching story:', error);
      res.status(500).json({ message: 'Error fetching story' });
    }
  });

  // Get all locations
  app.get('/api/locations', async (req, res) => {
    try {
      const locations = await storage.getAllLocations();
      res.json(locations);
    } catch (error) {
      console.error('Error fetching locations:', error);
      res.status(500).json({ message: 'Error fetching locations' });
    }
  });

  // Get all timeline events
  app.get('/api/timeline-events', async (req, res) => {
    try {
      const events = await storage.getAllTimelineEvents();
      res.json(events);
    } catch (error) {
      console.error('Error fetching timeline events:', error);
      res.status(500).json({ message: 'Error fetching timeline events' });
    }
  });

  // Get all memorials
  app.get('/api/memorials', async (req, res) => {
    try {
      const memorials = await storage.getAllMemorials();
      res.json(memorials);
    } catch (error) {
      console.error('Error fetching memorials:', error);
      res.status(500).json({ message: 'Error fetching memorials' });
    }
  });

  // Add a new memorial
  app.post('/api/memorials', async (req, res) => {
    try {
      const memorialData = insertMemorialSchema.parse(req.body);
      
      const newMemorial = await storage.createMemorial({
        ...memorialData,
        date: new Date(),
      });
      
      res.status(201).json(newMemorial);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: 'Validation error', 
          errors: error.errors 
        });
      }
      
      console.error('Error creating memorial:', error);
      res.status(500).json({ message: 'Error creating memorial' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
