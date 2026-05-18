'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Award, Users, Heart } from 'lucide-react'
import { SectionWrapper, SectionHeading } from '@/components/ui/section-wrapper'
import { GlassCard } from '@/components/ui/glass-card'
import { siteConfig } from '@/lib/constants/site-config'

const ownerValues = [
  {
    icon: Award,
    title: 'Expertise',
    description: 'Years of experience curating the finest cigars',
  },
  {
    icon: Users,
    title: 'Community',
    description: 'Building lasting connections among enthusiasts',
  },
  {
    icon: Heart,
    title: 'Passion',
    description: 'Dedicated to the art of the perfect smoke',
  },
]

export function OwnerSection() {
  return (
    <SectionWrapper id="about">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Content Side */}
        <div className="order-2 lg:order-1">
          <SectionHeading
            title="Meet the Founder"
            subtitle="The passion behind Cigar Haus"
            centered={false}
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            <h3 className="text-2xl font-semibold text-foreground">
              {siteConfig.contact.ownerName}
            </h3>
            <p className="text-foreground-secondary leading-relaxed">
              With a deep passion for premium cigars and creating exceptional experiences, 
              I founded Cigar Haus to bring together cigar enthusiasts in a space that 
              celebrates craftsmanship, conversation, and community.
            </p>
            <p className="text-foreground-secondary leading-relaxed">
              Every cigar in our collection is personally selected to ensure only the finest 
              quality reaches our members. When you visit, you&apos;ll find me here most days, 
              ready to share my knowledge and help you discover your perfect smoke.
            </p>
          </motion.div>

          {/* Values */}
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {ownerValues.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                <GlassCard className="p-4 text-center">
                  <value.icon className="mx-auto h-6 w-6 text-accent mb-2" />
                  <h4 className="font-semibold text-foreground text-sm">
                    {value.title}
                  </h4>
                  <p className="text-xs text-foreground-muted mt-1">
                    {value.description}
                  </p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Image Side */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="order-1 lg:order-2"
        >
          <div className="relative">
            {/* Main Image */}
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
              <Image
                src="/images/owner-crafting.jpg"
                alt="Jesus Rodriguez crafting cigars"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            
            {/* Floating accent image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="absolute -bottom-6 -left-6 w-32 h-32 sm:w-40 sm:h-40 rounded-xl overflow-hidden border-4 border-background shadow-xl"
            >
              <Image
                src="/images/owner-rolling.png"
                alt="Jesus Rodriguez rolling a cigar"
                fill
                className="object-cover"
                sizes="160px"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
