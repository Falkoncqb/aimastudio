# Aima Studio — Funnel del curso de fabricación de letreros

Frontend desarrollado con React y Vite. No hay backend ni conexión a MySQL en esta etapa.

## Iniciar

```powershell
npm install
npm run dev
```

Abrir `http://127.0.0.1:5173/`. Si las dependencias ya están instaladas, basta con `npm run dev`.

## Compilar

```powershell
npm run build
npm run preview
```

## Archivos

- `src/main.jsx`: estructura, reproducción de video y formulario reactivo.
- `src/styles.css`: estilos responsive, fondo #262626 y acentos amarillos.
- `public/media/`: logo suministrado, imagen ilustrativa generada, portada del video y MP4 compatible con navegador (H.264 + AAC, 360 × 640, audio original).
- `media-source/`: bloques binarios del video de presentación. `npm run dev` y `npm run build` reconstruyen el MP4 automáticamente y verifican su integridad mediante SHA-256, sin pérdida de audio ni calidad.
- Los archivos originales permanecen sin modificación en la carpeta de trabajo local y no se incluyen en el repositorio.

## Próxima fase

El formulario valida los datos y presenta una confirmación de demostración. No realiza peticiones, no guarda datos en el navegador, no da acceso real al curso y no conecta directamente con la base de datos. Para producción se deberá implementar una API segura que valide los datos nuevamente, almacene los registros en MySQL y controle el acceso al curso. El video de prueba se puede volver a codificar a un bitrate menor y mayor resolución antes de publicar.



## GitHub Pages

En Settings → Pages → Build and deployment, seleccionar `GitHub Actions` como Source. El workflow `.github/workflows/deploy.yml` compila React, reconstruye el video y publica `dist/` de manera automática tras cada push a main. En caso de activar Pages después del primer push, ejecutar el workflow manualmente desde Actions. La URL prevista es https://falkoncqb.github.io/aimastudio/.

**Importante:** este proyecto usa React y Vite: mantener activo únicamente el workflow de publicación `deploy.yml`. El workflow de Jekyll queda archivado en `.github/legacy-workflows/` para evitar despliegues simultáneos que sobrescriban el sitio.
