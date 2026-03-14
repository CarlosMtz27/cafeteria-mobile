import React from 'react'
import { View, Text, StyleSheet } from 'react-native'

export default function Registro() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Crear cuenta</Text>
      <Text style={styles.sub}>En desarrollo — Sprint 2</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F5F5F5' },
  titulo:    { fontSize: 24, fontWeight: 'bold', color: '#0D2137' },
  sub:       { fontSize: 14, color: '#888', marginTop: 8 },
})
