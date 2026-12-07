import express from "express";
import cors from "cors";
import { config } from "dotenv";
import authRoutes from "./src/routes/auth.routes.js";

const app = express();

app.use(cors({ origin: config.corsOrigin }));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//auth routes
app.use("/api/auth", authRoutes);

export default app;
