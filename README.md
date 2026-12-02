# Altamedic - Plataforma Web Institucional & Catálogo B2B Hospitalario

![Versión](https://img.shields.io/badge/version-1.0.0-0047AB?style=flat-square)
![Stack](https://img.shields.io/badge/stack-Next.js%2015%20%7C%20React%2019%20%7C%20TypeScript%20%7C%20Tailwind%20CSS-008C72?style=flat-square)
![Dominio](https://img.shields.io/badge/Amoblamientos%20Hospitalarios-B2B-00A8E8?style=flat-square)
![Estado](https://img.shields.io/badge/status-active-16A34A?style=flat-square)

**Altamedic** (`altamedic.com.ar`) es una empresa familiar argentina con más de 30 años de trayectoria —evolucionada desde un taller local de sillas hasta abastecer al sistema de salud en las 24 jurisdicciones desde su planta en **25 de Mayo 367, Capitán Bermúdez, Santa Fe**. Este proyecto (`Viktor033/altaMedic`) moderniza su presencia digital en una plataforma institucional y catálogo B2B de alto contraste, diseñada para hospitales, sanatorios, clínicas, consultorios, centros de kinesiología y compras por licitación.

---

## 🚀 Características Principales

- **Identidad visual industrial de alto contraste:** Paleta fiel al logotipo oficial de Altamedic —azul cobalto profundo (`#0047AB`), verde esmeralda médico (`#008C72`), acentos cian (`#00A8E8`), superficies blancas limpias y tipografía `slate-900`— con isotipo vectorial `BrandLogo` y cintas divisorias planas (`SectionDivider`).
- **Navegación B2B con mega-menú de 14 categorías:** Barra superior fija (`SiteHeader`) con accesos a **Inicio**, **Empresa**, **Productos** (mega-menú flotante en desktop y acordeón en móvil sin saltos de layout), **Servicios** y **Contacto**, junto a teléfonos, WhatsApp y correo institucional.
- **Hero a ancho completo con carrusel técnico sincronizado:** `HeroShowcaseCarousel` reproduce automáticamente cada 4,5 s las líneas insignia (`AM-CE10`, `AM-CT10`, `AM-CA10`, `AM-KI10`), pausa en hover/foco, respeta `prefers-reduced-motion`, resuelve imágenes reales desde `public/` con esquemas SVG técnicos de fallback y sincroniza código, badges de especificaciones (dimensiones, carga, altura), enlace **Ficha** y selección directa desde *"Otras líneas de fabricación propia"*.
- **Fichas técnicas detalladas sin recorte horizontal:** Panel deslizable accesible (`ProductSpecDrawer`) con tabla semántica responsiva (`<table>`) que muestra dimensiones, peso, carga dinámica, altura mínima/máxima, ruedas, características constructivas y variantes/accesorios opcionales.
- **Cotización B2B unificada sin lógica duplicada:** Un único hook (`useInquiryForm`) y componente (`InquiryForm`) abastecen tanto a la portada como a `/contacto`, con pre-llenado directo desde el catálogo (`quote-prefill`), parámetros de URL (`?sector=&categoria=&cantidad=&producto=&tipo=`), estados explícitos (`idle`, `loading`, `success`, `error`) y validación compartida cliente/servidor.
- **Páginas institucionales completas y accesibles:** Vistas SSR para `/empresa` (historia familiar, Misión, Visión, Valores, Pilares y Certificaciones ANMAT, con redirección permanente desde `/nosotros`), `/servicios` (*Atención Personalizada*, *Diseños Personalizados*, *Envíos a Todo el País* y *Asistencia Técnica*), `/preguntas-frecuentes` (con buscador, filtros y JSON-LD `FAQPage`) y `/contacto` (con mapa embebido de Capitán Bermúdez y redes sociales).
- **Seguridad, privacidad y SEO técnico:** Endpoint `POST /api/consultas` con rate-limiting por ventana deslizante usando claves SHA-256 (`x-nf-client-connection-ip`), validación de origen, tope de 16 KB, *honeypot* silencioso, `Cache-Control: no-store`, cero PII en URLs o logs, cabeceras CSP/HSTS y generación dinámica de `opengraph-image`, `icon`, `robots.txt` y `sitemap.xml`.

---

## 🏥 Catálogo de 14 Líneas de Fabricación

El catálogo está fuertemente tipado en `src/types/catalog.ts` y centralizado en `src/data/catalog.ts`, disponible en `/productos` con filtros por categoría, búsqueda por texto/código y acción **Cotizar**:

### Internación y Maternidad
- **Camas Manuales:** Camas hospitalarias articuladas con manivelas retráctiles y barandas de seguridad (`AM-CM10`).
- **Camas y Mesas Eléctricas:** Cama Eléctrica de Internación Style de 3 movimientos 24V (`AM-CE10`) y Mesa Eléctrica de Examen y Procedimientos (`AM-ME20`).
- **Parto:** Sillón de Parto anatómico con pierneras regulables y cubeta en acero inoxidable AISI 304 (`AM-PA10`).
- **Cunas:** Cuna de Segunda Infancia (`AM-CU10`) y Cuna Neonatal Rodante con cubeta acrílica (`AM-CU20`).
- **Mesas de Comer y Mesas de Luz:** Mesa de comer regulable con base en U y mesa de luz sanitaria con cajón y gabinete (`AM-MM10`).

### Consultorios y Especialidades
- **Camillas de Transporte:** Camilla de Transporte Altura Regulable con ruedas hospitalarias de 150 mm y soporte de O₂ (`AM-CT10`).
- **Camillas Consultorios:** Camilla clínica con respaldo regulable multiposición y tapizado sanitario lavable (`AM-CC10`).
- **Taburetes y Escaleras:** Taburete giratorio de 5 apoyos y escalera hospitalaria antideslizante de dos peldaños (`AM-TE10`).
- **Pedicuría:** Sillón anatómico de pedicuría con apoyapiernas independientes regulables (`AM-PE10`).
- **Especial Kinesiología:** Camilla reforzada antivibración con orificio facial y medidas personalizables (`AM-KI10`).

### Equipamiento Auxiliar y Soporte Clínico
- **Carros:** Carro de Curaciones en acero inoxidable AISI 304 (`AM-CA10`) y Carro de Paro y Emergencias con cierre centralizado (`AM-CA20`).
- **Porta Sueros:** Porta Suero Rodante de 5 apoyos antivuelco con columna telescópica inoxidable (`AM-PS10`).
- **Porta Tubos:** Porta Tubo de O₂ reforzado con cadena de retención y ruedas macizas de 200 mm (`AM-PT10`).
- **Biombos:** Biombo Tres Cuerpos plegable con ruedas giratorias y pantallas sanitarias desmontables (`AM-BI10`).

---

## ⚙️ Arquitectura y Stack Técnico

### Stack Detectado (`package.json`)
- **Framework & Runtime:** Next.js `15.2.4` (App Router / SSR) sobre React `19.0.0` y Node.js `>= 20.9.0`.
- **Tipado & Calidad:** TypeScript `5.7.3` (`strict: true`, `noUncheckedIndexedAccess: true`) y ESLint `8.57.1` con `eslint-config-next`.
- **Estilos & Iconografía:** Tailwind CSS `3.4.17`, `clsx`, `tailwind-merge`, `lucide-react` y fuentes `Plus Jakarta Sans` + `Inter` (`next/font/google`).

### Estructura de Carpetas

```text
├── netlify.toml                  # Configuración de build y runtime Next.js en Netlify
├── next.config.ts                # Cabeceras de seguridad (CSP/HSTS), imágenes AVIF/WebP y tree-shaking
├── tailwind.config.ts            # Paleta oficial Altamedic (#0047AB, #008C72, #00A8E8)
├── .env.example                  # Plantilla de variable NEXT_PUBLIC_SITE_URL
└── src/
    ├── app/                      # Rutas App Router (/, /inicio, /productos, /empresa, /servicios, /preguntas-frecuentes, /contacto, /api/consultas)
    ├── components/
    │   ├── forms/                # InquiryForm reutilizable
    │   ├── layout/               # BrandLogo, SiteHeader (mega-menú), SiteFooter
    │   ├── sections/             # HeroSection, HeroShowcaseCarousel, ProductCatalogSection, ProductSpecDrawer, etc.
    │   └── ui/                   # Primitivos de alto contraste (Button, Badge, Card, PageHeader, SectionDivider, etc.)
    ├── data/                     # catalog.ts (14 categorías), landing-content.ts, pages-content.ts
    ├── hooks/                    # useInquiryForm.ts
    ├── lib/                      # validation/, security/, media/resolve-hero-images.ts, events/, seo.ts
    └── types/                    # catalog.ts, landing.ts, pages.ts
```

---

## 💻 Instalación y Uso Local

- **Requisitos previos:** Node.js `>= 20.9.0` y npm `>= 10`.
- **Imágenes reales en `public/`:** Colocá fotos de productos (`.webp`, `.avif`, `.png`, `.jpg`) en `public/` o `public/images/` usando el código o palabra clave del producto (`am-ce10`, `am-ct10`, `am-ca10`, `am-ki10`); el servidor las detecta automáticamente y utiliza esquemas SVG técnicos si alguna falta.

```bash
# 1. Clonar el repositorio e instalar dependencias
git clone https://github.com/Viktor033/altaMedic.git
cd altaMedic
npm install

# 2. Iniciar servidor de desarrollo (http://localhost:3000)
npm run dev

# 3. Verificar tipos estrictos de TypeScript
npm run typecheck

# 4. Ejecutar reglas de ESLint / Next.js
npm run lint

# 5. Compilar para producción y previsualizar
npm run build
npm run start
```

---

## 🌐 Despliegue

El repositorio está preparado para despliegue continuo en **Netlify** desde la rama `main` mediante `netlify.toml`:

- **Build command:** `npm run build`
- **Publish directory:** `.next`
- **Runtime oficial:** `@netlify/plugin-nextjs` sobre **Node 20** (habilita SSR, App Router, `POST /api/consultas`, redirección `/nosotros → /empresa` y Netlify Image CDN).
- **Variable de entorno (al conectar dominio propio):** Configurá `NEXT_PUBLIC_SITE_URL=https://altamedic.com.ar` en **Site configuration → Environment variables** (en deploys iniciales y previews utiliza automáticamente la variable `URL` de Netlify).
- **Contacto de fábrica:** 25 de Mayo 367, Capitán Bermúdez, Santa Fe · Teléfonos `+54 341 3200336` / `+54 341 4913682` · `altamedic@netcoop.com.ar`.
