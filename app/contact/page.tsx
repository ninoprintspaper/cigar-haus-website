'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft,
  MapPin,
  Phone,
  Mail,
  Clock,
  CheckCircle2,
  ChevronUp,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { siteConfig } from '@/lib/constants/site-config'
import { Footer } from '@/components/footer/Footer'

type FormState = 'form' | 'submitting' | 'success'

export default function ContactPage() {
  const [formState, setFormState] = useState<FormState>('form')
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })

  // Handle scroll for back to top button
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormState('submitting')

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setFormState('success')
  }

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const contactInfo = [
    {
      icon: MapPin,
      label: 'Visit Us',
      value: `${siteConfig.contact.address.street}\n${siteConfig.contact.address.city}, ${siteConfig.contact.address.state} ${siteConfig.contact.address.zip}`,
    },
    {
      icon: Phone,
      label: 'Call Us',
      value: siteConfig.contact.phone,
      href: `tel:${siteConfig.contact.phone.replace(/[^\d+]/g, '')}`,
    },
    {
      icon: Mail,
      label: 'Email Us',
      value: siteConfig.contact.email,
      href: `mailto:${siteConfig.contact.email}`,
    },
    {
      icon: Clock,
      label: 'Hours',
      value: `${siteConfig.hours.open}\n${siteConfig.hours.openTime}`,
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 glass py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="flex items-center gap-2 text-foreground-secondary hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
              <span className="hidden sm:inline">Back to Home</span>
            </Link>
            <Link href="/" className="text-xl font-bold text-foreground">
              {siteConfig.name}
            </Link>
            <div className="w-24" /> {/* Spacer for centering */}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-24 pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl font-bold text-foreground md:text-5xl">
              Contact <span className="text-accent">Jesus</span>
            </h1>
            <p className="mt-4 text-lg text-foreground-secondary max-w-2xl mx-auto">
              Have questions about membership, private events, or just want to
              learn more? I&apos;m here to help.
            </p>
          </motion.div>

          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="glass rounded-2xl p-8"
            >
              <AnimatePresence mode="wait">
                {formState === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', delay: 0.1 }}
                      className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-accent/20"
                    >
                      <CheckCircle2 className="h-8 w-8 text-accent" />
                    </motion.div>
                    <h3 className="text-2xl font-semibold text-foreground">
                      Message Sent
                    </h3>
                    <p className="mt-3 text-foreground-secondary">
                      Thank you for reaching out! I&apos;ll get back to you within
                      24 hours.
                    </p>
                    <Button
                      onClick={() => {
                        setFormState('form')
                        setFormData({ name: '', email: '', phone: '', message: '' })
                      }}
                      variant="outline"
                      className="mt-8 border-accent text-accent hover:bg-accent hover:text-accent-foreground"
                    >
                      Send Another Message
                    </Button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <h2 className="text-2xl font-semibold text-foreground mb-6">
                      Send a Message
                    </h2>

                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-foreground">
                        Full Name
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        placeholder="Your name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="bg-background-secondary border-border focus:border-accent"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-foreground">
                        Email Address
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="bg-background-secondary border-border focus:border-accent"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-foreground">
                        Phone Number{' '}
                        <span className="text-foreground-muted">(Optional)</span>
                      </Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="(555) 123-4567"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="bg-background-secondary border-border focus:border-accent"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message" className="text-foreground">
                        Message
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="How can I help you?"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        rows={5}
                        className="bg-background-secondary border-border focus:border-accent resize-none"
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={formState === 'submitting'}
                      className="w-full bg-accent text-accent-foreground hover:bg-accent-light glow-amber-hover py-6"
                    >
                      {formState === 'submitting' ? (
                        <span className="flex items-center gap-2">
                          <motion.span
                            animate={{ rotate: 360 }}
                            transition={{
                              duration: 1,
                              repeat: Infinity,
                              ease: 'linear',
                            }}
                            className="inline-block h-4 w-4 border-2 border-accent-foreground/30 border-t-accent-foreground rounded-full"
                          />
                          Sending...
                        </span>
                      ) : (
                        'Send Message'
                      )}
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Contact Info & About Jesus */}
            <div className="space-y-8">
              {/* Jesus Bio with Photo */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="glass rounded-2xl p-8"
              >
                <div className="flex flex-col sm:flex-row gap-6 items-start">
                  <div className="relative w-32 h-32 rounded-xl overflow-hidden flex-shrink-0">
                    <Image
                      src="/images/owner-rolling.png"
                      alt="Jesus Rodriguez, Owner of Cigar Haus"
                      fill
                      className="object-cover"
                      sizes="128px"
                    />
                  </div>
                  <div>
                    <h2 className="text-2xl font-semibold text-foreground mb-2">
                      Meet Jesus Rodriguez
                    </h2>
                    <p className="text-sm text-accent mb-4">Owner & Founder</p>
                    <p className="text-foreground-secondary leading-relaxed">
                      With a passion for premium cigars and creating memorable experiences, 
                      I founded Cigar Haus to be the ultimate destination for cigar enthusiasts 
                      in Fountain Valley. Whether you&apos;re a seasoned connoisseur or just 
                      beginning your journey, I&apos;m here to help you discover the perfect cigar.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Contact Details */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="grid gap-4 sm:grid-cols-2"
              >
                {contactInfo.map((item) => (
                  <div
                    key={item.label}
                    className="glass rounded-xl p-6"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-accent/10">
                        <item.icon className="h-5 w-5 text-accent" />
                      </div>
                      <div>
                        <p className="text-sm text-foreground-muted mb-1">
                          {item.label}
                        </p>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="text-foreground hover:text-accent transition-colors whitespace-pre-line"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-foreground whitespace-pre-line text-sm">
                            {item.value}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </main>

      {/* Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-lg glow-amber transition-transform hover:scale-110"
            aria-label="Back to top"
          >
            <ChevronUp className="h-6 w-6" />
          </motion.button>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  )
}
