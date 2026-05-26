'use client'
import { useInView } from 'react-intersection-observer'
import { useEffect, useState } from 'react'

const stats = [
  { value: 12, suffix: '+', label: 'Years Experience', sublabel: 'In Performance Marketing', color: 'from-orange-500 to-orange-400' },
  { value: 50, suffix: 'K+', label: 'Leads Delivered', sublabel: 'Across All Industries', color: 'from-cyan-500 to-cyan-400' },
  { value: 8, suffix: '.4x', label: 'Avg ROAS', sublabel: 'Return On Ad Spend', color: 'from-orange-400 to-yellow-400' },
  { value: 6, suffix: '+', label: 'Industries', sublabel: 'Multiple Sectors Served', color: 'from-purple-500 to-purple-400' },
]

function Counter({ value, suffix, inView }: { value: number, suffix: string, inView: boolean }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    let start = 0
    const duration = 2000
    const step = (value / duration) * 16
    const timer = setInterval(() => {
      start += step
      if (start >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [inView, value])

  return (
    <span className="stat-number">
      {count}{suffix}
    </span>
  )
}

export default function Stats() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <section ref={ref} className="py-16 sm:py-20 relative overflow-hidden">
      {/* Divider lines */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'repeating-linear-gradient(0deg, rgba(249,115,22,0.5) 0px, transparent 1px, transparent 60px)',
          }} />
      </div>
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange-500/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-orange-500/30 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((s, i) => (
            <div key={s.label}
              className={`text-center group transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
              style={{ transitionDelay: `${i * 120}ms` }}>
              <div className="mb-2">
                <Counter value={s.value} suffix={s.suffix} inView={inView} />
              </div>
              <div className="text-white font-semibold text-sm sm:text-base mb-1">{s.label}</div>
              <div className="text-slate-500 text-xs">{s.sublabel}</div>
              {/* Accent line */}
              <div className={`h-0.5 w-12 mx-auto mt-3 rounded-full bg-gradient-to-r ${s.color} transition-all duration-500 group-hover:w-20`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
