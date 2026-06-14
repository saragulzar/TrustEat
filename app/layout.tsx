import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TrustEat — Verified Restaurant Reviews',
  description: 'Verified restaurant reviews powered by GPS check-in and AI moderation. No fake reviews. Ever.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
