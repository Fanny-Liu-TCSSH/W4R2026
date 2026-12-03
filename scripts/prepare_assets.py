from pathlib import Path
import fitz, json
from PIL import Image, ImageDraw

ROOT=Path(__file__).resolve().parents[1]
inv=json.loads((ROOT/'tmp/pdfs/inventory.json').read_text(encoding='utf-8'))
credits=[]
sheet=Image.new('RGB',(1200,660),'#f5f2eb')
for n,(slug,data) in enumerate(list(inv.items())[:6]):
    file=next((ROOT/'source-materials').glob({'mali':'馬利','hong-kong':'香港','egypt':'埃及','tanzania':'坦尚尼亞','el-salvador':'薩爾瓦多','tunisia':'突尼西亞'}[slug]+'*'))
    doc=fitz.open(file)
    xref=data['images'][1]['xref']
    # Embedded official portrait artwork, with the original PDF soft mask.
    pix=fitz.Pixmap(doc,xref)
    smask=next((x[1] for x in doc[0].get_images(full=True) if x[0]==xref),0)
    if smask: pix=fitz.Pixmap(pix,fitz.Pixmap(doc,smask))
    im=Image.frombytes('RGBA' if pix.alpha else 'RGB',[pix.width,pix.height],pix.samples)
    if im.mode=='RGBA':
        bg=Image.new('RGBA',im.size,'#f5f2eb');bg.alpha_composite(im);im=bg.convert('RGB')
    im.thumbnail((880,1100))
    im.save(ROOT/'assets/portraits'/f'{slug}.webp',quality=88)
    thumb=im.copy();thumb.thumbnail((380,285));x=(n%3)*400;y=(n//3)*330
    sheet.paste(thumb,(x,y+25));ImageDraw.Draw(sheet).text((x+5,y+5),slug,fill='black')
    texts='\n'.join(p.get_text() for p in doc)
    (ROOT/'tmp/pdfs'/f'{slug}-plain.txt').write_text(texts,encoding='utf-8')
    credits.append({'id':slug,'portrait':f'assets/portraits/{slug}.webp','poster':f'assets/posters/{slug}.webp','source':file.name,'documentId':{'mali':'AFR 37/1070/2026','hong-kong':'ASA 17/1068/2026','egypt':'MDE 12/1066/2026','tanzania':'AFR 56/1062/2026','el-salvador':'AMR 29/1072/2026','tunisia':'MDE 30/1048/2026'}[slug],'portraitCopyright':'© CRISTOSAL' if slug=='el-salvador' else '© Private','posterCopyright':'© Amnesty International Taiwan; portrait and third-party scenario credits are retained on the complete cover. See original PDF.','use':'Official portrait and full story-card cover for classroom education; no identity modification.','publicUseStatus':'Teacher must confirm public web reproduction permission before deployment.','reviewedAt':'2026-12-03'})
sheet.save(ROOT/'tmp/pdfs/portraits-check.jpg')
(ROOT/'data/asset-credits.json').write_text(json.dumps(credits,ensure_ascii=False,indent=2),encoding='utf-8')
d=fitz.open(ROOT/'source-materials/2026寫信馬拉松-公版簡報.pdf')
for group in range(5):
    contact=Image.new('RGB',(1400,2100),'white')
    for j in range(10):
        i=group*10+j
        p=d[i].get_pixmap(matrix=fitz.Matrix(.8,.8),alpha=False)
        im=Image.frombytes('RGB',[p.width,p.height],p.samples);im.thumbnail((690,375))
        contact.paste(im,((j%2)*700,(j//2)*420+25));ImageDraw.Draw(contact).text(((j%2)*700+5,(j//2)*420+5),str(i+1),fill='black')
    contact.save(ROOT/'tmp/pdfs'/f'deck-{group}.jpg')
d[47].get_pixmap(matrix=fitz.Matrix(2,2)).save(str(ROOT/'tmp/pdfs/reminders.png'))
print('Prepared six official portraits and five deck contact sheets.')
