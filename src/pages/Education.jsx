import { motion } from 'framer-motion'
import { GraduationCap, Calendar, MapPin, BookOpen } from 'lucide-react'

export default function Education() {
  const education = [
    {
      institution: "Vellore Institute of Technology",
      degree: "B.Tech CSE with Specialization in Data Science",
      duration: "August 2019 - May 2023",
      location: "Vellore, India",
      grade: "CGPA: 9.27",
      image: "/vit.jpg",
      coursework: [
        "Data Structures",
        "Algorithms",
        "Python Programming",
        "Machine Learning",
        "Web Development",
        "Django Framework",
        "Database Management",
        "AI & Deep Learning"
      ],
      description: "Graduated with honors, specializing in Data Science with hands-on experience in Python, Django, and PostgreSQL. Awarded Merit Scholarship for outstanding academic performance in 1st and 2nd year (2019-20, 2020-21)."
    },
    {
      institution: "Delhi Public School",
      degree: "Higher Secondary (12th)",
      duration: "2017 - 2019",
      location: "India",
      grade: "94.6%",
      image: "/school.jpg",
      coursework: [
        "Physics",
        "Chemistry",
        "Mathematics",
        "Computer Science",
        "English"
      ],
      description: "Developed a strong foundation in mathematics and computer science, which fostered analytical thinking and problem-solving skills essential for engineering studies."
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
          Education
        </motion.h2>

        <div className="space-y-12">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              className="bg-gray-800/50 rounded-2xl overflow-hidden backdrop-blur-sm border border-white/5 hover:border-purple-500/30 transition"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
            >
              <div className="grid md:grid-cols-[300px,1fr] gap-6">
                {/* Image */}
                <div className="h-64 md:h-auto">
                  <img
                    src={edu.image}
                    alt={edu.institution}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Content */}
                <div className="p-6 md:p-8">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold mb-2">{edu.institution}</h3>
                      <p className="text-xl text-purple-400 mb-2">{edu.degree}</p>
                      <p className="text-lg font-semibold text-green-400 mb-3">{edu.grade}</p>
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-2 text-gray-400">
                      <Calendar className="w-4 h-4" />
                      <span>{edu.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                      <MapPin className="w-4 h-4" />
                      <span>{edu.location}</span>
                    </div>
                  </div>

                  <p className="text-gray-300 mb-6 leading-relaxed">
                    {edu.description}
                  </p>

                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <BookOpen className="w-5 h-5 text-purple-400" />
                      <h4 className="font-semibold">Coursework:</h4>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {edu.coursework.map((course, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-purple-600/20 text-purple-300 rounded-lg text-sm border border-purple-500/30"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
