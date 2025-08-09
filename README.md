# Viaje a México — Mini Web App (PWA)

App responsive pensada para iPhone (funciona también en Android y escritorio) con agenda, tips y direcciones. Lista para desplegar en GitHub Pages.

## Estructura
```
/
├─ index.html
├─ manifest.webmanifest
├─ sw.js
├─ assets/
│  └─ icons/
│     ├─ icon-192.png
│     ├─ icon-512.png
│     └─ apple-touch-icon.png
├─ 404.html
├─ .nojekyll
└─ README.md
```

## Deploy en GitHub Pages
1. Sube todo el contenido de este paquete al **root** del repo.
2. En **Settings → Pages**:
   - **Build and deployment**: *Deploy from a branch*  
   - **Branch**: `main` y carpeta `/` (root)
3. Espera ~1 minuto y listo.

## Personalización rápida
- Cambia el contenido de `agendaData`, `recomendacionesData` y `direccionesData` dentro de `index.html`.
- Sustituye los iconos en `assets/icons/` por los de tu marca (mismos tamaños: 192×192, 512×512 y 180×180).

## PWA
- `manifest.webmanifest` y `sw.js` ya vienen listos. En iOS puedes usar **Añadir a pantalla de inicio**.
- El service worker cachea lo esencial y mantiene una estrategia sencilla (cache-first para mismo origen, network-first para CDNs).
