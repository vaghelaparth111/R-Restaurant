import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import dns from "dns";

import { dbConnection } from "./database/dbconnection.js";
import { ErrorMiddleware } from "./error/error.js";
import reservationRouter from "./routes/reservationRoutes.js";

// Configure DNS
dns.setServers(["8.8.8.8", "8.8.4.4"]);

// Load Environment Variables
dotenv.config({ path: "./config/config.env" });

const app = express();

// Middleware
app.use(
  cors({
    origin: [process.env.FRONTEND_URL],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/v1/reservation", reservationRouter);

// Database Connection
dbConnection();

// Error Middleware
app.use(ErrorMiddleware);

export default app;