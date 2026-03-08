import { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, MapPin, ChevronDown, Download } from 'lucide-react';

export default function Hero() {
  const [displayText, setDisplayText] = useState('');
  const titles = ['Machine Learning Engineer', 'Data Scientist', 'Python Developer', 'Problem Solver'];
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    let currentIndex = 0;
    const currentTitle = titles[titleIndex];

    const interval = setInterval(() => {
      if (currentIndex <= currentTitle.length) {
        setDisplayText(currentTitle.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setTitleIndex((prev) => (prev + 1) % titles.length);
        }, 2000);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [titleIndex]);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -bottom-48 -right-48 animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="mb-8 animate-fadeIn">
          <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 p-1 overflow-hidden">
            <img
              src="https://i.ibb.co/MxYKTxVp/Screenshot-2026-03-08-193741.png"
              alt="Rohith Thokala"
              className="w-full h-full rounded-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.nextElementSibling?.classList.remove('hidden');
              }}
            />
            <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center text-4xl font-bold hidden">
              RT
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-400 bg-clip-text text-transparent animate-gradient">
            Rohith Thokala
          </h1>
          <div className="h-12 mb-6">
            <p className="text-xl md:text-2xl text-cyan-400 font-mono">
              {displayText}
              <span className="animate-pulse">|</span>
            </p>
          </div>
          <p className="text-gray-400 max-w-2xl mx-auto mb-8 text-lg">
            Transforming data into insights and building intelligent solutions with machine learning
          </p>
        </div>

        <div className="flex justify-center space-x-6 mb-12 flex-wrap">
          <a
            href="mailto:Rohithkumar.1601@gmail.com"
            className="flex items-center space-x-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-600 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/50"
          >
            <Mail size={20} />
            <span>Email Me</span>
          </a>
          <a
            href="https://drive.google.com/file/d/1VwEUaHmivr8j2ZoLkPyTQqyRcf0-dSwl/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 px-6 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg transition-all duration-300 transform hover:scale-105"
          >
            <Download size={20} />
            <span>Resume</span>
          </a>
          <div className="flex gap-3">
            <a
              href="https://github.com/rthokala2"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 px-6 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              <Github size={20} />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/rohiththokala"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 px-6 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              <Linkedin size={20} />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        <div className="flex justify-center items-center space-x-2 text-gray-400">
          <MapPin size={18} />
          <span>Hyderabad, India</span>
          <span className="mx-2">•</span>
          <span>+91 8886767295</span>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown size={32} className="text-cyan-400" />
        </div>
      </div>
    </section>
  );
}
