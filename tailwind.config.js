// tailwind.config.js

/** @type {import('tailwindcss').Config} */
module.exports = {
  // CONFIGURACIÓN CRÍTICA:
  // Aquí le decimos a NativeWind/Tailwind dónde buscar las clases.
  content: [
    // 1. Archivos en la raíz (si usas App.tsx)
    './App.{js,jsx,ts,tsx}', 
    
    // 2. Archivos en la carpeta 'app/' (TU CASO: app/index.tsx)
    './app/**/*.{js,jsx,ts,tsx}', 
    
    // 3. Archivos en la carpeta 'components/'
    './components/**/*.{js,jsx,ts,tsx}', 
    
    // Si tienes una carpeta 'src'
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  
  // PRESETS DE NATIVEWIND: (A veces ayuda a resolver conflictos)
  // Utiliza el preset de NativeWind para asegurar la compatibilidad.
  presets: [require("nativewind/preset")],

  theme: {
    extend: {
      // Aquí puedes agregar colores personalizados, fuentes, etc. si los necesitas.
    },
  },
  plugins: [],
}