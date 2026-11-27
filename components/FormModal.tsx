'use client'
import { createContext, ReactNode, useContext } from 'react'
import { Button, Modal, ModalBody, ModalContent, ModalHeader, useDisclosure } from '@nextui-org/react'

const ModalContext = createContext<{ close: () => void } | null>(null)

/** Los formularios dentro del modal lo usan para cerrarlo al terminar. */
export const useModalClose = () => useContext(ModalContext)?.close

interface FormModalProps {
  title: string
  description?: string
  trigger: ReactNode
  triggerColor?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger'
  triggerVariant?: 'solid' | 'flat' | 'light' | 'bordered' | 'ghost'
  triggerLabel?: string
  iconOnly?: boolean
  size?: 'sm' | 'md' | 'lg' | 'xl'
  children: ReactNode
}

export default function FormModal({
  title,
  description,
  trigger,
  triggerColor = 'primary',
  triggerVariant = 'solid',
  triggerLabel,
  iconOnly = false,
  size = 'lg',
  children,
}: FormModalProps) {
  const { isOpen, onOpen, onOpenChange, onClose } = useDisclosure()

  return (
    <ModalContext.Provider value={{ close: onClose }}>
      <Button
        color={triggerColor}
        variant={triggerVariant}
        radius="full"
        size="sm"
        isIconOnly={iconOnly}
        onPress={onOpen}
        aria-label={triggerLabel ?? title}
        className="font-semibold"
      >
        {trigger}
      </Button>
      <Modal isOpen={isOpen} onOpenChange={onOpenChange} size={size} backdrop="blur" scrollBehavior="inside" placement="center">
        <ModalContent>
          {() => (
            <>
              <ModalHeader className="flex flex-col gap-1 pt-6">
                <span className="text-xl font-bold">{title}</span>
                {description && <span className="text-sm font-normal text-ink-500">{description}</span>}
              </ModalHeader>
              <ModalBody className="pb-6">{children}</ModalBody>
            </>
          )}
        </ModalContent>
      </Modal>
    </ModalContext.Provider>
  )
}
