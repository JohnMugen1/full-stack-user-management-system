import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import sequelize from "./config/connection.js";
import userRoutes from "./routes/userRoutes.js";

dotenv.config();

const app = express();

// Global middlewares
app.use(cors());                               // allow requests from the React app
app.use(helmet());                             // adds security headers
app.use(express.json());                       // parse JSON bodies
app.use(express.urlencoded({ extended: true })); // parse URL-encoded form data

// User routes
app.use("/users", userRoutes);

// Default route
app.get("/", (req, res) => {
  res.send("Welcome to your express application.");
});

// Connect to the database, create tables if missing, then start the server
const PORT = process.env.PORT || 3001;

sequelize
  .sync()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Unable to connect to the database:", error);
  });