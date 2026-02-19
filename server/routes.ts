import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactMessageSchema } from "@shared/schema";
import { z } from "zod";
import { fetchAllAnalytics, generateLeetCodeRatingProgression, generateCodeChefRatingProgression } from "./analytics";
import { sendContactEmail, sendConfirmationEmail } from "./email";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactMessageSchema.parse(req.body);
      
      // Store message in memory
      const message = await storage.createContactMessage(validatedData);
      
      // Send email notification
      const emailSent = await sendContactEmail({
        name: validatedData.name,
        email: validatedData.email,
        message: validatedData.message,
      });
      
      // Optionally send confirmation email to sender
      if (emailSent) {
        await sendConfirmationEmail({
          name: validatedData.name,
          email: validatedData.email,
          message: validatedData.message,
        });
      }
      
      res.status(201).json({ 
        success: true, 
        message: "Message sent successfully!",
        data: message,
        emailSent,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Validation error", 
          errors: error.errors 
        });
      } else {
        res.status(500).json({ 
          success: false, 
          message: "Failed to send message" 
        });
      }
    }
  });

  app.get("/api/contact", async (_req, res) => {
    try {
      const messages = await storage.getContactMessages();
      res.json({ success: true, data: messages });
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Failed to fetch messages" 
      });
    }
  });

  // Analytics API endpoint
  app.get("/api/analytics", async (_req, res) => {
    try {
      const analytics = await fetchAllAnalytics();
      
      // Generate rating progression based on actual profile data
      const leetcodeRatingProgression = generateLeetCodeRatingProgression();
      const codechefRatingProgression = generateCodeChefRatingProgression();

      res.json({
        success: true,
        data: {
          ...analytics,
          leetcodeRatingProgression,
          codechefRatingProgression,
        },
      });
    } catch (error) {
      console.error("Error fetching analytics:", error);
      res.status(500).json({
        success: false,
        message: "Failed to fetch analytics data",
        error: error instanceof Error ? error.message : "Unknown error",
      });
    }
  });

  return httpServer;
}
