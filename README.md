# AEC Catalog Platform — Plataforma de Catálogo Digital para Recursos AEC

## 📋 Descripción

Plataforma web con renderizado del lado del servidor (SSR) para la distribución y venta de packs digitales de recursos para **Arquitectura, Ingeniería y Construcción**. Cada producto se administra dinámicamente desde una base de datos: al registrar una fila en Supabase se genera automáticamente la página completa del pack con todas sus secciones, sin tocar una línea de código.

> 🌐 **En producción:** [ingenieriaextremamedia.com](https://www.ingenieriaextremamedia.com/)

### Problema
La marca manejaba un catálogo extenso de packs digitales (bloques, familias BIM, texturas, cursos) con demasiada información por producto para presentarla de forma clara. No contaba con una presencia web profesional ni con un sistema escalable para publicar nuevos productos sin depender de un desarrollador para cada actualización.

### Solución
Diseñé y desarrollé una plataforma web completa orientada a la conversión, donde cada elemento está pensado para guiar al cliente hasta el WhatsApp del arquitecto:

1. **Home page como funnel de conversión** — Página de inicio diseñada para que el visitante conozca el proceso de compra, explore los productos destacados, vea capturas de pagos reales como prueba social y termine en un CTA directo.
2. **Landing page individual por producto** — Cada pack y bundle tiene su propia página de venta con secciones persuasivas (hero, dashboard de contenido, mockup de entrega, beneficios, FAQ y CTA final), todas diseñadas para cerrar la conversión.
3. **Sistema 100% dinámico desde base de datos** — Al registrar una fila en Supabase se genera automáticamente la página completa del producto con todas sus secciones. La marca solo administra datos, nunca toca código.
4. **Google Drive como backbone de media** — Las imágenes de previsualización, videos demostrativos y catálogos PDF de cada producto se almacenan en Drive y se sirven directamente en la plataforma mediante transformación de URLs.
5. **Imágenes de previsualización personalizadas** — Cada pack tiene una portada diseñada a medida para estandarizar la identidad visual de la marca en todo el catálogo.
6. **Catálogo con filtros por categoría** — Filtrado client-side instantáneo sin llamadas adicionales a la API, con animaciones de transición.
7. **Bundles inteligentes** — Relación many-to-many entre packs y bundles con cálculo automático de ahorro.
8. **Mobile-first completo** — Grids adaptativos, navegación móvil dedicada, sliders touch con pagination dots.
9. **CTA a WhatsApp** — Mensajes pre-construidos con nombre y precio del producto para conversión directa a atención personalizada.

## 🎥 Demostración del Sistema

[![Demostración de AEC Catalog Platform](Preview.jpg)](https://www.ingenieriaextremamedia.com/)

*Haz clic en la imagen para visitar el sitio en producción y ver la plataforma funcionando en vivo.*

## 🛠️ Stack Tecnológico

| Tecnología | Versión | Uso |
|:---|:---|:---|
| Astro | 6.1 | Framework SSR (Server-Side Rendering) |
| Supabase | — | Base de datos PostgreSQL + API REST + funciones RPC |
| Vercel | — | Deploy serverless + Web Analytics |
| TypeScript | — | Tipado en componentes Astro |
| Google Drive | — | Almacenamiento de imágenes, videos y catálogos de producto |
| WhatsApp Business | — | Canal de conversión directa |
| Google Fonts | — | Tipografía premium (Bebas Neue, DM Sans, Space Mono) |

## 🏗️ Arquitectura

El proyecto utiliza Astro con SSR habilitado y el adapter de Vercel. Los componentes están organizados por dominio funcional, y cada página dinámica consulta Supabase en tiempo de request para renderizar HTML con datos frescos:

```
src/
├── components/
│   ├── home/           # Secciones del landing (Hero, Marquee, Process, Catalog, Bundles, Testimonials, CTA)
│   ├── layout/         # Navbar, Footer, MobileNav
│   ├── packs/          # Secciones del detalle de pack (Hero, Dashboard, DriveMockup, Benefits, FAQ, CTA)
│   ├── catalog/        # Catálogo y filtros (CatalogHero, CategoryFilters, BundlesGrid)
│   ├── bundles/        # Secciones del detalle de bundle (Hero, Inventory, FinalOffer, FAQ)
│   └── shared/         # Componentes reutilizables (ProductCard)
├── layouts/            # Layout base con fonts, meta tags y SEO
├── lib/                # Cliente Supabase con validación de env vars
├── pages/
│   ├── index.astro           # Landing page (funnel de conversión)
│   ├── megapacks.astro       # Catálogo completo con filtros por categoría
│   ├── bundles.astro         # Catálogo de colecciones/bundles
│   ├── megapack/[slug].astro # Página dinámica de pack individual (SSR)
│   └── bundle/[slug].astro   # Página dinámica de bundle (SSR)
└── styles/             # Design system con tokens CSS (colores, tipografía, animaciones)
```

### Flujo de Datos (SSR + Supabase)

```mermaid
flowchart LR
    A[Usuario visita /megapack/revit-1] --> B[Vercel Edge]
    B --> C[Astro SSR]
    C --> D["Supabase API\n(select * from packs\nwhere slug = 'revit-1')"]
    D --> E[(PostgreSQL)]
    E --> D
    D --> C
    C --> F[HTML renderizado\ncon datos del pack]
    F --> A
```

### Modelo de Datos

```mermaid
erDiagram
    categories ||--o{ packs : "has many"
    categories ||--o{ bundles : "has many"
    packs ||--o{ bundle_packs : "belongs to"
    bundles ||--o{ bundle_packs : "contains"

    categories {
        uuid id PK
        text name
        text slug
        text accent_color
    }

    packs {
        uuid id PK
        text name
        text slug
        int price
        int old_price
        text image_url
        text badge
        text hero_subtitle
        float rating
        int votes
        jsonb faq
        jsonb content_cards
        uuid category_id FK
    }

    bundles {
        uuid id PK
        text name
        text slug
        int price_total
        int price_discount
        int saving_percentage
        text hero_subtitle
        jsonb faq
        uuid category_id FK
    }

    bundle_packs {
        uuid id PK
        uuid pack_id FK
        uuid bundle_id FK
    }
```

## 🔐 Seguridad

- Variables de entorno para todas las credenciales (nunca hardcodeadas en el código fuente)
- Row Level Security (RLS) habilitada en Supabase para control de acceso a nivel de fila
- Anon key de solo lectura — el cliente solo tiene permisos de lectura pública
- Validación SSR — las credenciales se validan al iniciar el servidor; fallo rápido si faltan
- Archivo `.env.example` como referencia de configuración (sin valores reales)

## ⚡ Instalación Local

```bash
# 1. Clonar el repositorio
git clone https://github.com/YeisonBocanegra/aec-catalog-platform.git
cd aec-catalog-platform

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cp .env.example .env
# Editar .env con las credenciales de Supabase (Settings > API en el dashboard)

# 4. Iniciar servidor de desarrollo
npm run dev
# El servidor se levanta en http://localhost:4321
```

> **Nota:** Este proyecto está desplegado en producción con deploy automático en **Vercel** conectado vía Git. El adapter `@astrojs/vercel` habilita SSR con serverless functions.

## 💼 Estado del Proyecto

**Plataforma Operativa en Producción** — Este no es un proyecto de práctica; es una herramienta comercial activa que genera ventas reales a través de WhatsApp Business. Fue diseñada, desarrollada y desplegada desde cero para un negocio de distribución de recursos AEC, resolviendo la necesidad de tener un catálogo digital profesional que se administra completamente desde base de datos sin intervención de código.

## 👤 Autor

**Yeison Bocanegra** — Ingeniero de Sistemas
- GitHub: [@YeisonBocanegra](https://github.com/YeisonBocanegra)
