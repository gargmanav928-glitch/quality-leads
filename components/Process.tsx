'use client'
import { Megaphone, LayoutTemplate, ShieldCheck, Star, Trophy } from 'lucide-react'
import { useInView } from 'react-intersection-observer'

const steps = [
  {
    icon: Megaphone,
    step: '01',
    title: 'Targeted Ads',
    desc: 'Meta & Google campaigns targeting your ideal customer profile with precision.',
    color: 'text-orange-400',
    border: 'border-orange-500/30',
    bg: 'bg-orange-500/10',
    glow: 'rgba(249,115,22,0.15)',
  },
  {
    icon: LayoutTemplate,
    step: '02',
    title: 'Landing Page',
    desc: 'High-converting landing pages designed to capture maximum lead information.',
    color: 'text-yellow-400',
    border: 'border-yellow-500/30',
    bg: 'bg-yellow-500/10',
    glow: 'rgba(234,179,8,0.15)',
  },
  {
    icon: ShieldCheck,
    step: '03',
    title: 'Lead Verification',
    desc: 'Every lead is called and verified. Junk, duplicates & wrong numbers filtered out.',
    color: 'text-cyan-400',
    border: 'border-cyan-500/30',
    bg: 'bg-cyan-500/10',
    glow: 'rgba(34,211,238,0.15)',
  },
  {
    icon: Star,
    step: '04',
    title: 'Qualified Leads',
    desc: 'Only high-intent, verified leads delivered to your team in real-time.',
    color: 'text-purple-400',
    border: 'border-purple-500/30',
    bg: 'bg-purple-500/10',
    glow: 'rgba(168,85,247,0.15)',
  },
  {
    icon: Trophy,
    step: '05',
    title: 'Sales/Admissions',
    desc: 'Your team closes deals. You grow your business. We track every result.',
    color: 'text-emerald-400',
    border: 'border-emerald-500/30',
    bg: 'bg-emerald-500/10',
    glow: 'rgba(16,185,129,0.15)',
  },
]

export default function Process() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="process" ref={ref} className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className={`text-center mb-12 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div className="section-badge mx-auto">How It Works</div>
          <h2 className="font-display font-black text-white mb-4"
            style={{ fontSize: 'clamp(1.8rem, 5vw, 2.8rem)', lineHeight: 1.1 }}>
            The Lead Generation<br />
            <span className="gradient-text">Process Flow</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-base">
            A battle-tested system refined over 12 years to deliver the highest quality leads consistently.
          </p>
        </div>

        {/* Desktop: horizontal flow */}
        <div className="hidden lg:flex items-start gap-0 relative">
          {/* Connector line */}
          <div className="absolute top-10 left-0 right-0 h-0.5 bg-gradient-to-r from-orange-500/20 via-cyan-500/20 to-emerald-500/20" />

          {steps.map((s, i) => (
            <div key={s.step}
              className={`flex-1 relative transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${i * 120}ms` }}>
              {/* Top circle */}
              <div className="flex justify-center mb-6">
                <div className={`w-20 h-20 rounded-2xl ${s.bg} ${s.border} border-2 flex flex-col items-center justify-center relative z-10`}
                  style={{ boxShadow: `0 0 30px ${s.glow}` }}>
                  <s.icon className={`w-7 h-7 ${s.color}`} />
                  <span className={`text-xs font-bold mt-1 ${s.color} opacity-70`}>{s.step}</span>
                </div>
              </div>
              <div className="text-center px-3">
                <h3 className="font-display font-bold text-white text-base mb-2">{s.title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile: vertical steps */}
        <div className="lg:hidden space-y-4">
          {steps.map((s, i) => (
            <div key={s.step}
              className={`flex gap-4 items-start transition-all duration-700 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-6'}`}
              style={{ transitionDelay: `${i * 100}ms` }}>
              {/* Left line + icon */}
              <div className="flex flex-col items-center flex-shrink-0">
                <div className={`w-12 h-12 rounded-xl ${s.bg} ${s.border} border flex items-center justify-center`}
                  style={{ boxShadow: `0 0 20px ${s.glow}` }}>
                  <s.icon className={`w-5 h-5 ${s.color}`} />
                </div>
                {i < steps.length - 1 && (
                  <div className="w-0.5 h-full mt-2 bg-gradient-to-b from-white/10 to-transparent flex-1 min-h-4" />
                )}
              </div>
              <div className="pb-4">
                <div className={`text-xs font-bold ${s.color} opacity-70 mb-0.5`}>STEP {s.step}</div>
                <h3 className="font-display font-bold text-white text-base mb-1">{s.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Result callout */}
        <div className={`mt-12 p-6 rounded-2xl glass text-center transition-all duration-700 delay-500 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div className="text-slate-400 text-sm mb-1">End Result</div>
          <div className="font-display font-black text-white text-xl sm:text-2xl">
            <span className="text-orange-400">High-Intent Prospects</span> → <span className="text-cyan-400">Your Sales Team</span> → <span className="text-emerald-400">Revenue Growth</span>
          </div>
        </div>
      </div>
    </section>
  )
}
