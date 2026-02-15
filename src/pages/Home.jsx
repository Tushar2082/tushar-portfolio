import { Link } from 'react-router-dom'
import { FileDown, User, Phone, Mail } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-4">
            <span className="gradient-text">TUSHAR SINGLA</span>
          </h1>
          <p className="text-2xl md:text-3xl mb-4">Software Developer & AI Engineer</p>
          <p className="text-gray-400 max-w-2xl mx-auto mb-8">
            Experienced Software Developer specializing in Python, Django, and PostgreSQL with expertise in LLM engineering and full-stack development.
          </p>

          <div className="flex justify-center gap-4 mb-12">
            <a
              href="/TUSHAR_SINGLA_CV.pdf"
              download
              className="flex items-center gap-2 px-6 py-3 bg-white text-black rounded-lg font-medium hover:bg-gray-200 transition"
            >
              <FileDown className="w-5 h-5" />
              Download CV
            </a>
            <Link
              to="/about"
              className="flex items-center gap-2 px-6 py-3 bg-purple-600 rounded-lg font-medium hover:bg-purple-700 transition"
            >
              <User className="w-5 h-5" />
              About Me
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <motion.div
              className="bg-gray-800/50 p-6 rounded-xl backdrop-blur-sm border border-white/5 hover:border-purple-500/30 transition"
              whileHover={{ y: -5 }}
            >
              <Phone className="w-8 h-8 text-purple-400 mx-auto mb-3" />
              <p className="text-lg font-semibold">+91-7017182727</p>
              <p className="text-sm text-gray-400">Contact Number</p>
            </motion.div>

            <motion.div
              className="bg-gray-800/50 p-6 rounded-xl backdrop-blur-sm border border-white/5 hover:border-purple-500/30 transition"
              whileHover={{ y: -5 }}
            >
              <Mail className="w-8 h-8 text-purple-400 mx-auto mb-3" />
              <p className="text-lg font-semibold text-sm">tusharsingla2822@gmail.com</p>
              <p className="text-sm text-gray-400">Email</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
