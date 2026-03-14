import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { useAuthTienda } from '../tienda/authTienda'

// Pantallas auth
import Login    from '../pantallas/auth/Login'
import Registro from '../pantallas/auth/Registro'

// Pantallas cliente
import Menu              from '../pantallas/cliente/Menu'
import Carrito           from '../pantallas/cliente/Carrito'
import SeguimientoPedido from '../pantallas/cliente/SeguimientoPedido'
import Perfil            from '../pantallas/cliente/Perfil'

// Pantallas repartidor
import MisEntregas   from '../pantallas/repartidor/MisEntregas'
import DetalleEntrega from '../pantallas/repartidor/DetalleEntrega'

const Stack = createNativeStackNavigator()
const Tab   = createBottomTabNavigator()

function TabsCliente() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Menu"    component={Menu}   options={{ title: '🍽️ Menú' }} />
      <Tab.Screen name="Carrito" component={Carrito} options={{ title: '🛒 Carrito' }} />
      <Tab.Screen name="Perfil"  component={Perfil}  options={{ title: '👤 Perfil' }} />
    </Tab.Navigator>
  )
}

function StackRepartidor() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="MisEntregas"    component={MisEntregas}    options={{ title: 'Mis Entregas' }} />
      <Stack.Screen name="DetalleEntrega" component={DetalleEntrega} options={{ title: 'Detalle' }} />
    </Stack.Navigator>
  )
}

export default function Navegacion() {
  const { estaAutenticado, usuario } = useAuthTienda()

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!estaAutenticado ? (
          // Rutas no autenticadas
          <>
            <Stack.Screen name="Login"    component={Login} />
            <Stack.Screen name="Registro" component={Registro} />
          </>
        ) : usuario?.rol === 'repartidor' ? (
          // Rutas del repartidor
          <Stack.Screen name="Repartidor" component={StackRepartidor} />
        ) : (
          // Rutas del cliente
          <>
            <Stack.Screen name="Inicio"    component={TabsCliente} />
            <Stack.Screen name="Seguimiento" component={SeguimientoPedido} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  )
}