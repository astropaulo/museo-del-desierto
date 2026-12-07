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

Guarda las fotografías del museo directamente en `public/photos/`. Los nombres con `no_` quedan fuera de la exposición y los archivos que comienzan por `file` se reservan para los logotipos. Para cambiar el orden, reordena los nombres en `src/data/photo-order.json`. Las fotos de la carpeta ausentes de la lista aparecen al final. Para retirar una foto de la exposición, añade el prefijo `no_` a su nombre o retira el archivo de la carpeta.

## Cómo agregar una foto o editar su leyenda

Para indicar una categoría, una leyenda o un título, busca el nombre del archivo en `src/data/gallery.ts` o agrega una entrada al grupo correspondiente.

```ts
{
  file: "mi-foto.jpg",
  title: "Mi foto",
  location: "Cerro Mulato",
  photographer: "Nombre de la persona",
  caption: "Una breve leyenda para esta fotografía."
}
```

La ficha muestra `photographer` y `caption` al abrir la foto. Si falta `photographer`, el sitio usa el crédito al final del nombre, como `Beliss` para `DSCN3046 - Beliss Jarón.jpeg`, o `ATOQ` si no hay un nombre. Al retirar un archivo de `public/photos/`, su foto sale de la exposición en la siguiente compilación.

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
