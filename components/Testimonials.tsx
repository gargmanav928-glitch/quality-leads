'use client'
import { Star, Quote } from 'lucide-react'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Owner, Elegance Beauty Academy',
    city: 'Delhi',
    rating: 5,
    text: 'Manav delivered over 200 qualified students for our beauty courses in just 3 months. The leads were genuine — they actually picked up calls and enrolled. Best ROI I have seen on marketing spend.',
    industry: 'Beauty Academy',
    result: '+200 admissions',
  },
  {
    name: 'Rajesh Kumar',
    role: 'Director, Skyline Institute',
    city: 'Noida',
    rating: 5,
    text: 'We tried 3 other agencies before Manav. Nothing compared. The qualified leads he sends have a 60%+ conversion rate. Our admissions team loves working with these leads.',
    industry: 'Education',
    result: '60% close rate',
  },
  {
    name: 'Dr. Anjali Mehta',
    role: 'Founder, Radiance Skin Clinic',
    city: 'Gurgaon',
    rating: 5,
    text: 'Getting patients consistently was my biggest challenge. Manav set up a lead gen system for my clinic and within 6 weeks I had a full appointment book. Highly recommend the performance model.',
    industry: 'Clinic',
    result: 'Fully booked',
  },
  {
    name: 'Vikram Singh',
    role: 'Real Estate Developer',
    city: 'Mumbai',
    rating: 5,
    text: 'The quality of property buyer leads is excellent. These people have actual budgets and serious intent. No time-wasters. My sales team closed 12 deals from 80 leads — that is unheard of.',
    industry: 'Real Estate',
    result: '12 deals closed',
  },
  {
    name: 'Sneha Gupta',
    role: 'Business Coach',
    city: 'Pune',
    rating: 5,
    text: 'Manav helped me scale my coaching business from 20 to 150+ clients. The Meta Ads strategy was spot on and the funnel he built is still converting consistently after 8 months.',
    industry: 'Coaching',
    result: '7x client growth',
  },
  {
    name: 'Arjun Malhotra',
    role: 'CEO, CleanHome Services',
    city: 'Bangalore',
    rating: 5,
    text: 'Service businesses are hard to generate leads for. Manav figured out our target audience perfectly. Within 2 months we had more inquiries than our team could handle. A genuine growth partner.',
    industry: 'Services',
    result: '3x inquiries',
  },
]

export default function Testimonials() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const [active, setActive] = useState(0)

  return (
    <section id="testimonials" ref={ref} className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute right-0 bottom-1/3 w-64 h-64 rounded-full blur-3xl opacity-8"
          style={{ background: 'radial-gradient(circle, #22d3ee, transparent)' }} />
      </div>
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className={`text-center mb-12 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div className="section-badge mx-auto">Testimonials</div>
          <h2 className="font-display font-black text-white mb-4"
            style={{ fontSize: 'clamp(1.8rem, 5vw, 2.8rem)', lineHeight: 1.1 }}>
            Businesses That<br />
            <span className="gradient-text">Grew With Us</span>
          </h2>
        </div>

        {/* Featured testimonial */}
        <div className={`mb-6 transition-all duration-500 ${inView ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
          <div className="glass rounded-2xl p-6 sm:p-8 relative overflow-hidden shine-effect">
            <Quote className="absolute top-4 right-4 w-10 h-10 text-orange-500/10" />
            <div className="flex gap-1 mb-4">
              {[...Array(testimonials[active].rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-orange-400" fill="currentColor" />
              ))}
            </div>
            <p className="text-white text-base sm:text-lg leading-relaxed mb-5 font-medium">
              "{testimonials[active].text}"
            </p>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold text-white">{testimonials[active].name}</div>
                <div className="text-slate-400 text-sm">{testimonials[active].role}</div>
                <div className="text-slate-600 text-xs mt-0.5">{testimonials[active].city}</div>
              </div>
              <div className="text-right">
                <div className="text-xs text-slate-500 mb-1">{testimonials[active].industry}</div>
                <div className="text-orange-400 font-bold text-sm">{testimonials[active].result}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonial nav buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {testimonials.map((t, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`text-left p-3 rounded-xl transition-all duration-300 ${
                active === i
                  ? 'bg-orange-500/15 border border-orange-500/30'
                  : 'bg-white/3 border border-white/5 hover:border-white/10'
              }`}>
              <div className="flex gap-0.5 mb-1.5">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} className={`w-3 h-3 ${active === i ? 'text-orange-400' : 'text-slate-600'}`} fill="currentColor" />
                ))}
              </div>
              <div className={`text-xs font-semibold ${active === i ? 'text-white' : 'text-slate-400'}`}>{t.name}</div>
              <div className="text-xs text-slate-600">{t.industry}</div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
