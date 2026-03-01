import express from "express"
import axios from "axios"

const router = express.Router()

router.get("/", async (_req, res) => {
  try {
    const response = await axios.get("https://remoteok.io/api")
    // Skip first element (metadata)
    const jobs = response.data.slice(1, 15).map((j: any) => ({
      id: j.id,
      title: j.position,
      company: j.company,
      description: j.description.replace(/<[^>]*>?/gm, ""), // strip HTML
      url: j.url,
    }))
    res.json(jobs)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: "Failed to fetch jobs" })
  }
})

export default router
