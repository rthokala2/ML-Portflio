import { GraduationCap, Award, BookOpen } from 'lucide-react';

export default function Education() {
  return (
    <section id="education" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Education & Achievements
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 bg-slate-800/50 backdrop-blur-sm p-8 rounded-xl border border-slate-700 hover:border-cyan-400/50 transition-all duration-300">
            <div className="flex items-start space-x-4">
              <div className="w-14 h-14 bg-cyan-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <GraduationCap className="text-cyan-400" size={28} />
              </div>
              <div className="flex-grow">
                <h3 className="text-2xl font-bold mb-2 text-white">
                  Bachelor of Technology
                </h3>
                <p className="text-cyan-400 font-semibold mb-2">
                  Computer Science & Engineering
                </p>
                <p className="text-gray-400 mb-1">
                  Lovely Professional University, Punjab, India
                </p>
                <p className="text-gray-500 text-sm">2018 - 2022</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-yellow-500/10 to-orange-500/10 backdrop-blur-sm p-8 rounded-xl border border-yellow-500/30 hover:border-yellow-400/50 transition-all duration-300">
            <div className="w-14 h-14 bg-yellow-500/20 rounded-lg flex items-center justify-center mb-4">
              <Award className="text-yellow-400" size={28} />
            </div>
            <h3 className="text-xl font-bold mb-3 text-white">Extra Mile Award</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Recognized for consistently going above and beyond expectations, exceptional dedication,
              and high performance in delivering impactful results
            </p>
          </div>
        </div>

        <div className="mt-8 bg-slate-800/50 backdrop-blur-sm p-8 rounded-xl border border-slate-700">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
              <BookOpen className="text-blue-400" size={24} />
            </div>
            <h3 className="text-2xl font-bold text-white">Certifications</h3>
          </div>

          <div className="bg-slate-700/50 p-6 rounded-lg border border-slate-600">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h4 className="text-xl font-semibold text-cyan-400 mb-1">
                  Data Science Program
                </h4>
                <p className="text-gray-400">Coding Ninjas</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {['Python', 'OOPs', 'Data Structures & Algorithms', 'Machine Learning'].map(
                (topic, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-slate-600/50 rounded-full text-sm text-gray-300 border border-slate-500"
                  >
                    {topic}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
