# Adopción de michitos

Página para encontrarles familia a Mia, Malu y Mateo en Santa Anita. Es una web estática (HTML, CSS y JavaScript, sin instalación) y vive en `docs/`. Los ZIP y JPEG de la raíz son los originales: la página no los usa ni los publica.

## Ver la página en tu computadora

```bash
python3 -m http.server 8000 --directory docs
```

Abre <http://localhost:8000>.

## Pegar el enlace de YouTube

En `docs/config.js`, **línea 7**, pega el enlace entre las comillas:

```js
youtubeUrl: "https://www.youtube.com/shorts/XXXXXXXXXXX",
```

Sirven enlaces `youtube.com/watch?v=`, `youtu.be/`, `youtube.com/shorts/` y `youtube.com/embed/`. Si la línea está vacía o el enlace no es válido, se muestra la foto de los tres. El video debe estar como «Público» o «No listado» y permitir la inserción.

## Actualizar un perfil

Todo está en `docs/config.js`:

| Qué | Dónde |
|---|---|
| Estado de un gatito | `estado: "En proceso"` o `estado: "Adoptado"`. Vacío = sin rótulo. Los botones, la portada y el bloque del grupo se adaptan solos. |
| Edad, salud, alimentación | `datos`. Lo vacío no se muestra. |
| Requisitos | `requisitos: ["…", "…"]`. Vacío no se muestra. |
| WhatsApp y prefijo | `whatsapp` |
| Instagram | `instagram`: solo el usuario. Vacío no se muestra. |
| Lugar | `ubicacion` |
| Textos y mensajes | `textos` y `mensajes` |
| Fotos | `fotos` de cada gatito. Para sumar una, cópiala en `docs/assets/fotos/` y añade `{ archivo: "nueva.jpg", ancho: 1200, alto: 1600, alt: "Qué se ve" }`. |

El título de la pestaña, la descripción y los datos para redes están en `docs/index.html`. La imagen para compartir es `docs/assets/compartir.jpg`.

## Publicar en GitHub Pages

Con los cambios ya en `main`: **Settings → Pages → Deploy from a branch → `main` → `/docs` → Save**.

La dirección prevista es `https://mrppaxp.github.io/AdopcionDeMichitos/`. Si usas otra (un dominio propio, otro nombre de repositorio), cámbiala en `docs/index.html`: `canonical`, `og:url` y `og:image`.

## Pendiente de confirmar

Estos datos salen de un afiche anterior. No están en la página pública hasta que alguien los confirme:

- Edad: dos meses.
- Alimentación: croquetas y paté marca Hill's.
- Requisito: familias mayores de 25 años.
- Requisito: casa o departamento propio.

## De dónde sale cada foto

Son copias de los originales en WebP, sin retoques ni filtros; solo cambian el tamaño y la compresión.

| Archivo en `docs/assets/fotos/` | Original |
|---|---|
| `mia-retrato`, `-patita`, `-curiosa`, `-juguete`, `-siesta` | `Mia.zip`: 5.00.53 PM (4), 5.00.52 PM (6), 5.00.53 PM (2), 5.00.56 PM, 5.00.53 PM (6) |
| `malu-manta`, `-siesta`, `-sentada`, `-sabana` | `Malu.zip`: 4.53.42 PM, 4.53.41 PM (3), 4.53.41 PM (6), 4.53.41 PM (4) |
| `malu-cojin` | Fotograma del clip 1.22.11 PM de `Malu.zip` |
| `mateo-silla`, `-jugando`, `-cama`, `-siesta` | `Mateo.zip`: 1.51.39 PM, 1.51.38 PM, 1.51.37 PM, 1.51.40 PM |
| `mateo-crochet` | Fotograma del clip 1.22.10 PM de `Malu.zip` |
| `tres-siesta` | `Malu.zip`: 4.53.41 PM (5) |

«Usa la Portada.jpeg» y su copia tienen cruzados los nombres de las dos gatitas, y los afiches dicen «Maia». No los uses para difundir.

Tipografías: Fraunces y Nunito Sans, con licencia SIL Open Font License (`docs/assets/fuentes/`).
