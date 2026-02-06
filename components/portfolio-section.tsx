'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Analytics Dashboard',
    description: 'A comprehensive SaaS analytics platform with real-time data visualization',
    image: '/project-1.jpg',
    tags: ['Design', 'Development', 'UI/UX'],
  },
  {
    id: 2,
    title: 'E-Commerce Platform',
    description: 'Modern e-commerce experience with seamless checkout and product discovery',
    image: '/project-2.jpg',
    tags: ['Design', 'Frontend', 'E-Commerce'],
  },
  {
    id: 3,
    title: 'Productivity App',
    description: 'Mobile-first task management application for teams and individuals',
    image: '/project-3.jpg',
    tags: ['Mobile', 'App Design', 'UX'],
  },
];

export function PortfolioSection() {
  return (
    <section id="portfolio" className="py-20 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-8">
            Selected Work
          </h2>
          <div className="w-16 h-1 bg-accent rounded-full"></div>
        </div>

        {/* Portfolio Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="fade-in group cursor-pointer hover-lift"
            >
              {/* Image Container */}
              <div className="relative h-64 md:h-72 rounded-xl overflow-hidden mb-6 bg-secondary">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <ArrowUpRight className="w-8 h-8 text-white" />
                </div>
              </div>

              {/* Project Info */}
              <div className="space-y-3">
                <h3 className="text-xl font-bold text-foreground group-hover:text-accent transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 pt-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium text-muted-foreground bg-secondary px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="flex justify-center mt-16">
          <Link
            href="#"
            className="px-8 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary hover:text-primary-foreground transition-all duration-300"
          >
            View All Projects
          </Link>
        </div>
      </div>
    </section>
  );
}
