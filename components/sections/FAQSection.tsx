'use client'

import { motion } from 'framer-motion'
import { SectionWrapper, SectionHeading } from '@/components/ui/section-wrapper'
import { faqItems } from '@/lib/constants/faq-content'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

export function FAQSection() {
  return (
    <SectionWrapper id="faq" className="bg-background-secondary">
      <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
        {/* Left Column - Heading */}
        <div className="lg:col-span-2">
          <SectionHeading
            title="Frequently Asked Questions"
            subtitle="Everything you need to know before your visit"
            centered={false}
            className="mb-0 lg:sticky lg:top-32"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-foreground-secondary hidden lg:block"
          >
            Can&apos;t find what you&apos;re looking for?{' '}
            <a href="/contact" className="text-accent hover:underline">
              Contact Jesus directly
            </a>{' '}
            and we&apos;ll be happy to help.
          </motion.p>
        </div>

        {/* Right Column - Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-3"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <AccordionItem
                  value={`item-${item.id}`}
                  className="glass rounded-xl px-6 border-0"
                >
                  <AccordionTrigger className="text-left text-foreground hover:text-accent hover:no-underline py-5">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-foreground-secondary pb-5 leading-relaxed">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>

          {/* Mobile contact link */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-8 text-center text-foreground-secondary lg:hidden"
          >
            Can&apos;t find what you&apos;re looking for?{' '}
            <a href="/contact" className="text-accent hover:underline">
              Contact Jesus
            </a>
          </motion.p>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
