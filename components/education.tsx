'use client'

export function Education() {
  return (
    <section id="education" className="py-20 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-4 md:px-8">
        <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-12 text-center">
          Education
        </h2>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-blue-50 to-slate-50 dark:from-slate-900 dark:to-slate-800 rounded-lg p-8 border-l-4 border-blue-600">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-4">
              <div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                  Bachelor of Technology - Information Technology
                </h3>
                <p className="text-lg text-blue-600 dark:text-blue-400 font-semibold mt-2">
                  KCG College of Technology
                </p>
              </div>
              <div className="text-right">
                <p className="text-slate-600 dark:text-slate-400 font-medium">
                  2021 - 2025
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-white dark:bg-slate-800 rounded p-4">
                <p className="text-slate-700 dark:text-slate-300 font-semibold">
                  Cumulative GPA: <span className="text-blue-600 dark:text-blue-400 text-lg">8.5</span>
                </p>
              </div>

              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                Currently pursuing a Bachelor's degree in Information Technology with a strong focus on web development, 
                software engineering principles, and computer science fundamentals. Actively involved in project-based learning 
                and practical application of concepts in real-world scenarios.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
