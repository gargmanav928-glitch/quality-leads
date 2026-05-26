'use client'
import { CheckCircle2, Award, Target, Shield, TrendingUp, Zap } from 'lucide-react'
import { useInView } from 'react-intersection-observer'

const highlights = [
  { icon: Award, text: '12+ Years of Performance Marketing Expertise' },
  { icon: Target, text: 'Specialized in Lead Generation for Service Businesses' },
  { icon: Shield, text: 'Every Lead is Verified Before Delivery' },
  { icon: TrendingUp, text: 'ROI-First Approach — You Pay for Results' },
  { icon: Zap, text: 'Meta Ads & Google Ads Certified Specialist' },
  { icon: CheckCircle2, text: 'Serving Beauty, Education, Clinics & More' },
]

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="about" ref={ref} className="py-20 sm:py-28 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full blur-3xl opacity-10"
          style={{ background: 'radial-gradient(circle, #f97316, transparent)' }} />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left — identity card */}
          <div className={`flex-1 transition-all duration-700 delay-100 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            <div className="glass-cyan rounded-3xl p-6 sm:p-8 relative shine-effect">
              {/* Profile header */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center text-white font-display font-black text-2xl flex-shrink-0">
                  MG
                </div>
                <div>
                  <div className="font-display font-bold text-white text-xl">Manav Garg</div>
                  <div className="text-orange-400 text-sm font-medium">Performance Marketing Specialist</div>
                  <a href="https://www.linkedin.com/in/manav-gargg/" target="_blank" rel="noopener noreferrer"
                    className="text-cyan-400 text-xs hover:text-cyan-300 transition-colors">
                    linkedin.com/in/manav-gargg ↗
                  </a>
                </div>
              </div>

              {/* Year badge */}
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-orange-500/8 border border-orange-500/15 mb-5">
                <div className="text-center">
                  <div className="font-display font-black text-orange-400 text-3xl leading-none">12+</div>
                  <div className="text-slate-500 text-xs mt-0.5">Years</div>
                </div>
                <div className="w-px h-12 bg-orange-500/20" />
                <div>
                  <div className="text-white font-semibold text-sm">Performance Marketing</div>
                  <div className="text-slate-400 text-xs leading-relaxed mt-0.5">
                    Delivering measurable growth through data-driven advertising and lead generation strategies.
                  </div>
                </div>
              </div>

              {/* Industries served mini tags */}
              <div className="flex flex-wrap gap-2">
                {['Beauty Academies', 'Education', 'Clinics', 'Real Estate', 'Coaches', 'Services'].map(ind => (
                  <span key={ind} className="text-xs px-3 py-1 rounded-full border border-white/8 text-slate-400 bg-white/3">
                    {ind}
                  </span>
                ))}
              </div>

              {/* Verification process mini visual */}
              <div className="mt-5 p-3 rounded-xl bg-cyan-500/5 border border-cyan-500/10">
                <div className="text-xs text-cyan-400 font-semibold mb-2">LEAD VERIFICATION PROCESS</div>
                <div className="flex items-center gap-1">
                  {['Capture', 'Filter', 'Verify', 'Qualify', 'Deliver'].map((step, i) => (
                    <div key={step} className="flex items-center gap-1 flex-1">
                      <div className="flex flex-col items-center flex-1">
                        <div className="w-5 h-5 rounded-full bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center">
                          <div className="w-2 h-2 rounded-full bg-cyan-400" />
                        </div>
                        <span className="text-xs text-slate-600 mt-1" style={{ fontSize: 9 }}>{step}</span>
                      </div>
                      {i < 4 && <div className="w-full h-px bg-cyan-500/20 flex-1 mb-3" />}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right — content */}
          <div className={`flex-1 transition-all duration-700 delay-200 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            <div className="section-badge">About</div>
            <h2 className="font-display font-black text-white mb-4"
              style={{ fontSize: 'clamp(1.8rem, 5vw, 2.8rem)', lineHeight: 1.1 }}>
              Leads That Don't<br />
              Just <span className="gradient-text">Look Good</span> —<br />
              They <span className="gradient-text-orange">Convert</span>
            </h2>
            <p className="text-slate-400 leading-relaxed mb-6 text-base">
              With over 12 years in performance marketing, I've built systems that consistently deliver
              high-intent leads for businesses that rely on new customers to grow. Whether you run a beauty academy,
              an education institute, a clinic, or a service business — I understand your customer acquisition funnel.
            </p>
            <p className="text-slate-400 leading-relaxed mb-8 text-base">
              My approach is simple: run targeted campaigns on Meta and Google, capture qualified leads, verify
              every contact, and deliver only those who are genuinely interested. No fillers. No junk. Just real people
              who want what you offer.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {highlights.map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-start gap-3 p-3 rounded-xl bg-white/2 border border-white/5 hover:border-orange-500/20 transition-colors">
                  <Icon className="w-4 h-4 text-orange-400 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-300 text-sm leading-snug">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
