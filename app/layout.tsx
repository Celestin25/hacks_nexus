import type { Metadata } from 'next'
import { Space_Grotesk, Inter } from 'next/font/google'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'HACS NEXUS — Agentic Automation Architecture',
  description:
    'Connect your AI agents, tools, and teams into one profit-generating machine. Stop losing leads to competitors. Start scaling with NEXUS.',
  openGraph: {
    title: 'HACS NEXUS — Agentic Automation Architecture',
    description:
      'The intelligent layer that connects your disconnected software into a single profit machine.',
    siteName: 'HACS NEXUS',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HACS NEXUS',
    description: 'Agentic Automation Architecture — where humans and AI work as one.',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  )
}
