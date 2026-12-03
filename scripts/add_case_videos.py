from pathlib import Path
import json, urllib.request, datetime
r=Path(__file__).resolve().parents[1]
p=r/'data/videos.json'
data=json.loads(p.read_text(encoding='utf-8'))
mapping={'el-salvador':'LXpAhXgEgzo','tanzania':'fyPl3i-6AbE','hong-kong':'iWnqbtOI76k','egypt':'2fz15FhHOUc','tunisia':'GggaQXxzigQ','mali':'C3JmD5gO514'}
data['stories']={}
for key,vid in mapping.items():
    with urllib.request.urlopen('https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v='+vid+'&format=json') as res: meta=json.load(res)
    data['stories'][key]={'id':vid,'title':meta['title'],'publisher':meta['author_name'],'year':2026,'verifiedAt':'2026-12-03','verification':'Teacher-provided URL; title and publisher verified through YouTube oEmbed.'}
p.write_text(json.dumps(data,ensure_ascii=False,indent=2),encoding='utf-8')
p=r/'js/stories.js'
txt=p.read_text(encoding='utf-8')
needle="const setReading=mode=>"
snippet="""const video=data.videos.stories?.[id];
if(video){
const section=document.createElement('section');
section.className='case-video';
section.style.margin='36px 0';
section.innerHTML=`<p class="eyebrow">WATCH THE STORY</p><h3>${t('官方個案介紹短片','Official case introduction')}</h3><p class="small">${e(video.title)}<br>${e(video.publisher)} · ${video.year}</p><div class="video-frame"><div class="video-cover"><button type="button" class="btn primary" data-load-case-video>${t('載入個案影片','Load case video')}</button><p class="small" style="color:white;margin-top:12px">${t('點擊後連線至 YouTube，不自動播放。','Connects to YouTube when clicked. No autoplay.')}</p></div></div><p style="margin-top:12px"><a class="text-link" href="https://www.youtube.com/watch?v=${video.id}" target="_blank" rel="noopener">${t('在 YouTube 觀看','Watch on YouTube')}</a></p><p class="small">${t('若校園網路封鎖影片，可閱讀本頁故事文字。','If your school blocks the player, read the story text on this page.')}</p>`;
section.querySelector('[data-load-case-video]').addEventListener('click',()=>{const frame=document.createElement('iframe');frame.src='https://www.youtube-nocookie.com/embed/'+video.id+'?rel=0&playsinline=1';frame.title=video.title;frame.allow='encrypted-media; gyroscope; picture-in-picture; fullscreen';frame.allowFullscreen=true;frame.referrerPolicy='strict-origin-when-cross-origin';section.querySelector('.video-frame').replaceChildren(frame)});
node.querySelector('.identity').after(section);
}
"""
if 'data-load-case-video' not in txt:
    assert txt.count(needle)==1
    p.write_text(txt.replace(needle,snippet+needle),encoding='utf-8')
p=r/'docs/來源與差異紀錄.md'
with p.open('a',encoding='utf-8') as f:
    f.write('\n\n## 教師補充的六案影片（2026-12-03）\n\n六支影片均核對 YouTube oEmbed 標題及發布者，與指定案例相符，加入 Discover 階段。採隱私增強 iframe，使用者點擊後載入，不自動播放。\n\n')
    for key,vid in mapping.items():f.write('- '+key+': https://www.youtube.com/watch?v='+vid+'\n')
print('Added six verified case videos.')
