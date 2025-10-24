import { create } from 'zustand'
import { KEY_DASHBOARD } from '@/constants/app'

interface DashboardState {
  isOpen: boolean
  title: string
  toggle: () => void
  setTitle: (title: string) => void
}

const useDashboard = create<DashboardState>()(
  set => ({
    isOpen: localStorage.getItem(KEY_DASHBOARD) === 'true',
    title: 'Dashboard',
    toggle: () => {
      set((state) => {
        const newIsOpen = !state.isOpen
        localStorage.setItem(
          KEY_DASHBOARD,
          newIsOpen ? 'true' : 'false',
        )
        return { isOpen: newIsOpen }
      })
    },
    setTitle: (title: string) => set(() => ({ title })),
  }),
)

export default useDashboard
