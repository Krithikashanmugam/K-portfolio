'use client'

export function Experience() {
  const experiences = [
    {
      title: 'Software Engineer',
      company: 'Kriyadocs',
      period: 'September 2024 - Present',
      location: 'Chennai, India',
      achievements: [
        'Built and maintained scalable web applications using React.js, Next.js, Node.js, and Express.js across frontend and backend systems',
        'Developed backend-intensive modules with Node.js and implemented serverless functions using AWS Lambda',
        'Implemented OAuth authentication and integrated third-party APIs for secure communication',
        'Designed JSON-based configurable UI systems and built iframe-integrated form builder components',
        'Worked extensively with XML and XSLT within structured publishing workflows',
        'Optimized ClickHouse, Elasticsearch, and SQL queries to improve performance and data efficiency',
        'Resolved production-level UI and backend issues, reducing recurring defects within Agile sprints',
      ],
    },
  ]

  return (
    <section id="experience" className="py-20 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-4 md:px-8">
        <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-12 text-center">
          Professional Experience
        </h2>

        <div className="max-w-4xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="bg-slate-50 dark:bg-slate-900 p-8 rounded-lg border-l-4 border-blue-600"
            >
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                    {exp.title}
                  </h3>
                  <p className="text-lg text-blue-600 dark:text-blue-400 font-semibold">
                    {exp.company}
                  </p>
                </div>
                <div className="text-right mt-2 md:mt-0">
                  <p className="text-slate-600 dark:text-slate-400 font-medium">
                    {exp.period}
                  </p>
                  <p className="text-slate-600 dark:text-slate-400">
                    {exp.location}
                  </p>
                </div>
              </div>

              <ul className="space-y-2">
                {exp.achievements.map((achievement, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-700 dark:text-slate-300">
                    <span className="text-blue-600 font-bold mt-1">›</span>
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
