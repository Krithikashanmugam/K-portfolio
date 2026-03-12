'use client'

import { ExternalLink, Github } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Projects() {
  const projects = [
    {
      title: 'Farmwise - Agricultural Tech Hackathon',
      description:
        'Developed a comprehensive website to promote systematic farming practices for farmers in local languages. The platform provides real-time crop management, weather updates, and market prices.',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'Localization'],
      highlights: [
        'User-friendly interface optimized for farmers with limited technical expertise',
        'Integrated weather updates and market price feeds',
        'Multi-language support for accessibility',
        'Mobile-responsive design',
      ],
      period: '36-hour Hackathon',
    },
    {
      title: 'Thrifty - Dynamic Online Marketplace',
      description:
        'Built a full-featured e-commerce platform enabling seamless buying and selling of products with modern web technologies.',
      tech: ['React.js', 'Next.js', 'JavaScript', 'Responsive Design'],
      highlights: [
        'User account management system',
        'Dynamic product listings',
        'Shopping cart functionality',
        'Responsive user interface',
      ],
      period: 'Personal Project',
    },
  ]

  return (
    <section id="projects" className="py-20 bg-slate-50 dark:bg-slate-900">
      <div className="container mx-auto px-4 md:px-8">
        <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-12 text-center">
          Featured Projects
        </h2>

        <div className="max-w-5xl mx-auto grid grid-cols-1 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white dark:bg-slate-800 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="p-8">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                      {project.period}
                    </p>
                  </div>
                </div>

                <p className="text-slate-700 dark:text-slate-300 mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Highlights */}
                <div className="mb-6">
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-3">
                    Key Achievements
                  </h4>
                  <ul className="space-y-2">
                    {project.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-start gap-2 text-slate-700 dark:text-slate-300">
                        <span className="text-blue-600 font-bold">•</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
