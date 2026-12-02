# Altamedic — Plataforma Web B2B de Amoblamientos Hospitalarios

Rediseño web moderno para **Altamedic** (`altamedic.com.ar`), empresa familiar argentina con más de 30 años de trayectoria dedicada a la fabricación y comercialización de amoblamiento hospitalario y equipamiento médico desde su planta industrial en **25 de Mayo 367, Capitán Bermúdez, Santa Fe, Argentina**, con envíos a todo el país.

Repositorio: **`Viktor033/altaMedic`**

---

## Enfoque del Producto e Identidad Visual

Altamedic es una **fábrica B2B de amoblamientos hospitalarios** (no una clínica de atención al paciente). La plataforma está orientada a equipos de compras, direcciones médicas, hospitales públicos y privados, sanatorios, consultorios, centros de kinesiología y licitaciones.

- **Identidad visual y alto contraste**: derivada del logotipo oficial (`altamedic — fábrica de amoblamientos hospitalarios`), combina:
  - **Azul cobalto profundo** (`#0047AB`) para autoridad industrial, CTAs principales y bloques estructurales.
  - **Verde esmeralda médico** (`#008C72`) para calidad sanitaria, certificaciones y wordmark `alta`.
  - **Cian técnico** (`#00A8E8`) para acentos, cotas y cintas divisorias planas (`SectionDivider`).
  - **Superficies blancas limpias** (`#FFFFFF` / `#F8FAFC`) y **tipografía `slate-900`** (`#0F172A`) con contraste WCAG AA+.
- **Isotipo vectorial**: implementado en `src/components/layout/BrandLogo.tsx` (letra *"a"* envolvente, cruz médica central y 5 esferas ascendentes) con escalado responsivo en Header y Footer.

---

## Stack Tecnológico

- **Framework**: Next.js 15 (App Router, React Server Components / SSR)
- **UI**: React 19, Tailwind CSS 3.4, `lucide-react`, `clsx`, `tailwind-merge`
- **Tipografía**: `Plus Jakarta Sans` y `Inter` vía `next/font/google`
- **Lenguaje**: TypeScript 5.7 en modo estricto (`strict: true`, `noUncheckedIndexedAccess: true`)
- **Entorno**: Node.js `>= 20.9.0`

---

## Rutas y Funcionalidades Implementadas

| Ruta | Descripción |
| :--- | :--- |
| `/` y `/inicio` | Página principal B2B con renderizado SSR inmediato, Hero a ancho completo, vista destacada del catálogo, segmentos institucionales, servicios, respaldo ANMAT y cotización directa. |
| `/productos` | Catálogo filtrable de **14 categorías**, buscador por modelo/código, deep-links (`?categoria=`, `?producto=`), panel deslizable de **Ficha Técnica** (`ProductSpecDrawer`) con tabla responsiva y botón **Cotizar**. |
| `/empresa` | Historia familiar (+30 años, de taller local de sillas a abastecimiento nacional y vínculos multigeneracionales), Misión, Visión, Valores (*Honestidad, Confianza, Responsabilidad*), Pilares (*Calidad, Confianza, Innovación*) y Certificaciones. *(Incluye redirección permanente desde `/nosotros`)*. |
| `/servicios` | Detalle de los 4 servicios principales: **Atención Personalizada**, **Diseños Personalizados**, **Envíos a Todo el País** y **Asistencia Técnica** (reparación integral de amoblamiento hospitalario). |
| `/preguntas-frecuentes` | Centro de consultas con buscador, filtros por categoría, acordeón accesible y datos estructurados `FAQPage`. |
| `/contacto` | Formulario de cotización B2B pre-cargable por URL (`?sector=&categoria=&cantidad=&producto=&tipo=`), canales directos (`+54 341 3200336`, `+54 341 4913682`, `altamedic@netcoop.com.ar`), redes sociales (Facebook e Instagram) y mapa embebido de Capitán Bermúdez. |
| `POST /api/consultas` | Endpoint de recepción y validación de cotizaciones B2B con generación de referencia (`ALT-YYYY-XXXX`). |

---

## Catálogo de 14 Categorías

Todas las categorías están tipadas en `src/types/catalog.ts` y centralizadas en `src/data/catalog.ts` (accesibles desde el mega-menú de **Productos**, `/productos` y el formulario de cotización):

1. **Camas Manuales**
2. **Camas y Mesas Eléctricas**
3. **Camillas de Transporte**
4. **Camillas Consultorios**
5. **Parto**
6. **Cunas**
7. **Carros**
8. **Porta Sueros**
9. **Porta Tubos**
10. **Biombos**
11. **Mesas de Comer y Mesas de Luz**
12. **Taburetes y Escaleras**
13. **Pedicuría**
14. **Especial Kinesiología**

Cada equipo incluye características constructivas, notas/accesorios opcionales y especificaciones técnicas dinámicas (dimensiones, peso aproximado, carga dinámica, altura mínima/máxima o fija y ruedas/apoyos).

---

## Carrusel Técnico del Hero e Imágenes en `public/`

La tarjeta técnica del Hero (`src/components/sections/HeroShowcaseCarousel.tsx`) presenta un carrusel accesible de productos destacados (`AM-CE10`, `AM-CT10`, `AM-CA10`, `AM-KI10`):

