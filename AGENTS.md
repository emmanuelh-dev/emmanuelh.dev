# AGENTS.md

## Alcance

Instrucciones para agentes que mantienen el portafolio y blog de emmanuelh.dev. Aplican a todo el repositorio, especialmente a `data/blog/es/` y `data/blog/en/`.

## Artículos y edición

- Cada artículo debe escribirse en MDX y en el idioma de su ruta. Respeta el formato de front matter existente: `title`, `date`, `language`, `tags`, `draft`, `summary` y `images`. La URL depende de la ruta del archivo: evita cambiar slugs publicados.
- Prioriza contenido técnico útil, con una tesis clara, ejemplos y decisiones fundamentadas. En comparativas explica arquitectura, ventajas, limitaciones, cuándo elegir cada opción y por qué. No declares ganadores sin datos suficientes.
- Para afirmaciones técnicas actuales, contrasta documentación oficial, código, notas de versiones y experiencias de desarrolladores en issues, discusiones o comunidades como Reddit y Hacker News. Enlaza las fuentes directamente y distingue reportes de usuarios de resultados medidos. No inventes cifras ni pruebas.
- Respeta la fecha de publicación al editar un artículo existente; usa `lastmod` si la actualización lo amerita. No publiques información privada, credenciales ni datos de clientes.

## Imágenes obligatorias en nuevos posts

- Todo nuevo artículo publicado debe tener una portada específica para el tema y al menos dos imágenes adicionales distribuidas entre secciones relevantes. En artículos excepcionalmente cortos (menos de 500 palabras), prioriza portada y al menos una imagen de apoyo.
- La portada debe expresar el tema central y, para comparativas, representar visualmente las alternativas. Incluye la portada en el contenido al inicio y en el campo `images` del front matter, que proporciona la imagen para Open Graph y redes sociales. No reutilices la portada como una imagen de apoyo.
- Las imágenes internas deben explicar una idea diferente y estar situadas con el contenido correspondiente: arquitectura, flujo de datos, diferencias, métricas, casos prácticos, riesgos o decisiones. No agrupes todas las imágenes al principio o al final y evita fotografías genéricas que no ayuden a comprender el artículo.
- Se pueden utilizar imágenes originales generadas con IA, capturas propias, diagramas, fotografías propias o recursos con permiso/licencia de reutilización. No descargues ni copies imágenes sin verificar sus derechos. Atribuye cuando la licencia lo requiera; si una imagen es generada con IA, identifica su carácter ilustrativo cuando pueda confundirse con evidencia real.
- Las imágenes técnicas deben ser coherentes con el texto y revisarse antes de publicarse. No inventes estadísticas, pantallas reales, gráficos de benchmarks o resultados mediante IA. Utiliza diagramas precisos o tablas en HTML/Markdown para datos y comparaciones de los que dependa la conclusión.
- Mantén una estética editorial profesional y consistente con el sitio. Comprueba los fondos reales antes de generar imágenes: papel marfil en modo claro (#fffcf7) y carbón en oscuro (#17191e). Prioriza ilustraciones transparentes con detalles de la paleta del tema y neutros cuando deban integrarse directamente en ambos temas; si el fondo es opaco, debe responder a la paleta del sitio y no parecer un recuadro ajeno. Evita texto pequeño, ilegible o incorrecto dentro de las imágenes. Prefiere relaciones de aspecto horizontales (16:9 o 3:2) salvo que el contenido necesite otra.
- Los enlaces de texto deben conservar la identidad del sitio y su contraste: dorado oscuro en modo claro y azul claro de marca en modo oscuro. Los enlaces editoriales deben estar subrayados. En cualquier página, evita el azul oscuro de botones y fondos como color de texto sobre carbón, incluso en hover, foco o estados activos. Los encabezados con anclas automáticas conservan el color de encabezado. No cambies la paleta de marca global para resolver un problema de contraste.

## Optimización de recursos visuales

- Guarda las imágenes localmente bajo `public/static/images/blog/<slug>/`, con nombres descriptivos en minúsculas y guiones, sin espacios.
- Utiliza WebP comprimido como formato predeterminado. Usa SVG únicamente para diagramas originales cuando sea apropiado y PNG únicamente si hay una necesidad técnica justificada. Nunca subas originales pesados de generación de imágenes si solo se necesita su versión web.
- Objetivo por imagen: máximo 150 KB, con límite habitual de 250 KB si requiere detalle o legibilidad. Procura que las imágenes de un artículo sumen menos de 500 KB; excepciones justificadas por la naturaleza del contenido.
- Ancho recomendado: 1200–1440 px para portada, 960–1440 px para ilustraciones internas. Evita ampliar imágenes pequeñas. Comprime con calidad visual suficiente (por ejemplo WebP calidad 75–85), elimina metadatos innecesarios y revisa el resultado. Ajusta el tamaño/calidad hasta cumplir el presupuesto sin deteriorar diagramas.
- Incluye texto alternativo descriptivo en el idioma del artículo, usando el componente MDX `Image` con `src`, `alt`, `width` y `height` reales. La portada puede cargarse de forma prioritaria; las imágenes internas deben cargar de forma diferida. Mantén las dimensiones y proporción para minimizar cambios de layout.
- Ejemplo:

```mdx
<Image
  src="/static/images/blog/mi-post/arquitectura.webp"
  alt="Flujo de mensajes entre los componentes del sistema"
  width={1200}
  height={675}
  loading="lazy"
  className="h-auto w-full rounded-lg"
/>
```

- El sitio usa exportación estática de Next.js con imágenes sin optimización bajo demanda: la compresión debe realizarse antes de subirlas. No dependas de servicios de optimización remotos.
- Al actualizar un post previo sin imágenes, aplica estas reglas siempre que la tarea incluya mejorar el artículo o su presentación. No modifiques publicaciones ajenas a la tarea.

## Validación antes de publicar

- Verifica que todas las rutas de imagen existan en el repositorio, que sus dimensiones y formatos sean correctos, que no estén deformadas y que su contenido sea legible en móvil y escritorio.
- Usa `bun install --frozen-lockfile` si necesitas instalar dependencias. Ejecuta `npm run lint`, `npm run build` y `npm test` cuando el entorno lo permita, siguiendo README.md. Si no puedes ejecutar alguna verificación, indícalo.
- Revisa el diff para evitar cambios ajenos al encargo; sube el artículo, sus recursos y metadatos en un mismo commit para evitar despliegues con imágenes rotas. Comprueba el estado de despliegue si se publica y, cuando sea posible, abre la página final.
