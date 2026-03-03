import React, { useState, useEffect } from "react";
import Reordering from "./Reordering";
import { mail } from "../assets";
import { socials } from "../constants";
import AOS from 'aos'; 
import 'aos/dist/aos.css'; 

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const email = "savatchhan992@email.com";

  // Initialize AOS
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false, // Animation repeats on scroll
    });
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-24 bg-black relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute bottom-0 left-0 w-125 h-125 bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-12">
          {/* Left Side - Reordering Component */}
          <div 
            className="w-full lg:w-1/3 flex items-center justify-center"
            data-aos="fade-right"
          >
            <Reordering />
          </div>

          <div className="w-full lg:w-2/3 text-left">
            {/* Header */}
            <div className="mb-16" data-aos="fade-up">
              <p className="text-[12px] tracking-[4px] uppercase text-purple-500 font-semibold mb-3">
                Get in touch
              </p>
              <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
                Let's <span className="bg-linear-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">Connect</span>
              </h2>
              <p className="text-gray-400 max-w-xl leading-relaxed">
                I'm currently looking for internship opportunities or freelance projects.
                Feel free to reach out if you want to collaborate!
              </p>
            </div>

            {/* Main Contact Card Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Email Card */}
              <div 
                className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-4xl flex flex-col items-start group hover:border-purple-500/50 transition-all duration-500"
                data-aos="zoom-in"
                data-aos-delay="200"
              >
                <div className="w-16 h-16 bg-purple-500/20 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform">
                  <img src={mail} alt="" />
                </div>
                <h3 className="text-white text-xl font-bold mb-2">Email Me</h3>
                <p className="text-gray-400 mb-6">{email}</p>
                <button
                  onClick={handleCopy}
                  className={`px-8 py-3 cursor-pointer rounded-xl font-bold transition-all active:scale-95 ${copied
                      ? "bg-green-500 text-white"
                      : "bg-linear-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/25"
                    }`}
                >
                  {copied ? "✓ Copied!" : "Copy Email"}
                </button>
              </div>

              {/* Socials Grid */}
              <div className="grid grid-cols-1 gap-4">
                {socials.map((social, index) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between p-6 bg-white/5 border border-white/10 rounded-2xl group hover:bg-white/10 transition-all"
                    data-aos="fade-left"
                    data-aos-delay={index * 150} // Staggered entrance
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-white/5 group-hover:bg-white/10 transition">
                        <img src={social.icon} alt={social.name} className="w-6 h-6 object-contain" />
                      </div>
                      <span className="text-white font-semibold text-lg">{social.name}</span>
                    </div>
                    <span className="text-gray-500 group-hover:text-white group-hover:translate-x-2 transition-all">
                      →
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer 
          className="mt-32 pt-10 border-t border-white/10"
          data-aos="fade-up"
          data-aos-offset="0" // Trigger right when visible at bottom
        >
          <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">
            {/* Copyright */}
            <p className="text-gray-400">
              © {new Date().getFullYear()} <span className="font-semibold text-white">Savat Chhan</span>. All rights reserved.
            </p>

            {/* Quote or Message */}
            <p className="text-xs text-gray-500 text-center md:text-right max-w-md">
              "You know you should dry see how far you can go and what you can do in life — the world is full of possibilities."
              <span className="block mt-1 font-medium text-white">@markdoeslife</span>
            </p>
          </div>
        </footer>
      </div>
    </section>
  );
};

export default Contact;