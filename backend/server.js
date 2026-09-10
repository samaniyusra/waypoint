import express from "express";
import dotenv from "dotenv";
dotenv.config();

import userRouters from "./routes/userRoutes.js";
import { connectDB } from "./lib/db.js";
import PostRouters from "./routes/postRoutes.js";
import exploreRouter from "./routes/exploreRouter.js";
import chatRoutes from "./routes/chatRoutes.js";
import geocodeRouter from "./routes/MapRoutes/geocodeRoutes.js";
import locationRouter from "./routes/MapRoutes/locationRoutes.js";
import uploadRouter from "./routes/MapRoutes/uploadRoutes.js";
import placeRouter from "./routes/MapRoutes/placesRoute.js";
import routeRouter from "./routes/MapRoutes/routeRoutes.js";
import streetViewRouter from "./routes/MapRoutes/streetRoutes.js";
import conversationRoutes from "./routes/conversationRoutes.js";
import cookieParser from "cookie-parser";
import commentRoutes from "./routes/commentRoutes.js";
import cors from "cors";

const app = express();

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));
app.use(cookieParser());

const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:3000",
  "https://way-point-blush.vercel.app",
];

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (e.g. mobile apps, curl) or matched origins
      if (!origin || allowedOrigins.includes(origin) || origin.endsWith(".vercel.app")) {
        callback(null, true);
      } else {
        callback(null, true);
      }
    },
    credentials: true,
  })
);

app.get("/", (req, res) => {
  res.send("WayPoint Backend API is running");
});

// API Routes
app.use("/api/users", userRouters);
app.use("/api/posts", PostRouters);
app.use("/api/explore", exploreRouter);
app.use("/api/chat", chatRoutes);
app.use("/api/map/geocode", geocodeRouter);
app.use("/api/map/location", locationRouter);
app.use("/api/map/upload", uploadRouter);
app.use("/api/map/places", placeRouter);
app.use("/api/map/route", routeRouter);
app.use("/api/map/streetview", streetViewRouter);
app.use("/api/conversations", conversationRoutes);
app.use("/api/comments", commentRoutes);

// Global Error Handler
app.use((err, req, res, next) => {
  console.error("Unhandled Error:", err.stack);
  res.status(500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {
  console.log(`Server running on port ${PORT}`);
  await connectDB();
});