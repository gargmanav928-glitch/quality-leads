import type { Metadata } from 'next'
import '../styles/globals.css'

export const metadata: Metadata = {
  title: 'Manav Garg | Performance Marketing & Lead Generation Specialist',
  description: 'High quality leads that actually convert. 12+ years of performance marketing expertise. Raw leads ₹100, Qualified leads ₹500, Sales/Admission ₹5000.',
  keywords: 'lead generation, performance marketing, meta ads, google ads, beauty academy leads, education leads, clinic leads, qualified leads India',
  openGraph: {
    title: 'Manav Garg | Lead Generation Specialist',
    description: 'High quality leads that actually convert. Helping businesses scale through verified lead generation systems.',
    type: 'website',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
  robots: {
    index: true,
    follow: true,
  },
  themeColor: '#f97316',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Razorpay script loaded on demand
            `
          }}
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  )
}
