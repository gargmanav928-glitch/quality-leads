'use client'
import { MessageCircle, ArrowRight } from 'lucide-react'

export default function WhatsAppFloat() {
  return (
    <>
      {/* Floating WhatsApp button */}
      <a
        href="https://wa.me/919999692435?text=Hi Manav, I'm interested in lead generation for my business"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="Chat on WhatsApp">
        <MessageCircle className="w-7 h-7 text-white" fill="currentColor" />
      </a>

      {/* Mobile sticky bottom CTA */}
      <div className="mobile-sticky-cta">
        <a href="#contact" className="btn-primary flex-1 justify-center text-sm py-3">
          Get Leads Now
          <ArrowRight className="w-4 h-4" />
        </a>
        <a
          href="https://wa.me/919999692435"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm text-white flex-shrink-0"
          style={{ background: '#25d366' }}>
          <MessageCircle className="w-4 h-4" />
          <span className="hidden xs:inline">WhatsApp</span>
        </a>
      </div>
    </>
  )
}
