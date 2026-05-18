'use client'

import { motion, type HTMLMotionProps, type Variants } from 'framer-motion'
import { forwardRef, type ReactNode } from 'react'

// Animation variants for reusable patterns
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
  },
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
  },
}

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
  },
}

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
}

export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
  },
}

export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
  },
}

// Scroll-triggered animation wrapper
interface MotionSectionProps extends HTMLMotionProps<'section'> {
  children: ReactNode
  className?: string
  delay?: number
}

export const MotionSection = forwardRef<HTMLElement, MotionSectionProps>(
  ({ children, className, delay = 0, ...props }, ref) => {
    return (
      <motion.section
        ref={ref}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={{
          hidden: { opacity: 0, y: 30 },
          visible: {
            opacity: 1,
            y: 0,
            transition: {
              duration: 0.6,
              ease: [0.4, 0, 0.2, 1],
              delay,
            },
          },
        }}
        className={className}
        {...props}
      >
        {children}
      </motion.section>
    )
  }
)
MotionSection.displayName = 'MotionSection'

// Div wrapper for animations
interface MotionDivProps extends HTMLMotionProps<'div'> {
  children: ReactNode
  className?: string
}

export const MotionDiv = forwardRef<HTMLDivElement, MotionDivProps>(
  ({ children, className, ...props }, ref) => {
    return (
      <motion.div ref={ref} className={className} {...props}>
        {children}
      </motion.div>
    )
  }
)
MotionDiv.displayName = 'MotionDiv'

// Export motion components for direct use
export { motion }
