# EPIC: The Musical — Las 40 Animaciones

Aplicación web estática hecha con React, TypeScript y Vite para ver las **40 animaciones** de *EPIC: The Musical* organizadas por **Acto I**, **Acto II** y las **9 Sagas**.

## Características
- **Catálogo local sin API externa:** los datos de las 40 escenas están incluidos en `src/data/epicData.ts` y la fachada previa evita cargar scripts de YouTube hasta pulsar reproducir.
- **Reproductor persistente:** utiliza la YouTube IFrame API (`youtube-nocookie.com`) para cambiar de canción sin recrear el iframe.
- **Estética dinámica por saga:** cada una de las 9 sagas (*Troy, Cyclops, Ocean, Circe, Underworld, Thunder, Wisdom, Vengeance, Ithaca*) adapta la paleta de iluminación e incluye su emblema SVG propio.
- **Seguimiento de progreso:** guarda en `localStorage` la última escena vista, las marcadas como vistas y la preferencia de auto-siguiente, además de sincronizar `?cancion=N` en la URL.
- **Navegación rápida:** filtros por acto y saga, buscador instantáneo, **Modo cine** y atajos de teclado (`P` anterior, `N` siguiente, `C` cine).

## Estructura del proyecto

```text
├── public/
│   ├── _headers          # Cabeceras de caché y seguridad
│   ├── _redirects        # Redirección SPA para rutas y parámetros
│   └── favicon.svg       # Emblema de la aplicación
├── src/
│   ├── components/
│   │   ├── OdysseyProgress.tsx   # Ruta interactiva de las 9 sagas (Acto I y II)
│   │   ├── PlaylistSidebar.tsx   # Libreto lateral con búsqueda y filtros
│   │   ├── SagaEmblem.tsx        # Emblemas SVG originales por saga y cresta
│   │   └── YouTubePlayer.tsx     # Escenario proscenio y YouTube IFrame API
│   ├── data/
│   │   └── epicData.ts           # Definición de las 9 sagas y 40 animaciones
│   ├── styles/
│   │   └── theme.css             # Sistema visual, tipografía y diseño responsive
│   ├── App.tsx                   # Estado global, cabecera, folio de escena y atajos
│   └── main.tsx                  # Punto de entrada de React
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Cómo ejecutarlo localmente

Requisitos: **Node.js** y **npm**.

> En Windows, si PowerShell bloquea `npm.ps1`, usa `npm.cmd`.

1. Instala las dependencias:
   ```powershell
   npm.cmd install
   ```
2. Inicia el servidor de desarrollo:
   ```powershell
   npm.cmd run dev
   ```
3. Para compilar y previsualizar la versión de producción:
   ```powershell
   npm.cmd run build
   npm.cmd run preview
   ```
