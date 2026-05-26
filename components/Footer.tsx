import { Zap, Mail, Phone, Linkedin, MessageCircle } from 'lucide-react'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative pt-16 pb-32 md:pb-16 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" fill="currentColor" />
              </div>
              <span className="font-display font-black text-white text-xl">Manav<span className="text-orange-400">.</span></span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-4">
              Performance Marketing & Lead Generation Specialist. 12+ years of experience delivering results.
            </p>
            <div className="flex gap-3">
              <a href="mailto:gargmanav928@gmail.com" className="w-8 h-8 rounded-lg bg-white/5 hover:bg-orange-500/20 transition-colors flex items-center justify-center">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
              </a>
              <a href="https://wa.me/919999692435" target="_blank" className="w-8 h-8 rounded-lg bg-white/5 hover:bg-emerald-500/20 transition-colors flex items-center justify-center">
                <MessageCircle className="w-3.5 h-3.5 text-slate-400" />
              </a>
              <a href="https://www.linkedin.com/in/manav-gargg/" target="_blank" className="w-8 h-8 rounded-lg bg-white/5 hover:bg-blue-500/20 transition-colors flex items-center justify-center">
                <Linkedin className="w-3.5 h-3.5 text-slate-400" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <div className="font-semibold text-white text-sm mb-4">Services</div>
            <ul className="space-y-2">
              {['Raw Leads (₹100)', 'Qualified Leads (₹500)', 'Sales/Admission (₹5000)', 'Meta Ads', 'Google Ads', 'Funnel Optimization'].map(s => (
                <li key={s}><a href="#services" className="text-slate-500 hover:text-slate-300 text-sm transition-colors">{s}</a></li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div>
            <div className="font-semibold text-white text-sm mb-4">Industries</div>
            <ul className="space-y-2">
              {['Beauty Academies', 'Education Institutes', 'Clinics', 'Real Estate', 'Coaches', 'Service Businesses'].map(i => (
                <li key={i}><a href="#industries" className="text-slate-500 hover:text-slate-300 text-sm transition-colors">{i}</a></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div className="font-semibold text-white text-sm mb-4">Contact</div>
            <div className="space-y-3">
              <a href="mailto:gargmanav928@gmail.com" className="flex items-center gap-2 text-slate-500 hover:text-slate-300 transition-colors text-sm">
                <Mail className="w-3.5 h-3.5 flex-shrink-0" />
                gargmanav928@gmail.com
              </a>
              <a href="https://wa.me/919999692435" target="_blank" className="flex items-center gap-2 text-slate-500 hover:text-emerald-400 transition-colors text-sm">
                <Phone className="w-3.5 h-3.5 flex-shrink-0" />
                +91 99996 92435
              </a>
              <a href="https://www.linkedin.com/in/manav-gargg/" target="_blank" className="flex items-center gap-2 text-slate-500 hover:text-blue-400 transition-colors text-sm">
                <Linkedin className="w-3.5 h-3.5 flex-shrink-0" />
                linkedin.com/in/manav-gargg
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-600 text-xs">© {year} Manav Garg. All rights reserved.</p>
          <p className="text-slate-700 text-xs">Performance Marketing & Lead Generation</p>
        </div>
      </div>
    </footer>
  )
}
