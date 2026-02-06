'use client';

import { Mail, Phone, Linkedin, Instagram, MessageCircle } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20 bg-background">
      <div className="max-w-6xl w-full">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Image */}
          <div className="fade-in flex justify-center md:justify-end">
            <div className="relative w-64 h-80 md:w-80 md:h-96 rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/profile.jpg"
                alt="Profile"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Right: Content */}
          <div className="fade-in space-y-8">
            {/* Name and Title */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-foreground leading-tight">
                Alex Martinez
              </h1>
              <p className="text-2xl md:text-3xl font-light text-muted-foreground">
                Product Designer & Developer
              </p>
            </div>

            {/* Quick Info */}
            <div className="space-y-2 text-sm md:text-base text-muted-foreground">
              <p>8 years of experience</p>
              <p>Based in San Francisco, CA</p>
            </div>

            {/* Bio */}
            <p className="text-base md:text-lg leading-relaxed text-foreground max-w-md">
              I craft beautiful, functional digital experiences that solve real problems. Specialized in design systems, web applications, and user-centric interfaces.
            </p>

            {/* Social Icons */}
            <div className="flex gap-4 pt-4">
              <Link
                href="https://wa.me/1234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-secondary hover:bg-accent hover:text-accent-foreground transition-colors duration-300"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-5 h-5" />
              </Link>
              <Link
                href="tel:+1234567890"
                className="p-3 rounded-lg bg-secondary hover:bg-accent hover:text-accent-foreground transition-colors duration-300"
                aria-label="Phone"
              >
                <Phone className="w-5 h-5" />
              </Link>
              <Link
                href="mailto:hello@example.com"
                className="p-3 rounded-lg bg-secondary hover:bg-accent hover:text-accent-foreground transition-colors duration-300"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </Link>
              <Link
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-secondary hover:bg-accent hover:text-accent-foreground transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </Link>
              <Link
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-secondary hover:bg-accent hover:text-accent-foreground transition-colors duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </Link>
            </div>

            {/* CTA Buttons */}
            <div className="flex gap-4 pt-6">
              <a
                href="#contact"
                className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
              >
                Contact Me
              </a>
              <a
                href="#portfolio"
                className="px-8 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              >
                View Work
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
