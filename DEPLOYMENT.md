#  Deployment Guide - Netlify

## Quick Start (5 minutes)

### Method 1: GitHub + Netlify (Recommended)

#### Step 1: Create GitHub Repository

1. Go to [GitHub.com](https://github.com) and create a new repository
2. Name it \portfolio\ or any name you prefer
3. Don't initialize with README (we already have one)

#### Step 2: Push Code to GitHub

Open a new terminal in the project folder and run:

\\\ash
cd C:\\xampp\\htdocs\\portfolio

# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Professional portfolio website"

# Add your repository as remote (replace with your URL)
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git

# Push to GitHub
git branch -M main
git push -u origin main
\\\

#### Step 3: Deploy on Netlify

1. Go to [netlify.com](https://www.netlify.com/)
2. Sign up / Log in (use GitHub account for easiest setup)
3. Click **"Add new site"**  **"Import an existing project"**
4. Choose **"Deploy with GitHub"**
5. Authorize Netlify to access your GitHub
6. Select your \portfolio\ repository
7. Netlify will auto-detect settings:
   - **Build command:** \
pm run build\
   - **Publish directory:** \.next\
   - **Branch:** \main\
8. Click **"Deploy site"**

#### Step 4: Wait for Deployment

- First build takes 2-3 minutes
- You'll get a random URL like: \https://random-name-123.netlify.app\
- Site will automatically redeploy on every git push!

#### Step 5: Custom Domain (Optional)

1. In Netlify dashboard, go to **"Domain settings"**
2. Click **"Add custom domain"**
3. Follow instructions to:
   - Use a Netlify subdomain: \yourname.netlify.app\
   - Or connect your own domain

---

### Method 2: Netlify CLI (For Advanced Users)

#### Step 1: Install Netlify CLI

\\\ash
npm install -g netlify-cli
\\\

#### Step 2: Login

\\\ash
netlify login
\\\

This opens a browser window to authenticate.

#### Step 3: Deploy

\\\ash
cd C:\\xampp\\htdocs\\portfolio

# Deploy for the first time
netlify init

# Or deploy directly
netlify deploy --prod
\\\

Follow the prompts to:
- Create a new site or link to existing
- Set build command: \
pm run build\
- Set publish directory: \.next\

---

### Method 3: Manual Deploy (Quick Test)

1. Build your project:
\\\ash
cd C:\\xampp\\htdocs\\portfolio
npm run build
\\\

2. Go to [Netlify Dashboard](https://app.netlify.com/)
3. Drag and drop your entire project folder
4. Wait for deployment

**Note:** Manual deploys don't auto-update. Use GitHub method for automatic deployments.

---

##  Environment Variables (If Needed)

If you add contact form backends or APIs later:

1. In Netlify dashboard  **Site settings**  **Environment variables**
2. Add your variables (e.g., \EMAIL_API_KEY\)
3. Redeploy the site

---

##  Update Your Portfolio Content

### Before Deploying:

1. Open \pp/data/portfolio.ts\
2. Update ALL placeholder content with your actual information:
   - Personal details (name, email, phone, links)
   - Professional summary
   - Skills and technologies
   - Work experience
   - Projects (with GitHub/demo links)
   - Education and certifications

### After Updating:

\\\ash
git add .
git commit -m "Updated portfolio content"
git push
\\\

Netlify will automatically rebuild and deploy!

---

##  Deployment Checklist

- [ ] Updated \pp/data/portfolio.ts\ with your real information
- [ ] Tested locally with \
pm run dev\
- [ ] Added project screenshots to \public/projects/\ (optional)
- [ ] Created GitHub repository
- [ ] Pushed code to GitHub
- [ ] Connected repository to Netlify
- [ ] Verified deployment succeeded
- [ ] Tested live site on mobile and desktop
- [ ] Set up custom domain (optional)

---

##  Troubleshooting

### Build Fails on Netlify

**Error: "Command failed with exit code 1"**
- Check build logs in Netlify dashboard
- Ensure all dependencies are in \package.json\
- Try building locally first: \
pm run build\

**Error: "Module not found"**
- Clear cache in Netlify: **Deploys**  **Trigger deploy**  **Clear cache and deploy**

### Site is Blank

- Check browser console for errors (F12)
- Verify \
etlify.toml\ is in root directory
- Ensure publish directory is set to \.next\

### Changes Not Showing

- Check if deployment succeeded in Netlify dashboard
- Clear browser cache (Ctrl + Shift + R / Cmd + Shift + R)
- Wait 2-3 minutes for CDN to update

---

##  Test Your Live Site

After deployment, test on:
- Desktop browser
- Mobile device
- Different browsers (Chrome, Firefox, Safari)
- Check all links work
- Test contact form
- Verify social media links

---

##  You're Live!

Share your portfolio:
- Add to LinkedIn profile
- Include in resume
- Share on Twitter/X
- Add to GitHub profile README

**Portfolio URL:** \https://your-site-name.netlify.app\

---

##  Making Updates

To update your portfolio after deployment:

1. Edit files locally
2. Test: \
pm run dev\
3. Commit: \git add . && git commit -m "Update description"\
4. Push: \git push\
5. Netlify automatically deploys in 2-3 minutes!

---

**Need help?** Check [Netlify Documentation](https://docs.netlify.com/) or the main README.md file.
