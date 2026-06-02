import express, { type Request, Response, NextFunction } from "express";
import { storage } from "../server/storage";
import { insertContactMessageSchema } from "../shared/schema";
import { z } from "zod";
import { fetchAllAnalytics, generateLeetCodeRatingProgression, generateCodeChefRatingProgression } from "../server/analytics";
import { sendContactEmail, sendConfirmationEmail } from "../server/email";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.post("/api/contact", async (req, res) => {
  try {
    const validatedData = insertContactMessageSchema.parse(req.body);
    const message = await storage.createContactMessage(validatedData);

    const emailSent = await sendContactEmail({
      name: validatedData.name,
      email: validatedData.email,
      message: validatedData.message,
    });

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
        errors: error.errors,
      });
    } else {
      res.status(500).json({
        success: false,
        message: "Failed to send message",
      });
    }
  }
});

app.get("/api/contact", async (_req, res) => {
  try {
    const messages = await storage.getContactMessages();
    res.json({ success: true, data: messages });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch messages" });
  }
});

app.get("/api/analytics", async (_req, res) => {
  try {
    const analytics = await fetchAllAnalytics();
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

app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  const status = err.status || err.statusCode || 500;
  const message = err.message || "Internal Server Error";
  res.status(status).json({ message });
});

export default app;
