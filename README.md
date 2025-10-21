🧑‍💻 Portafolio Personal — React Native

Este proyecto es una aplicación móvil tipo portafolio personal, desarrollada con React Native y Expo.
Presenta información personal, habilidades técnicas y proyectos destacados, todo en una interfaz moderna y adaptable.

🚀 Características principales

📱 Interfaz limpia y moderna, optimizada para dispositivos móviles.

👤 Sección de perfil con nombre, título y biografía.

💬 Módulo de contacto con email, ubicación y enlace a GitHub.

💡 Lista de habilidades técnicas con diseño modular.

🚀 Muestra de proyectos con descripción y etiquetas.

🎨 Estilos creados 100% con StyleSheet (sin dependencias externas como Tailwind o NativeWind).

⚡ Basado en Expo, listo para Android, iOS y Web.

🧩 Estructura del proyecto
rn_proyecto/
│
├── App.tsx                   # Componente principal con todas las secciones
│
├── components/
│   ├── SkillCard.tsx         # Tarjeta individual para mostrar una habilidad
│   └── ProjectCard.tsx       # Tarjeta para cada proyecto
│
├── assets/                   # (Opcional) imágenes, íconos, fuentes
│
├── package.json              # Dependencias y scripts del proyecto
└── README.md                 # Documentación

🛠️ Tecnologías utilizadas
Herramienta	Uso principal
React Native
	Framework para el desarrollo móvil
Expo
	Entorno de ejecución y desarrollo rápido
TypeScript
	Tipado estático y mayor mantenibilidad
StyleSheet API
	Manejo de estilos sin dependencias externas
⚙️ Instalación y ejecución

Clona el repositorio:

git clone https://github.com/tu-usuario/tu-repo.git
cd tu-repo


Instala las dependencias:

pnpm install


Inicia el proyecto con Expo:

npx expo start


Luego selecciona:

a para Android

w para Web

i para iOS (si estás en macOS)

🧠 Estructura lógica del App

App.tsx actúa como pantalla principal, gestionando todas las secciones.

Cada sección (Perfil, Contacto, Habilidades, Proyectos) está construida mediante vistas modulares (View + componentes personalizados).

Los componentes SkillCard y ProjectCard permiten reutilizar código y mantener un estilo coherente.

🎨 Personalización

Puedes modificar fácilmente:

Tu nombre, avatar y biografía en la constante personalInfo.

Tus habilidades en el arreglo skills.

Tus proyectos en el arreglo projects.

Los colores o fuentes editando los estilos en StyleSheet.create.


📦 Scripts útiles
# Inicia el servidor de desarrollo
npx expo start

# Compila para producción (Android o iOS)
npx expo build:android
npx expo build:ios

# Ejecuta en web
npx expo start --web

🧾 Licencia

Este proyecto está bajo la licencia MIT, por lo que puedes modificarlo, distribuirlo o usarlo como base para tus propios proyectos personales o profesionales.

✨ Autor

Jose David León Ruiz
💼 Desarrollador Mobile Junior
📍 Bogotá, Colombia
🔗 github.com/Leonidas670
📧 leonruizjosedavid44@gmail.com