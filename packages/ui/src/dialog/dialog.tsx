import { Dialog as BaseDialog } from '@base-ui/react/dialog'
import { X } from 'lucide-react'
import { isValidElement, useLayoutEffect, useRef, useState } from 'react'
import { Button } from '../button/button'
import type { IButtonProps } from '../button/types'
import { cn } from '../shared/cn'
import type { DialogComponent, IDialogProps } from './types'
import { DIALOG_VARIANTS } from './variants'

const Dialog: DialogComponent = ({
  trigger,
  title,
  description,
  body,
  footer,
  open,
  defaultOpen,
  onOpenChange,
  dismissible = true,
  closeLabel = 'Close dialog',
  className,
  ref,
}: IDialogProps) => {
  const actionsRef = useRef<{ close: () => void; unmount: () => void } | null>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const [portalContainer, setPortalContainer] = useState<HTMLElement>()
  const [portalReady, setPortalReady] = useState(false)
  const close = () => actionsRef.current?.close()
  const triggerElement =
    isValidElement<IButtonProps>(trigger) && trigger.type === Button ? (
      trigger
    ) : (
      <Button>{trigger}</Button>
    )

  useLayoutEffect(() => {
    const themeRoot = triggerRef.current?.closest<HTMLElement>('[data-mahiro-theme]') ?? null
    setPortalContainer(themeRoot && themeRoot !== document.documentElement ? themeRoot : undefined)
    setPortalReady(true)
  }, [])

  return (
    <BaseDialog.Root
      open={open}
      defaultOpen={defaultOpen}
      actionsRef={actionsRef}
      disablePointerDismissal={!dismissible}
      onOpenChange={(nextOpen, eventDetails) => {
        if (
          !dismissible &&
          !nextOpen &&
          (eventDetails.reason === 'escape-key' || eventDetails.reason === 'outside-press')
        ) {
          eventDetails.cancel()
          return
        }
        onOpenChange?.(nextOpen)
      }}
    >
      <BaseDialog.Trigger ref={triggerRef} render={triggerElement} />
      {portalReady ? (
        <BaseDialog.Portal container={portalContainer}>
          <BaseDialog.Backdrop className={DIALOG_VARIANTS.overlay} />
          <BaseDialog.Viewport className={DIALOG_VARIANTS.viewport}>
            <BaseDialog.Popup ref={ref} className={cn(DIALOG_VARIANTS.content, className)}>
              <div className={DIALOG_VARIANTS.header}>
                <BaseDialog.Title className={DIALOG_VARIANTS.title}>{title}</BaseDialog.Title>
                {description ? (
                  <BaseDialog.Description className={DIALOG_VARIANTS.description}>
                    {description}
                  </BaseDialog.Description>
                ) : null}
              </div>
              {body ? <div className={DIALOG_VARIANTS.body}>{body}</div> : null}
              {footer ? (
                <div className={DIALOG_VARIANTS.footer}>
                  {typeof footer === 'function' ? footer({ close }) : footer}
                </div>
              ) : null}
              {dismissible ? (
                <BaseDialog.Close className={DIALOG_VARIANTS.close} aria-label={closeLabel}>
                  <X aria-hidden />
                </BaseDialog.Close>
              ) : null}
            </BaseDialog.Popup>
          </BaseDialog.Viewport>
        </BaseDialog.Portal>
      ) : null}
    </BaseDialog.Root>
  )
}

export { Dialog }
