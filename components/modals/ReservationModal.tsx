'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, Users, Clock, CheckCircle2 } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface ReservationModalProps {
  isOpen: boolean
  onClose: () => void
}

type FormState = 'form' | 'submitting' | 'success'

export function ReservationModal({ isOpen, onClose }: ReservationModalProps) {
  const [formState, setFormState] = useState<FormState>('form')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    time: '',
    groupSize: '',
    comments: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormState('submitting')

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setFormState('success')
  }

  const handleClose = () => {
    onClose()
    // Reset form after modal closes
    setTimeout(() => {
      setFormState('form')
      setFormData({
        name: '',
        email: '',
        date: '',
        time: '',
        groupSize: '',
        comments: '',
      })
    }, 300)
  }

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const timeSlots = [
    '4:00 PM',
    '5:00 PM',
    '6:00 PM',
    '7:00 PM',
    '8:00 PM',
    '9:00 PM',
    '10:00 PM',
  ]

  const groupSizes = ['1 Guest', '2 Guests', '3-4 Guests', '5-6 Guests', '7+ Guests']

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="glass border-border sm:max-w-lg">
        <AnimatePresence mode="wait">
          {formState === 'success' ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="py-8 text-center"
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
                Reservation Requested
              </h3>
              <p className="mt-3 text-foreground-secondary">
                Thank you, {formData.name.split(' ')[0]}! We&apos;ll confirm your
                reservation for{' '}
                <span className="text-accent">{formData.date}</span> shortly.
              </p>
              <p className="mt-2 text-sm text-foreground-muted">
                Check your email at {formData.email} for confirmation.
              </p>
              <Button
                onClick={handleClose}
                className="mt-8 bg-accent text-accent-foreground hover:bg-accent-light"
              >
                Done
              </Button>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <DialogHeader>
                <DialogTitle className="text-2xl text-foreground">
                  Reserve Your Experience
                </DialogTitle>
                <DialogDescription className="text-foreground-secondary">
                  Complete the form below and we&apos;ll confirm your reservation
                  within 24 hours.
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                {/* Name */}
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-foreground">
                    Full Name
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="John Smith"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="bg-background-secondary border-border focus:border-accent"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-foreground">
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="bg-background-secondary border-border focus:border-accent"
                  />
                </div>

                {/* Date & Time Row */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="date" className="text-foreground">
                      <Calendar className="mr-2 inline-block h-4 w-4 text-accent" />
                      Preferred Date
                    </Label>
                    <Input
                      id="date"
                      name="date"
                      type="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      required
                      min={new Date().toISOString().split('T')[0]}
                      className="bg-background-secondary border-border focus:border-accent"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="time" className="text-foreground">
                      <Clock className="mr-2 inline-block h-4 w-4 text-accent" />
                      Preferred Time
                    </Label>
                    <Select
                      value={formData.time}
                      onValueChange={(value) =>
                        setFormData((prev) => ({ ...prev, time: value }))
                      }
                    >
                      <SelectTrigger className="bg-background-secondary border-border">
                        <SelectValue placeholder="Select time" />
                      </SelectTrigger>
                      <SelectContent className="glass border-border">
                        {timeSlots.map((time) => (
                          <SelectItem key={time} value={time}>
                            {time}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Group Size */}
                <div className="space-y-2">
                  <Label htmlFor="groupSize" className="text-foreground">
                    <Users className="mr-2 inline-block h-4 w-4 text-accent" />
                    Group Size
                  </Label>
                  <Select
                    value={formData.groupSize}
                    onValueChange={(value) =>
                      setFormData((prev) => ({ ...prev, groupSize: value }))
                    }
                  >
                    <SelectTrigger className="bg-background-secondary border-border">
                      <SelectValue placeholder="How many guests?" />
                    </SelectTrigger>
                    <SelectContent className="glass border-border">
                      {groupSizes.map((size) => (
                        <SelectItem key={size} value={size}>
                          {size}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Comments */}
                <div className="space-y-2">
                  <Label htmlFor="comments" className="text-foreground">
                    Special Requests{' '}
                    <span className="text-foreground-muted">(Optional)</span>
                  </Label>
                  <Textarea
                    id="comments"
                    name="comments"
                    placeholder="Any special requests or preferences..."
                    value={formData.comments}
                    onChange={handleInputChange}
                    rows={3}
                    className="bg-background-secondary border-border focus:border-accent resize-none"
                  />
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={formState === 'submitting'}
                  className="w-full bg-accent text-accent-foreground hover:bg-accent-light glow-amber-hover py-6"
                >
                  {formState === 'submitting' ? (
                    <span className="flex items-center gap-2">
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        className="inline-block h-4 w-4 border-2 border-accent-foreground/30 border-t-accent-foreground rounded-full"
                      />
                      Processing...
                    </span>
                  ) : (
                    'Request Reservation'
                  )}
                </Button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  )
}
