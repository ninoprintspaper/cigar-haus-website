'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import { SectionWrapper, SectionHeading } from '@/components/ui/section-wrapper'
import { testimonials } from '@/lib/constants/testimonials'

export function TestimonialsSection() {
  return (
    <SectionWrapper id="testimonials" className="bg-background-secondary">
      <SectionHeading
        title="What Our Members Say"
        subtitle="Join a community of distinguished connoisseurs"
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.slice(0, 3).map((testimonial, index) => (
          <motion.div
            key={testimonial.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="glass rounded-xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-accent/10"
          >
            {/* Quote Icon */}
            <Quote className="h-8 w-8 text-accent/30" />

            {/* Stars */}
            <div className="mt-4 flex gap-1">
              {Array.from({ length: testimonial.rating }).map((_, i) => (
                <Star
                  key={i}
                  className="h-4 w-4 fill-accent text-accent"
                />
              ))}
            </div>

            {/* Quote */}
            <blockquote className="mt-4 text-foreground-secondary leading-relaxed">
              &ldquo;{testimonial.quote}&rdquo;
            </blockquote>

            {/* Author */}
            <div className="mt-6 flex items-center gap-4 border-t border-border pt-6">
              <div className="relative h-12 w-12 overflow-hidden rounded-full bg-background-tertiary">
                <Image
                  src={testimonial.image}
                  alt={testimonial.name}
                  fill
                  className="object-cover"
                  sizes="48px"
                />
              </div>
              <div>
                <p className="font-semibold text-foreground">
                  {testimonial.name}
                </p>
                <p className="text-sm text-accent">{testimonial.title}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Additional Testimonials - Compact Row */}
      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {testimonials.slice(3, 5).map((testimonial, index) => (
          <motion.div
            key={testimonial.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
            className="glass rounded-xl p-5 flex items-start gap-4"
          >
            <div className="relative h-10 w-10 flex-shrink-0 overflow-hidden rounded-full bg-background-tertiary">
              <Image
                src={testimonial.image}
                alt={testimonial.name}
                fill
                className="object-cover"
                sizes="40px"
              />
            </div>
            <div className="flex-1">
              <p className="text-sm text-foreground-secondary line-clamp-2">
                &ldquo;{testimonial.quote.slice(0, 120)}...&rdquo;
              </p>
              <p className="mt-2 text-sm font-medium text-foreground">
                {testimonial.name}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  )
}
