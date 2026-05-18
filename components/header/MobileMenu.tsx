'use client'

import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { siteConfig } from '@/lib/constants/site-config'
import { Button } from '@/components/ui/button'

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
  onNavClick: () => void
  onReserveClick: () => void
}

export function MobileMenu({
  isOpen,
  onClose,
  onNavClick,
  onReserveClick,
}: MobileMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden"
            aria-hidden="true"
          />

          {/* Menu Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="fixed right-0 top-0 z-40 flex h-full w-full max-w-sm flex-col bg-background-secondary p-6 pt-20 shadow-2xl lg:hidden"
          >
            <nav className="flex flex-col gap-2">
              {siteConfig.navigation.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                >
                  <Link
                    href={item.href}
                    onClick={onNavClick}
                    className="flex items-center rounded-lg px-4 py-3 text-lg font-medium text-foreground-secondary transition-colors hover:bg-background-tertiary hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-8"
            >
              <Button
                onClick={onReserveClick}
                className="w-full bg-accent text-accent-foreground hover:bg-accent-light glow-amber py-6 text-lg"
              >
                Reserve Your Experience
              </Button>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-auto border-t border-border pt-6"
            >
              <p className="text-sm text-foreground-muted">Contact us</p>
              <p className="mt-2 text-foreground-secondary">
                {siteConfig.contact.phone}
              </p>
              <p className="text-foreground-secondary">
                {siteConfig.contact.email}
              </p>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
