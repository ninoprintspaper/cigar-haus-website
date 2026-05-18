'use client'

import { motion } from 'framer-motion'
import { Gem, Armchair, Users } from 'lucide-react'
import { SectionWrapper, SectionHeading } from '@/components/ui/section-wrapper'
import { GlassCard } from '@/components/ui/glass-card'

const benefits = [
  {
    icon: Gem,
    title: 'Curated Selection',
    description:
      'Choose from over 500 premium cigars, hand-selected from the world\'s finest tobacconists. From rare vintages to sought-after limited editions, our humidor offers an unparalleled selection for the discerning palate.',
    highlight: '500+ Premium Cigars',
  },
  {
    icon: Armchair,
    title: 'Exclusive Atmosphere',
    description:
      'Immerse yourself in our meticulously designed lounge featuring rich leather seating, ambient lighting, and state-of-the-art ventilation. Every detail crafted to enhance your experience.',
    highlight: 'Private & Group Seating',
  },
  {
    icon: Users,
    title: 'Vibrant Community',
    description:
      'Connect with fellow enthusiasts, industry leaders, and like-minded connoisseurs. Our lounge hosts regular events, tastings, and networking opportunities for our distinguished members.',
    highlight: '8+ Monthly Events',
  },
]

export function BenefitsSection() {
  return (
    <SectionWrapper id="benefits" className="bg-background-secondary">
      <SectionHeading
        title="The Cigar Haus Experience"
        subtitle="Three pillars that define our commitment to exceptional hospitality"
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {benefits.map((benefit, index) => (
          <GlassCard key={benefit.title} delay={index * 0.1}>
            {/* Icon */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + index * 0.1, type: 'spring', stiffness: 200 }}
              className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-accent/10 text-accent"
            >
              <benefit.icon className="h-7 w-7" />
            </motion.div>

            {/* Content */}
            <h3 className="text-xl font-semibold text-foreground md:text-2xl">
              {benefit.title}
            </h3>
            <p className="mt-3 text-foreground-secondary leading-relaxed">
              {benefit.description}
            </p>

            {/* Highlight Badge */}
            <div className="mt-6 pt-6 border-t border-border">
              <span className="inline-flex items-center gap-2 text-sm font-medium text-accent">
                <span className="h-1 w-1 rounded-full bg-accent" />
                {benefit.highlight}
              </span>
            </div>
          </GlassCard>
        ))}
      </div>
    </SectionWrapper>
  )
}
