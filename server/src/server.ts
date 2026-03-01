import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import aiRouter from "./routes/aiRoutes"

dotenv.config()
const app = express()

// CORS configuration
const corsOptions = {
  origin: process.env.CORS_ORIGIN || "http://localhost:5173",
  credentials: true
}
app.use(cors(corsOptions))
app.use(express.json())

app.use("/api/ai", aiRouter)

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`))
if (process.env.NODE_ENV === 'development') {
  console.log("Gemini key prefix:", process.env.GEMINI_API_KEY?.slice(0, 6))
}
