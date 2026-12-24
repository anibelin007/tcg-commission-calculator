"""Sync the Spanish product catalogue and product photos from ringana-knowledge-base (D-036).

Usage: npm run sync:kb -- <path to a local checkout of ringana-knowledge-base>

The knowledge base is the only source of the products, prices, points and photos of tab 4. Its
values are copied as they are, promotions included; nothing is corrected here. The script writes:

- src/domain/orders/catalog-es.data.ts: every available SKU of the market ES with points
  (catalog/partner/points.json), its name, current price and points, and a category of tab 4
  derived from the product record.
- src/assets/products/<product_id>.webp: one photo per product (the first gallery image), cut out
  (award badges removed), reduced to at most 360 px. Formats of one product (sets of 3, samples)
  share its photo. Photos whose source has not changed are not regenerated; photos of products
  that are gone are deleted.
- src/assets/products/sources.json: the source image of each photo, to skip unchanged ones.

The app never reads the knowledge base at runtime (D-007). Needs Python 3 with Pillow, NumPy and
SciPy; not part of the app build.
"""
import json
import os
import subprocess
import sys

import numpy as np
from PIL import Image
from scipy import ndimage

Image.MAX_IMAGE_PIXELS = None  # Some originals are larger than Pillow's default limit.

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
DATA = os.path.join(ROOT, 'src', 'domain', 'orders', 'catalog-es.data.ts')
PHOTOS = os.path.join(ROOT, 'src', 'assets', 'products')
SOURCES = os.path.join(PHOTOS, 'sources.json')
MARKET = 'ES'
CATEGORY_ORDER = ['sets', 'fresh', 'packs', 'caps', 'drinks', 'sport', 'complete', 'samples', 'accessories']
# Award badges always sit in the top-right corner of RINGANA photos; drink boxes come with a
# bottle on their left, which is kept.
BADGE_COLUMN = 0.75


def load(path):
    with open(path, encoding='utf-8') as file:
        return json.load(file)


def category(product, variant):
    """Tab 4 category (stable id, translated in the UI) from the product record."""
    subcategories = product['subcategory_ids']
    if variant['kind'] == 'sample' or '-sample-set-' in product['product_id']:
        return 'samples'
    if product['product_type'] == 'accessory':
        return 'accessories'
    if product['product_type'] == 'bundle':
        return 'sets'
    if product['category'] in ('complete', 'sport'):
        return product['category']
    if product['category'] == 'fresh-skincare':
        return 'fresh'
    for name in ('caps', 'drinks', 'packs'):
        if f'supplements--{name}' in subcategories:
            return name
    raise SystemExit(f'No category of tab 4 for {product["product_id"]} ({product["category"]}, {subcategories})')


def photo_source(kb, product):
    manifest = os.path.join(kb, os.path.dirname(product['canonical_path']), 'resources.json')
    if not os.path.exists(manifest):
        return None
    images = [r for r in load(manifest)['resources'] if r['resource_type'] == 'image' and r['status'] == 'available' and r['storage'] == 'git']
    return images[0] if images else None


def reduce(source, target, keep_all, side_pieces):
    image = Image.open(source)
    image.thumbnail((1600, 1600), Image.LANCZOS)
    pixels = np.array(image.convert('RGBA'))
    if not keep_all:
        mask = pixels[:, :, 3] > 20
        labels, count = ndimage.label(ndimage.binary_dilation(mask, iterations=3))
        sizes = ndimage.sum(mask, labels, range(1, count + 1))
        biggest = int(np.argmax(sizes)) + 1
        boxes = ndimage.find_objects(labels)
        rows, cols = boxes[biggest - 1]
        keep = np.zeros_like(mask)
        for index, (r, c) in enumerate(boxes, start=1):
            inside = r.start >= rows.start - 5 and r.stop <= rows.stop + 5 and c.start >= cols.start - 5 and c.stop <= cols.stop + 5
            side = side_pieces and c.start < BADGE_COLUMN * mask.shape[1]
            if index == biggest or inside or side:
                keep |= labels == index
        pixels[~keep, 3] = 0
    image = Image.fromarray(pixels)
    image = image.crop(image.getbbox())
    image.thumbnail((360, 360), Image.LANCZOS)
    image.save(target, 'WEBP', quality=82, method=6)


