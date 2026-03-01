import type { Metadata } from 'next'
import { Inter, Montserrat } from 'next/font/google'
import SessionProvider from '@/components/SessionProvider'
import './globals.css'

import { config } from '@fortawesome/fontawesome-svg-core'
import '@fortawesome/fontawesome-svg-core/styles.css'
import ToastProvider from '@/components/ToastProvider'
import { auth } from '@/auth'
import DashboardLayout from '@/components/dasboard_layout'
config.autoAddCss = false

const montserrat = Montserrat({
  variable: '--font-montserrat',
  subsets: ['latin'],
  weight: ['400', '700'],
})

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Rofin - Seu assistente financeiro',
  description: 'Seu assistente financeiro',
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const session = await auth()
  return (
    <html lang="pt-br">
      <body
        className={`${montserrat.variable} antialiased bg-gray-100 text-gray-600`}
      >
        <ToastProvider>
          <SessionProvider>
            {session ? <DashboardLayout>{children}</DashboardLayout> : children}
          </SessionProvider>
        </ToastProvider>
      </body>
    </html>
  )
}
