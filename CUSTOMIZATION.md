#  Portfolio Customization Guide

## Quick Reference: What to Update

Your portfolio is ready! All content is centralized in one file for easy updates.

---

##  Main File to Edit

**Location:** \pp/data/portfolio.ts\

Open this file and update all the placeholder content with your actual information.

---

##  What to Update

### 1. Personal Information

\\\	ypescript
personal: {
  name: "Your Full Name",                    // Replace with your name
  title: "Your Job Title",                   // e.g., "Full Stack Developer"
  email: "your.email@example.com",           // Your professional email
  phone: "+91 XXXXX XXXXX",                  // Your phone number
  location: "City, State, India",            // Your location
  tagline: "Brief professional tagline",     // One-line description
  github: "https://github.com/yourusername", // Your GitHub profile
  linkedin: "https://linkedin.com/in/yourprofile", // Your LinkedIn
  portfolio: "https://yourwebsite.com",      // Your portfolio URL
}
\\\

### 2. About Section

\\\	ypescript
about: {
  summary: "Write 2-3 sentences about yourself...",
  highlights: [
    "X+ years of experience",
    "Key accomplishment or skill",
    "Another highlight",
    "One more achievement",
  ],
}
\\\

### 3. Skills

Update each category with your actual skills:

\\\	ypescript
skills: {
  languages: ["JavaScript", "Python", "Java"],     // Programming languages
  frontend: ["React", "Vue", "Angular"],           // Frontend frameworks
  backend: ["Node.js", "Django", "Express"],       // Backend technologies
  databases: ["MongoDB", "PostgreSQL", "MySQL"],   // Databases you know
  tools: ["Git", "Docker", "AWS"],                 // Tools & platforms
  other: ["Agile", "CI/CD", "Testing"],            // Other relevant skills
}
\\\

### 4. Work Experience

\\\	ypescript
experience: [
  {
    title: "Your Job Title",
    company: "Company Name",
    location: "City, State",
    period: "Month Year - Present",
    description: [
      "Achievement or responsibility 1",
      "Achievement or responsibility 2",
      "Achievement or responsibility 3",
      "Key metric or result",
    ],
  },
  // Add more experiences...
]
\\\

**Tips:**
- Start with most recent job first
- Use action verbs (Developed, Implemented, Led, etc.)
- Include quantifiable achievements
- Keep bullet points concise

### 5. Projects

\\\	ypescript
projects: [
  {
    title: "Project Name",
    description: "Brief description of what the project does",
    technologies: ["React", "Node.js", "MongoDB"],
    github: "https://github.com/yourusername/project",
    demo: "https://project-demo.com",
    image: "/projects/project1.jpg",  // Optional
    highlights: [
      "Key feature or achievement",
      "Another important aspect",
      "Technical accomplishment",
    ],
  },
  // Add 3-6 of your best projects
]
\\\

**Tips:**
- Showcase your 3-6 best projects
- Include live demo links if available
- Highlight unique features
- Mention technologies used

### 6. Education

\\\	ypescript
education: [
  {
    degree: "Bachelor of Technology in Computer Science",
    institution: "University Name",
    location: "City, State",
    period: "2019 - 2023",
    grade: "CGPA: 8.5/10",
    achievements: [
      "Relevant coursework or project",
      "Academic achievement",
      "Extra-curricular activities",
    ],
  },
]
\\\

### 7. Certifications

\\\	ypescript
certifications: [
  "AWS Certified Solutions Architect",
  "Google Cloud Professional",
  "Microsoft Azure Fundamentals",
  // Add your certifications
]
\\\

---

##  Adding Project Images (Optional)

1. Create images for your projects (recommended size: 800x600px)
2. Save them in the \public/projects/\ folder
3. Name them: \project1.jpg\, \project2.jpg\, etc.
4. Update the image paths in \portfolio.ts\

---

##  Customizing Colors (Optional)

If you want to change the color scheme, edit \	ailwind.config.ts\:

\\\	ypescript
colors: {
  primary: '#2563eb',    // Change primary color
  secondary: '#9333ea',  // Change secondary color
}
\\\

Or use Tailwind's built-in colors in your components.

---

##  Quick Checklist

Before deploying, make sure you've updated:

- [ ] Name, title, and contact information
- [ ] Professional summary in About section
- [ ] All skills sections with your actual technologies
- [ ] Work experience with real job details
- [ ] Projects with links to GitHub/live demos
- [ ] Education details and GPA/grades
- [ ] Certifications you've earned
- [ ] Social media links (GitHub, LinkedIn)

---

##  Testing Your Changes

After updating:

1. Save the \portfolio.ts\ file
2. The dev server will auto-reload
3. Check [http://localhost:3000](http://localhost:3000)
4. Review each section
5. Test on mobile view (F12  Toggle device toolbar)
6. Check all links work correctly

---

##  Pro Tips

### Writing Effective Descriptions

**DO:**
- Use action verbs (Built, Developed, Implemented, Led)
- Include metrics (Increased by 40%, Reduced by 30%)
- Be specific about technologies used
- Highlight unique achievements

**DON'T:**
- Use generic phrases like "Worked on projects"
- Write long paragraphs
- Include irrelevant information
- Forget to proofread!

### Project Selection

Choose projects that:
- Solve real problems
- Use modern technologies
- Have live demos (if possible)
- Show variety in skills
- Are well-documented on GitHub

---

##  Need Help?

- Check \README.md\ for technical issues
- See \DEPLOYMENT.md\ for deployment help
- Review TypeScript errors in VS Code
- Test locally before deploying

---

**Remember:** Your portfolio represents you professionally. Take time to make it accurate, polished, and error-free!
