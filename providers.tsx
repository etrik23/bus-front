'use client'
import { NextUIProvider } from '@nextui-org/react'
import { useRouter } from 'next/navigation'
import { Toaster } from 'sonner'

export default function Providers({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const router = useRouter()
  return (
    // navigate: los links de NextUI usan la navegación de Next (sin recargar)
    <NextUIProvider navigate={router.push} locale="es-MX">
      {children}
      <Toaster richColors position="top-right" closeButton />
    </NextUIProvider>
  )
}
