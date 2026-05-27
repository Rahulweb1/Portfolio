# Rahul's Portfolio Website

A clean, interactive personal portfolio website showcasing Rahul's skills, projects, education, and internship journey as a Full Stack Web Developer. It is built using the MERN stack frontend technologies (React, Tailwind CSS, and Framer Motion).

## Features & Sections

### 1. Hero Section
- **Title Loop**: A rotating introduction displaying titles like *MERN Stack Developer*, *Full Stack Engineer*, and *UI/UX Creator*.
- **Interactive Background**: Animated floating shapes that react to mouse movements.
- **Quick Stats**: Mini widgets showing core tech stack, degree, and active learning progress.

### 2. What I Do (Services)
- Service cards detailing areas of expertise:
  - **Frontend Development**: Building responsive interfaces with React.
  - **Backend & Database**: Building APIs and database queries with Node.js, Express, and MongoDB.
  - **UI/UX Animations**: Enhancing interactive elements with smooth transitions.

### 3. About Me (Timeline & Skills)
- **Education & Experience Timeline**: A vertical timeline showing:
  - Professional Internship at Tech Volt Software.
  - B.Tech in Information Technology at Erode Sengunthar Engineering College.
  - High school and secondary school education history.
  - Deep Learning for NLP Workshop at NIT Trichy.
- **Skills Grid**: Interactive skill capsules for React, Node.js, Express, MongoDB, Tailwind CSS, and Git.

### 4. Projects Showcase
- Key project cards with completion progress indicators and code repositories:
  - **Portfolio Website**
  - **QR Code Generator**
  - **Weather App**

### 5. Development Workflow
- A step-by-step roadmap showing how projects are designed and developed:
  - **Concept & Strategy** ➔ **Development & Logic** ➔ **Optimization & UI** ➔ **Deployment & Scaling**

### 6. Developer Scratchpad (Task Manager)
- A task checklist that allows you to add, toggle, and delete daily tasks.
- Saves progress to the browser's **Local Storage** so tasks persist across page reloads.
- Includes a progress bar showing completion rate.

### 7. Learning Horizon
- A tracking board for emerging technologies currently being learned (Next.js, TypeScript, etc.).

### 8. Let's Connect
- Quick-access cards to connect on various platforms including GitHub, LinkedIn, Twitter, and Email.

---

## Technical Stack

- **Frontend**: React 18, React Router v6, ES6 JavaScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Build Tool**: Vite

---

## Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/Rahulweb1/Portfolio.git
   cd Portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```
   Open `http://localhost:8080` in your web browser.

---

## Directory Structure

```
Portfolio/
├── client/                 # React frontend
│   ├── components/         # Reusable page components
│   │   ├── Services.jsx    # Services section
│   │   ├── Workflow.jsx    # Roadmap section
│   │   ├── Horizon.jsx     # Learning horizon section
│   │   ├── Hero3DCanvas.jsx# Floating elements canvas
│   │   └── TiltCard.jsx    # Card animation wrapper
│   ├── pages/             # Page layouts
│   │   ├── Index.jsx      # Home layout
│   │   ├── About.jsx      # Timeline & Skills
│   │   ├── Projects.jsx   # Project cards
│   │   ├── Tasks.jsx      # Local scratchpad tool
│   │   └── Contact.jsx    # Contact cards
├── server/                # Backend code
└── public/               # Static assets
```

---

## Contact Details

**Rahul K** - [rahulkandasamy7@gmail.com](mailto:rahulkandasamy7@gmail.com)

- **GitHub**: [@Rahulweb1](https://github.com/Rahulweb1)
- **LinkedIn**: [Rahul K](https://linkedin.com)
- **Phone**: [+91 77085 98139](tel:+917708598139)

***

⭐ **Built by Rahul** | Powered by React, Tailwind & Framer Motion
