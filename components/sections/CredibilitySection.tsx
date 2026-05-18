'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import { Award, Users, Calendar, ThumbsUp } from 'lucide-react'
import { SectionWrapper } from '@/components/ui/section-wrapper'
import { siteConfig } from '@/lib/constants/site-config'

const stats = [
  {
    icon: Calendar,
    value: siteConfig.stats.yearsInBusiness,
    suffix: '+',
    label: 'Years of Excellence',
  },
  {
    icon: Users,
    value: 2500,
    suffix: '+',
    label: 'Satisfied Members',
  },
  {
    icon: Award,
    value: 500,
    suffix: '+',
    label: 'Premium Cigars',
  },
  {
    icon: ThumbsUp,
    value: 98,
    suffix: '%',
    label: 'Member Satisfaction',
  },
]

function AnimatedCounter({
  value,
  suffix = '',
}: {
  value: number
  suffix?: string
}) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  useEffect(() => {
    if (!isInView) return

    const duration = 2000
    const steps = 60
    const stepValue = value / steps
    const stepTime = duration / steps
    let current = 0

    const timer = setInterval(() => {
      current += stepValue
      if (current >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, stepTime)

    return () => clearInterval(timer)
  }, [isInView, value])

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  )
}

export function CredibilitySection() {
  return (
    <SectionWrapper className="border-y border-border">
      <div className="text-center mb-12">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-sm uppercase tracking-wider text-accent font-medium"
        >
          Why Trust Cigar Haus
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-4 text-3xl font-bold text-foreground md:text-4xl text-balance"
        >
          A Legacy of Excellence
        </motion.h2>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="text-center"
          >
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-accent/10">
              <stat.icon className="h-7 w-7 text-accent" />
            </div>
            <p className="text-4xl font-bold text-foreground md:text-5xl">
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
            </p>
            <p className="mt-2 text-sm text-foreground-secondary">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Trust Badges */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="mt-12 flex flex-wrap items-center justify-center gap-8 text-foreground-muted"
      >
        <span className="text-sm">Featured in:</span>
        <span className="font-semibold text-foreground-secondary">
          Cigar Aficionado
        </span>
        <span className="h-4 w-px bg-border" />
        <span className="font-semibold text-foreground-secondary">
          Robb Report
        </span>
        <span className="h-4 w-px bg-border" />
        <span className="font-semibold text-foreground-secondary">
          Forbes Lifestyle
        </span>
      </motion.div>
    </SectionWrapper>
  )
}
