'use client';

export function AboutSection() {
  const skills = [
    'UX/UI Design',
    'Web Development',
    'Design Systems',
    'Prototyping',
    'User Research',
    'Accessibility',
    'React/Next.js',
    'Figma',
  ];

  return (
    <section className="py-20 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left: Title */}
          <div className="fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-8">
              About Me
            </h2>
            <div className="w-16 h-1 bg-accent rounded-full"></div>
          </div>

          {/* Right: Content */}
          <div className="fade-in space-y-6">
            <p className="text-lg leading-relaxed text-foreground">
              I'm a product-focused designer and developer passionate about creating digital experiences that are both beautiful and intuitive. With 8 years in the industry, I've had the opportunity to work across startups, agencies, and enterprise companies.
            </p>

            <p className="text-lg leading-relaxed text-muted-foreground">
              My approach combines strategic thinking with meticulous attention to detail. I believe great design is invisible—it solves problems so elegantly that users don't think about it, they just enjoy the experience.
            </p>

            {/* Skills */}
            <div className="pt-8">
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-6">
                Skills & Expertise
              </h3>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-secondary text-foreground rounded-full text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors duration-300 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Philosophy */}
            <div className="pt-8 border-t border-border">
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
                My Philosophy
              </h3>
              <p className="text-base leading-relaxed text-foreground italic">
                "Design is not just what it looks like and feels like. Design is how it works." — Steve Jobs
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
