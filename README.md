# Indian Legal AI - Frontend

A modern, AI-powered legal assistant platform for Indian law with document analysis, case law search, chatbot, and document generation capabilities.

## Features

✅ **Legal Q&A Chatbot** - Interactive AI assistant for legal questions
✅ **Document Analysis** - Upload and analyze legal documents
✅ **Case Law Search** - Search through Indian case law database
✅ **Document Generation** - Generate legal documents with AI

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **HTTP Client**: Axios
- **Deployment**: Vercel

## Prerequisites

- Node.js 18+ installed
- Backend API running at: `https://indian-legal-ai-backend.onrender.com`

## Local Development Setup

### 1. Extract the ZIP file to your desired location

### 2. Install Dependencies

Open terminal in the project folder and run:

```bash
npm install
```

### 3. Environment Setup

The `.env.local` file is already configured with:
```
NEXT_PUBLIC_API_URL=https://indian-legal-ai-backend.onrender.com
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deploy to Vercel - Step by Step

### STEP 1: Push Code to GitHub

1. **Create a new repository on GitHub**:
   - Go to [github.com/new](https://github.com/new)
   - Repository name: `indian-legal-ai-frontend`
   - Make it **Public** or **Private** (your choice)
   - **DO NOT** initialize with README, .gitignore, or license
   - Click "Create repository"

2. **Push your code** (run these commands in your project folder):

```bash
# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Indian Legal AI Frontend"

# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/indian-legal-ai-frontend.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### STEP 2: Deploy on Vercel

1. **Go to Vercel**:
   - Visit [vercel.com](https://vercel.com)
   - Click "Sign Up" or "Login"
   - **Sign in with GitHub** (recommended)

2. **Import Your Project**:
   - Click "Add New..." → "Project"
   - You'll see your GitHub repositories
   - Find `indian-legal-ai-frontend`
   - Click "Import"

3. **Configure Build Settings** (Vercel auto-detects these, but verify):
   - **Framework Preset**: Next.js ✓
   - **Root Directory**: `./`
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`
   - **Install Command**: `npm install`

4. **Add Environment Variable** (CRITICAL STEP):
   - Expand "Environment Variables" section
   - Add variable:
     - **Name**: `NEXT_PUBLIC_API_URL`
     - **Value**: `https://indian-legal-ai-backend.onrender.com`
   - Click "Add"

5. **Deploy**:
   - Click "Deploy" button
   - Wait 2-3 minutes for build to complete
   - ✅ Your app will be live at: `https://your-project-name.vercel.app`

### STEP 3: Test Your Deployment

1. Open the Vercel URL
2. Try each feature:
   - Legal Assistant (chatbot)
   - Document Analysis
   - Case Law Search
   - Document Generation

## Common Build Errors & Solutions

### Error: "Module not found"

**Solution**: Make sure all dependencies are installed
```bash
npm install
```

### Error: "Environment variable not defined"

**Solution**: 
1. Go to Vercel Dashboard
2. Select your project
3. Go to Settings → Environment Variables
4. Add `NEXT_PUBLIC_API_URL` = `https://indian-legal-ai-backend.onrender.com`
5. Redeploy: Deployments → Click "..." → Redeploy

### Error: "Build failed with exit code 1"

**Solution**: Check Vercel build logs for specific error. Common causes:
- TypeScript errors (this project is already configured correctly)
- Missing dependencies (run `npm install` locally to verify)

### App Deploys but Shows Blank Page

**Solution**:
1. Open browser console (F12)
2. Check for CORS errors
3. Verify backend is running: Visit `https://indian-legal-ai-backend.onrender.com/health`
4. Check if environment variable is set in Vercel

### API Returns 404 or CORS Error

**Solution**:
1. Verify your backend API endpoints match:
   - `/api/chat`
   - `/api/analyze-document`
   - `/api/search-cases`
   - `/api/generate-document`
2. Check backend CORS settings allow your Vercel domain

## Project Structure

```
indian-legal-ai-frontend/
├── app/
│   ├── globals.css          # Global styles with Tailwind
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Main page with navigation
├── components/
│   ├── LegalChatbot.tsx      # Q&A chatbot component
│   ├── DocumentAnalysis.tsx  # Document upload & analysis
│   ├── CaseLawSearch.tsx     # Case law search
│   └── DocumentGeneration.tsx # Document generation
├── .env.local                # Environment variables (local only)
├── .gitignore                # Git ignore rules
├── package.json              # Dependencies
├── tailwind.config.js        # Tailwind configuration
├── next.config.js            # Next.js configuration
├── tsconfig.json             # TypeScript configuration
└── README.md                 # This file
```

## API Endpoints Used

The frontend connects to these backend endpoints:

- `POST /api/chat` - Legal Q&A chatbot
- `POST /api/analyze-document` - Document analysis (multipart/form-data)
- `POST /api/search-cases` - Case law search
- `POST /api/generate-document` - Document generation

## Making Changes After Deployment

1. Make your changes locally
2. Test with `npm run dev`
3. Commit and push to GitHub:
```bash
git add .
git commit -m "Your change description"
git push
```
4. Vercel automatically redeploys when you push to GitHub!

## Quick Commands Reference

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production (test locally)
npm run build

# Start production server (after build)
npm start

# Check for TypeScript errors
npm run lint
```

## Support & Debugging

If something doesn't work:

1. **Check Vercel Logs**:
   - Go to your project in Vercel
   - Click "Deployments"
   - Click on the latest deployment
   - Check "Build Logs" and "Runtime Logs"

2. **Check Browser Console**:
   - Press F12 in your browser
   - Look for errors in Console tab
   - Check Network tab for failed API calls

3. **Verify Backend**:
   - Test: `https://indian-legal-ai-backend.onrender.com/health`
   - Should return status OK

## License

MIT

---

**Need Help?** Check the troubleshooting section above or review Vercel deployment logs for specific error messages.
