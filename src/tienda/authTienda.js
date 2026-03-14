import { create } from 'zustand'
import * as SecureStore from 'expo-secure-store'

export const useAuthTienda = create((set) => ({
  usuario:         null,
  estaAutenticado: false,

  iniciarSesion: async (usuario, access, refresh) => {
    await SecureStore.setItemAsync('access_token',  access)
    await SecureStore.setItemAsync('refresh_token', refresh)
    set({ usuario, estaAutenticado: true })
  },

  cerrarSesion: async () => {
    await SecureStore.deleteItemAsync('access_token')
    await SecureStore.deleteItemAsync('refresh_token')
    set({ usuario: null, estaAutenticado: false })
  },

  cargarUsuario: async () => {
    const token = await SecureStore.getItemAsync('access_token')
    if (token) set({ estaAutenticado: true })
  },
}))