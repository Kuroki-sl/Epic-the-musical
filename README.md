# EPIC: The Musical — Las 40 Animaciones

Aplicación web estática, rápida y optimizada para disfrutar las **40 animaciones** de *EPIC: The Musical* desde tu lista de reproducción de YouTube (`EpicSubEsp`), organizada por **Acto I y Acto II** y las **9 Sagas**.

## Características
- **Carga instantánea:** Datos pre-extraídos localmente (0 ms de consulta a API) y fachada ligera antes de reproducir (no descarga scripts de YouTube hasta que pulsas *Play*).
- **Un solo reproductor persistente:** Usa la YouTube IFrame API (`youtube-nocookie.com`) para cambiar entre las 40 animaciones sin recargar el iframe.
- **Estética dinámica por Saga:** Cada una de las 9 sagas (*Troy, Cyclops, Ocean, Circe, Underworld, Thunder, Wisdom, Vengeance, Ithaca*) adapta suavemente los acentos y el brillo ambiental.
- **Progreso guardado:** Recuerda la última canción y marca las animaciones vistas en `localStorage`, además de sincronizar `?cancion=N` en la URL.
- **Auto-siguiente con cuenta regresiva**, **Modo Cine (`C`)**, atajos de teclado (`P` anterior, `N` siguiente, `C` cine), filtros por acto/saga y buscador instantáneo.

## Desarrollo local (Windows)
> Si PowerShell bloquea `npm.ps1`, usa `npm.cmd`.

```powershell
npm.cmd install
npm.cmd run dev
```

Compilar para producción:

```powershell
npm.cmd run build
```

La versión lista para publicar se genera en la carpeta `dist/`.

## Publicar gratis en Cloudflare Pages

### Opción A: Conectar con GitHub (recomendada)
1. Sube este proyecto a un repositorio de GitHub.
2. Entra a [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Selecciona tu repositorio y usa esta configuración:
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Haz clic en **Save and Deploy**. Cada vez que subas un cambio a GitHub, la página se actualizará sola.

### Opción B: Subida directa sin GitHub
1. Ejecuta `npm.cmd run build`.
2. En **Cloudflare Dashboard** → **Workers & Pages** → **Create** → **Pages** → **Upload assets**.
3. Sube el contenido de la carpeta `dist/` y pulsa **Deploy site**.

O desde terminal con Wrangler:
```powershell
npx.cmd wrangler pages deploy dist
```
