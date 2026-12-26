# Fórmula Editorial GROWTHx 3D (`80 / 20` — Historia Primero + Reflexión Motivacional)

Este documento define el puente entre **alto CTR y retención** (historias fascinantes que la gente *quiere* ver) y el **ADN motivacional auténtico de GROWTHx (`@GROWTH-y4s`)**.

> **Por qué cambiamos:** Los títulos genéricos de productividad (*"dopamine reset"*, *"quit setting goals"*, *"motivation trap"*) compiten contra cientos de canales de 100K–500K subs y hunden el CTR (`1.5%–2.0%`). Los videos que rompen el algoritmo en canales pequeños cuentan una **historia intrigante con conflicto y giro**, y recién cuando el espectador ya está enganchado reciben una **reflexión humana real**.

---

## Estructura `80 / 20`

### 1. El Triple Hook (`0:00 – 0:06`) — *Contexto + Curiosidad + Giro*
- **Cero** *"Hey guys"*, **cero** intros de canal, **cero** definiciones lentas.
- **Frame 0 ya en media acción** mostrando literalmente la primera frase.
- Usa uno de estos 3 ganchos probados:
  - **Acto absurdo / real:** *"A train company kept losing engines until one engineer sawed gaps straight through the tracks… on purpose."*
  - **What If / Regla imposible:** *"What if nobody in your town was allowed to check the clock after midnight?"*
  - **Verdad incómoda con historia:** *"Everyone laughed at the old farmer running in rubber boots… until five days later, when the pros collapsed."*

### 2. La Historia (`0:06 – 80%`) — *Entretener con un mecanismo real*
Sigue el ritmo medido en `references/formato-viral.md`:
1. **Contexto rápido:** quién, dónde y qué se juega (en presente o pasado directo).
2. **La burla / resistencia:** alguien "sensato" se ríe, duda o intenta lo normal y parece ir ganando.
3. **Escalada:** `2–4` golpes cada vez más grandes (en largos, cada capítulo cambia de escenario/luz/cámara).
4. **La pregunta abierta:** un momento de tensión (*"Wait — how is that even possible?"*).
5. **El mecanismo real:** física, psicología, historia, finanzas o comportamiento humano explicado con una comparación simple y visual.

### 3. La Reflexión Motivacional Ganada (`Último 15% – 20%`)
Aquí es donde vuelve la esencia de **`GROWTHx`** — pero ahora **se la ganó la historia**, así que pega el doble:
- **1 frase puente** de la historia a la vida real del espectador (*"Most people laugh at the guy sawing gaps into his track… while refusing to leave any room to bend in their own life."*).
- **2–3 frases crudas y honestas** (estilo del video #1 del canal, *`You're Not Supposed to Have It Easy`*, `26K+` vistas). Sin clichés vacíos.
- **Pregunta final de comentario** (para despertar interacción desde el minuto 1): *"Where in your life have you been forcing straight steel instead of leaving room to grow? Tell me below."*

---

## Ritmo y duración recomendados
| Formato | Resolución | Duración ideal | Palabras aprox. | Render recomendado |
|---|---|---|---|---|
| **Long-form (principal)** | `1920×1080` (`24 fps`) | `3:30 – 8:00 min` | `550 – 1,250` | **Colab T4** por capítulos de `30–60 s` |
| **Short vertical** | `1080×1920` (`30 fps`) | `55 – 59.5 s` | `200 – 225` (`~3.7 pps`) | **Colab T4** en 1 sola pasada |

## Regla de Oro del Packaging (CTR)
1. **Título:** promete una **historia, misterio o giro** — nunca una "clase de productividad".
2. **Miniatura:** **NO repite el título**; muestra el conflicto visual en 1 solo plano de alto contraste + `0–3` palabras gigantes (o *White-Card* de alto contraste).
3. **Voz natural:** usa `tighten_voice.py` para quitar aire muerto (`<= 0.14–0.18 s`) antes de alinear `palabras.json`.
