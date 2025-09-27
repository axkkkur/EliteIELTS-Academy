# EliteIELTS Academy - React Homepage

A modern, responsive homepage for an IELTS Institute built with React.js, featuring clean component architecture, modern React hooks, and professional UI/UX design.

## 🚀 Live Demo

![IELTS Academy Homepage](https://via.placeholder.com/800x400/2563eb/ffffff?text=EliteIELTS+Academy+Homepage)

## 📁 Project Structure

```
ielts-react-homepage/
├── public/
│   ├── index.html              # Main HTML template
│   ├── favicon.ico             # Site favicon
│   └── manifest.json           # PWA manifest
├── src/
│   ├── components/             # Reusable React components
│   │   ├── Navbar/
│   │   │   ├── Navbar.jsx      # Navigation component
│   │   │   └── Navbar.module.css
│   │   ├── Hero/
│   │   │   ├── Hero.jsx        # Hero section component
│   │   │   └── Hero.module.css
│   │   ├── Features/
│   │   │   ├── Features.jsx    # Features section component
│   │   │   └── Features.module.css
│   │   ├── Testimonials/
│   │   │   ├── Testimonials.jsx # Testimonials component
│   │   │   └── Testimonials.module.css
│   │   └── Footer/
│   │       ├── Footer.jsx      # Footer component
│   │       └── Footer.module.css
│   ├── pages/
│   │   └── Home/
│   │       ├── Home.jsx        # Main page component
│   │       └── Home.module.css
│   ├── styles/
│   │   ├── globals.css         # Global styles and CSS variables
│   │   └── variables.css       # Additional CSS variables
│   ├── data/
│   │   └── content.js          # Site content and data
│   ├── App.js                  # Main App component
│   ├── App.css                 # App-specific styles
│   └── index.js                # React entry point
├── package.json                # Project dependencies and scripts
├── README.md                   # Project documentation
└── .gitignore                  # Git ignore rules
```

## 🛠️ Setup Instructions

### Prerequisites

- **Node.js** (v14.0.0 or higher)
- **npm** (v6.0.0 or higher) or **yarn**

### Installation & Setup

1. **Clone or Download the Project**
   ```bash
   git clone https://github.com/axkkkur/EliteIELTS-Academy
   cd ielts-react-homepage
   ```

2. **Install Dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start Development Server**
   ```bash
   npm start
   # or
   yarn start
   ```

4. **Open in Browser**
   - The application will automatically open in your default browser
   - If not, navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Eject from Create React App (irreversible)
npm run eject
```

## 🎨 Features & Modern React Practices

### ✅ **React Best Practices Implemented**

- **Functional Components**: All components use modern functional component syntax
- **React Hooks**: useState, useEffect, and other hooks for state management
- **Component Composition**: Well-structured, reusable components
- **Props Destructuring**: Clean prop handling throughout the application
- **CSS Modules**: Component-scoped styling to avoid CSS conflicts
- **Semantic HTML**: Proper HTML structure for accessibility and SEO
- **Performance Optimizations**: Efficient rendering and state management

### ✅ **Key Features**

#### 🎯 **Professional Design**
- Modern, clean UI with professional color scheme
- Consistent design system with CSS custom properties
- Smooth animations and hover effects
- Professional typography and spacing

#### 📱 **Fully Responsive**
- Mobile-first design approach
- Optimized for phones, tablets, and desktops
- Touch-friendly interface elements
- Fluid grid systems using CSS Grid and Flexbox

#### 🧩 **Component Architecture**
- **Navbar**: Fixed navigation with mobile hamburger menu
- **Hero Section**: Compelling headline with call-to-action
- **Features Section**: 4 service cards with icons and descriptions
- **Testimonials**: Student success stories with ratings
- **Footer**: Contact information and social links

#### 🎨 **Interactive Elements**
- Smooth scrolling navigation
- Mobile hamburger menu with animations
- Hover effects on cards and buttons
- Responsive button interactions

#### 🏗️ **Technical Highlights**
- React 18 with latest features
- CSS Modules for scoped styling
- Centralized data management
- Clean separation of concerns
- Modern ES6+ JavaScript

## 📋 Dependencies

### Core Dependencies
```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-scripts": "5.0.1"
}
```

### Development Dependencies
- **@testing-library/jest-dom**: Testing utilities
- **@testing-library/react**: React component testing
- **@testing-library/user-event**: User interaction simulation
- **web-vitals**: Performance monitoring

## 🎨 Design System

### Color Palette
```css
/* Primary Colors */
--primary-blue: #2563eb;
--primary-dark: #1d4ed8;
--primary-light: #3b82f6;

