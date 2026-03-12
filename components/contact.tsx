'use client'

import { Mail, Phone, MapPin, Github, Linkedin } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Contact() {
  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-slate-900 to-slate-800 text-white">
      <div className="container mx-auto px-4 md:px-8">
        <h2 className="text-4xl font-bold text-center mb-12">
          Let's Connect
        </h2>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Contact Information */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold mb-6">
              Get in Touch
            </h3>

            <div className="flex items-start gap-4">
              <Mail className="text-blue-400 flex-shrink-0 mt-1" size={24} />
              <div>
                <p className="font-semibold mb-1">Email</p>
                <a
                  href="mailto:krithikashanmugam1507@gmail.com"
                  className="text-gray-300 hover:text-blue-400 transition-colors"
                >
                  krithikashanmugam1507@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="text-blue-400 flex-shrink-0 mt-1" size={24} />
              <div>
                <p className="font-semibold mb-1">Phone</p>
                <a
                  href="tel:8015121895"
                  className="text-gray-300 hover:text-blue-400 transition-colors"
                >
                  +91 8015121895
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <MapPin className="text-blue-400 flex-shrink-0 mt-1" size={24} />
              <div>
                <p className="font-semibold mb-1">Location</p>
                <p className="text-gray-300">
                  Nanmangalam, Chennai - 600129<br />
                  Tamil Nadu, India
                </p>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold mb-6">
              Follow Me
            </h3>

            <p className="text-gray-300 leading-relaxed">
              I'm always open to discussing new projects, opportunities, and collaborations. 
              Feel free to reach out through any of the channels below!
            </p>

            <div className="space-y-3">
              <a
                href="https://github.com/Krithikashanmugam"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 bg-slate-700 hover:bg-blue-600 rounded-lg transition-colors group"
              >
                <Github size={24} className="group-hover:text-white" />
                <span>GitHub</span>
              </a>

              <a
                href="https://www.linkedin.com/in/krithika-s-8794b7239?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 bg-slate-700 hover:bg-blue-600 rounded-lg transition-colors group"
              >
                <Linkedin size={24} className="group-hover:text-white" />
                <span>LinkedIn</span>
              </a>

              <a
                href="mailto:krithikashanmugam1507@gmail.com"
                className="flex items-center gap-3 p-4 bg-slate-700 hover:bg-blue-600 rounded-lg transition-colors group"
              >
                <Mail size={24} className="group-hover:text-white" />
                <span>Email Me</span>
              </a>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-slate-700 mt-12 pt-8 text-center text-gray-400">
          <p>
            Designed & Built by Krithika S © 2025. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  )
}
