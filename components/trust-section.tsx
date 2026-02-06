'use client';

import { Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    quote:
      "Alex transformed our product vision into reality. Their attention to detail and user-centric approach resulted in a 40% increase in user engagement.",
    author: 'Sarah Chen',
    role: 'CEO at StartupXYZ',
    rating: 5,
  },
  {
    id: 2,
    quote:
      'Working with Alex was a pleasure. They communicated clearly, met deadlines, and delivered work that exceeded our expectations.',
    author: 'Michael Rodriguez',
    role: 'Product Manager at TechCorp',
    rating: 5,
  },
  {
    id: 3,
    quote:
      "The design system they built has saved us countless hours. It's flexible, well-documented, and a joy to work with.",
    author: 'Emma Thompson',
    role: 'Design Lead at Agency Co.',
    rating: 5,
  },
];

export function TrustSection() {
  return (
    <section className="py-20 px-6 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-20 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Trusted by Industry Leaders
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it—here's what clients have to say
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="fade-in bg-background p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-accent text-accent"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-foreground leading-relaxed mb-6 italic">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div>
                <p className="font-semibold text-foreground">
                  {testimonial.author}
                </p>
                <p className="text-sm text-muted-foreground">
                  {testimonial.role}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-3 gap-8 mt-20 pt-20 border-t border-border">
          <div className="text-center fade-in">
            <p className="text-4xl font-bold text-accent mb-2">95%</p>
            <p className="text-muted-foreground">Client Satisfaction</p>
          </div>
          <div className="text-center fade-in">
            <p className="text-4xl font-bold text-accent mb-2">20+</p>
            <p className="text-muted-foreground">Repeat Clients</p>
          </div>
          <div className="text-center fade-in">
            <p className="text-4xl font-bold text-accent mb-2">2M+</p>
            <p className="text-muted-foreground">Users Impacted</p>
          </div>
        </div>
      </div>
    </section>
  );
}
