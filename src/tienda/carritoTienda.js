import { create } from 'zustand'

export const useCarritoTienda = create((set, get) => ({
  items: [],

  agregar: (producto, cantidad = 1, notas = '') => {
    const items  = get().items
    const existe = items.find(i => i.producto.id === producto.id)
    set({
      items: existe
        ? items.map(i =>
            i.producto.id === producto.id
              ? { ...i, cantidad: i.cantidad + cantidad }
              : i
          )
        : [...items, { producto, cantidad, notas }],
    })
  },

  quitar: (productoId) =>
    set({ items: get().items.filter(i => i.producto.id !== productoId) }),

  actualizarCantidad: (productoId, cantidad) =>
    set({ items: get().items.map(i =>
      i.producto.id === productoId ? { ...i, cantidad } : i
    )}),

  limpiar: () => set({ items: [] }),

  total: () =>
    get().items.reduce(
      (sum, i) => sum + parseFloat(i.producto.precio) * i.cantidad,
      0
    ),

  totalItems: () =>
    get().items.reduce((sum, i) => sum + i.cantidad, 0),
}))