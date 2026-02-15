import { motion } from 'framer-motion'
import { Code2, Layout, Server, Database, GitBranch, Lightbulb, Users, Brain } from 'lucide-react'

export default function Skills() {
  const skills = [
    {
      category: 'Programming Languages',
      icon: <Code2 className="w-6 h-6" />,
      items: ['Python', 'Java', 'SQL', 'HTML', 'CSS', 'JavaScript']
    },
    {
      category: 'Frameworks',
      icon: <Layout className="w-6 h-6" />,
      items: ['Django', 'Node.js', 'Express.js', 'Mongoose']
    },
    {
      category: 'Databases',
      icon: <Database className="w-6 h-6" />,
      items: ['MySQL', 'PostgreSQL', 'MongoDB']
    },
    {
      category: 'Tools & Platforms',
      icon: <GitBranch className="w-6 h-6" />,
      items: ['Git', 'Heroku', 'Jenkins', 'ArgoCD', 'Celery', 'RabbitMQ']
    },
    {
      category: 'AI & Machine Learning',
      icon: <Brain className="w-6 h-6" />,
      items: ['LLM Engineering', 'Supervised Fine-Tuning', 'RLHF', 'OCR', 'Risk Prediction']
    },
    {
      category: 'Web Development',
      icon: <Server className="w-6 h-6" />,
      items: ['REST APIs', 'Form Builder Tools', 'KYC Systems', 'Unit Testing']
    },
    {
      category: 'DevOps & CI/CD',
      icon: <Lightbulb className="w-6 h-6" />,
      items: ['Jenkins', 'ArgoCD', 'Deployment Automation', 'Code Review']
    },
    {
      category: 'Soft Skills',
      icon: <Users className="w-6 h-6" />,
      items: ['Project Management', 'Debugging', 'Agile & Scrum', 'Cross-functional Collaboration']
    }
  ]

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-4xl font-bold mb-4 gradient-text"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          Technical Skills
        </motion.h2>

        <motion.p
          className="text-gray-400 mb-12 max-w-2xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Comprehensive technical expertise gained through 2+ years of professional experience in software development, LLM engineering, and full-stack development
        </motion.p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skillGroup, index) => (
            <motion.div
              key={index}
              className="bg-gray-800/50 p-6 rounded-xl backdrop-blur-sm border border-white/5 hover:border-purple-500/30 transition"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-purple-600/20 rounded-lg text-purple-400">
                  {skillGroup.icon}
                </div>
                <h3 className="text-lg font-semibold">{skillGroup.category}</h3>
              </div>

              <div className="space-y-3">
                {skillGroup.items.map((skill, i) => (
                  <div
                    key={i}
                    className="bg-gray-700/50 px-4 py-3 rounded-lg hover:bg-purple-600/20 transition group"
                  >
                    <span className="text-sm text-gray-300 group-hover:text-white transition">
                      {skill}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
