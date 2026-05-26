# Manav Garg — Lead Generation Website

Premium mobile-first lead generation website for **Manav Garg**, Performance Marketing & Lead Generation Specialist.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
manav-garg-leads/
├── app/
│   ├── layout.tsx          # Root layout + metadata + fonts
│   └── page.tsx            # Main page assembling all sections
├── components/
│   ├── Navbar.tsx          # Sticky nav with mobile menu
│   ├── Hero.tsx            # Hero section with animated dashboard
│   ├── About.tsx           # About Manav + verification process
│   ├── Services.tsx        # 6 service cards with hover effects
│   ├── Stats.tsx           # Animated counter stats
│   ├── Pricing.tsx         # 3-tier pricing (₹100 / ₹500 / ₹5000)
│   ├── Process.tsx         # Lead generation flow steps
│   ├── Industries.tsx      # 6 industry cards
│   ├── Testimonials.tsx    # Glassmorphism testimonials
│   ├── Payment.tsx         # Razorpay integration
│   ├── Contact.tsx         # Lead form (Formspree + WhatsApp)
│   ├── Footer.tsx          # Footer with links
│   └── WhatsAppFloat.tsx   # Floating WA button + sticky mobile CTA
├── styles/
│   └── globals.css         # Global styles, CSS variables, utilities
├── public/
│   └── assets/             # (Add your images/logos here)
├── package.json
├── tailwind.config.js
├── next.config.js
├── tsconfig.json
└── README.md
```

---

## ⚙️ Setup Required (Before Going Live)

### 1. Formspree (Contact Form)
1. Go to [formspree.io](https://formspree.io) and create a free account
2. Create a new form → get your Form ID (e.g. `xdoqkrpj`)
3. In `components/Contact.tsx`, replace:
   ```
   https://formspree.io/f/YOUR_FORMSPREE_ID
   ```
   with your actual ID:
   ```
   https://formspree.io/f/xdoqkrpj
   ```
4. Set the notification email in Formspree to `gargmanav928@gmail.com`

### 2. Razorpay Integration
1. Go to [razorpay.com](https://razorpay.com) and create an account
2. Get your **Test Key ID** from Settings → API Keys
3. In `components/Payment.tsx`, replace:
   ```
   key: 'YOUR_RAZORPAY_KEY_HERE'
   ```
   with your actual key:
   ```
   key: 'rzp_test_XXXXXXXXXXXXXXXX'
   ```
4. For production, switch to your **Live Key** and set up webhooks

### 3. SEO (Optional Enhancement)
- Add `public/favicon.ico` with your logo
- Update meta tags in `app/layout.tsx`
- Add `public/og-image.png` (1200×630px) for social sharing

---

## 🌐 Deployment — Vercel (Recommended)

### Option A: Via Vercel CLI
```bash
npm install -g vercel
vercel login
vercel
# Follow prompts — select your project
# Deploy to production: vercel --prod
```

### Option B: Via GitHub + Vercel Dashboard
1. Push this project to a GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/manav-garg-leads.git
   git push -u origin main
   ```
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repository
4. Framework: **Next.js** (auto-detected)
5. Click **Deploy**

### Custom Domain
1. In Vercel Dashboard → Project → Settings → Domains
2. Add your domain (e.g. `manavgarg.com`)
3. Update DNS records as instructed by Vercel

---

## 📱 Mobile Optimization

- All sections use `clamp()` for fluid typography
- Mobile-first Tailwind breakpoints throughout
- Sticky bottom CTA bar on mobile (`< 768px`)
- Touch-friendly tap targets (min 44px)
- WhatsApp floating button (bottom-right)
- Fast loading: Google Fonts with `display=swap`

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary | `#f97316` (Orange-500) |
| Accent | `#22d3ee` (Cyan-400) |
| Background | `#020408` |
| Card BG | `rgba(15,26,46,0.8)` |
| Display Font | Playfair Display |
| Body Font | DM Sans |
| Mono Font | JetBrains Mono |

---

## 📞 Business Contact Info
- **Email:** gargmanav928@gmail.com
- **WhatsApp:** +91 99996 92435
- **LinkedIn:** linkedin.com/in/manav-gargg

---

Built with Next.js 14, React 18, Tailwind CSS, and love. 🚀
