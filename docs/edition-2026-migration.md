# Consolidación de la edición 2026

Francis confirmó el 18 de noviembre de 2026 que el contenido debe reunirse en
`https://mastersargentina.org/ediciones/2026/`. Trabajo preparado en la rama
`francis/migrar-edicion-2026`; requiere revisión antes de integrarse en `main`.

## Contenido recuperado

Fuente pública consultada el 18 de noviembre de 2026:

- `https://conferencia2026.mastersargentina.org/`: resumen, cifras, cinco fotos,
  once testimonios y auspiciantes.
- `/agenda`: 6 actividades del viernes, 11 del sábado y 2 de after hours,
  con horarios, descripciones y participantes; 27 auspiciantes y apoyos.
- `/speakers`: los 23 oradores ya estaban incorporados en el nuevo sitio y se
  conservaron sus tarjetas e imágenes.
- `/equipo`: siete áreas y 32 perfiles. Los datos públicos se cargaban mediante
  `/api/team`; se guardaron únicamente los campos que mostraba la página.

El contenido se entrega en el HTML, sin consultas a esa API ni credenciales.
Los perfiles conservan nombre, cargo, empresa, LinkedIn, resumen, educación y
ubicación profesional publicados en el archivo. Son una fotografía histórica;
no deben interpretarse como cargos actuales. El equipo de 2027 no se modifica.

Los textos existentes en inglés se conservaron dentro de «Read the 2026 archive
in English», un desplegable nativo que también funciona sin JavaScript. Los
perfiles conservan el idioma de la fuente, como hacía el sitio original.

Se mantienen las tres fotos previamente publicadas y el álbum externo de
Pixieset. Las cinco fotos adicionales y las 32 fotos del equipo se copiaron a
`assets/edition-2026/`, con orientación corregida, tamaño limitado a 1920 px para
el evento y 480 px para perfiles, y formato WebP. Son aproximadamente 1.5 MB
en total. No se subieron archivos a Cloudinary ni se modificó su configuración.

Los datos se encuentran en `EDITION_2026_ARCHIVE` en `source/site.html`.
Las funciones `edition2026Agenda`, `edition2026Quotes`, `edition2026Sponsors`,
`edition2026Team`, `edition2026Gallery` y `edition2026English` generan las
secciones. Editar esa fuente y ejecutar el proceso habitual de construcción;
no editar las páginas generadas directamente.

## Redirecciones pendientes en los sitios anteriores

Después de publicar y revisar la página consolidada, el administrador de los
subdominios debe configurar redirecciones permanentes en su alojamiento:

| Ruta anterior | Destino |
| --- | --- |
| `/` | `https://mastersargentina.org/ediciones/2026/` |
| `/agenda` | `https://mastersargentina.org/ediciones/2026/#e26-agenda` |
| `/speakers` | `https://mastersargentina.org/ediciones/2026/#e26-speakers` |
| `/equipo` | `https://mastersargentina.org/ediciones/2026/#e26-equipo` |

El destino en inglés es `https://mastersargentina.org/ediciones/2026/#e26-english`.
Antes de redirigir `2026.mastersargentina.org`, revisar sus rutas reales: no se
supone que tenga las mismas rutas que `conferencia2026.mastersargentina.org`.
No agregar un redireccionamiento de archivos de imágenes a una página HTML.

Estas redirecciones no se aplican desde el archivo `_redirects` del dominio
principal: pertenecen al alojamiento que recibe las solicitudes antiguas.
Esta rama no cambia DNS, hosting, API ni los subdominios anteriores.

## Validación

- Construcción de las 18 páginas mediante `node scripts/build.mjs`.
- Pruebas de metadatos y rutas: `node --test scripts/*.test.mjs`.
- Pruebas de conservación de contenido en `scripts/edition-2026.test.mjs`.
- Auditoría HTML habitual con y sin `/masters-argentina-web/` como subruta.
- Revisión visual en escritorio y celular, enlaces internos, imágenes,
  desplegables de perfiles, búsqueda del equipo y acceso al contenido en inglés.

## Siguiente tarea editorial

La lista de «anteriores participantes» significa integrantes de equipos
organizadores, no asistentes ni speakers. Para completar otros años se necesita
la lista confirmada de nombres, año, equipo/función y, si se desea mostrar,
foto y LinkedIn. Primero comparar con los equipos ya presentes en el archivo
para evitar duplicados y no reemplazar el equipo actual de 2027 por el de 2026.
