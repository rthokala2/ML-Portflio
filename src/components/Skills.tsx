import { Code2, Database, Brain, Wrench } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      icon: Code2,
      title: 'Programming Languages',
      skills: ['Python', 'C++', 'Java'],
      color: 'cyan',
    },
    {
      icon: Brain,
      title: 'ML & Data Analysis',
      skills: ['TensorFlow', 'Scikit-learn', 'Pandas', 'NumPy', 'SciPy'],
      color: 'blue',
    },
    {
      icon: Database,
      title: 'Databases',
      skills: ['MySQL', 'PostgreSQL'],
      color: 'teal',
    },
    {
      icon: Wrench,
      title: 'Tools & Platforms',
      skills: ['AWS', 'Flask', 'OpenCV', 'Linux', 'Unix'],
      color: 'sky',
    },
  ];

  const softSkills = [
    'Problem-Solving',
    'Adaptability',
    'Attention to Detail',
    'Strong Communication',
    'Team Collaboration',
  ];

  return (
    <section id="skills" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Skills & Expertise
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700 hover:border-cyan-400/50 transition-all duration-300 hover:transform hover:-translate-y-2"
            >
              <div className={`w-14 h-14 bg-${category.color}-500/20 rounded-lg flex items-center justify-center mb-4`}>
                <category.icon className={`text-${category.color}-400`} size={28} />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-white">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-slate-700/50 rounded-full text-sm text-gray-300 hover:bg-cyan-500/20 hover:text-cyan-400 transition-colors duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-slate-800/50 to-slate-700/50 backdrop-blur-sm p-8 rounded-xl border border-slate-700">
          <h3 className="text-2xl font-semibold mb-6 text-center text-white">Soft Skills</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {softSkills.map((skill, index) => (
              <div
                key={index}
                className="px-6 py-3 bg-slate-700/50 rounded-lg border border-slate-600 hover:border-cyan-400 hover:bg-cyan-500/10 transition-all duration-300 transform hover:scale-105"
              >
                <span className="text-gray-300 hover:text-cyan-400 transition-colors">
                  {skill}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
