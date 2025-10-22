# 📱 Mi App Personal

![Expo](https://img.shields.io/badge/Expo-6.0.0-blue?logo=expo)
![React Native](https://img.shields.io/badge/React%20Native-0.76-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-NativeWind-blue?logo=tailwindcss)

---

## 🚀 Descripción

**Mi App Personal** es una aplicación móvil desarrollada con **Expo**, **React Native**, **TypeScript** y **NativeWind (TailwindCSS)**.  
El propósito del proyecto es **consolidar los conceptos aprendidos en la semana 1** del curso, como:

- Componentes básicos  
- Layouts con Flexbox  
- Estilos con TailwindCSS / NativeWind  
- Componentes reutilizables  
- Renderizado de listas  
- Estado local básico  

---

## 🎯 Objetivo

Construir una aplicación personal de presentación que contenga:

1. **Perfil personal** con avatar, biografía y datos de contacto.  
2. **Habilidades** representadas como tarjetas dinámicas.  
3. **Proyectos personales** con descripción, icono y tags.

---

## 🧩 Estructura del Proyecto

mi-app-personal/
├── app/
│ └── index.tsx
├── components/
│ ├── SkillCard.tsx
│ └── ProjectCard.tsx
├── assets/
│ └── images/
├── babel.config.js
├── tailwind.config.js
├── package.json
└── README.md

yaml
Copiar código

---

## ⚙️ Tecnologías Utilizadas

| Tecnología | Uso |
|-------------|-----|
| **Expo** | Entorno para crear apps con React Native. |
| **React Native** | Framework principal para la UI. |
| **TypeScript** | Tipado estático y mejor mantenimiento del código. |
| **NativeWind (TailwindCSS)** | Estilización rápida y responsiva. |
| **Flexbox** | Sistema de diseño adaptable. |

---

## 👤 Información Personal

| Campo | Valor |
|-------|--------|
| **Nombre** | Ashly Michelle |
| **Título** | Desarrollador Mobile Junior |
| **Ubicación** | Bogotá, Colombia |
| **Email** | ashly3268@gmail.com |
| **GitHub** | [github.com/ash_michi1](https://github.com/ashmichi1/mi-app-personal.git) |

---

## 🧠 Secciones Principales

### 🧍 Perfil
- Foto circular (avatar)
- Nombre y título profesional
- Datos de contacto
- Biografía personal

### 💡 Habilidades
- Renderizadas dinámicamente desde un arreglo
- Cada tarjeta contiene un emoji y el nombre de la tecnología

### 🚀 Proyectos
- Cards con emoji, nombre, descripción y etiquetas de tecnologías
- Datos mapeados dinámicamente desde un array

---

## 🛠️ Instalación y Ejecución

### 1️⃣ Clonar el repositorio
```bash
git clone: https://github.com/ashmichi1/mi-app-personal.git
cd mi-app-personal

2️⃣ Instalar dependencias
bash
Copiar código
npm install
O si usas pnpm:
bash
Copiar código
pnpm install

3️⃣ Ejecutar el proyecto
bash
Copiar código
npx expo start
Esto abrirá el panel de Expo.
Puedes probar la app con el emulador o la app Expo Go en tu dispositivo.

🧰 Scripts útiles
Comando	Descripción
npx expo start	Inicia el servidor de desarrollo.
npx expo start -c	Limpia la caché y recompila todo.
npm run reset-project	(Opcional) Limpia el directorio del proyecto.
