'use client'

export function About() {
  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-12 text-center">
            About Me
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Column */}
            <div className="space-y-6">
              <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                I'm a passionate full-stack developer based in Chennai, India, with 1.5+ years of professional experience 
                in building scalable and maintainable web applications. My journey in tech has been driven by a commitment 
                to continuous learning and solving complex problems.
              </p>
              <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                I specialize in modern web technologies, with a strong foundation in both frontend and backend development. 
                I thrive in collaborative, Agile environments where I can contribute to team success while growing my technical expertise.
              </p>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              <div className="bg-slate-100 dark:bg-slate-900 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
                  Key Highlights
                </h3>
                <ul className="space-y-3 text-slate-700 dark:text-slate-300">
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 font-bold">✓</span>
                    <span>1.5+ years of professional full-stack development experience</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 font-bold">✓</span>
                    <span>Strong expertise in React, Next.js, and Node.js</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 font-bold">✓</span>
                    <span>Production-level debugging and performance optimization</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 font-bold">✓</span>
                    <span>CGPA: 8.5 (Pursuing Bachelor's in Information Technology)</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
