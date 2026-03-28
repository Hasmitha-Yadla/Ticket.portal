import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { TicketProvider } from '@/src/context/TicketContext'
import Header from '@/src/components/Header'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Support Portal - Customer Ticketing System',
  description: 'Create, view, and manage support tickets with our streamlined ticketing portal.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <TicketProvider>
          <div className="min-h-screen bg-background">
            <Header />
            <main className="mx-auto max-w-6xl px-4 py-8">
              {children}
            </main>
          </div>
        </TicketProvider>
        <Analytics />
      </body>
    </html>
  )
}
