import { fa, tr } from "zod/v4/locales"
import { create } from "zustand"

interface ProductModalStore {
  isOpen: boolean
  editingProduct: any | null
  openModal: () => void
  closeModal: () => void
  setEditingProduct: (product: any | null) => void
}

export const useProductModal = create<ProductModalStore>((set) => ({
  isOpen: false,
  editingProduct: null,
  openModal: () => set({ isOpen: true }),
  closeModal: () => set({ isOpen: false, editingProduct: null}),
  setEditingProduct: (product) => set({ editingProduct: product}),
}))