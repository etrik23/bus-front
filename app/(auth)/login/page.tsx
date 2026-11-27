import type { Metadata } from 'next'
import LoginForm from './LoginForm'

export const metadata: Metadata = { title: 'Iniciar sesión' }

type SearchParams = { [key: string]: string | string[] | undefined }

export default function LoginPage({ searchParams }: { searchParams: SearchParams }) {
  const next = typeof searchParams.next === 'string' ? searchParams.next : undefined
  return <LoginForm next={next} expired={searchParams.expired === '1'} />
}
