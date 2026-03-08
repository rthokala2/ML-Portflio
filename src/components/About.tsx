import { Award, Code, Lightbulb, Target } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      icon: Code,
      title: 'Technical Expertise',
      description: 'Proficient in Python, ML frameworks, and full-stack development',
    },
    {
      icon: Lightbulb,
      title: 'Problem Solver',
      description: 'Strong analytical skills with attention to detail',
    },
    {
      icon: Target,
      title: 'Results-Driven',
      description: 'Delivered impactful solutions with measurable outcomes',
    },
    {
      icon: Award,
      title: 'Extra Mile Award',
      description: 'Recognized for exceptional dedication and high performance',
    },
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <p className="text-gray-300 text-lg leading-relaxed">
              I'm a passionate Computer Science graduate with a strong foundation in{' '}
              <span className="text-cyan-400 font-semibold">machine learning</span> and{' '}
              <span className="text-cyan-400 font-semibold">data analysis</span>. My journey in tech
              has been driven by curiosity and a desire to solve real-world problems through
              innovative solutions.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              With hands-on experience in building intelligent systems from face mask detection to
              movie recommendation engines, I bring both technical depth and practical problem-solving
              skills to every project. I'm eager to contribute to cutting-edge projects and continue
              growing in a dynamic engineering environment.
            </p>
            <div className="flex items-center space-x-4 pt-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-gray-400">Available for opportunities</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700 hover:border-cyan-400/50 transition-all duration-300 hover:transform hover:scale-105"
              >
                <item.icon className="text-cyan-400 mb-3" size={32} />
                <h3 className="font-semibold mb-2 text-white">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
