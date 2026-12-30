# Cenas 3D (Blender + Poly Haven)

- `polyhaven/` — modelos (glTF 1k), texturas (1k) e HDRI baixados do [Poly Haven](https://polyhaven.com) (licença CC0: uso livre, inclusive comercial).
- `scripts/ph_get.py <id> 1k <pasta>` — baixa um modelo do Poly Haven (glTF + texturas).
- `scripts/ph_tex.py <id> <pasta>` — baixa os mapas de uma textura (diff, nor, rough).
- `scripts/barber_scene.py <SHOT> preview|full <saida>` — monta e renderiza as tomadas do Short "Barber pole" (Cycles, CPU, 540x960, 15 fps).

Blender roda como módulo Python: `python -m venv venv && venv/bin/pip install bpy` (Blender 5.x).
Sem GPU só o Cycles funciona (~6 s/quadro); com placa de vídeo dá para usar Eevee e 1080x1920.
Os clipes renderizados vão para `public/barber3d/<SHOT>.mp4` e o Remotion (episódio `BarberPole3D`) põe legenda, placas e CTA por cima.
