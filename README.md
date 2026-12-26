# GROWTHx 3D Story Studio (`v1.0`)

Motor **2.5D/3D** en **`Three.js 0.181.2` + `HyperFrames 0.8.61`** (sin Blender y sin necesidad de GPU local) para crear **videos largos horizontales (`1920×1080`)** y **Shorts verticales (`1080×1920`)** para **GROWTHx (`@GROWTH-y4s`)**, con render acelerado en **Google Colab Tesla T4**.

## Filosofía Editorial (`80 / 20`)
- **80% Historia intrigante:** hechos reales, misterios, mecanismos psicológicos o escenarios *"What If..."* con conflicto y giro.
- **20% Reflexión motivacional ganada:** al final conecta la historia con la vida real del espectador, manteniendo intacta el alma motivacional del canal.
- Guía completa: [`references/GROWTHX_STORY_FORMULA.md`](./references/GROWTHX_STORY_FORMULA.md).

## Qué incluye este repositorio
| Carpeta / Archivo | Contenido |
|---|---|
| [`SKILL.md`](./SKILL.md) | Instrucciones reutilizables para usar este repo como skill en cualquier chat nuevo. |
| [`motor/`](./motor/) | Motor 3D congelado (`Three.js` + tinta negra + 153 piezas listas + personajes animados + `API.md`). |
| [`notebooks/GROWTHx_3D_Colab_T4.ipynb`](./notebooks/GROWTHx_3D_Colab_T4.ipynb) | Notebook listo para **Google Colab GPU T4** (`calidad: 'alta'`, soporte de capítulos para largos). |
| [`scripts/tighten_voice.py`](./scripts/tighten_voice.py) | Recorte inteligente de silencios (`-58 dB`, margen `90 ms`). |
| [`scripts/align_palabras.py`](./scripts/align_palabras.py) | `faster-whisper` seguro para Python 3.13 → `palabras.json` + `.srt`. |
| [`scripts/mix_master.py`](./scripts/mix_master.py) | Mezcla voz + música opcional y máster a `-14 LUFS`. |
| [`scripts/generate_voice_qwen.py`](./scripts/generate_voice_qwen.py) | Opción gratuita de voz con `Qwen3-TTS` en Colab T4 (cero dependencia de APIs de pago). |
| [`examples/pilot_1080p/`](./examples/pilot_1080p/) | Piloto verificado de `11.6 s` en `1920×1080` (`cuarto_2am` + `galeria_dorada` estilo `@TOI-Histoire`). |

## Inicio rápido en Google Colab (GPU T4)
1. Abre [`notebooks/GROWTHx_3D_Colab_T4.ipynb`](./notebooks/GROWTHx_3D_Colab_T4.ipynb) en Google Colab.
2. Selecciona *Entorno de ejecución → Cambiar tipo de entorno de ejecución → **GPU T4***.
3. Ejecuta las celdas en orden: instala Node 22 + HyperFrames `0.8.61` + `chrome-headless-shell`, clona este repo, alinea tu audio, saca `snapshots` de control, renderiza en GPU (`calidad: 'alta'`) y guarda el MP4 final en tu Drive (`You-tube/06_Pruebas_y_Referencias/`).

## Notas sobre voces y piezas nuevas
- **Voces:** el repo **no** obliga a usar ningún proveedor de pago — funciona con cualquier `.mp3`/`.wav` (tu voz, ElevenLabs, etc.) o con `Qwen3-TTS` gratis.
- **Nuevas piezas 3D:** si una historia necesita un objeto fuera de las 153 piezas incluidas, créalo con una función Three.js (`motor/API.md` §12) o genera un `.glb` rápido sin GPU con `npx -y sculta-3d`.
- **Licencias y créditos:** ver [`motor/CREDITOS.md`](./motor/CREDITOS.md) y [`motor/VERSIONES.md`](./motor/VERSIONES.md).
