import express from "express"
import cors from "cors"
import dotenv from "dotenv"

import jobRoutes from "./routes/jobs"
import aiRoutes from "./routes/ai"

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())

// Routes
app.use("/api/jobs", jobRoutes)
app.use("/api/ai", aiRoutes)

export default app
