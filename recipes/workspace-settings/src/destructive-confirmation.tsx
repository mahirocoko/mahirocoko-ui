import { Button, Dialog } from '@mahirocoko/ui'
import type { ReactNode } from 'react'

export interface DestructiveConfirmationProps {
  triggerLabel: ReactNode
  title: ReactNode
  description?: ReactNode
  body?: ReactNode
  confirmLabel: ReactNode
  confirmForm?: string
  pending?: boolean
  pendingLabel?: ReactNode
  onConfirm?: () => void
}

export function DestructiveConfirmation({
  triggerLabel,
  title,
  description,
  body,
  confirmLabel,
  confirmForm,
  pending = false,
  pendingLabel,
  onConfirm,
}: DestructiveConfirmationProps) {
  return (
    <Dialog
      trigger={
        <Button color="danger" variant="solid">
          {triggerLabel}
        </Button>
      }
      title={title}
      description={description}
      body={body}
      footer={({ close }) => (
        <>
          <Button color="neutral" variant="text" onClick={close}>
            Cancel
          </Button>
          <Button
            type={confirmForm ? 'submit' : 'button'}
            form={confirmForm}
            color="danger"
            variant="solid"
            pending={pending}
            pendingLabel={pendingLabel}
            onClick={onConfirm}
          >
            {confirmLabel}
          </Button>
        </>
      )}
    />
  )
}
