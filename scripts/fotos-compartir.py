"""Prepara las fotos que salen al compartir un enlace (WhatsApp, redes...).

Uso, desde la raíz del repositorio:  python3 scripts/fotos-compartir.py
Hay que lanzarlo al añadir una carrera con foto. Necesita Pillow. Si una carrera
no tiene su foto aquí, la web usa la de portada, así que nunca se queda sin imagen.
"""
import json
import os
import re

from PIL import Image, ImageFilter, ImageOps

OUT = 'public/assets/images/share'
SIZE = (1000, 525)


def save(source, name, vertical=50, portrait=False):
    image = ImageOps.exif_transpose(Image.open(source)).convert('RGB')
    if portrait or image.height > image.width * 1.1:
        # Foto vertical: entera, sobre la misma foto desenfocada
        back = ImageOps.fit(image, (SIZE[0] // 4, SIZE[1] // 4)).filter(ImageFilter.GaussianBlur(8))
        result = back.resize(SIZE).point(lambda value: int(value * 0.55))
        front = ImageOps.contain(image, SIZE)
        result.paste(front, ((SIZE[0] - front.width) // 2, (SIZE[1] - front.height) // 2))
    else:
        result = ImageOps.fit(image, SIZE, Image.LANCZOS, centering=(0.5, vertical / 100))
    result.save(f'{OUT}/{name}.jpg', quality=74, progressive=True)


os.makedirs(OUT, exist_ok=True)
with open('src/data/races.json', encoding='utf-8') as file:
    for race in json.load(file):
        if race.get('image'):
            save('public/' + race['image'].removeprefix('./'), 'race-' + race['id'],
                 race.get('imagePosition', 50), race.get('imagePortrait', False))

with open('src/data/dreamRaces.js', encoding='utf-8') as file:
    for race_id, photo in re.findall(r"\n    id: '([^']+)'.*?photo\('([^']+)'", file.read(), re.S):
        save(f'public/assets/images/dream-races/{photo}.jpg', 'dream-' + race_id)

save('public/assets/images/mds2022.jpg', 'inicio')
