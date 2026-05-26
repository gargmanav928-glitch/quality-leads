'use client'
import { Users, UserCheck, Trophy, Instagram, Search, Filter, TrendingUp } from 'lucide-react'
import { useInView } from 'react-intersection-observer'

const services = [
  {
    icon: Users,
    title: 'Raw Leads',
    desc: 'High-volume raw leads captured from targeted ad campaigns. Name, phone, and basic intent — ready for your team to work.',
    badge: '₹100/lead',
    badgeColor: 'bg-slate-700/60 text-slate-300',
    gradient: 'from-slate-600/20 to-slate-700/10',
    borderColor: 'rgba(100,116,139,0.3)',
    features: ['Name & Phone', 'Ad-sourced', 'High volume', 'Fast delivery'],
    mini: (
      <div className="mt-3 p-3 rounded-lg bg-white/3">
        <div className="flex justify-between text-xs text-slate-500 mb-1.5">
          <span>Volume</span><span className="text-emerald-400">↑ High</span>
        </div>
        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-slate-500 to-slate-400 rounded-full" style={{ width: '85%' }} />
        </div>
      </div>
    )
  },
  {
    icon: UserCheck,
    title: 'Qualified Leads',
    desc: 'Pre-qualified leads with verified intent. Each lead is screened for genuine interest, budget awareness, and buying readiness.',
    badge: '₹500/lead',
    badgeColor: 'bg-orange-500/20 text-orange-300',
    gradient: 'from-orange-500/15 to-orange-600/5',
    borderColor: 'rgba(249,115,22,0.4)',
    features: ['Intent verified', 'Budget qualified', 'Phone confirmed', 'Higher conversion'],
    popular: true,
    mini: (
      <div className="mt-3 p-3 rounded-lg bg-orange-500/5">
        <div className="flex justify-between text-xs text-slate-500 mb-1.5">
          <span>Qualification</span><span className="text-orange-400">78% rate</span>
        </div>
        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-orange-600 to-orange-400 rounded-full" style={{ width: '78%' }} />
        </div>
      </div>
    )
  },
  {
    icon: Trophy,
    title: 'Sales/Admission Leads',
    desc: 'Pay only when a sale is made or an admission is confirmed. Zero-risk model — you pay for actual business results.',
    badge: '₹5000/sale',
    badgeColor: 'bg-cyan-500/20 text-cyan-300',
    gradient: 'from-cyan-500/15 to-cyan-600/5',
    borderColor: 'rgba(34,211,238,0.4)',
    features: ['Pay per sale', 'Zero risk', 'Admission confirmed', 'Result based'],
    mini: (
      <div className="mt-3 p-3 rounded-lg bg-cyan-500/5">
        <div className="flex justify-between text-xs text-slate-500 mb-1.5">
          <span>Risk Level</span><span className="text-cyan-400">Zero Risk</span>
        </div>
        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-cyan-600 to-cyan-400 rounded-full" style={{ width: '100%' }} />
        </div>
      </div>
    )
  },
  {
    icon: Instagram,
    title: 'Meta Ads',
    desc: 'Facebook & Instagram ad campaigns designed for maximum lead volume with targeted audience segmentation.',
    badge: 'Service',
    badgeColor: 'bg-purple-500/20 text-purple-300',
    gradient: 'from-purple-500/10 to-purple-600/5',
    borderColor: 'rgba(168,85,247,0.2)',
    features: ['Facebook Ads', 'Instagram Ads', 'Retargeting', 'A/B Testing'],
    mini: (
      <div className="mt-3 p-3 rounded-lg bg-purple-500/5">
        <div className="flex items-center gap-2">
          <div className="text-xs text-purple-400 font-medium">ROAS Achieved</div>
          <div className="text-white font-bold text-sm">8.4x Avg</div>
        </div>
      </div>
    )
  },
  {
    icon: Search,
    title: 'Google Ads',
    desc: 'Search, Display & YouTube campaigns that capture high-intent users actively looking for your services.',
    badge: 'Service',
    badgeColor: 'bg-blue-500/20 text-blue-300',
    gradient: 'from-blue-500/10 to-blue-600/5',
    borderColor: 'rgba(59,130,246,0.2)',
    features: ['Search Ads', 'Display Ads', 'YouTube Ads', 'Smart Bidding'],
    mini: (
      <div className="mt-3 p-3 rounded-lg bg-blue-500/5">
        <div className="flex items-center gap-2">
          <div className="text-xs text-blue-400 font-medium">Avg CPL</div>
          <div className="text-white font-bold text-sm">₹187</div>
        </div>
      </div>
    )
  },
  {
    icon: Filter,
    title: 'Funnel Optimization',
    desc: 'End-to-end funnel audits and optimization to maximize your landing page conversion rates and reduce cost-per-lead.',
    badge: 'Service',
    badgeColor: 'bg-emerald-500/20 text-emerald-300',
    gradient: 'from-emerald-500/10 to-emerald-600/5',
    borderColor: 'rgba(16,185,129,0.2)',
    features: ['Landing Pages', 'A/B Testing', 'CRO', 'Analytics Setup'],
    mini: (
      <div className="mt-3 p-3 rounded-lg bg-emerald-500/5">
        <div className="flex items-center gap-2">
          <div className="text-xs text-emerald-400 font-medium">Avg Conv. Lift</div>
          <div className="text-white font-bold text-sm">+40%</div>
        </div>
      </div>
    )
  },
]

export default function Services() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 })

  return (
    <section id="services" ref={ref} className="py-20 sm:py-28 relative">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute right-0 top-1/3 w-96 h-96 rounded-full blur-3xl opacity-8"
          style={{ background: 'radial-gradient(circle, #f97316, transparent)' }} />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className={`text-center mb-12 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div className="section-badge mx-auto">Services</div>
          <h2 className="font-display font-black text-white mb-4"
            style={{ fontSize: 'clamp(1.8rem, 5vw, 2.8rem)', lineHeight: 1.1 }}>
            Everything You Need to<br />
            <span className="gradient-text">Fill Your Pipeline</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-base">
            From raw lead capture to fully qualified prospects — choose the model that fits your business and budget.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {services.map((s, i) => (
            <div
              key={s.title}
              className={`gradient-border relative overflow-hidden transition-all duration-700 group cursor-pointer ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{
                transitionDelay: `${i * 80}ms`,
                background: `linear-gradient(135deg, ${s.gradient.replace('from-', '').replace('to-', '').split(' ').join(', ')} )`,
              }}>
              {s.popular && (
                <div className="absolute top-0 right-0 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-bl-xl">
                  POPULAR
                </div>
              )}

              <div className="p-5 sm:p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center"
                    style={{ border: `1px solid ${s.borderColor}`, background: `${s.borderColor.replace(')', ', 0.1)')}` }}>
                    <s.icon className="w-5 h-5 text-white" />
                  </div>
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-lg ${s.badgeColor}`}>
                    {s.badge}
                  </span>
                </div>

                <h3 className="font-display font-bold text-white text-lg mb-2">{s.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">{s.desc}</p>

                <div className="flex flex-wrap gap-1.5 mb-1">
                  {s.features.map(f => (
                    <span key={f} className="text-xs px-2 py-0.5 rounded-md bg-white/5 text-slate-400 border border-white/5">
                      {f}
                    </span>
                  ))}
                </div>

                {s.mini}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
