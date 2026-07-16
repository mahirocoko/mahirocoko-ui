import { Dialog as BaseDialog } from '@base-ui/react/dialog'
import { isValidElement, useLayoutEffect, useRef, useState } from 'react'
import { Button } from './button'
import { joinClasses } from './classes'
import type { ButtonProps, DialogComponent, DialogProps } from './contracts'
import { CloseIcon } from './icons'
import { UI_CLASS_RECIPES } from './recipes'

export const Dialog: DialogComponent = function Dialog({
  trigger,
  title,
  description,
  body,
  footer,
  open,
  defaultOpen,
  onOpenChange,
  dismissible = true,
  className,
  ref,
}: DialogProps) {
  const actionsRef = useRef<{ close: () => void; unmount: () => void } | null>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const [portalContainer, setPortalContainer] = useState<HTMLElement>()
  const [portalReady, setPortalReady] = useState(false)
  const close = () => actionsRef.current?.close()
  const triggerElement =
    isValidElement<ButtonProps>(trigger) && trigger.type === Button ? (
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
          <BaseDialog.Backdrop className={UI_CLASS_RECIPES.dialog.overlay} />
          <BaseDialog.Viewport className="mk-dialog-viewport">
            <BaseDialog.Popup
              ref={ref}
              className={joinClasses(UI_CLASS_RECIPES.dialog.content, className)}
            >
              <div className={UI_CLASS_RECIPES.dialog.header}>
                <BaseDialog.Title className={UI_CLASS_RECIPES.dialog.title}>
                  {title}
                </BaseDialog.Title>
                {description ? (
                  <BaseDialog.Description className={UI_CLASS_RECIPES.dialog.description}>
                    {description}
                  </BaseDialog.Description>
                ) : null}
              </div>
              {body ? <div className={UI_CLASS_RECIPES.dialog.body}>{body}</div> : null}
              {footer ? (
                <div className={UI_CLASS_RECIPES.dialog.footer}>
                  {typeof footer === 'function' ? footer({ close }) : footer}
                </div>
              ) : null}
              {dismissible ? (
                <BaseDialog.Close className="mk-dialog-close" aria-label="Close dialog">
                  <CloseIcon />
                </BaseDialog.Close>
              ) : null}
            </BaseDialog.Popup>
          </BaseDialog.Viewport>
        </BaseDialog.Portal>
      ) : null}
    </BaseDialog.Root>
  )
}
