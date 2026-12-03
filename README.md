# Museo del Desierto

Exposición fotográfica digital de ATOQ construida con Next.js, React, TypeScript, TailwindCSS y Framer Motion.

## Instalación

```bash
npm install
```

## Desarrollo local

```bash
npm run dev
```

Abre `http://localhost:3000`.

## Build

```bash
npm run build
```

## Dónde poner las fotos

Guarda las fotografías del museo directamente en `public/photos/`. La categoría se define en el catálogo.

## Cómo agregar una foto o editar su leyenda

Busca la foto por su nombre de archivo en `src/data/gallery.ts` o agrega una entrada al grupo de su categoría.

```ts
{
  file: "mi-foto.jpg",
  title: "Mi foto",
  location: "Cerro Mulato",
  photographer: "Nombre de la persona",
  caption: "Una breve leyenda para esta fotografía."
}
```

La ficha muestra `photographer` y `caption` al abrir la foto. El crédito predeterminado es `ATOQ` y la leyenda es opcional. Si retiras una foto del museo, quita también su entrada del catálogo.

Usa `desertPhotos`, `humanPhotos` o `communityPhotos` según la categoría. En `lifePhotos`, indica `category: "fauna"` o `category: "flora"`.

## Despliegue en GitHub Pages

1. Comprueba con `git ls-files -- public/photos/camera_backup` que la copia del teléfono esté fuera del repositorio. El archivo `.gitignore` la excluye de las nuevas incorporaciones.
2. Sube el proyecto a GitHub. Para usar GitHub Pages con GitHub Free, el repositorio debe ser público.
3. En **Settings → Pages → Build and deployment → Source**, elige **GitHub Actions**.
4. En **Actions → Deploy museum to GitHub Pages**, ejecuta el flujo en la rama predeterminada. Los próximos cambios enviados a esa rama se publicarán automáticamente.

GitHub muestra la URL en **Settings → Pages**. El flujo genera el sitio estático en `out/` y usa la ruta que GitHub asigna al repositorio.

## Despliegue en Vercel

1. Sube el proyecto a un repositorio Git.
2. En Vercel, importa el repositorio.
3. Usa la configuración automática de Next.js.
4. Comando de build: `npm run build`.
5. Directorio de salida: dejar vacío.

## Estructura principal

```text
src/app/                 Rutas del sitio
src/components/          Componentes reutilizables
src/data/gallery.ts      Datos de fotografías y categorías
public/photos/           Archivos de las fotografías del museo
public/placeholders/     Imágenes temporales
```
