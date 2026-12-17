"""Reduce product photos for tab 4 and its PDF sheets (D-029, docs/design/product-images.md).

Usage: python3 scripts/reduce-product-images.py <folder>
Every file in <folder> must be named after the product id of the points table (e.g. BP2.png,
CAV.webp) and have a transparent background. Each one is cut to the product (badges and stickers
that stand apart from it are removed), reduced to at most 360 px and written to
src/assets/products/<id>.webp. Needs Pillow, NumPy and SciPy; not part of the app build.
"""
import os
import sys

import numpy as np
from PIL import Image
from scipy import ndimage

OUT = os.path.join(os.path.dirname(__file__), '..', 'src', 'assets', 'products')
# Sets of several products: keep every piece, there are no badges to remove.
KEEP_ALL_PREFIXES = ('BP', 'WP1', 'BAS-BAC', 'CBI-WPC', 'FLN-BCN', 'RB12-CBH', 'RF12-CAV')
# Drink boxes come with a bottle beside them: keep it too. Award badges always sit in the
# top-right corner of RINGANA photos, so pieces starting there are dropped.
SIDE_PIECE_PREFIXES = ('RB12', 'RD12', 'RE12', 'RF12', 'RI12')
BADGE_COLUMN = 0.75


def reduce(path: str, product_id: str) -> None:
    image = Image.open(path).convert('RGBA')
    pixels = np.array(image)
    if not product_id.startswith(KEEP_ALL_PREFIXES):
        mask = pixels[:, :, 3] > 20
        labels, count = ndimage.label(ndimage.binary_dilation(mask, iterations=3))
        sizes = ndimage.sum(mask, labels, range(1, count + 1))
        biggest = int(np.argmax(sizes)) + 1
        boxes = ndimage.find_objects(labels)
        rows, cols = boxes[biggest - 1]
        keep = np.zeros_like(mask)
        for index, (r, c) in enumerate(boxes, start=1):
            inside = r.start >= rows.start - 5 and r.stop <= rows.stop + 5 and c.start >= cols.start - 5 and c.stop <= cols.stop + 5
            side = product_id.startswith(SIDE_PIECE_PREFIXES) and c.start < BADGE_COLUMN * mask.shape[1]
            if index == biggest or inside or side:
                keep |= labels == index
        pixels[~keep, 3] = 0
    image = Image.fromarray(pixels)
    image = image.crop(image.getbbox())
    image.thumbnail((360, 360), Image.LANCZOS)
    target = os.path.join(OUT, f'{product_id}.webp')
    image.save(target, 'WEBP', quality=82, method=6)
    print(product_id, image.size, os.path.getsize(target), 'bytes')


if __name__ == '__main__':
    folder = sys.argv[1]
    os.makedirs(OUT, exist_ok=True)
    for name in sorted(os.listdir(folder)):
        reduce(os.path.join(folder, name), os.path.splitext(name)[0])
