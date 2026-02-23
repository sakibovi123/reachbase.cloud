import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import { ClerkProvider } from '@clerk/nextjs'
import './globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins',
})

export const metadata: Metadata = {
  title: 'ReachForge — AI-Powered Customer Acquisition',
  description: 'Go from 0 to 100+ paying customers on autopilot. Find leads, write messages, send outreach — while you sleep.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className={`${poppins.variable} ${poppins.className} antialiased`}>
          {children}
        </body>
      </html>
    </ClerkProvider>
  )
}
