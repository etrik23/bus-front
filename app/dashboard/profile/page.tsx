import type { Metadata } from 'next'
import { LuBuilding2, LuMail, LuMapPin, LuPhone, LuUser } from 'react-icons/lu'
import { api, ApiError } from '@/helpers/api'
import { StaffProfile } from '@/entities'
import PageHeader from '@/components/PageHeader'
import EmptyState from '@/components/EmptyState'
import StaffAvatar from '@/components/StaffAvatar'
import PhotoUpload from '@/components/PhotoUpload'
import uploadMyPhoto from '@/actions/users/upload-my-photo'

export const metadata: Metadata = { title: 'Mi perfil' }

export default async function ProfilePage() {
  let profile: StaffProfile
  try {
    profile = await api<StaffProfile>('/auth/staff-profile')
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      return <EmptyState icon={<LuUser />} title="Sin perfil de personal" description="Tu cuenta no está vinculada a un empleado o manager." />
    }
    throw error
  }

  const terminal = profile.terminal

  return (
    <>
      <PageHeader title="Mi perfil" description="Tus datos y la terminal donde trabajas." />

      <div className="grid gap-6 xl:grid-cols-2">
        <section className="rounded-3xl border border-sand-300 bg-white p-6 shadow-soft sm:p-8">
          <div className="flex flex-wrap items-center gap-6">
            <StaffAvatar name={profile.fullName} photoUrl={profile.photoUrl} size="xl" />
            <div className="min-w-0">
              <h2 className="text-2xl font-bold">{profile.fullName}</h2>
              <p className="font-semibold text-brand-700">{profile.kind === 'Manager' ? 'Manager' : 'Empleado'}</p>
              <div className="mt-3 space-y-1.5 text-sm text-ink-600">
                <p className="flex items-center gap-2"><LuMail className="text-ink-500" /> {profile.email}</p>
                <p className="flex items-center gap-2"><LuPhone className="text-ink-500" /> {profile.phone}</p>
                {profile.manager && <p className="flex items-center gap-2"><LuUser className="text-ink-500" /> Reporta a {profile.manager.managerFullName}</p>}
              </div>
            </div>
          </div>
          <div className="mt-6 border-t border-dashed border-sand-300 pt-6">
            <h3 className="mb-3 font-bold">Cambiar mi foto</h3>
            <PhotoUpload action={uploadMyPhoto} />
          </div>
        </section>

        <section className="rounded-3xl border border-sand-300 bg-white p-6 shadow-soft sm:p-8">
          <h2 className="mb-5 flex items-center gap-2 text-lg font-bold">
            <LuBuilding2 className="text-brand-600" /> Mi terminal
          </h2>
          {terminal ? (
            <div>
              <p className="text-xl font-bold">{terminal.terminalName}</p>
              <p className="text-ink-500">{terminal.terminalCity}, {terminal.terminalState}</p>
              <div className="mt-4 space-y-1.5 text-sm text-ink-600">
                <p className="flex items-center gap-2"><LuMapPin className="text-ink-500" /> {terminal.terminalAddress ?? 'Dirección por definir'}</p>
                {terminal.terminalPhone && <p className="flex items-center gap-2"><LuPhone className="text-ink-500" /> {terminal.terminalPhone}</p>}
              </div>
            </div>
          ) : (
            <p className="text-sm text-ink-500">
              Todavía no tienes una terminal asignada. Pide al administrador que te vincule a una; así tus reportes llegarán al manager de tu terminal.
            </p>
          )}
        </section>
      </div>
    </>
  )
}
