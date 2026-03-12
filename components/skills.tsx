'use client'

export function Skills() {
  const skillCategories = [
    {
      category: 'Frontend Development',
      skills: ['React.js', 'Next.js', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'jQuery', 'Tailwind CSS'],
    },
    {
      category: 'Backend Development',
      skills: ['Node.js', 'Express.js', 'REST API', 'AWS Lambda', 'Authentication (OAuth)', 'API Integration'],
    },
    {
      category: 'Databases & Data',
      skills: ['SQL', 'MongoDB', 'ClickHouse', 'Elasticsearch', 'JSON', 'Data Optimization'],
    },
    {
      category: 'Tools & DevOps',
      skills: ['Git & GitHub', 'Docker', 'Postman', 'Jira', 'AWS', 'Production Debugging'],
    },
    {
      category: 'Markup & Content',
      skills: ['XML', 'XSLT', 'XPath', 'JSON Transformations', 'Schema-Based Data Handling'],
    },
    {
      category: 'Development Practices',
      skills: ['Agile/Scrum', 'Code Refactoring', 'Performance Optimization', 'Technical Documentation'],
    },
  ]

  return (
    <section id="skills" className="py-20 bg-slate-50 dark:bg-slate-900">
      <div className="container mx-auto px-4 md:px-8">
        <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-12 text-center">
          Skills & Expertise
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => (
            <div
              key={category.category}
              className="bg-white dark:bg-slate-800 rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow"
            >
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
                {category.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm rounded-full font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
