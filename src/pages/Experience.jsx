import { motion } from 'framer-motion'
import { Briefcase, Calendar, MapPin, CheckCircle } from 'lucide-react'

export default function Experience() {
  const experiences = [
    {
      company: "Turing",
      logo: "/turing_logo.png",
      role: "Python LLM Engineer",
      duration: "November 2024 - May 2025",
      location: "Remote",
      type: "Contract",
      responsibilities: [
        "Enhanced coding capabilities across various programming languages using high-quality training data for Supervised Fine-Tuning (SFT) and Reinforcement Learning from Human Feedback (RLHF)",
        "Identified and corrected behavioral errors in LLM outputs, creating specialized datasets to target specific error patterns and prevent recurrent issues",
        "Conducted R&D in complex instruction following to enhance model reasoning and enterprise adaptability"
      ]
    },
    {
      company: "Affinsys AI",
      logo: "/affinsys_logo.png",
      role: "Software Development Engineer",
      duration: "October 2022 - October 2024",
      location: "Bengaluru, India",
      type: "Full-time",
      responsibilities: [
        "Optimized the onboarding process for multiple African banks using Python, Django, and PostgreSQL, implementing a secure Know Your Customer (KYC) system",
        "Developed user-friendly screens for application processes using a drag-and-drop form builder tool",
        "Integrated Large Language Models (LLM) into back-end modules, enhancing user interaction and providing advanced AI features like OCR and risk prediction",
        "Resolved customer issues by debugging and creating defect fixes, enhancing user experience",
        "Contributed to sales presentations to translate technical information into easy-to-understand software solutions",
        "Wrote unit tests to ensure code functionality before deployment",
        "Collaborated with UI/UX designers to develop user-friendly application interfaces"
      ]
    },
    {
      company: "The Sparks Foundation",
      logo: "/sparks_logo.png",
      role: "Web Development Intern",
      duration: "August 2021 - September 2021",
      location: "Remote",
      type: "Internship",
      responsibilities: [
        "Developed a basic banking website with Python, Java, SQL, HTML, and CSS, allowing users to view transactions and transfer money",
        "Implemented back-end using Django and Node.js, with MySQL and MongoDB as databases",
        "Created responsive and user-friendly interfaces for banking operations"
      ]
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
          Professional Experience
        </motion.h2>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className="bg-gray-800/50 rounded-2xl p-8 backdrop-blur-sm border border-white/5 hover:border-purple-500/30 transition"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                <div className="flex items-start gap-4 mb-4 md:mb-0">
                  {/* Company Logo */}
                  <div className="w-20 h-20 bg-white rounded-xl p-3 flex items-center justify-center flex-shrink-0 shadow-lg">
                    <img 
                      src={exp.logo} 
                      alt={exp.company}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{exp.role}</h3>
                    <p className="text-xl text-purple-400 mb-2">{exp.company}</p>
                    <span className="inline-block px-3 py-1 bg-purple-600/20 text-purple-300 rounded-full text-sm border border-purple-500/30">
                      {exp.type}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mb-6 text-gray-400">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{exp.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>{exp.location}</span>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-purple-400" />
                  Key Responsibilities:
                </h4>
                <ul className="space-y-3">
                  {exp.responsibilities.map((responsibility, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-300">
                      <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{responsibility}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
