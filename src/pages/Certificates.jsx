import { motion } from 'framer-motion'
import { Award, Calendar, ExternalLink } from 'lucide-react'

export default function Certificates() {
  const certificates = [
    {
      title: "Merit Scholarship - 1st Year",
      issuer: "Vellore Institute of Technology",
      date: "2019-2020",
      description: "Awarded Merit Scholarship for outstanding performance in academics during the first year of B.Tech Computer Science and Engineering with Specialization in Data Science.",
      category: "Academic Excellence"
    },
    {
      title: "Merit Scholarship - 2nd Year",
      issuer: "Vellore Institute of Technology",
      date: "2020-2021",
      description: "Awarded Merit Scholarship during the year 2020-21 for Outstanding Performance in academics during the second year of study.",
      category: "Academic Excellence"
    },
    {
      title: "Fundamental of Data Analytics",
      issuer: "NASSCOM",
      date: "2021",
      description: "Completed certification course covering fundamental concepts and techniques in data analytics, including data processing, visualization, and analytical methods.",
      category: "Professional Development"
    },
    {
      title: "Artificial Intelligence Foundation",
      issuer: "NASSCOM",
      date: "2021",
      description: "Successfully completed foundational course in Artificial Intelligence, covering core AI concepts, machine learning basics, and practical applications.",
      category: "Professional Development"
    }
  ]

  const categoryColors = {
    "Academic Excellence": "bg-yellow-600/20 text-yellow-300 border-yellow-500/30",
    "Professional Development": "bg-blue-600/20 text-blue-300 border-blue-500/30"
  }

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          className="text-4xl font-bold mb-4 gradient-text"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          Certificates & Awards
        </motion.h2>
        
        <motion.p
          className="text-gray-400 mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          Recognition of academic excellence and professional development achievements
        </motion.p>

        <div className="grid md:grid-cols-2 gap-6">
          {certificates.map((cert, index) => (
            <motion.div
              key={index}
              className="bg-gray-800/50 rounded-2xl p-6 backdrop-blur-sm border border-white/5 hover:border-purple-500/30 transition group"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex items-start justify-between mb-4">
                <Award className="w-8 h-8 text-purple-400 flex-shrink-0" />
                <span className={`px-3 py-1 rounded-full text-xs border ${categoryColors[cert.category]}`}>
                  {cert.category}
                </span>
              </div>

              <h3 className="text-xl font-bold mb-2 group-hover:text-purple-400 transition">
                {cert.title}
              </h3>
              
              <p className="text-purple-300 font-medium mb-3">{cert.issuer}</p>

              <div className="flex items-center gap-2 text-gray-400 mb-4">
                <Calendar className="w-4 h-4" />
                <span className="text-sm">{cert.date}</span>
              </div>

              <p className="text-gray-300 text-sm leading-relaxed">
                {cert.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-12 p-6 bg-gradient-to-r from-purple-600/10 to-blue-600/10 rounded-xl border border-purple-500/20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-start gap-4">
            <Award className="w-6 h-6 text-purple-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-semibold mb-2">Academic Recognition</h3>
              <p className="text-gray-300 text-sm">
                Consistently recognized for academic excellence with Merit Scholarships during undergraduate studies 
                at VIT Vellore, achieving a final CGPA of 9.27/10.0 in B.Tech Computer Science and Engineering 
                with Specialization in Data Science.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