/* Secondary Colors */
--secondary-teal: #06b6d4;
--secondary-dark: #0891b2;
--secondary-light: #22d3ee;
```

### Responsive Breakpoints
```css
/* Mobile First Approach */
Base: 0px (Mobile)
Tablet: 768px
Desktop: 1024px
Large: 1280px
```

## 📱 Responsive Design Features

### Mobile (< 768px)
- Stacked layout for all sections
- Hamburger navigation menu
- Touch-optimized button sizes
- Simplified typography hierarchy

### Tablet (768px - 1023px)
- Two-column layouts where appropriate
- Enhanced spacing and typography
- Improved visual hierarchy

### Desktop (1024px+)
- Multi-column layouts
- Enhanced visual elements
- Optimized for mouse interactions
- Full-width hero sections

## 🧩 Component Details

### Navbar Component
- **State Management**: useState for mobile menu toggle
- **Features**: Smooth scrolling, responsive design, fixed positioning
- **Interactions**: Click handlers, mobile menu animations

### Hero Component
- **Features**: Responsive typography, call-to-action button, image placeholder
- **Interactions**: Scroll-to-section functionality

### Features Component
- **Data Rendering**: Maps through features array
- **Design**: Grid layout, hover animations, icon integration

### Testimonials Component
- **Subcomponents**: StarRating, TestimonialCard
- **Features**: Dynamic star ratings, author avatars, responsive grid

### Footer Component
- **Features**: Contact information, social links, responsive layout
- **Design**: Dark theme, organized sections

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

This creates a `build` folder with optimized production files.

### Deployment Options

#### **Netlify** (Recommended)
1. Run `npm run build`
2. Drag and drop the `build` folder to Netlify

#### **Vercel**
1. Connect your GitHub repository to Vercel
2. Deploy automatically on push

#### **GitHub Pages**
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json: `"homepage": "https://yourusername.github.io/ielts-react-homepage"`
3. Add scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d build"
   ```
4. Run: `npm run deploy`

## 💡 Development Tips

### **Code Organization**
- Each component has its own folder with JSX and CSS module files
- Centralized data in `src/data/content.js` for easy content management
- Global styles and CSS variables in `src/styles/`

### **Styling Approach**
- CSS Modules prevent style conflicts
- CSS custom properties for consistent theming
- Mobile-first responsive design
- Flexbox and CSS Grid for layouts

### **Performance Considerations**
- Functional components for optimal rendering
- Event handlers defined inline where appropriate
- Minimal re-renders through proper state management

## 🎯 Assignment Requirements Met

✅ **Complete React Project Structure**  
✅ **Modern Functional Components & Hooks**  
✅ **Professional, Responsive Design**  
✅ **Component-based Architecture**  
✅ **CSS Modules for Styling**  
✅ **Interactive Navigation & UI Elements**  
✅ **All Required Sections**: Navbar, Hero, Features, Testimonials, Footer  
✅ **Production-Ready Build Process**  
✅ **Comprehensive Documentation**  

## 🐛 Troubleshooting

### Common Issues

**Port 3000 already in use:**
```bash
lsof -ti:3000 | xargs kill -9
```

**Module not found errors:**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Build fails:**
```bash
npm run build -- --verbose
```

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

**Built with ❤️ using React.js for IELTS Academy Assignment**

*This project demonstrates modern React development practices, responsive web design, and professional UI/UX principles.*

### 📧 Contact

For questions about this project, please reach out or create an issue in the repository.

---

### 🚀 Quick Start Checklist

- [ ] Node.js installed (v14+)
- [ ] Repository cloned/downloaded
- [ ] Dependencies installed (`npm install`)
- [ ] Development server started (`npm start`)
- [ ] Application opens in browser (localhost:3000)
- [ ] All features working (navigation, responsive design, interactions)

**Happy coding! 🎉**
