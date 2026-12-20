import { create } from 'zustand'

export const configsState = create<{
    openSideBar: boolean 
    setOpenSideBar: (open: boolean) => void
}>((set) => ({

    openSideBar: true,
    setOpenSideBar: (open) => set({ openSideBar: open }),

}))