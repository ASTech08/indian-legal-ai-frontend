# 🚀 QUICK DEPLOYMENT GUIDE

Follow these steps in order. Don't skip any step!

## ✅ STEP 1: Setup Locally (5 minutes)

1. Extract the ZIP file
2. Open terminal in the `indian-legal-ai-frontend` folder
3. Run: `npm install`
4. Run: `npm run dev`
5. Open: http://localhost:3000
6. ✅ Verify all 4 features work (chatbot, analysis, search, generate)

---

## ✅ STEP 2: Push to GitHub (3 minutes)

1. Go to https://github.com/new
2. Create repository: `indian-legal-ai-frontend`
3. Make it **Public**
4. **Don't** add README/gitignore/license
5. Click "Create repository"

In your terminal (in project folder):

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/indian-legal-ai-frontend.git
git branch -M main
git push -u origin main
```

✅ Verify: Refresh GitHub page - you should see all files

---

## ✅ STEP 3: Deploy on Vercel (5 minutes)

### A. Sign Up/Login

1. Go to https://vercel.com
2. Click "Sign Up" (or "Login")
3. Choose "Continue with GitHub"
4. Authorize Vercel

### B. Import Project

1. Click "Add New..." → "Project"
2. Find: `indian-legal-ai-frontend`
3. Click "Import"

### C. Configure (IMPORTANT!)

Vercel will show configuration screen:

- Framework: **Next.js** ✓ (auto-detected)
- Root Directory: **./** ✓
- Build Command: `npm run build` ✓
- Output Directory: `.next` ✓

**🔴 CRITICAL: Environment Variables**

1. Click "Environment Variables" (expand if collapsed)
2. Add this variable:
   - Name: `NEXT_PUBLIC_API_URL`
   - Value: `https://indian-legal-ai-backend.onrender.com`
3. Click "Add"

### D. Deploy!

1. Click "Deploy" button
2. Wait 2-3 minutes (watch the build logs)
3. ✅ Success! Click "Visit" or copy the URL

---

## ✅ STEP 4: Test Deployment (2 minutes)

Open your Vercel URL and test:

- [ ] Legal Assistant chatbot works
- [ ] Document Analysis accepts files
- [ ] Case Law Search returns results
- [ ] Document Generation creates documents

---

## 🆘 IF BUILD FAILS

### Check 1: Environment Variable

1. Go to Vercel Dashboard
2. Click your project
3. Settings → Environment Variables
4. Verify `NEXT_PUBLIC_API_URL` exists
5. If missing, add it and redeploy

### Check 2: Build Logs

1. Go to Deployments tab
2. Click on failed deployment
3. Read "Build Logs"
4. Look for the error message

### Common Errors:

**"Module not found"**
→ Run `npm install` locally first, then push to GitHub again

**"Environment variable not defined"**
→ Add the environment variable in Vercel settings

**"Build failed with exit code 1"**
→ Check build logs for specific TypeScript/ESLint errors

---

## 🔄 Making Updates After Deployment

1. Make changes locally
2. Test: `npm run dev`
3. Commit and push:
```bash
git add .
git commit -m "Updated feature X"
git push
```
4. Vercel auto-deploys! (takes 2-3 min)

---

## 📞 Need Help?

1. Check browser console (F12) for errors
2. Check Vercel deployment logs
3. Verify backend is running: https://indian-legal-ai-backend.onrender.com/health

---

**🎉 That's it! Your app should be live at: `https://your-project.vercel.app`**
