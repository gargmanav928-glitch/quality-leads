'use client'
import { useEffect, useRef } from 'react'
import { MessageCircle, ArrowRight, TrendingUp, Users, Target, BarChart3 } from 'lucide-react'

const FloatingCard = ({
  className, icon: Icon, title, value, delta, color
}: {
  className: string, icon: any, title: string, value: string, delta?: string, color: string
}) => (
  <div className={`glass rounded-2xl p-3 sm:p-4 absolute ${className} float-anim`} style={{ minWidth: 140 }}>
    <div className="flex items-center gap-2 mb-1.5">
      <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${color}`}>
        <Icon className="w-3.5 h-3.5 text-white" />
      </div>
      <span className="text-xs text-slate-400 font-medium">{title}</span>
    </div>
    <div className="font-display font-bold text-white text-lg leading-none">{value}</div>
    {delta && (
      <div className="text-xs text-emerald-400 mt-1 font-medium">{delta}</div>
    )}
  </div>
)

export default function Hero() {
  const particlesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!particlesRef.current) return
    const container = particlesRef.current
    for (let i = 0; i < 20; i++) {
      const p = document.createElement('div')
      p.classList.add('particle')
      p.style.left = `${Math.random() * 100}%`
      p.style.top = `${Math.random() * 100}%`
      p.style.animationDelay = `${Math.random() * 8}s`
      p.style.animationDuration = `${6 + Math.random() * 6}s`
      p.style.opacity = String(Math.random() * 0.6 + 0.2)
      p.style.width = `${Math.random() > 0.5 ? 2 : 3}px`
      p.style.height = p.style.width
      if (Math.random() > 0.5) p.style.background = '#22d3ee'
      container.appendChild(p)
    }
  }, [])

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden mesh-bg pt-16">
      {/* Ambient blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 sm:w-96 sm:h-96 rounded-full blur-3xl opacity-20"
          style={{ background: 'radial-gradient(circle, #f97316 0%, transparent 70%)' }} />
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 sm:w-80 sm:h-80 rounded-full blur-3xl opacity-10"
          style={{ background: 'radial-gradient(circle, #22d3ee 0%, transparent 70%)' }} />
        <div ref={particlesRef} className="absolute inset-0" />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(249,115,22,1) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }} />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left text */}
          <div className="flex-1 text-center lg:text-left">
            <div className="section-badge mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse inline-block" />
              12+ Years Performance Marketing
            </div>

            <h1 className="font-display font-black leading-[1.05] mb-6"
              style={{ fontSize: 'clamp(2.2rem, 8vw, 4.2rem)' }}>
              <span className="text-white">High Quality </span>
              <span className="gradient-text text-glow">Leads</span>
              <br />
              <span className="text-white">That Actually </span>
              <span className="gradient-text-orange">Convert</span>
            </h1>

            <p className="text-slate-400 text-base sm:text-lg leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
              Helping businesses scale through <span className="text-orange-300 font-medium">verified and qualified</span> lead
              generation systems. From beauty academies to clinics — we deliver leads that close.
            </p>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-8">
              {['Meta Certified', 'Google Partner', 'ROI Focused', 'Verified Leads'].map(b => (
                <span key={b} className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500 flex-shrink-0" />
                  {b}
                </span>
              ))}
            </div>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <a href="#contact" className="btn-primary neon-pulse text-base py-4 px-8 justify-center">
                Get Leads Now
                <ArrowRight className="w-4 h-4" />
              </a>
              <a href="https://wa.me/919999692435?text=Hi Manav, I'm interested in your lead generation services" 
                target="_blank" rel="noopener noreferrer"
                className="btn-secondary text-base py-4 px-8 justify-center"
                style={{ borderColor: 'rgba(37,211,102,0.4)', color: '#4ade80' }}>
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </a>
            </div>

            {/* Mini stats row */}
            <div className="flex items-center justify-center lg:justify-start gap-6 mt-8 pt-8 border-t border-white/5">
              {[
                { label: 'Experience', value: '12+ Yrs' },
                { label: 'Industries', value: '6+' },
                { label: 'Lead Types', value: '3 Tiers' },
              ].map(s => (
                <div key={s.label} className="text-center lg:text-left">
                  <div className="font-display font-bold text-orange-400 text-xl">{s.value}</div>
                  <div className="text-slate-500 text-xs">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — dashboard visual */}
          <div className="flex-1 w-full max-w-md lg:max-w-none relative" style={{ minHeight: 340 }}>
            {/* Main dashboard card */}
            <div className="glass rounded-2xl p-4 sm:p-5 relative z-10">
              {/* Dashboard header */}
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-xs text-slate-500 font-medium">Campaign Performance</div>
                  <div className="text-white font-semibold text-sm mt-0.5">Live Dashboard</div>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs text-emerald-400 font-medium">Live</span>
                </div>
              </div>

              {/* Fake chart bars */}
              <div className="mb-4">
                <div className="flex items-end gap-1.5 h-20">
                  {[45, 65, 55, 80, 70, 90, 75, 95, 85, 100, 88, 92].map((h, i) => (
                    <div key={i} className="flex-1 rounded-sm transition-all duration-500"
                      style={{
                        height: `${h}%`,
                        background: i >= 9
                          ? 'linear-gradient(to top, #f97316, #fb923c)'
                          : `rgba(249,115,22,${0.2 + i * 0.04})`,
                        animationDelay: `${i * 0.1}s`
                      }} />
                  ))}
                </div>
                <div className="flex justify-between text-xs text-slate-600 mt-1">
                  <span>Jan</span><span>Jun</span><span>Dec</span>
                </div>
              </div>

              {/* ROAS metric */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-orange-500/5 border border-orange-500/10">
                <div>
                  <div className="text-xs text-slate-500">Avg. ROAS</div>
                  <div className="font-display font-bold text-orange-400 text-xl">8.4x</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-500">Leads Delivered</div>
                  <div className="font-bold text-white text-lg">12,840+</div>
                </div>
                <TrendingUp className="w-8 h-8 text-orange-400 opacity-60" />
              </div>

              {/* Conversion row */}
              <div className="grid grid-cols-3 gap-2 mt-3">
                {[
                  { label: 'Conv. Rate', value: '32%', color: 'text-cyan-400' },
                  { label: 'CPL', value: '₹187', color: 'text-orange-400' },
                  { label: 'Qualified', value: '78%', color: 'text-emerald-400' },
                ].map(m => (
                  <div key={m.label} className="text-center p-2 rounded-lg bg-white/3">
                    <div className={`font-bold text-sm ${m.color}`}>{m.value}</div>
                    <div className="text-xs text-slate-600 mt-0.5">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating cards — hidden on very small screens */}
            <div className="hidden sm:block">
              <FloatingCard
                className="-top-8 -right-4 float-anim-2 z-20"
                icon={Users}
                title="New Leads Today"
                value="284"
                delta="↑ 18% vs yesterday"
                color="bg-orange-500"
              />
              <FloatingCard
                className="-bottom-6 -left-4 float-anim-3 z-20"
                icon={Target}
                title="Qualified Rate"
                value="78%"
                delta="↑ High intent leads"
                color="bg-cyan-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, #020408)' }} />
    </section>
  )
}
