# Landing Page Jonathan Toro

Una landing page data-driven construida con Next.js 14, App Router, Tailwind CSS y TypeScript.

## 🚀 Características

- **Data-driven**: Todo el contenido vive en archivos de configuración
- **TypeScript estricto**: Tipos completos para máxima seguridad
- **Responsive**: Optimizado para 375px, 768px, 1024px y 1280px
- **Accesibilidad**: Cumple con estándares WCAG
- **Componentes reutilizables**: UI system completo
- **Modos de copy**: Cambia entre emocional y corporativo con un solo cambio

## 🏗️ Arquitectura

```
content/
├── types.ts              # Definiciones de tipos TypeScript
├── inputs.jonathanToro.ts # Datos específicos del proyecto
├── copyModes.ts          # Modos emocional/corporativo/directo
├── presetHooks.ts        # Lógica automática de secciones
├── validators.ts         # Validación de inputs
├── factory.ts           # Constructor de secciones
└── content.ts           # Punto de entrada principal

components/
├── ui/                   # Componentes base reutilizables
│   ├── Container.tsx
│   ├── Section.tsx
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── Badge.tsx
│   └── Accordion.tsx
└── sections/             # Componentes de secciones específicas
    ├── SectionRenderer.tsx
    ├── HeroSection.tsx
    ├── SocialProofSection.tsx
    └── ...

app/
├── layout.tsx           # Metadata SEO desde content
└── page.tsx             # Renderizado dinámico de secciones
```

## 🎯 Funcionalidades Automáticas

### Hooks Preset
- ✅ **Sin módulos** → Se elimina sección "modules"
- ✅ **Sin bonos** → Se elimina sección "bonuses"
- ✅ **1 plan** → Pricing en columna única
- ✅ **Sin objeciones** → Se elimina sección "accordion"
- ✅ **Con stats** → Se inserta sección "stats" automáticamente

### Modos de Copy
Cambia entre modos simplemente editando `copyMode` en `inputs.jonathanToro.ts`:

```typescript
copyMode: 'emocional' | 'corporativo' | 'directo'
```

## 🛠️ Instalación y Uso

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Ejecutar en desarrollo:**
   ```bash
   npm run dev
   ```

3. **Construir para producción:**
   ```bash
   npm run build
   npm start
   ```

## 🎨 Personalización

### Cambiar colores
Edita los tokens CSS en `globals.css`:

```css
:root {
  --color-primary: #1a365d;      /* Azul profesional */
  --color-secondary: #f7fafc;    /* Gris claro */
  --color-accent: #fed7d7;       /* Rojo para acentos */
  /* ... más tokens */
}
```

### Modificar contenido
Edita `content/inputs.jonathanToro.ts` para cambiar:
- Marca y tagline
- Oferta y copy
- Módulos, bonos, pricing
- Contactos y redes sociales

### Cambiar modo de copy
Solo cambia una línea en `inputs.jonathanToro.ts`:

```typescript
copyMode: 'corporativo', // Cambia a 'emocional' o 'directo'
```

## 📱 Responsive Design

La landing está optimizada para:
- **375px**: Móviles pequeños
- **768px**: Tablets
- **1024px**: Laptops
- **1280px**: Escritorios

## ♿ Accesibilidad

- ✅ Solo un H1 por página (en Hero)
- ✅ Botones con focus-visible
- ✅ Contrastes adecuados
- ✅ Accordion con aria-controls/aria-expanded
- ✅ Estructura semántica correcta
- ✅ Imágenes con alt descriptivos

## 🔧 Desarrollo

### Validación
- **Desarrollo**: Lanza errores si faltan campos requeridos
- **Producción**: Aplica fallbacks silenciosos

### TODOs pendientes
- Definir precio real en pricing
- Integrar URLs de checkout
- Configurar números de contacto reales
- Agregar Google Analytics/Search Console

## 📊 SEO

Metadata completa configurada automáticamente desde `inputs.seo`:
- Título y descripción
- Open Graph para redes sociales
- Twitter Cards
- Keywords y structured data

## 🎯 Próximos Pasos

1. **Integrar checkout real** (Stripe, PayPal, etc.)
2. **Analytics** (Google Analytics 4, Facebook Pixel)
3. **A/B Testing** para optimización de conversiones
4. **CMS** para edición sin código
5. **Internacionalización** (i18n)

---

**Desarrollado con ❤️ para Jonathan Toro**

