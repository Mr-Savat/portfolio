import React, { useState, useEffect } from "react"; 
import { projectsData } from "../constants";
import AOS from 'aos'; 
import 'aos/dist/aos.css'; 

const GitHubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const ExternalIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

const Projects = () => {
  const [hovered, setHovered] = useState(null);

  // Initialize AOS
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false, // Animation repeats on scroll up/down
    });
  }, []);

  return (
    <section id="projects" className="min-h-screen bg-black flex flex-col items-center py-24 px-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/4 -right-20 w-100 h-100 bg-purple-600/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Header */}
      <div 
        className="text-center mb-16 relative z-10"
        data-aos="fade-down"
      >
        <p className="text-[12px] tracking-[4px] uppercase text-purple-500 font-semibold mb-3">
          What I've built
        </p>
        <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
          My <span className="bg-linear-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">Projects</span>
        </h2>
        <div className="w-16 h-1 bg-linear-to-r from-purple-500 to-pink-500 mx-auto rounded-full" />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-275 relative z-10">
        {projectsData.map((project, index) => {
          const isHovered = hovered === project.id;
          return (
            <div
              key={project.id}
              onMouseEnter={() => setHovered(project.id)}
              onMouseLeave={() => setHovered(null)}
              // AOS: Each card fades up with a slight delay based on its index
              data-aos="fade-up"
              data-aos-delay={index * 100} 
              className="group bg-[#0a0a0a] rounded-3xl border border-white/5 overflow-hidden transition-all duration-500 hover:-translate-y-2"
              style={{
                borderColor: isHovered ? project.accent : "rgba(255,255,255,0.05)",
                boxShadow: isHovered ? `0 20px 40px ${project.accent}15` : "none",
              }}
            >
              {/* Content Body */}
              <div className="p-8">
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6 h-12 overflow-hidden">
                  {project.description}
                </p>

                {/* Tags Row */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-md border"
                      style={{
                        color: project.accent,
                        borderColor: `${project.accent}30`,
                        backgroundColor: `${project.accent}05`
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3">
                  <a
                    href={project.github}
                    className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/5 text-white text-xs font-semibold hover:bg-white/10 border border-white/5 transition-all"
                  >
                    <GitHubIcon /> GitHub
                  </a>
                  <a
                    href={project.live}
                    className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl text-white text-xs font-bold transition-all shadow-lg active:scale-95"
                    style={{
                      backgroundColor: project.accent,
                      boxShadow: isHovered ? `0 10px 20px ${project.accent}40` : 'none'
                    }}
                  >
                    <ExternalIcon /> Live Demo
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;