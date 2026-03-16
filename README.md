# Pausa Spa Landing Page

Una página de aterrizaje elegante y moderna para Pausa Spa, un santuario de bienestar en Madrid. Diseñada con enfoque en la experiencia del usuario, SEO y accesibilidad.

## 🌟 Características

- **Diseño Responsivo**: Optimizado para dispositivos móviles, tablets y desktop
- **Animaciones Suaves**: Integración con AOS (Animate On Scroll) para transiciones elegantes
- **Accesibilidad**: Cumple con estándares WCAG con navegación por teclado y lectores de pantalla
- **SEO Optimizado**: Meta tags, Open Graph y Twitter Cards configurados
- **Rendimiento**: Construido con Vite para builds rápidos y optimizados
- **TypeScript**: Tipado fuerte para mayor robustez y mantenibilidad

## 🛠️ Tecnologías Utilizadas

- **Frontend Framework**: React 19 con TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4
- **Animaciones**: AOS (Animate On Scroll)
- **Icons**: React Icons
- **Routing**: React Router DOM
- **Package Manager**: pnpm
- **Linting**: ESLint con configuración personalizada
- **Version Control**: Git con ramas dev/prod

## 📁 Estructura del Proyecto

```
pausa-spa-landing/
├── public/
│   ├── images/
│   │   ├── logo/
│   │   └── rituales/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── Button.tsx          # Componente reutilizable de botón/enlace
│   │   ├── Card.tsx            # Tarjeta para servicios
│   │   ├── AtmosphereItem.tsx  # Item de galería de atmósfera
│   │   ├── Navbar.tsx          # Barra de navegación
│   │   ├── ExperienceCard.tsx  # Tarjeta de experiencias
│   │   └── ExperienciasCarousel.tsx # Carrusel de testimonios
│   ├── sections/
│   │   ├── Hero.tsx            # Sección principal con hero
│   │   ├── Rituales.tsx        # Servicios de tratamientos
│   │   ├── Atmosfera.tsx       # Galería de atmósfera
│   │   ├── Experiencias.tsx    # Testimonios de clientes
│   │   └── Footer.tsx          # Pie de página
│   ├── lib/
│   │   └── data.ts             # Datos estáticos del sitio
│   ├── App.tsx                 # Componente principal
│   ├── main.tsx                # Punto de entrada
│   ├── index.css               # Estilos globales con Tailwind
│   └── aos.d.ts                # Tipos para AOS
├── index.html                  # HTML base con meta tags SEO
├── package.json                # Dependencias y scripts
├── vite.config.ts              # Configuración de Vite
├── tsconfig*.json              # Configuración TypeScript
└── eslint.config.js            # Configuración ESLint
```

## 🚀 Instalación y Uso

### Prerrequisitos

- Node.js (versión 18 o superior)
- pnpm (recomendado) o npm

### Instalación

1. Clona el repositorio:
```bash
git clone https://github.com/alanrty24/spa-pausa.git
cd pausa-spa-landing
```

2. Instala las dependencias:
```bash
pnpm install
# o
npm install
```

3. Inicia el servidor de desarrollo:
```bash
pnpm dev
# o
npm run dev
```

4. Abre [http://localhost:5173](http://localhost:5173) en tu navegador.

### Scripts Disponibles

- `pnpm dev` - Inicia el servidor de desarrollo con hot reload
- `pnpm build` - Construye la aplicación para producción
- `pnpm preview` - Vista previa del build de producción
- `pnpm lint` - Ejecuta ESLint para verificar el código

## 🎨 Diseño y UX

### Paleta de Colores
- **Sage (#B2AC88)**: Color principal para acentos y botones
- **Earth (#5c5441)**: Color principal para texto
- **Sand (#E5E1D3)**: Color de fondo para secciones
- **Off-white (#f9f9f9)**: Color de fondo general

### Tipografía
- **Fuentes**: Manrope (sans-serif), Playfair Display (serif)
- **Enfoque**: Legibilidad y elegancia

### Componentes Principales

#### Button Component
Componente flexible que puede renderizar tanto botones como enlaces:
```tsx
<Button variant="primary">Reservar</Button>
<Button as="a" href="#contacto" variant="link">Más información</Button>
```

#### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)

## 🔧 Desarrollo

### Ramas de Git
- `master`: Rama principal con código estable
- `dev`: Rama de desarrollo para nuevas funcionalidades
- `prod`: Rama de producción para despliegues

### Buenas Prácticas Implementadas
- **TypeScript**: Tipado fuerte en todos los componentes
- **Componentes Reutilizables**: Arquitectura modular
- **SEO**: Meta tags optimizados y estructura semántica
- **Performance**: Lazy loading de imágenes y optimización de builds
- **Accesibilidad**: ARIA labels, navegación por teclado, contraste adecuado

## 📱 Secciones de la Landing Page

1. **Hero**: Imagen de fondo con llamada a acción principal
2. **Rituales**: Tres tarjetas de servicios principales (Masajes, Faciales, Bienestar)
3. **Atmósfera**: Galería de imágenes mostrando el ambiente del spa
4. **Experiencias**: Carrusel de testimonios de clientes
5. **Footer**: Información de contacto, redes sociales y enlaces legales

## 🌐 SEO y Performance

- **Meta Tags**: Título, descripción, Open Graph, Twitter Cards
- **Estructura HTML**: Uso correcto de headings y landmarks
- **Imágenes**: Optimizadas con alt texts descriptivos
- **Velocidad**: Build optimizado con Vite, tree-shaking automático

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -m 'Agrega nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 📞 Contacto

**Pausa Spa**
- Dirección: Calle del Bienestar 8, 28001 Madrid
- Teléfono: (91) 123 45 67
- Email: hola@pausaspa.com
- Instagram: [@pausaspa](https://instagram.com/pausaspa)

---

Desarrollado con ❤️ para crear experiencias de bienestar inolvidables.
