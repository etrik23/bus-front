import type { Metadata } from 'next'
import { LuShieldCheck } from 'react-icons/lu'
import { api } from '@/helpers/api'
import { User } from '@/entities'
import PageHeader from '@/components/PageHeader'
import StatusChip from '@/components/StatusChip'
import ProfileForm from './_components/ProfileForm'
import IdentityForm from './_components/IdentityForm'

export const metadata: Metadata = { title: 'Mi cuenta' }

const IDENTITY_TEXT: Record<string, string> = {
  NONE: 'Sube una identificación oficial para poder comprar boletos.',
  PENDING: 'Recibimos tu documento. Un empleado lo revisará en breve.',
  VERIFIED: 'Tu identidad está verificada. ¡Ya puedes comprar sin problemas!',
  REJECTED: 'No pudimos validar tu documento. Sube uno nuevo, legible y completo.',
}

export default async function AccountPage() {
  const user = await api<User>('/auth/me')

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <PageHeader title="Mi cuenta" description="Administra tus datos y verifica tu identidad." />

      <div className="space-y-8">
        <section className="rounded-3xl border border-sand-300 bg-white p-6 shadow-soft sm:p-8">
          <h2 className="mb-5 text-lg font-bold">Datos personales</h2>
          <ProfileForm user={user} />
        </section>

        <section className="rounded-3xl border border-sand-300 bg-white p-6 shadow-soft sm:p-8">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
            <h2 className="flex items-center gap-2 text-lg font-bold">
              <LuShieldCheck className="text-brand-600" /> Verificación de identidad
            </h2>
            <StatusChip status={user.userIdentityStatus} />
          </div>
          <p className="mb-5 text-sm text-ink-500">{IDENTITY_TEXT[user.userIdentityStatus]}</p>
          {user.userIdentityStatus !== 'VERIFIED' && <IdentityForm replace={user.userIdentityStatus !== 'NONE'} />}
        </section>
      </div>
    </div>
  )
}
