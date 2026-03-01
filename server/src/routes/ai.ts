import express from "express"
import { handleLLM } from "../controllers/aiController"
import { generateResumeAndCoverLetter } from "../utils/llm"

const router = express.Router()

router.post("/", handleLLM);
router.post("/match", async (req, res) => {
  try {
    const job = req.body

    const baseResume = `
    David Adeboye – Full Stack Developer
    Skills: React, Next.js, Node.js, TypeScript, FastAPI, PostgreSQL
    Projects: AI Legal Assistant, Emoji Suggestion App, 3D Car Showcase
    `

    const aiResponse = await generateResumeAndCoverLetter(baseResume, job.description)
    res.json(aiResponse)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: "AI processing failed" })
  }
})

export default router
