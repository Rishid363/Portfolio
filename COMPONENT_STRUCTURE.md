# Portfolio Component Structure

Your portfolio has been successfully refactored into a component-based structure!

## Directory Structure

```
Riishi/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Navigation and dark mode toggle
│   │   ├── AboutSection.jsx    # About, education, skills, certifications
│   │   ├── ProjectsSection.jsx # Projects grid display
│   │   ├── SideBar.jsx         # Quick links and interests
│   │   ├── ContactSection.jsx  # Contact form
│   │   ├── ProjectModal.jsx    # Project detail modal
│   │   └── Footer.jsx          # Footer component
│   ├── data/
│   │   └── profile.js          # All profile data (centralized)
│   ├── rishi_dubey_portfolio.jsx # Main Portfolio component
│   ├── index.js                # React entry point
│   └── index.css               # Global styles with Tailwind
├── public/
│   └── index.html              # HTML template
├── package.json                # Project dependencies
├── tailwind.config.js          # Tailwind CSS config
├── postcss.config.js           # PostCSS config
└── tsconfig.json               # TypeScript config
```

## Component Breakdown

### 1. **Header Component** (`Header.jsx`)
- Displays name, title, and location
- Dark mode toggle button
- GitHub and LinkedIn links

### 2. **AboutSection Component** (`AboutSection.jsx`)
- Professional objective
- Contact information (with email copy button)
- Education details
- Skills badges
- Certifications list

### 3. **ProjectsSection Component** (`ProjectsSection.jsx`)
- Grid of project cards
- Project hover animation
- View details and repository links
- Tech stack display

### 4. **SideBar Component** (`SideBar.jsx`)
- Quick links (GitHub, LinkedIn, Email)
- Download Resume button
- Interests section

### 5. **ContactSection Component** (`ContactSection.jsx`)
- Contact form with name, email, and message fields
- Form submission handling
- Success message display

### 6. **ProjectModal Component** (`ProjectModal.jsx`)
- Modal for detailed project information
- Animated entrance
- Source code link

### 7. **Footer Component** (`Footer.jsx`)
- Copyright information with current year

### 8. **Data File** (`profile.js`)
- Centralized profile data
- Easy to update all portfolio information
- Includes: name, title, location, contact, education, skills, certifications, projects

## Key Features

✅ **Component-based architecture** - Modular, reusable, and maintainable
✅ **Separation of concerns** - Data, UI, and logic are organized
✅ **Dark mode support** - Toggle dark/light theme
✅ **Responsive design** - Mobile-friendly with Tailwind CSS
✅ **Smooth animations** - Framer Motion for transitions
✅ **Easy data updates** - Edit profile.js to update portfolio content
✅ **Project showcase** - Interactive project cards with modal details

## How to Run

1. Make sure npm install completes (currently running)
2. Once complete, run:
   ```bash
   npm start
   ```
3. The app will open at `http://localhost:3000`

## To Update Content

Edit `/src/data/profile.js` with your information:
- Change name, title, location
- Update education and skills
- Add/modify projects
- Update contact information

All changes will automatically reflect in the portfolio!
