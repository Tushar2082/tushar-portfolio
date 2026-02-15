import { Link } from 'react-router-dom'
import { Code2, Linkedin, Mail } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const pageLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Education', path: '/education' },
    { name: 'Experience', path: '/experience' },
    { name: 'Certificates', path: '/certificates' },
    { name: 'Skills', path: '/skills' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' },
  ]

  return (
    <footer className="mt-24 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Branding */}
          <div>
            <Link to="/" className="flex items-center space-x-3 mb-4">
              <Code2 className="w-8 h-8 text-white" />
              <span className="text-xl font-bold">TUSHAR SINGLA</span>
            </Link>
            <p className="text-sm text-gray-400">
              Software Developer based in Haridwar, India.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold mb-4">Contact</h3>
            <ul className="space-y-2">
              <li>
                <a href="mailto:tusharsingla2822@gmail.com" className="text-sm text-gray-400 hover:text-white flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  tusharsingla2822@gmail.com
                </a>
              </li>
              <li className="text-sm text-gray-400">
                +91-7017182727
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold mb-4">Quick Links</h3>
            <div className="grid grid-cols-2 gap-2">
              {pageLinks.map(link => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-sm text-gray-400 hover:text-white"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-sm font-semibold mb-4">Social</h3>
            <div className="flex space-x-4">
              <a
                href="https://linkedin.com/in/tusharsingla2802"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:tusharsingla2822@gmail.com"
                className="text-gray-400 hover:text-white"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 mt-8 pt-6">
          <p className="text-sm text-gray-400 text-center">
            © {currentYear} TUSHAR SINGLA. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
