'use client'

import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Github, Linkedin, Mail } from 'lucide-react'

export function Hero() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-white flex items-center justify-center">
      <div className="container mx-auto px-4 md:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <div className="flex justify-center md:justify-end">
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden border-4 border-blue-500 shadow-2xl">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-03-04%20at%2000.11.59-L7CzgQ6ikBDZGTYiKj8bbjZhWkc9Aw.jpeg"
                alt="Krithika S"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Introduction */}
          <div className="space-y-6">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-2 text-balance">
                Krithika S
              </h1>
              <p className="text-2xl md:text-3xl text-blue-400 font-semibold">
                Full Stack Developer
              </p>
            </div>

            <p className="text-lg md:text-xl text-gray-300 leading-relaxed text-balance">
              Passionate software engineer with 1.5+ years of experience building scalable web applications. 
              Specialized in React.js, Next.js, and Node.js with a strong focus on backend development and database optimization.
            </p>

            {/* Skills Preview */}
            <div className="flex flex-wrap gap-2">
              {['React', 'Next.js', 'Node.js', 'TypeScript', 'PostgreSQL'].map((skill) => (
                <span key={skill} className="px-3 py-1 bg-blue-600 text-white text-sm rounded-full">
                  {skill}
                </span>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg"
              >
                View My Work
              </Button>
              <Button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                variant="outline"
                className="border-blue-500 text-blue-400 hover:bg-blue-950 px-8 py-6 text-lg"
              >
                Get in Touch
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 pt-6">
              <a
                href="https://github.com/Krithikashanmugam"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-slate-700 hover:bg-blue-600 rounded-full transition-colors"
                aria-label="GitHub"
              >
                <Github size={24} />
              </a>
              <a
                href="https://www.linkedin.com/in/krithika-s-8794b7239?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-slate-700 hover:bg-blue-600 rounded-full transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="mailto:krithikashanmugam1507@gmail.com"
                className="p-3 bg-slate-700 hover:bg-blue-600 rounded-full transition-colors"
                aria-label="Email"
              >
                <Mail size={24} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
