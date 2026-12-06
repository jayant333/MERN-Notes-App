import express from "express";
import cors from "cors";
import { config } from "dotenv";

const app = express();

app.use(cors({ origin: config.corsOrigin }));

export default app;
