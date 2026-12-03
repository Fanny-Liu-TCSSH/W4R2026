from pathlib import Path
import fitz, shutil, json
from PIL import Image, ImageOps, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
SOURCE = Path.home() / 'Downloads'
FILES = {
    'mali': '馬利_羅基亞圖．敦比亞_故事卡.pdf',
    'hong-kong': '香港_鄒家成_故事卡.pdf',
    'egypt': '埃及_瑪爾瓦．阿拉法_故事卡.pdf',
    'tanzania': '坦尚尼亞_亨佛萊．波勒波勒_故事卡.pdf',
    'el-salvador': '薩爾瓦多_露絲．洛佩茲_故事卡.pdf',
    'tunisia': '突尼西亞_阿亞齊．哈瑪米_故事卡.pdf',
}
for directory in ['source-materials', 'tmp/pdfs', 'assets/posters', 'assets/portraits', 'assets/documents', 'assets/illustrations', 'data', 'css', 'js', 'tests', 'docs', 'screenshots']:
    (ROOT / directory).mkdir(parents=True, exist_ok=True)
inventory = {}
for slug, name in FILES.items():
    src = SOURCE / 'W4R 中文故事卡' / name
    shutil.copy2(src, ROOT / 'source-materials' / name)
    shutil.copy2(src, ROOT / 'assets/documents' / f'{slug}.pdf')
    doc = fitz.open(src)
    (ROOT / 'tmp/pdfs' / f'{slug}.txt').write_text('\n'.join(f'\n--- PAGE {i+1} ---\n' + p.get_text(sort=True) for i,p in enumerate(doc)), encoding='utf-8')
    page = doc[0]
    pix = page.get_pixmap(matrix=fitz.Matrix(2, 2), alpha=False)
    pix.save(str(ROOT / 'tmp/pdfs' / f'{slug}.png'))
    img = Image.open(ROOT / 'tmp/pdfs' / f'{slug}.png')
    img.save(ROOT / 'assets/posters' / f'{slug}.webp', quality=88)
    images = []
    for j, info in enumerate(page.get_image_info(xrefs=True)):
        images.append({'index': j, 'bbox': info['bbox'], 'width': info['width'], 'height': info['height'], 'xref': info['xref']})
        if info['xref'] and info['width'] > 200 and info['height'] > 200:
            data = doc.extract_image(info['xref'])
            (ROOT / 'tmp/pdfs' / f'{slug}-image-{j}.{data["ext"]}').write_bytes(data['image'])
    inventory[slug] = {'pages': len(doc), 'size': list(page.rect), 'images': images, 'metadata': doc.metadata}
deck = SOURCE / '2026寫信馬拉松-公版簡報.pdf'
shutil.copy2(deck, ROOT / 'source-materials' / deck.name)
doc = fitz.open(deck)
(ROOT / 'tmp/pdfs' / 'campaign.txt').write_text('\n'.join(f'\n--- PAGE {i+1} ---\n' + p.get_text(sort=True) for i,p in enumerate(doc)), encoding='utf-8')
inventory['campaign'] = {'pages': len(doc), 'metadata': doc.metadata}
(ROOT / 'tmp/pdfs' / 'inventory.json').write_text(json.dumps(inventory, ensure_ascii=False, indent=2), encoding='utf-8')
sheet = Image.new('RGB', (1260, 1200), '#ddd')
for n, slug in enumerate(FILES):
    im = Image.open(ROOT / 'tmp/pdfs' / f'{slug}.png')
    im.thumbnail((400, 550))
    x, y = (n % 3) * 420, (n // 3) * 600
    sheet.paste(im, (x, y + 30))
    ImageDraw.Draw(sheet).text((x+10, y+5), slug, fill='black')
sheet.save(ROOT / 'tmp/pdfs' / 'covers-contact-sheet.jpg')
print(json.dumps({slug: {'pages': data['pages'], 'images': len(data.get('images',[]))} for slug,data in inventory.items()}))
