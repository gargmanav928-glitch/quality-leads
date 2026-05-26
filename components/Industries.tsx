'use client'
import { Scissors, GraduationCap, Stethoscope, Building2, Users2, Briefcase } from 'lucide-react'
import { useInView } from 'react-intersection-observer'

const industries = [
  {
    icon: Scissors,
    title: 'Beauty Academies',
    desc: 'Students for makeup, hair, skincare, nail art & esthetician courses.',
    color: 'text-pink-400',
    bg: 'bg-pink-500/10',
    border: 'border-pink-500/20',
    glow: 'rgba(236,72,153,0.12)',
    stat: '500+ monthly leads',
  },
  {
    icon: GraduationCap,
    title: 'Education Institutes',
    desc: 'Admissions for coaching, colleges, skill institutes & training centers.',
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
    glow: 'rgba(59,130,246,0.12)',
    stat: 'High enrollment rate',
  },
  {
    icon: Stethoscope,
    title: 'Clinics & Healthcare',
    desc: 'Patients for dental, dermatology, physiotherapy & wellness clinics.',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
    glow: 'rgba(16,185,129,0.12)',
    stat: 'Verified patient leads',
  },
  {
    icon: Building2,
    title: 'Real Estate',
    desc: 'Serious buyers and investors for residential & commercial properties.',
    color: 'text-orange-400',
    bg: 'bg-orange-500/10',
    border: 'border-orange-500/20',
    glow: 'rgba(249,115,22,0.12)',
    stat: 'High-intent buyers',
  },
  {
    icon: Users2,
    title: 'Coaches & Trainers',
    desc: 'Students & clients for fitness, business, life, and mindset coaching.',
    color: 'text-purple-400',
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/20',
    glow: 'rgba(168,85,247,0.12)',
    stat: 'Community builders',
  },
  {
    icon: Briefcase,
    title: 'Service Businesses',
    desc: 'Clients for home services, consultancies, agencies & B2B services.',
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
    border: 'border-cyan-500/20',
    glow: 'rgba(34,211,238,0.12)',
    stat: 'B2B & B2C ready',
  },
]

export default function Industries() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="industries" ref={ref} className="py-20 sm:py-28 relative">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className={`text-center mb-12 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div className="section-badge mx-auto">Industries</div>
          <h2 className="font-display font-black text-white mb-4"
            style={{ fontSize: 'clamp(1.8rem, 5vw, 2.8rem)', lineHeight: 1.1 }}>
            Industries We <span className="gradient-text">Serve</span>
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto text-base">
            Specialized lead generation strategies for each vertical — because one size never fits all.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {industries.map((ind, i) => (
            <div key={ind.title}
              className={`group relative rounded-2xl p-5 sm:p-6 cursor-pointer transition-all duration-700 hover:-translate-y-1 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{
                transitionDelay: `${i * 80}ms`,
                background: `rgba(15,26,46,0.5)`,
                border: `1px solid rgba(255,255,255,0.06)`,
                backdropFilter: 'blur(12px)',
              }}
              onMouseEnter={e => {
                const el = e.currentTarget
                el.style.borderColor = ind.border.replace('border-', '').replace('/20', '')
                el.style.boxShadow = `0 8px 40px ${ind.glow}`
              }}
              onMouseLeave={e => {
                const el = e.currentTarget
                el.style.borderColor = 'rgba(255,255,255,0.06)'
                el.style.boxShadow = 'none'
              }}>
              <div className="flex items-start gap-4 mb-3">
                <div className={`w-12 h-12 rounded-xl ${ind.bg} border ${ind.border} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}
                  style={{ boxShadow: `0 0 20px ${ind.glow}` }}>
                  <ind.icon className={`w-5 h-5 ${ind.color}`} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-white text-base mb-0.5">{ind.title}</h3>
                  <span className={`text-xs font-medium ${ind.color} opacity-70`}>{ind.stat}</span>
                </div>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">{ind.desc}</p>
              <div className={`mt-3 h-0.5 w-0 group-hover:w-full transition-all duration-500 rounded-full bg-gradient-to-r from-transparent via-current to-transparent ${ind.color} opacity-30`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
