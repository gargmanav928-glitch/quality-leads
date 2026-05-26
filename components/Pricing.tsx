'use client'
import { Check, ArrowRight, MessageCircle } from 'lucide-react'
import { useInView } from 'react-intersection-observer'

const plans = [
  {
    title: 'Raw Leads',
    price: '₹100',
    unit: 'per lead',
    desc: 'Perfect for high-volume outreach and building your sales pipeline quickly.',
    features: [
      'Name & phone number',
      'Ad campaign sourced',
      'Basic intent signals',
      'Bulk delivery available',
      'Fast turnaround',
      'CSV/Excel format',
    ],
    cta: 'Buy Raw Leads',
    ctaHref: '#payment',
    secondaryCta: 'Chat on WhatsApp',
    style: 'default',
    tag: null,
  },
  {
    title: 'Qualified Leads',
    price: '₹500',
    unit: 'per lead',
    desc: 'Pre-screened leads with verified intent and confirmed phone numbers. Higher close rates.',
    features: [
      'Intent verified by team',
      'Phone number confirmed',
      'Budget awareness checked',
      'Location targeted',
      'Industry specific',
      'Detailed lead sheet',
    ],
    cta: 'Buy Qualified Leads',
    ctaHref: '#payment',
    secondaryCta: 'Chat on WhatsApp',
    style: 'popular',
    tag: 'Best Value',
  },
  {
    title: 'Sales / Admission',
    price: '₹5,000',
    unit: 'per sale/admission',
    desc: 'Pay only when we deliver a confirmed sale or admission. Zero-risk, pure performance model.',
    features: [
      'Pay for results only',
      'Admission confirmed',
      'Sale verified',
      'Zero wasted spend',
      'End-to-end tracking',
      'Performance guarantee',
    ],
    cta: 'Start Performance Deal',
    ctaHref: '#contact',
    secondaryCta: 'Discuss Terms',
    style: 'premium',
    tag: 'Zero Risk',
  },
]

export default function Pricing() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="pricing" ref={ref} className="py-20 sm:py-28 relative">
      {/* bg accent */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl opacity-[0.06]"
          style={{ background: 'radial-gradient(circle, #f97316, transparent)' }} />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className={`text-center mb-12 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div className="section-badge mx-auto">Transparent Pricing</div>
          <h2 className="font-display font-black text-white mb-4"
            style={{ fontSize: 'clamp(1.8rem, 5vw, 2.8rem)', lineHeight: 1.1 }}>
            Simple, <span className="gradient-text">Performance-Based</span><br />
            Pricing
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-base">
            No monthly retainers. No hidden fees. Pay only for what you get.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {plans.map((plan, i) => (
            <div
              key={plan.title}
              className={`relative rounded-2xl p-6 sm:p-7 transition-all duration-700 group hover:-translate-y-2 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${
                plan.style === 'popular'
                  ? 'pricing-popular'
                  : plan.style === 'premium'
                  ? 'glass-cyan'
                  : 'glass'
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}>
              {plan.tag && (
                <div className={`absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-bold px-4 py-1 rounded-full ${
                  plan.style === 'popular' ? 'bg-orange-500 text-white' : 'bg-cyan-500 text-white'
                }`}>
                  {plan.tag}
                </div>
              )}

              <div className="mb-5">
                <h3 className="font-display font-bold text-white text-xl mb-1">{plan.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{plan.desc}</p>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-end gap-2">
                  <span className={`font-display font-black leading-none ${
                    plan.style === 'popular' ? 'text-orange-400' : plan.style === 'premium' ? 'text-cyan-400' : 'text-white'
                  }`} style={{ fontSize: 'clamp(2rem, 6vw, 2.8rem)' }}>
                    {plan.price}
                  </span>
                  <span className="text-slate-500 text-sm mb-1">{plan.unit}</span>
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-2.5 mb-7">
                {plan.features.map(f => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-slate-300">
                    <Check className={`w-4 h-4 flex-shrink-0 ${
                      plan.style === 'popular' ? 'text-orange-400' : plan.style === 'premium' ? 'text-cyan-400' : 'text-emerald-400'
                    }`} />
                    {f}
                  </li>
                ))}
              </ul>

              {/* CTAs */}
              <div className="space-y-2.5">
                <a href={plan.ctaHref}
                  className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
                    plan.style === 'popular'
                      ? 'btn-primary'
                      : plan.style === 'premium'
                      ? 'bg-cyan-500 text-dark-900 hover:bg-cyan-400'
                      : 'bg-white/8 text-white border border-white/15 hover:bg-white/12'
                  }`}>
                  {plan.cta}
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a href={`https://wa.me/919999692435?text=Hi Manav, I'm interested in the ${plan.title} plan (${plan.price} ${plan.unit})`}
                  target="_blank" rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm text-slate-400 hover:text-emerald-400 transition-colors border border-white/5 hover:border-emerald-500/20">
                  <MessageCircle className="w-4 h-4" />
                  {plan.secondaryCta}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p className="text-center text-slate-600 text-sm mt-8">
          Need a custom volume deal? <a href="https://wa.me/919999692435" target="_blank" className="text-orange-400 hover:text-orange-300">WhatsApp to negotiate ↗</a>
        </p>
      </div>
    </section>
  )
}
