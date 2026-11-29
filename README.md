# Video "La Bolsa de Monedas" (Remotion)

Proyecto en **Remotion** (React + TypeScript) para generar el video vertical (`1080×1920`, `30 fps`) de la historia de *"la bolsa de monedas"* aplicada a la venta de una propiedad.

Cualquier persona puede clonar este repositorio, abrirlo en **Remotion Studio** y adaptarlo con su propia marca, colores, guion, locución o imágenes.

---

## Requisitos

- **Node.js** 18 o superior y **npm**
- *(Opcional, solo si quieres regenerar la locución con TTS)* **Python 3** y `edge-tts`

---

## Instalación y vista previa

```bash
git clone https://github.com/SantiCas/video-bolsa-monedas.git
cd video-bolsa-monedas
npm install
npm run studio
```

Esto abrirá **Remotion Studio** en tu navegador, donde podrás previsualizar todas las composiciones en tiempo real.

---

## Composiciones disponibles

Definidas en `src/Root.tsx`:

| ID | Descripción |
| --- | --- |
| `VentaPropiedadV5` | Versión más reciente (paleta editorial + avatares del equipo) |
| `VentaPropiedadV4` | Versión v4 con locución continua y subtítulos sincronizados |
| `VentaPropiedad` | Versión original por escenas |
| `Miniatura01` / `Miniatura02` | Portadas estáticas (`1080×1920`) |

---

## Renderizar el video

Para exportar la versión más reciente (`VentaPropiedadV5`) a MP4:

```bash
npx remotion render VentaPropiedadV5 out/venta_propiedad_v5.mp4
```

O para renderizar la composición base (`VentaPropiedad`):

```bash
npm run render
```

Los archivos generados se guardan en `out/` (carpeta ignorada por Git).

---

## Cómo hacer tu propia versión

1. **Colores y tipografía**: edita `src/v5/theme.ts` (o `src/theme.ts` para versiones anteriores).
2. **Escenas y textos**: modifica los componentes dentro de `src/v5/scenes/` y la estructura principal en `src/v5/VentaPropiedadV5.tsx`.
3. **Imágenes y props**: reemplaza los archivos en `public/team/` (avatares), `public/props/` (`moneybag.png`, `keys.png`, `house.png`, etc.) y `public/plates/` manteniendo los mismos nombres o actualizando las rutas.
4. **Locución y subtítulos**:
   - Puedes sustituir `public/audio/voiceover_v4.mp3` y actualizar `src/audioManifestV4.json`.
   - O editar el guion en `scripts/generate_audio_v4.py` y regenerar audio + timestamps (en macOS usa `afinfo` para calcular la duración):
     ```bash
     pip install edge-tts
     python3 scripts/generate_audio_v4.py
     ```
