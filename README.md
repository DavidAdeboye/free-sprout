# AI Career Assistant 🚀

A modern, AI-powered career assistant that helps you optimize your resume, generate cover letters, create interview questions, and analyze PDF resumes using Google's Gemini AI.

![AI Career Assistant](https://img.shields.io/badge/AI-Powered-4285f4?style=for-the-badge&logo=google&logoColor=white)
![React](https://img.shields.io/badge/React-19.1.1-61dafb?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178c6?style=for-the-badge&logo=typescript&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.1.16-38bdf8?style=for-the-badge&logo=tailwind-css&logoColor=white)

## ✨ Features

- 🎯 **Resume Improvement** - AI-powered resume optimization and enhancement
- 📝 **Cover Letter Generation** - Professional, job-specific cover letters
- ❓ **Interview Questions** - Generate relevant interview questions based on your resume and target job
- 📋 **Resume Summarization** - Extract key highlights and achievements from long resumes
- 📄 **PDF Upload & Analysis** - Upload PDF resumes for automatic text extraction and analysis
- 🌟 **Modern Glass UI** - Beautiful, responsive design with glassmorphism effects
- 📱 **Responsive Design** - Works perfectly on desktop and mobile devices

## 🏗️ Architecture

```
free-sprout/
├── frontend/          # React + TypeScript + Vite
│   ├── src/
│   │   ├── components/
│   │   │   └── ResumeForm.tsx
│   │   ├── utils/
│   │   │   └── api.ts
│   │   └── App.tsx
│   ├── .env
│   └── package.json
└── server/            # Express.js + TypeScript
    ├── src/
    │   ├── controllers/
    │   │   └── aiController.ts
    │   ├── routes/
    │   │   └── aiRoutes.ts
    │   ├── utils/
    │   │   ├── llm.ts
    │   │   └── pdfUtils.ts
    │   └── server.ts
    └── .env
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Google Gemini API key (get one from [Google AI Studio](https://aistudio.google.com/app/apikey))

### 1. Clone and Setup

```bash
git clone <your-repo-url>
cd free-sprout

# Setup server
cd server
cp .env.example .env
# Edit .env and add your GEMINI_API_KEY

# Setup client
cd ../frontend
cp .env.example .env
```

### 2. Install Dependencies

```bash
# Server dependencies
cd server
npm install

# Client dependencies
cd ../frontend
npm install
```

### 3. Configure Environment Variables

#### Server (.env)
```env
# Server Environment Variables
PORT=5000
NODE_ENV=development

# Gemini AI API Key (replace with your actual key)
GEMINI_API_KEY=your_gemini_api_key_here

# CORS Settings
CORS_ORIGIN=http://localhost:5173
```

#### Client (.env)
```env
# Frontend Environment Variables
VITE_API_BASE_URL=http://localhost:5000/api
```

### 4. Run the Application

```bash
# Terminal 1 - Start the server
cd server
npm run dev

# Terminal 2 - Start the frontend
cd frontend
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser!

## 🎨 UI Features

- **Glassmorphism Design**: Modern glass-like effects with backdrop blur
- **Responsive Layout**: Optimized for all screen sizes
- **Dynamic Forms**: Context-aware form fields based on selected task
- **Copy to Clipboard**: Easy copying of generated content
- **Error Handling**: User-friendly error messages and loading states
- **File Upload**: Drag-and-drop PDF upload with validation

## 🔧 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/ai/resume` | Improve and optimize resume |
| POST | `/api/ai/coverletter` | Generate job-specific cover letter |
| POST | `/api/ai/interview` | Generate interview questions |
| POST | `/api/ai/summary` | Summarize resume highlights |
| POST | `/api/ai/upload-pdf` | Upload and analyze PDF resume |

### Request/Response Format

```typescript
// Request
{
  "resume": "Your resume text",
  "job": "Job description (optional for summary)"
}

// Response
{
  "rawOutput": "AI-generated content"
}
```

## 🚀 Deployment

### Production Environment Variables

#### Server
```env
PORT=5000
NODE_ENV=production
GEMINI_API_KEY=your_production_key
CORS_ORIGIN=https://yourdomain.com
```

#### Client
```env
VITE_API_BASE_URL=https://your-api-domain.com/api
```

### Deploy to Production

#### Option 1: Railway
1. Connect your GitHub repo to Railway
2. Add environment variables in Railway dashboard
3. Deploy automatically on git push

#### Option 2: Render
1. Connect your GitHub repo to Render
2. Create a new Web Service for the server
3. Add environment variables in Render dashboard
4. Deploy frontend to Vercel/Netlify

#### Option 3: Manual Deployment
```bash
# Build and deploy server
cd server
npm run build
npm start

# Build and deploy frontend
cd frontend
npm run build
# Serve dist/ folder on your hosting provider
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Google Gemini AI for powering the AI features
- TailwindCSS for the beautiful UI components
- React and TypeScript for the robust frontend framework
- Express.js for the reliable backend API

## 🐛 Troubleshooting

### Common Issues

1. **CORS Errors**: Make sure `CORS_ORIGIN` in server .env matches your frontend URL
2. **Gemini API Errors**: Verify your API key is valid and has sufficient quota
3. **File Upload Issues**: Check file size limits (currently 10MB) and PDF format
4. **Build Errors**: Ensure all dependencies are installed with `npm install`

### Getting Help

If you encounter issues:
1. Check the browser console for errors
2. Verify environment variables are set correctly
3. Check server logs for backend errors
4. Ensure all dependencies are installed

---

**Made with ❤️ and AI** | Transform your career with intelligent automation!
