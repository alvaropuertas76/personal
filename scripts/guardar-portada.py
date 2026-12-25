"""Guarda la portada de una publicación a partir de la captura del navegador.

  python3 scripts/guardar-portada.py --salida DIR --id CODIGO --captura FICHERO --tamano 1080x1350

--tamano es el tamaño original de la imagen, que sale en el título de la página.
Chrome enseña la imagen centrada sobre fondo casi negro; aquí se quita ese borde.
"""
import argparse
import re
import sys
from pathlib import Path

from PIL import Image

args = argparse.ArgumentParser()
for name in ("salida", "id", "captura", "tamano"):
    args.add_argument(f"--{name}", required=True)
args = args.parse_args()

if not re.fullmatch(r"[\w-]+", args.id) or not re.fullmatch(r"\d+x\d+", args.tamano):
    sys.exit("ERROR: --id o --tamano no válidos")
width, height = map(int, args.tamano.split("x"))
shot = Image.open(args.captura).convert("RGB")
scale = min(1, shot.width / width, shot.height / height)
w, h = round(width * scale), round(height * scale)
left, top = (shot.width - w) // 2, (shot.height - h) // 2

# Los bordes de la captura tienen que ser el fondo de Chrome; si no, no es la imagen sola
border = [shot.getpixel((x, y)) for x in (2, shot.width - 3) for y in (2, shot.height - 3)]
if (left > 6 or top > 6) and any(max(pixel) > 40 for pixel in border):
    sys.exit("ERROR: la captura no es la imagen sola; no se guarda")
if w < 200 or h < 200:
    sys.exit("ERROR: imagen demasiado pequeña; no se guarda")

cover = shot.crop((left + 1, top + 1, left + w - 1, top + h - 1))
cover.thumbnail((900, 1200))
target = Path(args.salida) / "instagram" / f"{args.id}.jpg"
target.parent.mkdir(exist_ok=True)
cover.save(target, quality=85)
print(f"{target.name}: {cover.width}x{cover.height}, {target.stat().st_size // 1024} KB")
