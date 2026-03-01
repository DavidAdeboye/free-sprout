const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export async function generateResume(resume: string, job: string, mode: string) {
  const requestBody: any = { resume };

  // Only include job description for modes that need it
  if (mode !== 'summary') {
    requestBody.job = job;
  }

  const res = await fetch(`${API_BASE_URL}/ai/${mode}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(requestBody),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({ error: 'Unknown error' }));
    throw new Error(errorData.error || "Failed to generate content");
  }

  const data = await res.json();
  return data.rawOutput || data.resume || data.coverLetter || JSON.stringify(data, null, 2);
}
