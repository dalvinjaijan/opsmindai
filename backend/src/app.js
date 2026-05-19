import express from "express"
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import authRoute from "./routes/authRoute.js"
import adminRoute from './routes/adminRoutes.js'
import cookieParser from "cookie-parser"
import chatRoute from './routes/chatRoute.js'


dotenv.config()
const app = express()
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));
app.use(express.json())
app.use(cookieParser())

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

  app.use('/api/auth',authRoute)
app.use('/api/admin', adminRoute)
  app.use("/api/chat", chatRoute);

export default app 