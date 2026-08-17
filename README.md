# Rubesh B — Premium Developer Portfolio

An editorial, brutalist-inspired developer portfolio built with React, TypeScript, Tailwind CSS, and Framer Motion.

## Design Direction

**Editorial / Brutalist / Swiss-inspired** premium developer aesthetic featuring:

- Near-black background (#080808)
- Warm off-white typography (#F2F0EA)
- Bright red accent (#FF3632)
- Thin gray borders (rgba(255,255,255,0.14))
- Large oversized typography
- Monospace metadata text
- Strong geometric layout
- Minimal rounded corners
- Subtle animations
- High-end agency aesthetic

## Tech Stack

- **React 18** — UI framework
- **TypeScript** — Type safety
- **Vite** — Build tool & dev server
- **Tailwind CSS 3** — Utility-first styling
- **Framer Motion** — Smooth animations
- **Lucide React** — Icon library
- **Space Grotesk** — Display font (Google Fonts)
- **IBM Plex Mono** — Monospace font (Google Fonts)

## Project Structure

```
├── rubesh-portfolio.tsx      # Main application component
├── main.tsx                  # Vite entry point
├── index.html                # HTML template
├── index.css                 # Tailwind directives & global styles
├── tailwind.config.js        # Tailwind configuration
├── postcss.config.js         # PostCSS configuration
├── vite.config.ts            # Vite configuration
├── tsconfig.json             # TypeScript configuration
├── package.json              # Dependencies & scripts
└── public/images/            # Image assets (create this folder)
    ├── portrait.jpg
    ├── project-01.jpg
    ├── project-02.jpg
    └── project-03.jpg
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Create Image Directory

```bash
mkdir -p public/images
```

### 3. Add Images

Place the following images in `public/images/`:

- **portrait.jpg** — Grayscale portrait (aspect ratio: 3:4)
- **project-01.jpg** — Project image (aspect ratio: 4:3 for desktop)
- **project-02.jpg** — Project image
- **project-03.jpg** — Project image

Images will be used with `grayscale` filter, so consider using high-contrast or architectural photography.

### 4. Start Development Server

```bash
npm run dev
```

The site will open at `http://localhost:3000` automatically.

### 5. Build for Production

```bash
npm run build
```

## Customization Guide

### Update Profile Information

Edit the data objects at the top of `rubesh-portfolio.tsx`:

```typescript
const PROJECTS = [
  {
    id: 1,
    number: '01',
    title: 'YOUR PROJECT NAME',
    subtitle: 'SUBTITLE',
    category: 'Project type',
    year: '2025',
    type: 'Full Stack', // or 'Frontend' or 'Backend'
    image: '/images/project-01.jpg',
  },
  // ... more projects
];

const SKILLS = [
  { number: '01', name: 'Your Skill', description: 'Description of the skill.' },
  // ... more skills
];

const REPOSITORIES = [
  {
    name: 'repo-name',
    description: 'Description of the repository.',
    stars: 1200,
  },
  // ... more repos
];
```

### Update Navigation Links

Modify the `scrollToSection` function in the Navbar component to point to the correct section IDs.

### Update Contact Form

The contact form currently simulates submission (3-second success state). To integrate a real backend:

1. Replace the `handleSubmit` function in `ContactSection`
2. Use Formspree, Resend, or your own API endpoint

Example with Formspree:

```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);

  const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
    method: 'POST',
    body: JSON.stringify(formData),
    headers: { 'Content-Type': 'application/json' },
  });

  if (response.ok) {
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  }
  setLoading(false);
};
```

### Update Colors

Colors are defined in `tailwind.config.js`:

```javascript
colors: {
  black: '#080808',
  'off-white': '#F2F0EA',
  red: {
    500: '#FF3632',
    600: '#E63028',
  },
  gray: {
    500: '#85827C',
    600: '#6B6865',
  },
}
```

Adjust as needed for your branding.

### Update Typography

Font families are defined in `index.css` and `tailwind.config.js`. To use different fonts:

1. Update the Google Fonts import in `index.css`
2. Modify `fontFamily` in `tailwind.config.js`
3. Update CSS class usage throughout components

### Adjust Responsive Breakpoints

Tailwind's default breakpoints:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px

Modify in `tailwind.config.js` if needed.

## Key Features

### 1. **Sticky Navigation**
- Fixed top navigation with mobile hamburger menu
- Smooth scroll to sections
- Active state styling

### 2. **Hero Section**
- Large typography headline with multi-color text
- Grayscale portrait image
- Call-to-action buttons
- Metadata badges

### 3. **Project Showcase**
- Asymmetric grid layout
- Filter by category (All, Full Stack, Frontend, Backend)
- Hover animations with image scale
- Project metadata with links

### 4. **Skills Section**
- Expandable accordion with descriptions
- Two-column grid layout
- Smooth height animations
- Accessibility features (aria-expanded)

### 5. **Open Source**
- GitHub repository showcase
- Star count display
- Clean minimalist cards

### 6. **Contact Section**
- Contact form with validation
- Social media links
- Transparent input fields with bottom border only
- Success state feedback

### 7. **Footer**
- Minimal design with social links
- Smooth back-to-top button
- Copyright information

## Animations

All animations use Framer Motion with:
- `useInView` hook for scroll-triggered animations
- Fade-up on scroll
- Staggered reveals
- Smooth transitions
- Scale and opacity changes on hover

### Reduce Motion Support

Add to `index.css` for accessibility:

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

## Performance Optimizations

- Lazy loading for below-fold images (use `loading="lazy"`)
- No unnecessary JavaScript
- Minimal external dependencies
- Optimized Tailwind builds
- Code splitting via Vite

## Accessibility

The portfolio includes:
- Semantic HTML
- Keyboard navigation support
- Focus visible states
- Alt text for images
- Form labels
- ARIA attributes for accordions
- High contrast colors
- Mobile-friendly navigation

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Deployment

### Vercel (Recommended)

```bash
npm i -g vercel
vercel
```

### Netlify

```bash
npm i -g netlify-cli
netlify deploy
```

### GitHub Pages

```bash
npm run build
# Deploy `dist` folder
```

## Troubleshooting

### Images Not Showing

1. Ensure `public/images/` directory exists
2. Check image file names match references
3. Verify image paths in component props

### Styles Not Applied

1. Ensure Tailwind CSS is imported in `index.css`
2. Check `tailwind.config.js` content paths
3. Run `npm run dev` to restart dev server

### TypeScript Errors

1. Ensure all dependencies are installed: `npm install`
2. Run `npm run build` to catch all errors
3. Check that all imports use correct file extensions

### Form Not Submitting

The form currently simulates submission. To use a real backend:
1. Replace the `handleSubmit` function
2. Use an API or service like Formspree, Resend, or AWS Lambda
3. Add proper error handling

## License

This portfolio template is provided as-is. Feel free to customize and use for your own portfolio.

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review the code comments
3. Refer to documentation for Vite, React, Tailwind CSS, and Framer Motion

---

**Built with ❤️ using modern web technologies.**
