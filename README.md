# Mohamed Abdel Salam El-Tahan - Portfolio Website

A modern, responsive portfolio website built with Next.js, TypeScript, Tailwind CSS, and Framer Motion animations.

## Features

✨ **Modern Design**
- Clean and professional layout with gradient effects
- Smooth animations using Framer Motion
- Dark/Light mode toggle with system preference detection
- Fully responsive design optimized for mobile, tablet, and desktop

📱 **Responsive Layout**
- Mobile-first approach
- Hamburger menu for mobile navigation
- Optimized touch interactions
- Adaptive grid layouts

🎨 **Sections**
1. **Hero Section** - Introduction with profile photo and social links
2. **About Section** - Academic information and CV download
3. **Skills Section** - Technical skills with icons (12 skills)
4. **Projects Section** - Featured projects showcase
5. **Contact Section** - Contact information and message form
6. **Footer** - Social links and copyright

## Tech Stack

- **Framework**: Next.js 16.0.1
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4.1.16
- **Animations**: Framer Motion 12.23.24
- **Icons**: React Icons 5.5.0
- **Theme**: next-themes 0.4.6

## Project Structure

```
portfolio-site/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with theme provider
│   │   ├── page.tsx            # Main page component
│   │   └── globals.css         # Global styles
│   ├── components/
│   │   ├── Navbar.tsx          # Navigation bar
│   │   ├── HeroSection.tsx      # Hero section
│   │   ├── AboutSection.tsx     # About and skills section
│   │   ├── ProjectSection.tsx   # Projects showcase
│   │   ├── ContactSection.tsx   # Contact form
│   │   ├── Footer.tsx           # Footer component
│   │   ├── ThemeToggle.tsx      # Theme toggle button
│   │   └── theme-provider.tsx   # Theme provider wrapper
│   ├── lib/
│   │   └── utils.ts            # Utility functions
│   └── data.ts                 # Centralized data (user info, skills, projects)
├── public/
│   ├── profile.jpg             # Profile photo
│   └── mohamed_eltahan_cv.pdf  # CV file
├── tailwind.config.ts          # Tailwind configuration
├── tsconfig.json               # TypeScript configuration
├── next.config.ts              # Next.js configuration
└── package.json                # Dependencies

```

## Getting Started

### Prerequisites
- Node.js 18+ (Recommended: 22.13.0)
- pnpm (Recommended) or npm

### Installation

1. **Extract the project**
   ```bash
   tar -xzf portfolio-website-optimized.tar.gz
   cd portfolio-site
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Run the development server**
   ```bash
   pnpm dev
   # or
   npm run dev
   ```

4. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Building for Production

```bash
pnpm build
pnpm start
# or
npm run build
npm start
```

## Customization

### Update Personal Information

Edit `src/data.ts` to update:
- Name and title
- Email and contact information
- LinkedIn profile URL
- Location
- Academic information
- Skills list
- Projects

### Update Profile Photo

Replace `public/profile.jpg` with your new profile photo.

### Update CV

Replace `public/mohamed_eltahan_cv.pdf` with your CV file.

### Modify Colors and Theme

Edit `src/app/globals.css` to customize:
- Color scheme
- Dark mode colors
- CSS variables

### Add More Projects

Edit `src/data.ts` and add to the `PROJECTS` array:
```typescript
{
  title: "Project Name",
  description: "Project description",
  tags: ["tag1", "tag2"],
  github: "https://github.com/...",
  live: "https://project-url.com"
}
```

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import the repository
4. Click Deploy

### Deploy to Other Platforms

The project can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- DigitalOcean
- Heroku
- Self-hosted servers

## Performance Optimization

- ✅ Image optimization with Next.js Image component
- ✅ Code splitting and lazy loading
- ✅ CSS-in-JS with Tailwind (no runtime overhead)
- ✅ Static site generation where possible
- ✅ Optimized animations with GPU acceleration

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## SEO Optimization

- ✅ Meta tags and Open Graph
- ✅ Sitemap support
- ✅ Mobile-friendly design
- ✅ Fast page load times
- ✅ Semantic HTML structure

## Accessibility

- ✅ ARIA labels for interactive elements
- ✅ Keyboard navigation support
- ✅ Color contrast compliance
- ✅ Semantic HTML elements
- ✅ Screen reader friendly

## License

This project is open source and available under the MIT License.

## Contact

- **Email**: stemsecondry@gmail.com
- **WhatsApp**: +201018172606
- **LinkedIn**: [Mohamed Abdel Salam El-Tahan](https://www.linkedin.com/in/mohamed-abelsalam-40517b32b)
- **Location**: Egypt, Kafr Elsheikh - Fowa

---

**Last Updated**: October 31, 2025
**Version**: 2.0 (Redesigned with improved aesthetics and mobile responsiveness)
