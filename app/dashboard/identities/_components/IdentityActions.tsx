'use client'
import { Button } from '@nextui-org/react'
import { LuCheck, LuFileText, LuX } from 'react-icons/lu'
import { toast } from 'sonner'
import reviewIdentity from '@/actions/identity/review'
import getIdentityDocumentUrl from '@/actions/identity/document-url'
import { useRunner } from '@/helpers/useActionForm'

export default function IdentityActions({ userId }: { userId: string }) {
  const { pending, run } = useRunner()

  const viewDocument = async () => {
    // Se abre la pestaña de inmediato (si no, el navegador bloquea el popup tras el await)
    const tab = window.open('', '_blank')
    const result = await getIdentityDocumentUrl(userId)
    if (result.ok && tab) {
      tab.location.href = result.data.url
    } else {
      tab?.close()
      toast.error(result.ok ? 'No se pudo abrir la pestaña' : result.message)
    }
  }

  return (
    <div className="flex flex-wrap items-center justify-end gap-2">
      <Button size="sm" radius="full" variant="flat" startContent={<LuFileText />} onPress={viewDocument} isDisabled={pending} className="font-semibold">
        Ver documento
      </Button>
      <Button
        size="sm"
        radius="full"
        color="success"
        startContent={<LuCheck />}
        isLoading={pending}
        onPress={() => run(() => reviewIdentity(userId, 'VERIFIED'))}
        className="font-semibold"
      >
        Aprobar
      </Button>
      <Button
        size="sm"
        radius="full"
        color="danger"
        variant="flat"
        startContent={<LuX />}
        isDisabled={pending}
        onPress={() => run(() => reviewIdentity(userId, 'REJECTED'))}
        className="font-semibold"
      >
        Rechazar
      </Button>
    </div>
  )
}