- **Reproducción y accesibilidad**: intervalo automático de **4,5 s**, pausa automática al pasar el cursor (`hover`) o enfocar con teclado, botón manual de pausa/reanudar, respeto de `prefers-reduced-motion: reduce`, navegación con flechas `ArrowLeft`/`ArrowRight`, controles Anterior/Siguiente y puntos indicadores.
- **Sincronización completa**: cada diapositiva actualiza en tiempo real el código y título en la cabecera, los badges técnicos (**Dimensiones**, **Carga**, **Altura**), el acceso a **Ficha** y la lista inferior interactiva **"Otras líneas de fabricación propia"**.
- **Detección automática de imágenes en `public/`**: el módulo de servidor `src/lib/media/resolve-hero-images.ts` busca archivos `.webp`, `.avif`, `.png`, `.jpg` o `.jpeg` dentro de `public/` asociándolos por código (`am-ce10`, `am-ct10`, `am-ca10`, `am-ki10`) o palabras clave del producto (`cama`, `transporte`, `carro`, `kinesiologia`). Si una imagen aún no existe o falla al cargar, se muestra automáticamente el esquema técnico SVG correspondiente (`HeroBlueprintIllustration.tsx`) sin salto de layout (`aspect-[16/10]`).

---

## Arquitectura de Formularios, Datos y Seguridad

- **Sin lógica duplicada**: el formulario de la portada y el de `/contacto` comparten el mismo hook (`src/hooks/useInquiryForm.ts`), el mismo componente (`src/components/forms/InquiryForm.tsx`) y la misma validación cliente/servidor (`src/lib/validation/inquiry.ts`).
- **Estados explícitos de UI**: `idle`, `loading`, `success` (con número de referencia, botón de copia y seguimiento seguro por WhatsApp) y `error` (errores de campo con foco automático o error de red/límite con reintento).
- **Pre-llenado desde el catálogo**: el botón **Cotizar** en la portada emite un evento tipado (`src/lib/events/quote-prefill.ts`) que pre-selecciona la categoría y completa el detalle del producto en `#contacto`.
- **Privacidad y hardening**:
  - Sin datos personales (PII) en URLs salientes ni en logs del servidor.
  - `src/lib/security/inquiry-guard.ts` y `src/lib/security/rate-limit.ts` validan mismo origen, `Content-Type: application/json`, tope de 16 KB, campo *honeypot*, `Cache-Control: no-store` y rate-limit por ventana deslizante usando claves SHA-256 (priorizando `x-nf-client-connection-ip` en Netlify).
  - Cabeceras HTTP de seguridad (CSP, HSTS en producción, `X-Frame-Options: DENY`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) en `next.config.ts`.
  - SEO técnico con `src/lib/seo.ts`, `opengraph-image.tsx`, `icon.tsx`, `robots.ts` y `sitemap.ts`.

---

## Estructura del Proyecto

```text
├── netlify.toml
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── .env.example
└── src/
    ├── app/
    │   ├── api/consultas/route.ts
    │   ├── contacto/page.tsx
    │   ├── empresa/page.tsx
    │   ├── inicio/page.tsx
    │   ├── nosotros/page.tsx          # Redirección permanente a /empresa
    │   ├── preguntas-frecuentes/page.tsx
    │   ├── productos/page.tsx
    │   ├── servicios/page.tsx
    │   ├── icon.tsx / opengraph-image.tsx / robots.ts / sitemap.ts
    │   ├── globals.css / layout.tsx / not-found.tsx / page.tsx
    ├── components/
    │   ├── forms/                     # InquiryForm reutilizable
    │   ├── layout/                    # BrandLogo, SiteHeader (mega-menú), SiteFooter
    │   ├── sections/                  # HeroSection, HeroShowcaseCarousel, ProductCatalogSection, ProductSpecDrawer, etc.
    │   └── ui/                        # Button, Badge, Card, Container, PageHeader, SectionDivider, SectionHeading, SkipLink
    ├── data/                          # catalog.ts (14 categorías), landing-content.ts, pages-content.ts
    ├── hooks/                         # useInquiryForm.ts
    ├── lib/
    │   ├── events/                    # quote-prefill.ts
    │   ├── media/                     # resolve-hero-images.ts
    │   ├── security/                  # inquiry-guard.ts, rate-limit.ts
    │   ├── validation/                # inquiry.ts
    │   ├── cn.ts
    │   └── seo.ts
    └── types/                         # catalog.ts, landing.ts, pages.ts
```

---

## Desarrollo Local

### Requisitos

- Node.js `>= 20.9.0`
- npm `>= 10`

### Instalación y comandos

```bash
# 1. Instalar dependencias
npm install

# 2. Servidor de desarrollo (http://localhost:3000)
npm run dev

# 3. Verificación de tipos TypeScript
npm run typecheck

# 4. Linter ESLint / Next.js
npm run lint

# 5. Compilación de producción y vista previa local
npm run build
npm run start
```

---

## Despliegue en Netlify

El proyecto está configurado para desplegarse directamente desde GitHub (`Viktor033/altaMedic`, rama `main`) mediante `netlify.toml`:

- **Build command**: `npm run build`
- **Publish directory**: `.next`
- **Node version**: `20`
- **Plugin oficial**: `@netlify/plugin-nextjs` (habilita SSR, App Router, `POST /api/consultas` y Netlify Image CDN)

### Variables de entorno

No requiere secretos obligatorios para el despliegue inicial (Netlify inyecta `URL` automáticamente). Al conectar el dominio productivo `altamedic.com.ar`, configurá en **Site configuration → Environment variables**:

```bash
NEXT_PUBLIC_SITE_URL=https://altamedic.com.ar
```

Ver plantilla de referencia en `.env.example`.
