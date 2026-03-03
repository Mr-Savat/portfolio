import { useEffect, useRef } from "react"; 
import { myvido } from "../assets";
import { technologies } from "../constants";
import AOS from 'aos';
import 'aos/dist/aos.css';

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
    });
  }, []);

  return (
    <section id="about" ref={sectionRef} className="relative py-24 bg-black overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-0 w-75 h-75 bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header Section */}
        <div 
          className="mb-16 flex flex-col items-center text-center"
          data-aos="fade-down"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            My <span className="bg-linear-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">Story</span>
          </h2>

          <div className="w-20 h-1 bg-linear-to-r from-purple-500 to-pink-500 rounded-full mb-8 mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Side: Story & Video */}
          <div 
            className="lg:col-span-7 space-y-8"
            data-aos="fade-right"
            data-aos-delay="200"
          >
            <p className="text-xl text-gray-300 leading-relaxed font-light">
              Hi, I'm <span className="text-white font-medium">Savat Chhan</span>. Currently a Year 3 IT student at Norton University, I am a motivated frontend developer with practical experience in
              building user interfaces using modern web technologies. I have
              developed my skills through hands-on projects and training in
              frontend development and Git version control. I am eager to
              contribute to real-world projects and grow professionally.
            </p>

            <div className="grid grid-cols-2 gap-6 py-4">
              <div className="border-l-2 border-purple-500 pl-4" data-aos="fade-up" data-aos-delay="400">
                <h5 className="text-white font-bold text-2xl">3+</h5>
                <p className="text-gray-500 text-sm uppercase tracking-wider">Years of Learning</p>
              </div>
              <div className="border-l-2 border-pink-500 pl-4" data-aos="fade-up" data-aos-delay="500">
                <h5 className="text-white font-bold text-2xl">5+</h5>
                <p className="text-gray-500 text-sm uppercase tracking-wider">Projects Completed</p>
              </div>
            </div>

            <p className="text-gray-400 leading-relaxed">
              My approach focuses on <span className="text-white">reusable architecture</span> and <span className="text-white">responsive precision</span>.
            </p>

            {/* Video Preview Card */}
            <div 
              className="relative group rounded-3xl overflow-hidden border border-white/10 aspect-video bg-white/5"
              data-aos="zoom-in"
              data-aos-delay="600"
            >
              <video
                className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-700"
                src={myvido}
                muted loop autoPlay
              />
            </div>
          </div>

          {/* Right Side: Bento Style Tech Stack */}
          <div 
            className="lg:col-span-5 space-y-6"
            data-aos="fade-left"
            data-aos-delay="400"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-purple-500/30 transition-colors shadow-2xl">
              <h3 className="text-white font-bold text-xl mb-6 flex items-center gap-2">
                <span className="p-2 bg-purple-500/20 rounded-lg"> Tools I Use </span>
              </h3>
              <div className="flex flex-wrap gap-3">
                {technologies.map((tech, index) => (
                  <div 
                    key={tech.name} 
                    className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-all cursor-default"
                    data-aos="flip-up"
                    data-aos-delay={index * 50}
                  >
                    <img src={tech.icon} alt={tech.name} className="w-6 h-6 object-contain" />
                    <span className="text-gray-300 text-sm">{tech.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div 
              className="bg-linear-to-br from-purple-900/20 to-pink-900/20 backdrop-blur-xl rounded-3xl p-8 border border-white/10"
              data-aos="fade-up"
              data-aos-delay="600"
            >
              <h3 className="text-white font-bold text-xl mb-6 flex items-center gap-2">
                <span className="p-2 bg-pink-500/20 rounded-lg">Future Goals</span> 
              </h3>
              <ul className="space-y-4">
                {[
                  "Become a Full-Stack Developer",
                  "Build High-Quality Mobile Applications",
                ].map((goal, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-400 text-sm group">
                    <span className="w-1.5 h-1.5 rounded-full bg-pink-500 group-hover:scale-150 transition-transform" />
                    {goal}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;