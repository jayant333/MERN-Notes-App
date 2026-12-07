import "dotenv/config";
import app from "./app.js";
import { config } from "./config/config.js";
import { connectDB } from "./config/db.js";

const PORT = config.port;

const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`server running on port http://localhost:${PORT}`);
  });
};

startServer();
