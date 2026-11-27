'use client'
import { ReactNode } from 'react'
import { Button, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, useDisclosure } from '@nextui-org/react'
import { ActionResult } from '@/helpers/result'
import { useRunner } from '@/helpers/useActionForm'

interface ConfirmButtonProps {
  /** Server action ya "bindeada" con sus argumentos */
  action: () => Promise<ActionResult<unknown>>
  label: ReactNode
  title: string
  message: string
  confirmLabel?: string
  color?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger'
  variant?: 'solid' | 'flat' | 'light' | 'bordered' | 'ghost'
  iconOnly?: boolean
  ariaLabel?: string
}

// Botón que pide confirmación antes de ejecutar una acción destructiva
export default function ConfirmButton({
  action,
  label,
  title,
  message,
  confirmLabel = 'Confirmar',
  color = 'danger',
  variant = 'flat',
  iconOnly = false,
  ariaLabel,
}: ConfirmButtonProps) {
  const { isOpen, onOpen, onOpenChange, onClose } = useDisclosure()
  const { pending, run } = useRunner()

  return (
    <>
      <Button
        size="sm"
        radius="full"
        color={color}
        variant={variant}
        isIconOnly={iconOnly}
        onPress={onOpen}
        aria-label={ariaLabel ?? title}
        className="font-semibold"
      >
        {label}
      </Button>
      <Modal isOpen={isOpen} onOpenChange={onOpenChange} size="sm" backdrop="blur" placement="center">
        <ModalContent>
          {() => (
            <>
              <ModalHeader className="text-lg font-bold">{title}</ModalHeader>
              <ModalBody>
                <p className="text-ink-600">{message}</p>
              </ModalBody>
              <ModalFooter>
                <Button variant="light" onPress={onClose} isDisabled={pending}>
                  Volver
                </Button>
                <Button
                  color={color}
                  isLoading={pending}
                  onPress={async () => {
                    const result = await run(action)
                    if (result?.ok) onClose()
                  }}
                >
                  {confirmLabel}
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  )
}
