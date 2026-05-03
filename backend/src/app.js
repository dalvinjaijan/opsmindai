import express from "express"
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import authRoute from "./routes/authRoute.js"
import adminRoute from './routes/adminRoutes.js'

dotenv.config()
const app = express()
app.use(cors())
app.use(express.json())

mongoose
  .connect(process.env.M0NGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

  app.use('/api',authRoute)
  app.use('/api/admin',adminRoute)

export default app 