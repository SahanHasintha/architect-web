# React + TypeScript + TailwindCSS App

A modern, responsive React application built with TypeScript and styled with TailwindCSS.

## Features

- ✅ **Responsive Design**: Mobile-first approach with responsive navigation
- ✅ **Modern UI**: Clean, professional design with smooth animations
- ✅ **TypeScript**: Full type safety and better development experience
- ✅ **TailwindCSS**: Utility-first CSS framework for rapid styling
- ✅ **Scroll Animations**: Fade-in and slide-up animations triggered on scroll
- ✅ **Mobile Navigation**: Hamburger menu with slide-out sidebar for mobile devices

## Pages

### Home Page
- **Hero Section**: Full-width background image with overlay text
- **Animated Cards**: Service/feature cards with staggered animations
- **Content Sections**: Multiple sections with scroll-triggered animations
- **Call-to-Action**: Engaging CTA section

### About Us Page
- **Team Section**: Team member cards with photos and descriptions
- **Company Values**: Core values with animated text blocks
- **Company Story**: Narrative about the company's journey

## Navigation

### Desktop
- Fixed top navigation bar with Home and About Us links
- Smooth hover effects and transitions

### Mobile
- Hamburger menu icon in the top-right corner
- Left sidebar that slides in when menu is opened
- Overlay background for better UX
- Close button and click-outside-to-close functionality

## Project Structure

```
src/
├── components/
│   ├── Navbar.tsx          # Responsive navigation bar
│   ├── Sidebar.tsx         # Mobile sidebar menu
│   ├── Hero.tsx            # Hero section component
│   ├── AnimatedCard.tsx    # Animated card component
│   ├── AnimatedText.tsx    # Animated text wrapper
│   └── index.ts            # Component exports
├── pages/
│   ├── Home.tsx            # Home page
│   └── AboutUs.tsx         # About Us page
├── App.tsx                 # Main app with routing
└── index.css               # Global styles with Tailwind
```

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm start
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

## Technologies Used

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe JavaScript
- **React Router DOM** - Client-side routing
- **TailwindCSS** - Utility-first CSS framework
- **Intersection Observer API** - Scroll-based animations

## Animation Features

- **Scroll-triggered animations** using Intersection Observer
- **Staggered animations** with customizable delays
- **Multiple animation types**: fade-in, slide-up, slide-left, slide-right
- **Smooth transitions** with CSS transforms and opacity

## Responsive Breakpoints

- **Mobile**: < 768px (hamburger menu, single column layouts)
- **Tablet**: 768px - 1024px (adjusted grid layouts)
- **Desktop**: > 1024px (full navigation, multi-column layouts)

## Customization

### Colors
The app uses a blue and gray color scheme. You can customize colors in the Tailwind configuration or by updating the CSS classes.

### Images
All images are sourced from Unsplash. Replace the image URLs in the components with your own images.

### Content
Update the dummy content in the page components with your actual content.

### Animations
Modify animation timing and effects in the `tailwind.config.js` file and component animation classes.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Features

- **Lazy loading** for images
- **Optimized animations** with CSS transforms
- **Efficient re-renders** with React hooks
- **Responsive images** with proper sizing

Enjoy building with this modern React setup! 🚀