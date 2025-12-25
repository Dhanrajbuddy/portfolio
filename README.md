# Professional Portfolio Website

A modern, responsive portfolio website built with Next.js 16, TypeScript, Tailwind CSS, and Framer Motion.

##  Features

-  Modern, clean design with smooth animations
-  Fully responsive across all devices
-  Beautiful gradient effects and hover interactions
-  Dark mode support (system preference)
-  Fast loading with Next.js 16 and Turbopack
-  Contact form with validation
-  SEO optimized
-  Ready for Netlify deployment

##  Sections

- **Hero** - Eye-catching introduction with call-to-actions
- **About** - Professional summary and highlights
- **Skills** - Technical skills organized by category
- **Experience** - Work history with timeline
- **Projects** - Featured projects with technologies and links
- **Education** - Academic background and certifications
- **Contact** - Contact form and social links

##  Tech Stack

- **Framework:** Next.js 16.1
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Animations:** Framer Motion
- **Icons:** React Icons
- **Deployment:** Netlify

##  Customization

### Update Your Information

All portfolio content is centralized in **\pp/data/portfolio.ts\**. Update this file with your personal information:

\\\	ypescript
export const portfolioData = {
  personal: {
    name: "Your Name",
    title: "Your Professional Title",
    email: "your.email@example.com",
    // ... update all fields
  },
  // ... update other sections
};
\\\

### Sections to Update:

1. **Personal Info** - Name, title, contact details, social links
2. **About** - Professional summary and highlights
3. **Skills** - Programming languages, frameworks, tools
4. **Experience** - Work history and achievements
5. **Projects** - Your best projects with descriptions
6. **Education** - Academic credentials and certifications

##  Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
\\\ash
cd C:\\xampp\\htdocs\\portfolio
\\\

2. Install dependencies (already done):
\\\ash
npm install
\\\

3. Start the development server:
\\\ash
npm run dev
\\\

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

\\\ash
npm run build
\\\

##  Deploy to Netlify

### Option 1: Netlify CLI (Recommended)

1. Install Netlify CLI globally:
\\\ash
npm install -g netlify-cli
\\\

2. Login to Netlify:
\\\ash
netlify login
\\\

3. Initialize and deploy:
\\\ash
netlify init
netlify deploy --prod
\\\

### Option 2: Netlify Dashboard (Easiest)

1. Create a GitHub repository for your portfolio
2. Push your code to GitHub:
\\\ash
git init
git add .
git commit -m "Initial commit: Professional portfolio"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
\\\

3. Go to [Netlify](https://www.netlify.com/)
4. Click "Add new site"  "Import an existing project"
5. Connect to GitHub and select your repository
6. Build settings are automatically detected:
   - **Build command:** \
pm run build\
   - **Publish directory:** \.next\
7. Click "Deploy site"

### Option 3: Manual Deploy (Quick Test)

1. Build the project:
\\\ash
npm run build
\\\

2. Create a production build folder
3. Go to Netlify Dashboard  "Sites"  "Add new site"  "Deploy manually"
4. Drag and drop the \.next\ folder

##  Configuration Files

- **\
etlify.toml\** - Netlify deployment configuration (already created)
- **\package.json\** - Project dependencies and scripts
- **\	sconfig.json\** - TypeScript configuration
- **\	ailwind.config.ts\** - Tailwind CSS configuration
- **\
ext.config.ts\** - Next.js configuration

##  Responsive Design

The portfolio is fully responsive and tested on:
- Desktop (1920px+)
- Laptop (1024px - 1919px)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

##  Color Scheme

- Primary: Blue (#2563eb) to Purple (#9333ea) gradient
- Background: White / Dark Gray (#0a0a0a)
- Text: Gray shades for hierarchy
- Accents: Gradient overlays and hover effects

##  License

This project is open source and available for personal use.

##  Support

For any issues or questions:
1. Check the console for error messages
2. Ensure all dependencies are installed
3. Verify Node.js version (18+)
4. Clear \.next\ folder and rebuild: \
pm run build\

##  Next Steps

1.  Update \pp/data/portfolio.ts\ with your information
2.  Test locally with \
pm run dev\
3.  Add your project images to \public/projects/\
4.  Customize colors in Tailwind config (optional)
5.  Push to GitHub
6.  Deploy to Netlify
7.  Connect custom domain (optional)

##  Screenshots

Visit [http://localhost:3000](http://localhost:3000) to see your portfolio in action!

---

**Built with  using Next.js and modern web technologies**
