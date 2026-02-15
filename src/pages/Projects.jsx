import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'

export default function Projects() {
  const projects = [
    {
      title: 'Banking System',
      description: 'Developed a banking system hosted on Heroku using NodeJS, ExpressJS, and MongoDB. Features include money transfers between users, transaction history viewing, and secure user authentication.',
      image: '/banking.png',
      live: '#',
      tags: ['Node.js', 'Express.js', 'MongoDB', 'Heroku', 'Banking']
    },
    {
      title: 'Stroke Risk Prediction',
      description: 'Used various ML algorithms (KNN, SVM, Logistic Regression, etc.) to predict stroke risk. Evaluated and compared multiple ML models for stroke risk detection using Python and scikit-learn.',
      image: '/stroke_risk.png',
      live: '#',
      tags: ['Python', 'Machine Learning', 'KNN', 'SVM', 'Healthcare AI']
    }
  ]

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          className="text-4xl font-bold mb-12 gradient-text"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          Academic Projects
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="bg-gray-800/50 rounded-xl overflow-hidden backdrop-blur-sm border border-white/5 hover:border-purple-500/30 transition group"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10 }}
            >
              {/* Image */}
              <div className="h-48 relative overflow-hidden bg-white">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-contain"
                />
                {project.comingSoon && (
                  <div className="absolute top-4 right-4 px-3 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-xs font-semibold">
                    Coming Soon
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                <p className="text-gray-400 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 text-xs bg-purple-600/20 text-purple-300 rounded border border-purple-500/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4">
                  {project.live !== '#' ? (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-gray-300 hover:text-white transition"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span className="text-sm">View Details</span>
                    </a>
                  ) : (
                    <span className="flex items-center gap-2 text-gray-600 cursor-not-allowed">
                      <ExternalLink className="w-4 h-4" />
                      <span className="text-sm">Completed</span>
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
