# Aditri Mandal - Data Science & ML Portfolio

A premium, production-grade portfolio website showcasing data science and machine learning projects, skills, and expertise. Built with modern technologies for a professional, responsive, and visually impressive user experience.

## 🌟 Features

- **Modern UI/UX**: Glassmorphism design with gradient effects and smooth animations
- **Fully Responsive**: Optimized for mobile, tablet, and desktop devices
- **Dark/Light Mode**: Seamless theme switching with persistent state
- **Smooth Animations**: Framer Motion animations for engaging interactions
- **Production Ready**: Clean architecture, no console errors, optimized performance
- **SEO Friendly**: Proper meta tags and semantic HTML structure
- **Deployment Ready**: Configured for Vercel and Netlify

## 🎯 Tech Stack

- **React 18.2**: Modern UI library
- **Vite 4.4**: Lightning-fast build tool
- **Tailwind CSS 3.3**: Utility-first CSS framework
- **Framer Motion 10.16**: Advanced animations
- **React Icons 4.11**: Icon library
- **Lucide React 0.263**: Beautiful icons
- **PostCSS & Autoprefixer**: CSS processing

## 📋 Project Sections

1. **Hero Section**
   - Animated gradient background
   - Floating particles effect
   - Profile showcase
   - CTA buttons
   - Social links

2. **About Section**
   - Personal introduction
   - Key highlights
   - Interests & specializations
   - Stats overview

3. **Skills Section**
   - Categorized skill cards
   - Professional animations
   - Proficiency overview with progress bars

4. **Projects Section**
   - Premium project cards with glassmorphism
   - Multiple featured projects
   - GitHub and demo links
   - Tech stack tags

5. **Experience Section**
   - Career highlights
   - Achievements
   - Open source contributions
   - Timeline layout

6. **Contact Section**
   - Multiple contact methods
   - Email integration
   - Social media links
   - Call-to-action banner

7. **Footer**
   - Quick navigation
   - Social links
   - Copyright information

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── common/
│   │   ├── Button.jsx          # Reusable button component
│   │   ├── SectionWrapper.jsx   # Section wrapper with animations
│   │   ├── ProjectCard.jsx      # Project card component
│   │   └── FloatingParticles.jsx # Animated particle background
│   ├── sections/
│   │   ├── Hero.jsx             # Hero section
│   │   ├── About.jsx            # About section
│   │   ├── Skills.jsx           # Skills section
│   │   ├── Projects.jsx         # Projects section
│   │   ├── Experience.jsx       # Experience section
│   │   └── Contact.jsx          # Contact section
│   ├── Navbar.jsx               # Navigation bar
│   └── Footer.jsx               # Footer component
├── context/
│   └── ThemeContext.jsx         # Dark/light mode context
├── utils/                       # Utility functions
├── App.jsx                      # Main app component
├── main.jsx                     # Entry point
└── index.css                    # Global styles
```

## 🎨 Design Features

- **Glassmorphism**: Frosted glass effect with backdrop blur
- **Gradients**: Modern color gradients and transitions
- **Animations**: Smooth entrance, hover, and scroll animations
- **Responsive Grid**: Mobile-first responsive layouts
- **Dark Mode**: Complete dark theme with smooth transitions
- **Typography**: Professional font hierarchy with Inter font
- **Accessibility**: ARIA labels and semantic HTML

## 🌐 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will auto-detect Vite configuration
5. Deploy with one click

### Deploy to Netlify

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Select your repository
5. Build command: `npm run build`
6. Publish directory: `dist`

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## ⚡ Performance Optimizations

- Code splitting and lazy loading
- Image optimization
- Smooth animations without jank
- Efficient re-renders with React
- Tailwind CSS tree-shaking
- Production build optimization

## 🔧 Customization

### Change Color Scheme
Edit `tailwind.config.js` to modify:
- Primary colors
- Gradients
- Theme colors

### Update Content
- Edit individual section components in `src/components/sections/`
- Update project data in `Projects.jsx`
- Modify experience data in `Experience.jsx`

### Add New Sections
1. Create new component in `src/components/sections/`
2. Import in `App.jsx`
3. Add to main component

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork this project and use it as a template for your portfolio!

## 📧 Contact

For questions or suggestions, please reach out through the contact section on the portfolio.

---

**Built with ❤️ by Aditri Mandal**
