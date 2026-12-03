from pathlib import Path
import json
ROOT=Path(__file__).resolve().parents[1]
def replace(file,old,new):
    p=ROOT/file
    txt=p.read_text(encoding='utf-8')
    if new in txt:return
    if txt.count(old)!=1:raise ValueError(f'Expected one match in {file}: {old[:80]}')
    p.write_text(txt.replace(old,new),encoding='utf-8')

replace('js/app.js', '</a></nav></div>','''</a><label class="mobile-level">${t('英文閱讀難度','English reading level')}<select id="mobile-level-select" aria-label="${t('手機英文閱讀難度','Mobile English reading level')}"><option value="basic" ${state.level==='basic'?'selected':''}>Basic</option><option value="standard" ${state.level==='standard'?'selected':''}>Standard</option></select></label><p class="mobile-progress">${state.explored.length} / ${content.stories.length} ${t('已探索','explored')}</p></nav></div>''')
replace('js/app.js', "document.querySelector('.menu-toggle').addEventListener", """document.querySelector('#mobile-level-select').addEventListener('change',ev=>{state.level=ev.target.value;state.readingMode='en';save();render(false)});
  document.querySelector('.menu-toggle').addEventListener""")
replace('js/app.js', '${state.explored.length} / 6', '${state.explored.length} / ${content.stories.length}')
replace('js/app.js', "state.explored.length+' / 6 '+", "state.explored.length+' / '+content.stories.length+' '+")
replace('js/passport.js', '${state.explored.length} / 6', '${state.explored.length} / ${data.stories.length}')
replace('js/letter-studio.js', "type='solidarity',s=", "type=state.letterType==='appeal'?'appeal':'solidarity',s=")
replace('js/letter-studio.js', 'value="solidarity" checked', 'value="solidarity" ${type===\'solidarity\'?\'checked\':\'\'}')
replace('js/letter-studio.js', 'value="appeal"><span>', 'value="appeal" ${type===\'appeal\'?\'checked\':\'\'}><span>')
replace('js/letter-studio.js', 'type=radio.value;update()', 'type=radio.value;state.letterType=type;save();update()')
replace('js/state.js', "level:'basic',explored:", "level:'basic',letterType:'solidarity',explored:")
replace('js/app.js', '${videoSection()}<section class="quote-band">','''${videoSection()}<section class="section" style="border-top:1px solid var(--line)"><div class="container"><div class="section-heading"><div><p class="eyebrow">WHAT IS WRITE FOR RIGHTS?</p><h2>${t('認識權利，讓關心化為文字。','Know the rights.<br>Put care into words.')}</h2></div><a class="text-link" href="#about">${t('閱讀行動介紹與教學路徑','About the campaign & classroom route')}</a></div><div class="facts-grid"><article class="fact"><h3>Human rights</h3><p>${t('每個人都享有的基本自由與保障，建立在尊嚴、平等與相互尊重之上。','Basic freedoms and protections for every person, based on dignity, equality and respect.')}</p></article><article class="fact"><h3>Amnesty International</h3><p>${t('透過調查、倡議與教育，要求政府尊重、保護並實現人權的全球人權運動。','A global human rights movement using research, campaigning and education to ask governments to respect, protect and fulfil rights.')}</p></article><article class="fact"><h3>Write for Rights</h3><p>${t('源自波蘭一場二十四小時寫信活動。支持者向當事人傳遞關懷，也向決策者提出具體人權訴求。','Beginning with a 24-hour event in Poland, this annual campaign brings messages of care to people and clear requests to decision-makers.')}</p></article></div><div class="success"><h3>Germain Rukuki · ${t('集體行動帶來希望','Hope through collective action')}</h3><p>${t('依官方公版簡報第 18 頁，2020 寫信馬拉松中，來自三十七個國家的支持者要求釋放遭判三十二年徒刑的蒲隆地人權捍衛者傑曼。他於 2021 年 6 月 30 日獲釋。','The supplied presentation (page 18) reports that supporters in 37 countries called for Germain Rukuki’s release during the 2020 campaign. The Burundian human rights defender, sentenced to 32 years, was released on 30 June 2021.')}</p><p class="small">${t('信件可能與倡議、法律程序及其他行動共同促成改變，不保證每封信立即改變結果。','Letters may contribute alongside advocacy, legal procedures and other actions. They cannot guarantee an immediate result.')}</p></div></div></section><section class="quote-band">''')
for file in ['data/stories.json','scripts/build_content.py']:
    p=ROOT/file
    txt=p.read_text(encoding='utf-8').replace('harming the state','defaming the state')
    p.write_text(txt,encoding='utf-8')
print('Final preferences, campaign overview, and source terminology applied.')
