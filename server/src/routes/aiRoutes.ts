import express from "express"
import { handleCoverLetter, handleInterview, handleLLM, handleResumeAndJob, handleSummary, handlePDFUpload } from "../controllers/aiController"
import { upload } from "../utils/pdfUtils"

const router = express.Router()

router.post("/", handleLLM)
router.post("/resume", handleResumeAndJob)
router.post("/coverletter", handleCoverLetter)
router.post("/interview", handleInterview)
 router.post("/summary", handleSummary)
 router.post("/upload-pdf", upload.single('pdf'), handlePDFUpload)

export default router
