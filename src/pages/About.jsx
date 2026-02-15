import { motion } from 'framer-motion'
import { Award, MapPin, GraduationCap, Trophy } from 'lucide-react'

export default function About() {
  const quickFacts = [
    "Based in Haridwar, India",
    "VIT Vellore - Data Science",
    "B.Tech Graduate (9.27 CGPA)",
    "2+ Years of Experience"
  ]

  const achievements = [
    {
      icon: <Award className="w-6 h-6" />,
      title: "Merit Scholarship",
      description: "Awarded for 2 consecutive years (2019-20, 2020-21)"
    },
    {
      icon: <Trophy className="w-6 h-6" />,
      title: "SDE Experience",
      description: "2+ years at Affinsys AI, Bengaluru"
    },
    {
      icon: <GraduationCap className="w-6 h-6" />,
      title: "VIT Vellore",
      description: "B.Tech CSE with Data Science - 9.27 CGPA"
    }
  ]

  const interests = [
    "Python Development",
    "Django Framework",
    "LLM Engineering",
    "AI & Machine Learning",
    "Database Management",
    "DevOps & CI/CD"
  ]

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-4xl font-bold mb-12 gradient-text"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          About Me
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <img
              src="/profile.jpg"
              alt="TUSHAR SINGLA"
              className="w-full max-w-sm mx-auto rounded-2xl shadow-2xl"
            />
          </motion.div>

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-6"
          >
            <p className="text-gray-300 leading-relaxed">
              I'm a software developer with over 2 years of experience solving real-world client problems using Python, 
              Django, and PostgreSQL. I graduated from VIT Vellore with a B.Tech in Computer Science and Engineering 
              specializing in Data Science, achieving a CGPA of 9.27. I was awarded Merit Scholarships for two consecutive 
              years for outstanding academic performance.
            </p>
            <p className="text-gray-300 leading-relaxed">
              At Turing, I worked as a Python LLM Engineer where I enhanced AI models through supervised fine-tuning 
              and reinforcement learning from human feedback. Previously at Affinsys AI, I optimized onboarding processes 
              for African banks, developed user-friendly application screens, and integrated Large Language Models into 
              back-end modules.
            </p>
            <p className="text-gray-300 leading-relaxed">
              I'm passionate about leveraging AI and modern development practices to create impactful solutions. 
              My experience spans across LLM engineering, full-stack development, database management, and DevOps practices.
            </p>

            {/* Quick Facts */}
            <div className="pt-6">
              <h3 className="text-xl font-semibold mb-4">Quick Facts</h3>
              <div className="grid grid-cols-2 gap-4">
                {quickFacts.map((fact, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-purple-400 mt-1 flex-shrink-0" />
                    <span className="text-sm text-gray-300">{fact}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Achievements */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="text-2xl font-bold mb-6">Achievements</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className="bg-gray-800/50 p-6 rounded-xl backdrop-blur-sm border border-white/5 hover:border-purple-500/30 transition"
              >
                <div className="text-purple-400 mb-4">{achievement.icon}</div>
                <h4 className="text-lg font-semibold mb-2">{achievement.title}</h4>
                <p className="text-sm text-gray-400">{achievement.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Areas of Interest */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h3 className="text-2xl font-bold mb-6">Areas of Interest</h3>
          <div className="flex flex-wrap gap-3">
            {interests.map((interest, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-purple-600/20 text-purple-300 rounded-full text-sm border border-purple-500/30"
              >
                {interest}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
