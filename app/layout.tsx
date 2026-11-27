import type { Metadata } from 'next'
import { Inter, Outfit } from 'next/font/google'
import './globals.css'
import Providers from '@/providers'

const sans = Inter({ subsets: ['latin'], variable: '--font-sans' })
const display = Outfit({ subsets: ['latin'], variable: '--font-display' })

export const metadata: Metadata = {
  title: {
    default: 'Chihuahueños | Viajes en autobús entre estados',
    template: '%s | Chihuahueños',
  },
  description: 'Compra tus boletos de autobús en línea y elige tu asiento. Oaxaca, Puebla, Chihuahua, Nuevo León, Baja California y CDMX.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${sans.variable} ${display.variable}`}>
      <body className="font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
