#!/bin/bash
echo "📦 Instalando dependencias de cafeteria-mobile..."
npm install
cp .env.example .env
echo "✅ Listo. Edita el archivo .env con los valores correctos."
echo "🚀 Para correr: npx expo start --tunnel"
echo "📱 Escanea el QR con Expo Go en tu celular."
