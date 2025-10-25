import type { Icon } from '@tabler/icons-react'
import type { ButtonProps } from '@wiyora/ui/components/base/button'
import { dequal } from 'dequal/lite'

import { create } from 'zustand'

export interface ConfirmationCallback {
  close: () => void
  loading: (loading?: boolean) => void
}

export interface ConfirmationData {
  icon?: Icon
  title?: string
  description?: string
  hideCancel?: boolean
  hideClose?: boolean
  hideAction?: boolean
  actionLabel?: string
  cancelLabel?: string
  actionVariant?: ButtonProps['variant']
  cancelVariant?: ButtonProps['variant']
  onAction?: (props: ConfirmationCallback) => Promise<void> | void
  onCancel?: (props: ConfirmationCallback) => void
}

interface ConfirmationState {
  data: ConfirmationData | null
  isOpen: boolean
  isActionLoading: boolean
  isCancelLoading: boolean
  show: (data: ConfirmationData) => void
  close: () => void
  actionLoading: (isLoading?: boolean) => void
  cancelLoading: (isLoading?: boolean) => void
}

const useConfirmation = create<ConfirmationState>((set, get) => ({
  data: null,
  isOpen: false,
  isActionLoading: false,
  isCancelLoading: false,
  show: data => set({ data, isOpen: true }),
  close: () => {
    set({
      isOpen: false,
      isActionLoading: false,
      isCancelLoading: false,
    })
    const { data } = get()
    const timeout = setTimeout(() => {
      const newData = get().data
      if (dequal(data, newData)) {
        set({ data: null })
      }
      clearTimeout(timeout)
    }, 200)
  },
  actionLoading: (isLoading = true) => set({ isActionLoading: isLoading }),
  cancelLoading: (isLoading = true) => set({ isCancelLoading: isLoading }),
}))

export default useConfirmation
