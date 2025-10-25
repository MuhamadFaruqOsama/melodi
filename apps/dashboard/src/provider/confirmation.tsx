import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@wiyora/ui/components/base/alert-dialog'
import { ButtonLoading } from '@wiyora/ui/components/base/button-loading'
import { cn } from '@wiyora/ui/lib/utils'
import { XIcon } from 'lucide-react'
import { useShallow } from 'zustand/shallow'
import useConfirmation from '@/stores/confirmation'

function Confirmation() {
  const [data, isOpen, close, isActionLoading, isCancelLoading, actionLoading, cancelLoading] = useConfirmation(
    useShallow(state => [
      state.data,
      state.isOpen,
      state.close,
      state.isActionLoading,
      state.isCancelLoading,
      state.actionLoading,
      state.cancelLoading,
    ]),
  )

  const onEscapeKeyDown = (e: KeyboardEvent) => {
    if (data?.hideClose) {
      e.preventDefault()
    }
    else {
      close()
    }
  }

  return (
    <AlertDialog open={isOpen} onOpenChange={close}>
      <AlertDialogContent onEscapeKeyDown={onEscapeKeyDown} className="sm:max-w-sm gap-6">
        {!data?.hideClose && (
          <button
            type="button"
            onClick={close}
            disabled={isActionLoading || isCancelLoading}
            className="ring-offset-background cursor-pointer focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-3 right-3 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none size"
          >
            <XIcon className="size-5" />
            <span className="sr-only">Close</span>
          </button>
        )}
        <AlertDialogHeader className="gap-2">
          {data?.icon && <data.icon className="mx-auto size-20 text-primary" />}
          <AlertDialogTitle className={cn('text-center font-bold text-xl', !data?.title && 'hidden')}>
            {data?.title ?? 'Confirmation'}
          </AlertDialogTitle>
          {data?.description && <AlertDialogDescription className="text-center text-base leading-tight">{data.description}</AlertDialogDescription>}
        </AlertDialogHeader>
        <AlertDialogFooter className="sm:justify-center">
          {!data?.hideCancel && (
            <div className="w-full">
              <ButtonLoading
                size="lg"
                className="w-full cursor-pointer font-semibold py-6"
                disabled={isActionLoading}
                isLoading={isCancelLoading}
                variant={data?.cancelVariant ?? 'outline'}
                onClick={() => {
                  if (data?.onCancel) {
                    data?.onCancel?.({ close, loading: cancelLoading })
                    return
                  }
                  close()
                }}
              >
                <span className="text-base font-bold">{data?.cancelLabel ?? 'Cancel'}</span>
              </ButtonLoading>
            </div>
          )}
          {!data?.hideAction && (
            <div className="w-full">
              <ButtonLoading
                size="lg"
                className="w-full cursor-pointer font-semibold py-6"
                disabled={isCancelLoading}
                isLoading={isActionLoading}
                variant={data?.actionVariant ?? 'default'}
                onClick={async () => {
                  await data?.onAction?.({ close, loading: actionLoading })
                }}
              >
                <span className="text-base font-bold">{data?.actionLabel ?? 'Continue'}</span>
              </ButtonLoading>
            </div>
          )}
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export default Confirmation
