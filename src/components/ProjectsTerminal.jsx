import React from 'react';
import { motion } from 'framer-motion';
import './ProjectsTerminal.css';

const projects = [
  {
    id: 1,
    name: "Violence Detection System",
    description: "Real-time AI threat detection web app with live camera feeds. Identifies dangerous objects in under 100ms.",
    stack: ["TypeScript", "React", "Firebase", "OpenCV"],
    builtIn: "3 weeks",
    liveUrl: "https://violence-detector.vercel.app/",
    githubUrl: "https://github.com/YUVRAJ007137/Violence-Detection-system-public-repo",
    pin: true,
  },
  {
    id: 2,
    name: "TalkDrop",
    description: "Secure Made-in-India chat & file sharing app. WhatsApp-inspired real-time messaging with end-to-end encrypted file sharing.",
    stack: ["TypeScript", "React", "Vite", "Supabase", "Tailwind"],
    builtIn: "8 weeks",
    liveUrl: "https://talk-drop.vercel.app/",
    githubUrl: "https://github.com/YUVRAJ007137/TalkDrop",
    pin: true,
  },
  {
    id: 3,
    name: "GrievanceOS",
    description: "AI-powered grievance management system. Streamlines complaint filing and resolution tracking with intelligent categorization.",
    stack: ["TypeScript", "Next.js", "Supabase", "Gemini API", "Tailwind"],
    builtIn: "12 weeks",
    liveUrl: "https://grievance-os.vercel.app/",
    githubUrl: "https://github.com/YUVRAJ007137/GrievanceOS",
    pin: true,
  },
  {
    id: 4,
    name: "Vote Smart AI",
    description: "AI-assisted voting platform with intelligent decision support. Helps voters make informed choices with ML-powered analysis.",
    stack: ["JavaScript", "React", "AI/ML", "Tailwind", "Vite"],
    builtIn: "3 weeks",
    liveUrl: "https://vote-smart-ai-xi.vercel.app/",
    githubUrl: "https://github.com/YUVRAJ007137/Vote-smart-ai",
    pin: false,
  },
  {
    id: 5,
    name: "Restaurant Menu SaaS",
    description: "SaaS platform for restaurant menu management. Digital menu builder with real-time updates and multi-restaurant support.",
    stack: ["TypeScript", "Next.js", "PostgreSQL", "Tailwind", "Vercel"],
    builtIn: "4 weeks",
    liveUrl: "https://restaurant-menu-saa-s.vercel.app/",
    githubUrl: "https://github.com/YUVRAJ007137/Restaurant-menu-SaaS",
    pin: false,
  },
  {
    id: 6,
    name: "Text-to-Image Generator",
    description: "Local Stable Diffusion v1 implementation with custom UI. Generate high-quality images offline without API rate limits.",
    stack: ["Python", "Flask", "Gradio", "Stable Diffusion"],
    builtIn: "2 weeks",
    githubUrl: "https://github.com/YUVRAJ007137/text-to-image-generator",
    pin: false,
  },
  {
    id: 7,
    name: "Tech Desk Landing Page",
    description: "Production landing page for Tech Desk development agency. Built with modern React and Tailwind.",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    builtIn: "5 days",
    liveUrl: "https://techdesk.studio",
    githubUrl: "https://github.com/YUVRAJ007137/Tech_Desk_Landing_page",
    pin: false,
  },
  {
    id: 8,
    name: "Driving School Management App",
    description: "Full-stack web application for managing driving school operations. Handles student management, scheduling, and payments.",
    stack: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
    builtIn: "4 weeks",
    githubUrl: "https://github.com/YUVRAJ007137/Driving-School-PHP-project",
    pin: false,
  }
];

// Duplicate for seamless infinite loop
const marqueeItems = [...projects, ...projects];

const ProjectsTerminal = () => {
  return (
    <motion.section
      className="projects-section"
      id="projects"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
    >
      <div className="projects-section__header-wrap">
        <motion.div
          className="projects-section__header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-num">03</span>
          <h2 className="section-title">Projects</h2>
          <p className="section-sub">Things I've shipped into the world</p>
        </motion.div>
      </div>

      {/* Infinite horizontal scroll — LEFT TO RIGHT */}
      <div className="projects-marquee">
        <div className="projects-marquee__track">
          {marqueeItems.map((proj, idx) => (
            <div
              key={`${proj.id}-${idx}`}
              className={`project-card ${proj.pin ? 'project-card--featured' : ''}`}
            >
              <div className="project-card__content">
                <div>
                  <h3 className="project-card__name">{proj.name}</h3>
                  <div className="project-card__divider"></div>
                  <p className="project-card__desc">{proj.description}</p>

                  <div className="project-card__meta">
                    <span>Built in: {proj.builtIn}</span>
                  </div>

                  <div className="project-card__stack">
                    {proj.stack.map(tech => (
                      <span key={tech} className="project-card__tech">{tech}</span>
                    ))}
                  </div>
                </div>

                <div className="project-card__links">
                  {proj.liveUrl && (
                    <>
                      <a href={proj.liveUrl} className="project-card__link" target="_blank" rel="noopener noreferrer">Live Demo</a>
                      <span className="project-card__link-separator">•</span>
                    </>
                  )}
                  <a href={proj.githubUrl} className="project-card__link" target="_blank" rel="noopener noreferrer">GitHub</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default ProjectsTerminal;
