# NANDEEKO

Catálogo bilingüe de accesorios de escritorio. La página principal en inglés sirve al mercado estadounidense. [Español](es/index.html) conserva las mismas fichas, medidas, instrucciones y datos de contacto.

## Mantenimiento

Se puede abrir [index.html](index.html) directamente en un navegador moderno. El modo HTTP reproduce mejor la navegación del dominio y los favoritos entre páginas.

1. Editar las fichas, los estados y el enlace de compra en `_source/catalog.mjs`.
2. Editar las plantillas correspondientes en `_source/`. Los estilos y las interacciones se mantienen en `styles.css` y `script.js`.
3. Desde esta carpeta, ejecutar `node _source/build.mjs` con Node 20 o posterior. El generador usa módulos incorporados y lee los dos subtítulos WebVTT.
4. Comprobar ambos idiomas, el contenido de `sitemap.xml`, la compra en Amazon US y la ruta `/review/` antes de publicar. Las páginas HTML son archivos generados.

La vitrina enlaza el [organizador de bambú](https://www.amazon.com/dp/B0HFTSMHWN). El soporte de nogal para auriculares y el soporte de bambú para dispositivos son diseños en desarrollo. En sus fichas no se admiten pedidos ni reservas.

El precio en dólares se muestra como referencia con una fecha de consulta. Al verificar una nueva oferta en Amazon, actualizar juntos `price.amount` y `price.date` en el catálogo, con el formato AAAA-MM-DD. La interfaz con JavaScript oculta las cifras tras siete días. La disponibilidad comercial requiere revisión al cambiar el inventario.

## Sitio publicado

GitHub Pages sirve la raíz de la rama `master`. El dominio se especifica en `CNAME`. Los ajustes de dominio y certificado se administran en Pages. El generador local no modifica servicios de producción.

- `review/index.html` abre la reseña del organizador en Amazon sin registrar datos del visitante.
- `renders.html` conserva la dirección antigua y la dirige a las ideas de escritorio.
- `assets/guides/` contiene el montaje en video, sus subtítulos y los manuales en los dos idiomas.
- `assets/media/` contiene los recursos del [sistema visual](IMAGE-BRIEF.md).
- `assets/studio/` contiene el visor 3D ya compilado y las vistas de 360°. Solo se cargan al abrirlos.

La descarga del sitio incluye los avisos de licencia de DM Sans, Newsreader y Three.js. El catálogo no requiere un gestor de etiquetas, fuentes remotas, una base de datos ni credenciales de Amazon.
