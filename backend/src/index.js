import dns from 'node:dns';
dns.setDefaultResultOrder('ipv4first');

import dotenv from "dotenv";
dotenv.config();

import express from "express";
import {connectDB} from "./lib/db.js"
import authRoutes from "./routes/auth.route.js";


const app = express();

const PORT =process.env.PORT||5001

app.use(express.json());
app.use("/api/auth",authRoutes);
app.listen(5001, () => {
  console.log("Server running on port PORT:"+PORT);
  connectDB()
});