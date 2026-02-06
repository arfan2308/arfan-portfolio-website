'use client';

const experiences = [
  {
    id: 1,
    role: 'Senior Product Designer',
    company: 'TechCorp Studios',
    period: '2021 – Present',
    description:
      'Leading design strategy and execution for consumer-facing products. Mentoring a team of 5 designers and collaborating with engineering on design systems.',
  },
  {
    id: 2,
    role: 'Full-Stack Designer',
    company: 'Creative Agency Co.',
    period: '2018 – 2021',
    description:
      'Designed and developed web applications for startups and mid-market companies. Specializing in user research, prototyping, and frontend development.',
  },
  {
    id: 3,
    role: 'UI/UX Designer',
    company: 'Digital Solutions Inc.',
    period: '2016 – 2018',
    description:
      'Created user interfaces and experiences for mobile and web applications. Worked directly with product and engineering teams on feature implementation.',
  },
];

const achievements = [
  { label: 'Projects Completed', value: '50+' },
  { label: 'Clients Served', value: '30+' },
  { label: 'Years Experience', value: '8' },
];

export function ExperienceSection() {
  return (
    <section className="py-20 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-8">
            Experience & Achievements
          </h2>
          <div className="w-16 h-1 bg-accent rounded-full"></div>
        </div>

        {/* Achievements Stats */}
        <div className="grid grid-cols-3 gap-8 mb-20 pb-20 border-b border-border">
          {achievements.map((achievement) => (
            <div
              key={achievement.label}
              className="fade-in text-center md:text-left"
            >
              <p className="text-4xl md:text-5xl font-bold text-accent mb-3">
                {achievement.value}
              </p>
              <p className="text-sm md:text-base text-muted-foreground font-medium">
                {achievement.label}
              </p>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={exp.id}
              className="fade-in relative pl-8 md:pl-0"
            >
              {/* Timeline dot and line */}
              <div className="hidden md:block absolute left-0 top-0 w-3 h-3 bg-accent rounded-full mt-2"></div>
              {index !== experiences.length - 1 && (
                <div className="hidden md:block absolute left-1.5 top-6 w-0.5 h-24 bg-border"></div>
              )}

              {/* Content */}
              <div className="bg-secondary/50 p-6 rounded-lg hover:bg-secondary transition-colors duration-300">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-foreground">
                      {exp.role}
                    </h3>
                    <p className="text-accent font-semibold">{exp.company}</p>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2 md:mt-0">
                    {exp.period}
                  </p>
                </div>
                <p className="text-foreground leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
