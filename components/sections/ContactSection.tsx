'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { MapPin, Phone, Clock, ArrowRight } from 'lucide-react'
import { SectionWrapper } from '@/components/ui/section-wrapper'
import { Button } from '@/components/ui/button'
import { siteConfig } from '@/lib/constants/site-config'

interface ContactSectionProps {
  onReserveClick: () => void
}

export function ContactSection({ onReserveClick }: ContactSectionProps) {
  const contactInfo = [
    {
      icon: MapPin,
      label: 'Location',
      value: `${siteConfig.contact.address.street}, ${siteConfig.contact.address.city}`,
    },
    {
      icon: Phone,
      label: 'Phone',
      value: siteConfig.contact.phone,
      href: `tel:${siteConfig.contact.phone.replace(/[^\d+]/g, '')}`,
    },
    {
      icon: Clock,
      label: 'Hours',
      value: `${siteConfig.hours.open}: ${siteConfig.hours.openTime}`,
    },
  ]

  return (
    <SectionWrapper id="contact">
      <div className="relative overflow-hidden rounded-3xl glass p-8 md:p-12 lg:p-16">
        {/* Background Accent */}
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/5 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-accent/5 blur-3xl" />

        <div className="relative grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Side - CTA */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl font-bold text-foreground md:text-4xl lg:text-5xl text-balance"
            >
              Ready to Experience{' '}
              <span className="text-accent">Excellence?</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="mt-4 text-lg text-foreground-secondary"
            >
              Reserve your spot today and discover why discerning connoisseurs choose Cigar Haus.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-8 flex flex-col gap-4 sm:flex-row"
            >
              <Button
                onClick={onReserveClick}
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent-light glow-amber-hover"
              >
                Reserve Your Experience
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-border text-foreground hover:bg-background-tertiary"
              >
                <Link href="/contact" className="gap-2">
                  Contact Jesus
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </motion.div>
          </div>

          {/* Right Side - Contact Info */}
          <div className="space-y-6">
            {contactInfo.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + index * 0.1 }}
                className="flex items-start gap-4"
              >
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-accent/10">
                  <item.icon className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-foreground-muted">{item.label}</p>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-lg text-foreground hover:text-accent transition-colors"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-lg text-foreground">{item.value}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
