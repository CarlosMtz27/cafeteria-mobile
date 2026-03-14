import React from 'react'
import { View, Text, StyleSheet } from 'react-native'

export default function SeguimientoPedido() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>SeguimientoPedido</Text>
      <Text style={styles.sub}>En desarrollo — Sprint correspondiente</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F5F5F5' },
  titulo:    { fontSize: 24, fontWeight: 'bold', color: '#0D2137' },
  sub:       { fontSize: 14, color: '#888', marginTop: 8 },
})
