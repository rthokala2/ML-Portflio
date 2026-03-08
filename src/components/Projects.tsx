import { ExternalLink, Github } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: 'Movie Recommendation System',
      description: 'Built a recommendation system using collaborative filtering to suggest movies based on user preferences.',
      technologies: ['Python', 'Scikit-learn', 'Flask'],
      achievements: [
        'Response times under 1 second for real-time recommendations',
        'Integrated web interface with Flask',
      ],
      gradient: 'from-cyan-500 to-blue-500',
    },
    {
      title: 'Gender Voice Recognition System',
      description: 'Developed a model to classify gender based on voice inputs with high accuracy.',
      technologies: ['Python', 'TensorFlow', 'Librosa'],
      achievements: [
        '92% accuracy achieved',
        'Processed over 3,000 samples',
        'Extracted features like pitch and energy distribution',
      ],
      gradient: 'from-blue-500 to-teal-500',
    },
    {
      title: 'Breast Cancer Detection Model',
      description: 'Created a predictive model to classify tumours as malignant or benign.',
      technologies: ['Python', 'Scikit-learn'],
      achievements: [
        '95% accuracy achieved',
        'Improved early detection supporting patient outcomes by 20%',
        'Leveraged histopathological data',
      ],
      gradient: 'from-teal-500 to-cyan-500',
    },
    {
      title: 'Face Mask Detection',
      description: 'Real-time face mask detection system optimized for performance.',
      technologies: ['Python', 'OpenCV', 'TensorFlow'],
      achievements: [
        '90% detection accuracy on 5,000+ images',
        'Processing at 30 frames per second',
        'Optimized for real-time performance',
      ],
      gradient: 'from-cyan-500 to-blue-600',
    },
  ];

  return (
    <section id="projects" className="py-20 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Showcasing impactful machine learning and data science projects with measurable results
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700 hover:border-cyan-400/50 transition-all duration-300 overflow-hidden hover:transform hover:-translate-y-2"
            >
              <div className={`h-2 bg-gradient-to-r ${project.gradient}`}></div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-cyan-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-4 leading-relaxed">{project.description}</p>

                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-300 mb-2">Key Achievements:</h4>
                  <ul className="space-y-1">
                    {project.achievements.map((achievement, idx) => (
                      <li key={idx} className="text-sm text-gray-400 flex items-start">
                        <span className="text-cyan-400 mr-2">•</span>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-slate-700/50 rounded-full text-xs text-cyan-400 border border-cyan-400/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex space-x-3 pt-4 border-t border-slate-700">
                  <a
                    href="https://www.github.com/rthokala2"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 px-4 py-2 bg-slate-700 hover:bg-cyan-500/20 rounded-lg transition-all duration-300 text-sm group/btn"
                  >
                    <Github size={16} className="group-hover/btn:text-cyan-400" />
                    <span className="group-hover/btn:text-cyan-400">Code</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
