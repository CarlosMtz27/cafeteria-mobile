import React, { useEffect } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useAuthTienda } from './src/tienda/authTienda'
import Navegacion from './src/navegacion/Navegacion'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 1000 * 60, retry: 1 },
  },
})

function AppContent() {
  const { cargarUsuario } = useAuthTienda()

  useEffect(() => {
    cargarUsuario()
  }, [])

  return <Navegacion />
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  )
}