'use client'

import { useState } from 'react'
import { Header } from '@/components/header/Header'
import { Hero } from '@/components/sections/Hero'
import { BenefitsSection } from '@/components/sections/BenefitsSection'
import { ExperienceSection } from '@/components/sections/ExperienceSection'
import { OwnerSection } from '@/components/sections/OwnerSection'
import { TestimonialsSection } from '@/components/sections/TestimonialsSection'
import { CredibilitySection } from '@/components/sections/CredibilitySection'
import { FAQSection } from '@/components/sections/FAQSection'
import { ContactSection } from '@/components/sections/ContactSection'
import { Footer } from '@/components/footer/Footer'
import { ReservationModal } from '@/components/modals/ReservationModal'
import { BackToTop } from '@/components/ui/back-to-top'

export default function HomePage() {
  const [isReservationModalOpen, setIsReservationModalOpen] = useState(false)

  const openReservationModal = () => setIsReservationModalOpen(true)
  const closeReservationModal = () => setIsReservationModalOpen(false)

  return (
    <>
      <Header onReserveClick={openReservationModal} />
      
      <main>
        <Hero onReserveClick={openReservationModal} />
        <BenefitsSection />
        <ExperienceSection onReserveClick={openReservationModal} />
        <OwnerSection />
        <TestimonialsSection />
        <CredibilitySection />
        <FAQSection />
        <ContactSection onReserveClick={openReservationModal} />
      </main>

      <Footer />
      
      <BackToTop />
      
      <ReservationModal
        isOpen={isReservationModalOpen}
        onClose={closeReservationModal}
      />
    </>
  )
}
