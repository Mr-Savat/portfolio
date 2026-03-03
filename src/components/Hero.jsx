import { mypic, facebook, github } from "../assets";
import { useState, useEffect } from "react";
import AOS from 'aos';
import 'aos/dist/aos.css';

const Hero = () => {
  const [loopNum, setLoopNum] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [text, setText] = useState('');
  // eslint-disable-next-line react-hooks/purity
  const [delta, setDelta] = useState(300 - Math.random() * 100);
  const toRotate = ["Frontend Developer", "Flutter Intership", "IT Student"];
  const period = 2000;

  useEffect(() => {
    // 2. Initialize AOS
    AOS.init({
      duration: 1000,
      once: false,
    });

    let ticker = setInterval(() => {
      // eslint-disable-next-line react-hooks/immutability
      tick();
    }, delta);

    return () => { clearInterval(ticker) };
  }, [text]);

  const tick = () => {
    let i = loopNum % toRotate.length;
    let fullText = toRotate[i];
    let updatedText = isDeleting ? fullText.substring(0, text.length - 1) : fullText.substring(0, text.length + 1);

    setText(updatedText);

    if (isDeleting) {
      setDelta(prevDelta => prevDelta / 2);
    }

    if (!isDeleting && updatedText === fullText) {
      setIsDeleting(true);
      setDelta(period);
    } else if (isDeleting && updatedText === '') {
      setIsDeleting(false);
      setLoopNum(loopNum + 1);
      setDelta(500);
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background - exactly as you like it */}
      <div className="absolute inset-0 w-full h-full">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>

        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: `url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%239C92AC" fill-opacity="0.05"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')`
        }}></div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full opacity-20"
            style={{
              // eslint-disable-next-line react-hooks/purity
              top: `${Math.random() * 100}%`,
              // eslint-disable-next-line react-hooks/purity
              left: `${Math.random() * 100}%`,
              // eslint-disable-next-line react-hooks/purity
              animation: `float-particle ${5 + Math.random() * 10}s linear infinite`,
              // eslint-disable-next-line react-hooks/purity
              animationDelay: `${Math.random() * 5}s`
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
        {/* Left Content - Added fade-right */}
        <div 
          className="flex-1 text-center md:text-left"
          data-aos="fade-right"
          data-aos-duration="1200"
        >
          <div className="inline-block px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
            <span className="text-sm text-white/90">👋 Welcome to my portfolio</span>
          </div>

          <h1 className="font-poppins font-bold text-5xl md:text-7xl text-white mb-4">
            <span className="text-4xl md:text-5xl text-gray-300 block mb-2">Hi, I'm</span>
            <span className="bg-linear-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent text-6xl md:text-8xl">
              Chhan Savat
            </span>
          </h1>

          <h2 className="text-2xl md:text-3xl text-white mb-6">
            <span className="bg-linear-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
              {text}
              <span className="animate-pulse">|</span>
            </span>
          </h2>

          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto md:mx-0 leading-relaxed">
          </p>

          {/* Buttons - Added fade-up with a small delay */}
          <div 
            className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            <a
              href="#projects"
              className="px-8 py-4 bg-linear-to-r from-purple-500 to-pink-500 rounded-full text-white font-semibold text-lg hover:scale-105 hover:shadow-2xl transition-all"
            >
              View My Work
            </a>

            <a
              href="../../public/Chhan Savat Resume.pdf"
              download="CV_Savat_Chhan.pdf"
              className="px-8 py-4 bg-transparent border-2 border-white/30 rounded-full text-white font-semibold text-lg hover:bg-white/10 hover:border-white/50 transition-all"
            >
              Download CV
            </a>
          </div>

          {/* Social Links - Added fade-in */}
          <div 
            className="flex gap-4 mt-8 justify-center md:justify-start"
            data-aos="fade-in"
            data-aos-delay="600"
          >
            <a
              href="https://github.com/Mr-Savat"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-all border border-white/20"
            >
              <span className="text-white text-sm">
                <img
                  src={github}
                  alt="Git"
                  className="w-full h-full object-cover"
                />
              </span>
            </a>
            <a
              href="https://www.facebook.com/savat.chhan"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-all border border-white/20"
            >
              <span className="text-white text-sm">
                <img
                  src={facebook}
                  alt="facebook"
                  className="w-full h-full object-cover"
                />
              </span>
            </a>
          </div>
        </div>

        {/* Right Content - Added zoom-in */}
        <div 
          className="flex-1 mt-12 md:mt-0"
          data-aos="zoom-in"
          data-aos-duration="1500"
        >
          <div className="relative w-72 h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 mx-auto">
            {/* Simple glow effect */}
            <div className="absolute inset-0 bg-linear-to-r from-purple-500 to-pink-500 rounded-full blur-2xl opacity-40"></div>

            {/* Image Container */}
            <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white/20 shadow-2xl">
              <img
                src={mypic}
                alt="Chhan Savat - Frontend Developer"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Simple Year Badge */}
            <div className="absolute -bottom-2 -right-2 w-16 h-16 bg-linear-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-xl">
              Year 3
            </div>
          </div>
        </div>
      </div>

      {/* Simple Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-scroll"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;