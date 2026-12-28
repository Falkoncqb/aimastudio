# Aima Studio - Funnel del curso de fabricaci�n de letreros

Frontend desarrollado con React y Vite. No hay backend ni conexi�n a MySQL en esta etapa.

## Iniciar

```powershell
npm install
npm run dev
```

Abrir `http://127.0.0.1:5173/`. Si las dependencias ya est�n instaladas, basta con `npm run dev`.

## Compilar

```powershell
npm run build
npm run preview
```

## Archivos

- `src/main.jsx`: estructura, reproducci�n de video y formulario reactivo.
- `src/styles.css`: estilos responsive, fondo #262626 y acentos amarillos.
- `public/media/`: logo suministrado, imagen ilustrativa generada, portada del video y MP4 compatible con navegador (H.264 + AAC, 360 � 640, audio original).
- Los archivos originales permanecen sin modificaci�n en la carpeta de trabajo local y no se incluyen en el repositorio.

## Pr�xima fase

El formulario valida los datos y presenta una confirmaci�n de demostraci�n. No realiza peticiones, no guarda datos en el navegador, no da acceso real al curso y no conecta directamente con la base de datos. Para producci�n se deber� implementar una API segura que valide los datos nuevamente, almacene los registros en MySQL y controle el acceso al curso. El video de prueba se puede volver a codificar a un bitrate menor y mayor resoluci�n antes de publicar.