def ts_string(value):
    return "'" + value.replace('\\', '\\\\').replace("'", "\\'") + "'"


def main(kb):
    points = load(os.path.join(kb, 'catalog', 'partner', 'points.json'))
    if points['market'] != MARKET or points['currency'] != 'EUR':
        raise SystemExit(f'Expected points of market {MARKET} in EUR')
    products = {}
    for entry in load(os.path.join(kb, 'catalog', 'products_index.json'))['products']:
        products[entry['product_id']] = load(os.path.join(kb, entry['canonical_path']))
    not_recommendable = {
        item['product_id'] for item in load(os.path.join(kb, 'catalog', 'commercial_status.json'))['items']
        if item['market'] == MARKET and item.get('recommendable') is False
    }

    rows = []
    for item in points['items']:
        product = products.get(item['product_id'])
        current = item.get('current')
        if item['status'] != 'available' or product is None or product['status'] != 'active' or current is None:
            continue
        if item['product_id'] in not_recommendable:
            continue
        variant = next(v for v in product['variants'] if v['variant_id'] == item['variant_id'])
        rows.append({
            'id': item['sku'],
            'productId': item['product_id'],
            'category': category(product, variant),
            'name': item['name'],
            'price': current['reference']['price'],
            'points': current['customer'],
        })
    rows.sort(key=lambda row: CATEGORY_ORDER.index(row['category']))

    try:
        commit = subprocess.run(['git', '-C', kb, 'rev-parse', 'HEAD'], capture_output=True, text=True, check=True).stdout.strip()
    except (OSError, subprocess.CalledProcessError):
        commit = 'unknown'
    lines = [
        '// Generated by scripts/sync-knowledge-base.py from ringana-knowledge-base (D-036). Do not edit:',
        '// run `npm run sync:kb -- <knowledge base>` instead.',
        "import type { Product } from './catalog-es'",
        '',
        f"export const KNOWLEDGE_BASE_COMMIT = '{commit}'",
        '',
        '/** Date the points and prices were read from the RINGANA shop (catalog/partner/points.json). */',
        f"export const POINTS_TABLE_DATE = '{points['updated_at'][:10]}'",
        '',
        'export const PRODUCTS_ES: readonly Product[] = [',
    ]
    for row in rows:
        lines.append(
            f"  {{ id: {ts_string(row['id'])}, productId: {ts_string(row['productId'])}, category: '{row['category']}', "
            f"name: {ts_string(row['name'])}, price: {row['price']}, points: {row['points']} }},"
        )
    lines.append(']')
    with open(DATA, 'w', encoding='utf-8') as file:
        file.write('\n'.join(lines) + '\n')

    os.makedirs(PHOTOS, exist_ok=True)
    previous = load(SOURCES) if os.path.exists(SOURCES) else {}
    sources = {}
    for product_id in sorted({row['productId'] for row in rows}):
        product = products[product_id]
        source = photo_source(kb, product)
        if source is None:
            print('no photo:', product_id)
            continue
        target = os.path.join(PHOTOS, f'{product_id}.webp')
        sources[product_id] = {'resource_id': source['resource_id'], 'sha256': source['sha256']}
        if previous.get(product_id) == sources[product_id] and os.path.exists(target):
            continue
        keep_all = product['product_type'] == 'bundle'
        side_pieces = 'supplements--drinks' in product['subcategory_ids']
        reduce(os.path.join(kb, source['path']), target, keep_all, side_pieces)
        print('photo:', product_id, os.path.getsize(target), 'bytes')
    for name in os.listdir(PHOTOS):
        if name.endswith('.webp') and name[:-len('.webp')] not in sources:
            os.remove(os.path.join(PHOTOS, name))
            print('removed:', name)
    with open(SOURCES, 'w', encoding='utf-8') as file:
        json.dump(sources, file, indent=2, sort_keys=True)
        file.write('\n')
    print(f'{len(rows)} products, {len(sources)} photos, knowledge base {commit[:7]}')


if __name__ == '__main__':
    if len(sys.argv) != 2:
        raise SystemExit(__doc__)
    main(os.path.abspath(sys.argv[1]))
