import React, { useState, useMemo, useEffect } from "react";
import { skillsData } from "../constants";
import AOS from 'aos';
import 'aos/dist/aos.css';

const Skills = () => {
  const [activeCard, setActiveCard] = useState(null);
  const [hoveredTag, setHoveredTag] = useState(null);

  // Initialize AOS
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
    });
  }, []);

  const allTags = useMemo(() =>
    Object.entries(skillsData).flatMap(([cat, { items }]) =>
      items.map((label) => ({ label, cat }))
    ), []
  );

  return (
    <section id="skills" className="min-h-screen bg-black flex flex-col items-center justify-center py-20 px-6 font-poppins overflow-hidden">
      {/* Header */}
      <div 
        className="text-center mb-16"
        data-aos="fade-down"
      >
        <p className="text-[12px] tracking-[4px] uppercase text-purple-500 font-semibold mb-3">
          What I work with
        </p>
        <h2 className="text-5xl md:text-7xl font-bold text-white mb-6">
          My <span className="bg-linear-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">Skills</span>
        </h2>
        <div className="w-16 h-1 bg-linear-to-r from-purple-500 to-pink-500 mx-auto rounded-full" />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-270 mb-16">
        {Object.entries(skillsData).map(([category, { accent, glow, items }], index) => {
          const isActive = activeCard === category;
          return (
            <div
              key={category}
              onMouseEnter={() => setActiveCard(category)}
              onMouseLeave={() => setActiveCard(null)}
              // AOS Animation: Staggered entry
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="relative overflow-hidden rounded-3xl p-8 border transition-all duration-500 cursor-default"
              style={{
                borderColor: isActive ? accent : "rgba(255,255,255,0.1)",
                background: isActive ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.02)",
                transform: isActive ? "translateY(-10px)" : "translateY(0)",
                boxShadow: isActive ? `0 20px 40px ${glow}` : "none",
              }}
            >
              {/* Background Orb */}
              <div
                className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-[50px] transition-opacity duration-500 pointer-events-none"
                style={{ background: accent, opacity: isActive ? 0.2 : 0 }}
              />

              <div className="flex items-center gap-4 mb-8">
                <div
                  className="rounded-xl px-4 py-3 flex items-center justify-center border transition-colors duration-500"
                  style={{
                    background: `${accent}20`,
                    borderColor: `${accent}40`
                  }}
                >
                  <div>
                    <h3 className="text-white font-bold text-xl">{category}</h3>
                    <p className="text-gray-500 text-xs uppercase tracking-wider">{items.length} Skills</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {items.map((skill) => {
                  const tagKey = `${category}-${skill}`;
                  const isTagHovered = hoveredTag === tagKey;
                  return (
                    <span
                      key={skill}
                      onMouseEnter={() => setHoveredTag(tagKey)}
                      onMouseLeave={() => setHoveredTag(null)}
                      className="px-4 py-1.5 rounded-full text-[13px] font-medium border transition-all duration-300 select-none"
                      style={{
                        borderColor: isTagHovered ? accent : "rgba(255,255,255,0.1)",
                        background: isTagHovered ? `${accent}30` : "rgba(255,255,255,0.05)",
                        color: isTagHovered ? "#fff" : "rgba(255,255,255,0.6)",
                        transform: isTagHovered ? "scale(1.05)" : "scale(1)",
                      }}
                    >
                      {skill}
                    </span>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Ticker (Infinite Scroll) */}
      <div 
        className="w-full max-w-[1080px] overflow-hidden border-y border-white/5 py-6"
        data-aos="zoom-in"
        data-aos-offset="0"
      >
        <div className="flex gap-12 animate-infinite-scroll hover:[animation-play-state:paused] whitespace-nowrap w-max">
          {[...allTags, ...allTags, ...allTags].map(({ label, cat }, i) => (
            <div key={i} className="flex items-center gap-3 text-gray-500 font-medium text-sm lowercase tracking-widest group">
              <div
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: skillsData[cat].accent }}
              />
              <span className="group-hover:text-white transition-colors">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Global CSS for the ticker animation */}
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes infinite-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-33.33%); }
        }
        .animate-infinite-scroll {
          animation: infinite-scroll 30s linear infinite;
        }
      `}} />
    </section>
  );
};

export default Skills;