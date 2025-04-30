import { pgTable, text, serial, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Keep the users table (required by auth)
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

// Stories table for resistance stories
export const stories = pgTable("stories", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  subtitle: text("subtitle").notNull(),
  description: text("description").notNull(),
  spotifyUrl: text("spotify_url").notNull(),
  spotifyEmbedId: text("spotify_embed_id").notNull(),
  audioFile: text("audio_file").notNull().default(""),
  duration: text("duration").notNull(),
  location: text("location").notNull(),
  timeframe: text("timeframe").notNull(),
  imageUrl: text("image_url").notNull(),
});

export const insertStorySchema = createInsertSchema(stories).omit({
  id: true,
});

// Locations table for map points
export const locations = pgTable("locations", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  posX: integer("pos_x").notNull(),
  posY: integer("pos_y").notNull(),
  storyId: integer("story_id").notNull(),
});

export const insertLocationSchema = createInsertSchema(locations).omit({
  id: true,
});

// Timeline events
export const timelineEvents = pgTable("timeline_events", {
  id: serial("id").primaryKey(),
  year: text("year").notNull(),
  date: text("date").notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  position: text("position").notNull(), // "left" or "right"
});

export const insertTimelineEventSchema = createInsertSchema(timelineEvents).omit({
  id: true,
});

// Memorial entries
export const memorials = pgTable("memorials", {
  id: serial("id").primaryKey(),
  name: text("name"),
  message: text("message").notNull(),
  date: timestamp("date").notNull(),
  isCandle: boolean("is_candle").notNull(),
});

export const insertMemorialSchema = createInsertSchema(memorials).omit({
  id: true,
  date: true,
}).extend({
  name: z.string().optional(),
  message: z.string().min(1, "Bericht is vereist"),
  isCandle: z.boolean().default(false),
});

// Export types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type Story = typeof stories.$inferSelect;
export type InsertStory = z.infer<typeof insertStorySchema>;

export type Location = typeof locations.$inferSelect;
export type InsertLocation = z.infer<typeof insertLocationSchema>;

export type TimelineEvent = typeof timelineEvents.$inferSelect;
export type InsertTimelineEvent = z.infer<typeof insertTimelineEventSchema>;

export type Memorial = typeof memorials.$inferSelect;
export type InsertMemorial = z.infer<typeof insertMemorialSchema>;
