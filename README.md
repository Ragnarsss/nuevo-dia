# Nuevo Día - Productos Naturales

Sitio web de productos naturales con diseño moderno, animaciones suaves y efectos parallax circulares.

## 🎨 Paleta de Colores

- **Verde Oliva Oscuro** (#5a5f3a) - Color principal
- **Verde Amarillento** (#a2ad3d) - Acento vibrante
- **Verde Claro** (#d4dd7f) - Secundario
- **Beige Claro** (#f0efd8) - Fondos neutros

## ✨ Características

- ⚡ **React 19** + **TypeScript**
- 🎭 **Framer Motion** - Animaciones fluidas
- 🖱️ **Lenis** - Smooth scrolling
- 🎨 **Sistema de diseño moderno** con tokens CSS
- 🌀 **Efectos parallax circulares** (en lugar de hexágonos)
- 📱 **Diseño responsive**
- ♿ **Accesible** - WCAG compliance
- 🚀 **Vite** - Build tool ultrarrápido

## 🚀 Instalación

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Build para producción
npm run build

# Preview de producción
npm run preview
```

## 📁 Estructura del Proyecto

```
nuevo-dia/
├── src/
│   ├── components/
│   │   ├── animations/          # Componentes de animación
│   │   ├── common/              # Componentes reutilizables
│   │   ├── layout/              # Layout principal
│   │   ├── sections/            # Secciones de página
│   │   └── ui/                  # Componentes UI
│   ├── data/                    # Datos de contenido
│   ├── hooks/                   # Custom hooks
│   ├── lib/                     # Utilidades
│   ├── pages/                   # Páginas
│   ├── styles/                  # Estilos globales
│   │   └── tokens/              # Design tokens
│   ├── App.tsx
│   └── main.tsx
└── package.json
```

## 🎯 Sistema de Diseño

### Design Tokens

El proyecto utiliza un sistema de design tokens CSS para mantener consistencia:

- **Colores**: Paleta completa con variantes semánticas
- **Tipografía**: Escalas de tamaño, peso y altura de línea
- **Espaciado**: Sistema basado en 8px
- **Sombras**: Niveles de elevación consistentes
- **Transiciones**: Duraciones y curvas easing predefinidas
- **Border Radius**: Escalas de redondeo
- **Z-index**: Capas organizadas

### Efectos Parallax Circulares

Los círculos parallax están organizados en capas:

- **Background**: Círculos grandes semi-transparentes (movimiento lento)
- **Middle**: Círculos principales (movimiento medio)
- **Foreground**: Círculos decorativos pequeños (movimiento rápido)

## 🔧 Tecnologías

- React 19.2.0
- TypeScript ~5.9.3
- Framer Motion 12.34.0
- Lenis 1.3.17
- React Router DOM 7.13.0
- Lucide React 0.563.0
- Vite 7.3.1

## 📝 Diferencias con Barber Royce

1. **Formas geométricas**: Círculos en lugar de hexágonos/triángulos
2. **Paleta de colores**: Verde natural en lugar de rojo/negro
3. **Contenido**: Enfocado en productos naturales
4. **Identidad**: Logo textual "Nuevo Día" en lugar de imagen

---

Desarrollado con ❤️ y productos naturales 🌿
