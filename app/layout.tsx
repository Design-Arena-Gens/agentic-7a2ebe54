import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Abdullah ibn Mubarak - Fjalë për Lotin e Qarjen',
  description: 'Fjalë të urtë nga Abdullah ibn Mubarak rreth lotit dhe qarjes',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="sq">
      <body>{children}</body>
    </html>
  )
}
