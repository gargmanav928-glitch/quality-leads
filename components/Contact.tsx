'use client'
import { Mail, Phone, Linkedin, Send, CheckCircle2, AlertCircle, MessageCircle } from 'lucide-react'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'

const businessTypes = [
  'Beauty Academy', 'Education Institute', 'Clinic / Healthcare', 'Real Estate',
  'Coaching / Training', 'Service Business', 'E-commerce', 'Other'
]

const budgets = [
  'Under ₹10,000/month', '₹10,000 - ₹30,000', '₹30,000 - ₹1,00,000',
  '₹1,00,000 - ₹5,00,000', '₹5,00,000+'
]

export default function Contact() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const [form, setForm] = useState({
    name: '', phone: '', businessType: '', city: '', budget: '', message: ''
  })
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [errors, setErrors] = useState<{ [k: string]: string }>({})

  const validate = () => {
    const e: { [k: string]: string } = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.phone.match(/^[6-9]\d{9}$/)) e.phone = 'Enter valid 10-digit phone'
    if (!form.businessType) e.businessType = 'Please select business type'
    if (!form.city.trim()) e.city = 'City is required'
    if (!form.budget) e.budget = 'Please select budget range'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setStatus('sending')

    // Send to Formspree
    try {
      const res = await fetch('https://formspree.io/f/YOUR_FORMSPREE_ID', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          ...form,
          _subject: `New Lead Inquiry from ${form.name} — ${form.businessType}`,
          _replyto: 'gargmanav928@gmail.com',
        })
      })

      if (res.ok) {
        // Also send WhatsApp notification
        const waMsg = encodeURIComponent(
          `🔥 New Lead Inquiry!\n\nName: ${form.name}\nPhone: ${form.phone}\nBusiness: ${form.businessType}\nCity: ${form.city}\nBudget: ${form.budget}\n\nMessage: ${form.message || 'No message'}`
        )
        // Open WhatsApp in background (user-triggered)
        window.open(`https://wa.me/919999692435?text=${waMsg}`, '_blank')
        setStatus('success')
        setForm({ name: '', phone: '', businessType: '', city: '', budget: '', message: '' })
      } else {
        throw new Error('Form submission failed')
      }
    } catch {
      // Fallback: open WhatsApp directly
      const waMsg = encodeURIComponent(
        `Hi Manav! I'm interested in your lead generation services.\n\nName: ${form.name}\nPhone: ${form.phone}\nBusiness: ${form.businessType}\nCity: ${form.city}\nBudget: ${form.budget}`
      )
      window.open(`https://wa.me/919999692435?text=${waMsg}`, '_blank')
      setStatus('success')
    }
  }

  const inp = (field: string) => ({
    value: (form as any)[field],
    onChange: (e: any) => {
      setForm(f => ({ ...f, [field]: e.target.value }))
      if (errors[field]) setErrors(er => ({ ...er, [field]: '' }))
    }
  })

  return (
    <section id="contact" ref={ref} className="py-20 sm:py-28 relative">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange-500/20 to-transparent" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] h-[300px] rounded-full blur-3xl opacity-8"
          style={{ background: 'radial-gradient(circle, #f97316, transparent)' }} />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className={`text-center mb-12 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div className="section-badge mx-auto">Get Started</div>
          <h2 className="font-display font-black text-white mb-4"
            style={{ fontSize: 'clamp(1.8rem, 5vw, 2.8rem)', lineHeight: 1.1 }}>
            Ready for Leads That<br />
            <span className="gradient-text">Actually Convert?</span>
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto text-base">
            Fill the form below and we'll get back to you within 2 hours with a custom lead generation plan.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left info */}
          <div className={`lg:col-span-2 space-y-4 transition-all duration-700 delay-100 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            <div className="glass rounded-2xl p-5">
              <h3 className="font-display font-bold text-white mb-4">Contact Direct</h3>
              {[
                { icon: Mail, label: 'Email', value: 'gargmanav928@gmail.com', href: 'mailto:gargmanav928@gmail.com' },
                { icon: Phone, label: 'WhatsApp', value: '+91 99996 92435', href: 'https://wa.me/919999692435' },
                { icon: Linkedin, label: 'LinkedIn', value: 'manav-gargg', href: 'https://www.linkedin.com/in/manav-gargg/' },
              ].map(c => (
                <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors group mb-1">
                  <div className="w-9 h-9 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center flex-shrink-0">
                    <c.icon className="w-4 h-4 text-orange-400" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">{c.label}</div>
                    <div className="text-sm text-slate-300 group-hover:text-white transition-colors">{c.value}</div>
                  </div>
                </a>
              ))}
            </div>

            <a href="https://wa.me/919999692435?text=Hi Manav, I want to discuss lead generation for my business"
              target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-4 rounded-2xl font-semibold text-white transition-all hover:scale-105"
              style={{ background: '#25d366', boxShadow: '0 4px 20px rgba(37,211,102,0.3)' }}>
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp Now
            </a>

            <div className="glass rounded-2xl p-5">
              <div className="text-xs text-slate-500 mb-2 font-semibold uppercase tracking-wide">Response Time</div>
              <div className="text-white font-semibold">Within 2 hours</div>
              <div className="text-slate-500 text-xs mt-1">Mon–Sat, 9 AM – 8 PM IST</div>
            </div>
          </div>

          {/* Right form */}
          <div className={`lg:col-span-3 transition-all duration-700 delay-200 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            <div className="glass rounded-2xl p-5 sm:p-7">
              {status === 'success' ? (
                <div className="text-center py-12">
                  <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto mb-4" />
                  <h3 className="font-display font-bold text-white text-2xl mb-2">Message Sent!</h3>
                  <p className="text-slate-400 text-sm mb-6">We've received your inquiry. Check WhatsApp — a message was opened for you too.</p>
                  <button onClick={() => setStatus('idle')} className="btn-primary mx-auto">Send Another</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name + Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-slate-400 mb-1.5 block font-medium">Full Name *</label>
                      <input {...inp('name')} placeholder="Your name" className="form-input" />
                      {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 mb-1.5 block font-medium">Phone Number *</label>
                      <input {...inp('phone')} placeholder="10-digit mobile" type="tel" className="form-input" />
                      {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                    </div>
                  </div>

                  {/* Business type */}
                  <div>
                    <label className="text-xs text-slate-400 mb-1.5 block font-medium">Business Type *</label>
                    <select {...inp('businessType')} className="form-input">
                      <option value="">Select your business type</option>
                      {businessTypes.map(b => <option key={b} value={b}>{b}</option>)}
                    </select>
                    {errors.businessType && <p className="text-red-400 text-xs mt-1">{errors.businessType}</p>}
                  </div>

                  {/* City + Budget */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-slate-400 mb-1.5 block font-medium">City *</label>
                      <input {...inp('city')} placeholder="Your city" className="form-input" />
                      {errors.city && <p className="text-red-400 text-xs mt-1">{errors.city}</p>}
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 mb-1.5 block font-medium">Monthly Marketing Budget *</label>
                      <select {...inp('budget')} className="form-input">
                        <option value="">Select budget range</option>
                        {budgets.map(b => <option key={b} value={b}>{b}</option>)}
                      </select>
                      {errors.budget && <p className="text-red-400 text-xs mt-1">{errors.budget}</p>}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="text-xs text-slate-400 mb-1.5 block font-medium">Message (Optional)</label>
                    <textarea {...inp('message')} rows={3} placeholder="Tell us about your business and lead generation goals..."
                      className="form-input resize-none" />
                  </div>

                  <button type="submit" disabled={status === 'sending'}
                    className="btn-primary w-full justify-center text-base py-4">
                    {status === 'sending' ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Submit & Get Leads Plan
                      </>
                    )}
                  </button>

                  <p className="text-xs text-slate-600 text-center">
                    Your info is private. No spam — we'll only contact you about your inquiry.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
