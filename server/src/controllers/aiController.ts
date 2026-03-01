import { Request, Response } from "express"
import dotenv from "dotenv"
dotenv.config()
import { GoogleGenerativeAI } from "@google/generative-ai"

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!)
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" })

export async function handleLLM(req: Request, res: Response) {
  try {
    const { prompt } = req.body
    const result = await model.generateContent(prompt)
    res.json({ reply: result.response.text() })
  } catch (err) {
    console.error("Gemini error:", err)
    res.status(500).json({ error: "Failed to generate response" })
  }
}

export async function handleResumeAndJob(req: Request, res: Response) {
  try {
    const { resume, job } = req.body
    const prompt = `
    You are a professional job application writer.
    Given the user's resume and the job description below,
    rewrite the resume to highlight matching skills and generate a short, modern cover letter.

    Return JSON like this:
    {
      "resume": "...",
      "coverLetter": "..."
    }

    Resume:
    ${resume}

    Job Description:
    ${job}
    `

    const result = await model.generateContent(prompt)
    const text = result.response.text()

    try {
      res.json(JSON.parse(text))
    } catch {
      res.json({ rawOutput: text })
    }
  } catch (err) {
    console.error("Gemini error:", err)
    res.status(500).json({ error: "Failed to process resume and job" })
  }
}
export const handleCoverLetter = async (req: Request, res: Response) => {
  const { resume, job } = req.body;
  try {
    const result = await model.generateContent([
      `Generate a professional, human-sounding cover letter based on this resume and job:`,
      `Resume: ${resume}`,
      `Job: ${job}`
    ]);
    res.json({ rawOutput: result.response.text() });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const handleSummary = async (req: Request, res: Response) => {
  const { resume } = req.body;
  try {
    const result = await model.generateContent([
      `Summarize this resume into 5-7 key highlights and skills. Focus on the most impressive achievements and technical skills:`,
      `Resume: ${resume}`,
      `Format as bullet points.`
    ]);
    res.json({ rawOutput: result.response.text() });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const handleInterview = async (req: Request, res: Response) => {
  const { resume, job } = req.body;
  try {
    const result = await model.generateContent([
      `Generate 8-10 interview questions based on this resume and job description. Focus on technical skills, experience, and behavioral questions:`,
      `Resume: ${resume}`,
      `Job: ${job}`,
      `Format as a numbered list with clear, specific questions.`
    ]);
    res.json({ rawOutput: result.response.text() });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const handlePDFUpload = async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No PDF file uploaded' });
    }

    const { extractTextFromPDF } = await import('../utils/pdfUtils');
    const resumeText = await extractTextFromPDF(req.file.buffer);

    // Generate summary of the extracted resume text
    const result = await model.generateContent([
      `Analyze this resume and provide a comprehensive summary with key highlights, skills, and achievements:`,
      `Resume: ${resumeText}`,
      `Format as bullet points with clear sections.`
    ]);

    res.json({ rawOutput: result.response.text() });
  } catch (error: any) {
    console.error('PDF processing error:', error);
    res.status(500).json({ error: error.message || 'Failed to process PDF' });
  }
};
