import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TipOptimizer — A/B Test POS Tip Prompts for Higher Tips',
  description: 'A/B test tip prompt designs on your POS system, track conversion rates, and get AI-powered recommendations to maximize tip amounts. Used by restaurants and hospitality groups.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="2d9e420c-621c-404c-bd45-cfa6d616ae30"></script>
      </head>
      <body className="min-h-screen bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
