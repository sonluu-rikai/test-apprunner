import type { Metadata } from 'next'
import '../src/styles/globals.css'
import 'leaflet/dist/leaflet.css'

export const metadata: Metadata = {
  title: 'MiraiE Down Scaler',
  description: 'MiraiE Down Scaler Web Application',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  )
}

