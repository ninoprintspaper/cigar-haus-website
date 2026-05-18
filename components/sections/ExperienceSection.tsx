'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Wine, Clock, Shield, Sparkles } from 'lucide-react'
import { SectionWrapper, SectionHeading } from '@/components/ui/section-wrapper'
import { Button } from '@/components/ui/button'

const features = [
  {
    icon: Wine,
    title: 'Premium Bar Service',
    description:
      'Curated spirits, aged whiskeys, and craft cocktails perfectly paired with your cigar selection.',
  },
  {
    icon: Clock,
    title: 'Flexible Hours',
    description:
      'Open late Thursday through Saturday for those who appreciate the finer things at their own pace.',
  },
  {
    icon: Shield,
    title: 'Member Lockers',
    description:
      'Secure, climate-controlled storage for your personal collection. Your cigars, always ready.',
  },
  {
    icon: Sparkles,
    title: 'Concierge Service',
    description:
      'Our knowledgeable staff assists with selection, cutting, and lighting for the perfect experience.',
  },
]

interface ExperienceSectionProps {
  onReserveClick: () => void
}

export function ExperienceSection({ onReserveClick }: ExperienceSectionProps) {
  return (
    <SectionWrapper id="experience">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Image Side */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative aspect-[4/3] overflow-hidden rounded-2xl lg:aspect-square"
        >
          <Image
            src="/images/lounge-interior.jpg"
            alt="Cigar Haus lounge interior with members relaxing on leather couches"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          {/* Glass overlay with stat */}
          <div className="absolute bottom-4 left-4 right-4 glass rounded-xl p-4 sm:bottom-6 sm:left-6 sm:right-auto sm:p-6">
            <p className="text-3xl font-bold text-accent sm:text-4xl">12</p>
            <p className="text-sm text-foreground-secondary">Years of Excellence</p>
          </div>
        </motion.div>

        {/* Content Side */}
        <div>
          <SectionHeading
            title="What Awaits You"
            subtitle="Every visit is crafted to exceed expectations"
            centered={false}
          />

          {/* Features Grid */}
          <div className="grid gap-6 sm:grid-cols-2">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="group"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                    <feature.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">
                      {feature.title}
                    </h4>
                    <p className="mt-1 text-sm text-foreground-secondary leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="mt-10"
          >
            <Button
              onClick={onReserveClick}
              className="bg-accent text-accent-foreground hover:bg-accent-light glow-amber-hover"
            >
              Reserve Your Experience
            </Button>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  )
}
