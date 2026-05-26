'use client'
import { CreditCard, Lock, Shield, Zap, CheckCircle2, AlertCircle } from 'lucide-react'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'

declare global {
  interface Window {
    Razorpay: any
  }
}

const paymentOptions = [
  {
    id: 'raw',
    title: 'Buy Raw Leads',
    desc: 'High-volume leads for your outreach pipeline',
    price: 100,
    unit: 'per lead',
    minQty: 50,
    color: 'border-slate-500/30 hover:border-slate-400/50',
    badge: 'text-slate-300',
  },
  {
    id: 'qualified',
    title: 'Buy Qualified Leads',
    desc: 'Pre-screened, intent-verified quality leads',
    price: 500,
    unit: 'per lead',
    minQty: 10,
    color: 'border-orange-500/40 hover:border-orange-500/70',
    badge: 'text-orange-300',
    popular: true,
  },
  {
    id: 'sales',
    title: 'Sales/Admission Leads',
    desc: 'Pay per confirmed sale or admission',
    price: 5000,
    unit: 'per sale',
    minQty: 5,
    color: 'border-cyan-500/30 hover:border-cyan-500/60',
    badge: 'text-cyan-300',
  },
]

export default function Payment() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const [qty, setQty] = useState<{ [k: string]: number }>({ raw: 50, qualified: 10, sales: 5 })
  const [paying, setPaying] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handlePayment = async (option: typeof paymentOptions[0]) => {
    setPaying(option.id)
    setError('')

    const loadRazorpay = () => new Promise<boolean>(resolve => {
      if (window.Razorpay) return resolve(true)
      const script = document.createElement('script')
      script.src = 'https://checkout.razorpay.com/v1/checkout.js'
      script.onload = () => resolve(true)
      script.onerror = () => resolve(false)
      document.body.appendChild(script)
    })

    const loaded = await loadRazorpay()
    if (!loaded) {
      setError('Payment gateway failed to load. Please try again or use WhatsApp.')
      setPaying(null)
      return
    }

    const amount = option.price * (qty[option.id] || option.minQty)
    const options = {
      key: 'YOUR_RAZORPAY_KEY_HERE', // Replace with your actual Razorpay key
      amount: amount * 100, // paise
      currency: 'INR',
      name: 'Manav Garg — Lead Generation',
      description: `${option.title} × ${qty[option.id]} @ ₹${option.price} each`,
      image: '',
      handler: function() {
        setSuccess(true)
        setPaying(null)
      },
      prefill: { name: '', email: '', contact: '' },
      notes: { service: option.title },
      theme: { color: '#f97316' },
      modal: {
        ondismiss: () => setPaying(null),
      }
    }

    try {
      const rzp = new window.Razorpay(options)
      rzp.on('payment.failed', () => {
        setError('Payment failed. Please try again or contact via WhatsApp.')
        setPaying(null)
      })
      rzp.open()
    } catch {
      setError('Could not initiate payment. Please WhatsApp us.')
      setPaying(null)
    }
  }

  return (
    <section id="payment" ref={ref} className="py-20 sm:py-28 relative">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className={`text-center mb-12 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div className="section-badge mx-auto">Secure Payments</div>
          <h2 className="font-display font-black text-white mb-4"
            style={{ fontSize: 'clamp(1.8rem, 5vw, 2.8rem)', lineHeight: 1.1 }}>
            Pay Online & Get<br />
            <span className="gradient-text">Leads Instantly</span>
          </h2>
          <div className="flex items-center justify-center gap-4 text-slate-500 text-sm">
            <span className="flex items-center gap-1.5"><Lock className="w-3 h-3 text-emerald-400" /> Secured by Razorpay</span>
            <span className="flex items-center gap-1.5"><Shield className="w-3 h-3 text-cyan-400" /> 256-bit SSL</span>
          </div>
        </div>

        {success && (
          <div className="mb-8 p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-400 flex-shrink-0" />
            <div>
              <div className="font-semibold text-emerald-400">Payment Successful!</div>
              <div className="text-sm text-slate-400">You'll receive your leads within 24 hours. Check your WhatsApp & email.</div>
            </div>
          </div>
        )}

        {error && (
          <div className="mb-8 p-4 rounded-2xl bg-red-500/10 border border-red-500/30 flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
            <span className="text-sm text-slate-300">{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {paymentOptions.map((option, i) => (
            <div key={option.id}
              className={`payment-card transition-all duration-700 relative ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${option.color}`}
              style={{ transitionDelay: `${i * 100}ms` }}>
              {option.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-orange-500 text-white text-xs font-bold px-4 py-0.5 rounded-full">
                  POPULAR
                </div>
              )}

              <div className="mb-4">
                <div className="flex items-center gap-2 mb-1">
                  <CreditCard className={`w-4 h-4 ${option.badge}`} />
                  <h3 className="font-display font-bold text-white text-base">{option.title}</h3>
                </div>
                <p className="text-slate-500 text-xs">{option.desc}</p>
              </div>

              <div className="mb-4">
                <div className={`font-display font-black text-2xl ${option.badge}`}>₹{option.price.toLocaleString()}</div>
                <div className="text-slate-600 text-xs">{option.unit}</div>
              </div>

              {/* Quantity selector */}
              <div className="mb-4">
                <label className="text-xs text-slate-500 mb-1.5 block">Quantity ({option.id === 'sales' ? 'sales' : 'leads'})</label>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setQty(q => ({ ...q, [option.id]: Math.max(option.minQty, (q[option.id] || option.minQty) - option.minQty) }))}
                    className="w-8 h-8 rounded-lg bg-white/8 text-white hover:bg-white/15 transition-colors flex items-center justify-center text-lg font-bold">
                    −
                  </button>
                  <div className="flex-1 text-center font-bold text-white">{qty[option.id] || option.minQty}</div>
                  <button
                    onClick={() => setQty(q => ({ ...q, [option.id]: (q[option.id] || option.minQty) + option.minQty }))}
                    className="w-8 h-8 rounded-lg bg-white/8 text-white hover:bg-white/15 transition-colors flex items-center justify-center text-lg font-bold">
                    +
                  </button>
                </div>
                <div className="text-center text-orange-400 text-sm font-bold mt-2">
                  Total: ₹{((qty[option.id] || option.minQty) * option.price).toLocaleString()}
                </div>
              </div>

              <button
                onClick={() => handlePayment(option)}
                disabled={paying === option.id}
                className={`w-full py-3 rounded-xl font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 ${
                  paying === option.id
                    ? 'bg-white/5 text-slate-500 cursor-not-allowed'
                    : option.popular
                    ? 'btn-primary'
                    : 'bg-white/8 text-white hover:bg-white/15 border border-white/10'
                }`}>
                {paying === option.id ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Loading...
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4" />
                    Pay Now
                  </>
                )}
              </button>
            </div>
          ))}
        </div>

        <p className="text-center text-slate-600 text-xs mt-6">
          UPI, Cards, Net Banking, Wallets accepted. Need a custom order?{' '}
          <a href="https://wa.me/919999692435" target="_blank" className="text-orange-400">WhatsApp us ↗</a>
        </p>
      </div>
    </section>
  )
}
