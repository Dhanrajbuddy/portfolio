# Adding Your Resume and Profile Image

## Quick Setup

### 1. Add Your Resume PDF

1. Save your resume as `resume.pdf`
2. Copy it to the `public` folder:
   ```
   C:\xampp\htdocs\portfolio\public\resume.pdf
   ```
3. Recruiters can now download it using the "Download Resume" button!

### 2. Add Your Profile Image

1. Prepare a professional photo:
   - Recommended size: 800x800px (square)
   - Format: JPG or PNG
   - Good lighting and professional attire
   - Plain or professional background

2. Save it as `profile.jpg` or `profile.png`

3. Copy it to the `public` folder:
   ```
   C:\xampp\htdocs\portfolio\public\profile.jpg
   ```

4. If you use PNG, update `app/data/portfolio.ts`:
   ```typescript
   profileImage: "/profile.png",
   ```

### Profile Image Hover Effect

Your profile image will have a cool hover effect:
- **Default:** Black & white (grayscale)
- **On Hover:** Full color
- **Also:** Slight zoom effect

This creates an eye-catching, professional look that attracts attention!

### Important Files Updated

 **app/data/portfolio.ts** - Now emphasizes backend development
 **app/components/Hero.tsx** - Added profile image and download button
 **app/globals.css** - Added grayscale hover effect
 **app/layout.tsx** - Updated SEO for backend developer

### What Changed

1. **Title:** Changed from "Full Stack Developer" to "Backend Developer"
2. **Summary:** Clarifies primary focus on backend with frontend capabilities
3. **Skills:** Reorganized with backend first, frontend secondary
4. **Experience:** Updated to highlight backend work
5. **Projects:** Re-focused on backend achievements
6. **Download Resume:** New button in hero section
7. **Profile Image:** With grayscale-to-color hover effect

### Test It Out

1. Open http://localhost:3000
2. See your profile image (or initial letter placeholder)
3. Hover over the image to see the color effect
4. Click "Download Resume" button
5. All sections now emphasize backend development!

---

**Note:** Until you add your actual `profile.jpg` and `resume.pdf` files, the portfolio will show a placeholder with your initial.
