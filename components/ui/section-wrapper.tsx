'use client'

import { cn } from '@/lib/utils'
import { MotionSection } from '@/components/ui/motion'
import { type ReactNode } from 'react'

interface SectionWrapperProps {
  children: ReactNode
  className?: string
  id?: string
  fullWidth?: boolean
  noPadding?: boolean
  delay?: number
}

export function SectionWrapper({
  children,
  className,
  id,
  fullWidth = false,
  noPadding = false,
  delay = 0,
}: SectionWrapperProps) {
  return (
    <MotionSection
      id={id}
      delay={delay}
      className={cn(
        'w-full',
        !noPadding && 'py-16 md:py-24 lg:py-32',
        className
      )}
    >
      <div
        className={cn(
          'mx-auto px-4 sm:px-6 lg:px-8',
          !fullWidth && 'max-w-7xl'
        )}
      >
        {children}
      </div>
    </MotionSection>
  )
}

// Section heading component for consistency
interface SectionHeadingProps {
  title: string
  subtitle?: string
  centered?: boolean
  className?: string
}

export function SectionHeading({
  title,
  subtitle,
  centered = true,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn('mb-12 md:mb-16', centered && 'text-center', className)}>
      <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl text-balance">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-lg text-foreground-secondary md:text-xl max-w-2xl mx-auto text-pretty">
          {subtitle}
        </p>
      )}
    </div>
  )
}
