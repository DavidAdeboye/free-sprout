import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv"
dotenv.config()
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

export async function generateResumeAndCoverLetter(resume: string, job: string) {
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
`;

  try {
    const result = await model.generateContent(prompt);
    const text = result.response.text();

    // Try parsing the Gemini response as JSON
    try {
      return JSON.parse(text);
    } catch {
      return { rawOutput: text };
    }
  } catch (err: any) {
    console.error("Gemini error:", err);
    return { error: "Failed to generate resume and cover letter." };
  }
}
