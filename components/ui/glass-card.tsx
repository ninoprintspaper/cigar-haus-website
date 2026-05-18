'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { forwardRef, type ReactNode } from 'react'

interface GlassCardProps {
  children: ReactNode
  className?: string
  hover?: boolean
  delay?: number
}

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ children, className, hover = true, delay = 0 }, ref) => {
    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5, delay, ease: [0.4, 0, 0.2, 1] }}
        whileHover={hover ? { y: -4, transition: { duration: 0.2 } } : undefined}
        className={cn(
          'glass rounded-xl p-6',
          hover && 'transition-shadow duration-300 hover:shadow-lg hover:shadow-accent/10',
          className
        )}
      >
        {children}
      </motion.div>
    )
  }
)
GlassCard.displayName = 'GlassCard'

// Static version without animation for nested use
interface StaticGlassCardProps {
  children: ReactNode
  className?: string
  hover?: boolean
}

export const StaticGlassCard = forwardRef<HTMLDivElement, StaticGlassCardProps>(
  ({ children, className, hover = true }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'glass rounded-xl p-6',
          hover && 'transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-accent/10',
          className
        )}
      >
        {children}
      </div>
    )
  }
)
StaticGlassCard.displayName = 'StaticGlassCard'
