import fs from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve(import.meta.dirname,'..');
const results=JSON.parse(await fs.readFile(path.join(root,'tests/results.json'),'utf8'));
const media=JSON.parse(await fs.readFile(path.join(root,'tests/media-check.json'),'utf8'));
media.playbackAttempt={result:'Not verified',detail:'Player title and publisher loaded. Automated play-control attempt timed out; video remained paused with currentTime 0 and readyState 0. No claim of successful audiovisual playback.'};
await fs.writeFile(path.join(root,'tests/media-check.json'),JSON.stringify(media,null,2));
const rows=results.results.map((r,i)=>'| '+(i+1)+' | '+r.name+' | '+(r.status==='passed'?'通過':'未通過')+' |').join('\n');
const md='# 實際功能測試報告\n\n'+
'最後驗收日：2026-12-03（台灣時間）。\n\n'+
'**'+results.passed+' 項通過，'+results.failed+' 項失敗。** 使用 Playwright 與 Microsoft Edge headless 實際操作，包含觸控與鍵盤。\n\n'+
'## 功能驗收\n\n| 項次 | 檢查 | 結果 |\n|---|---|---|\n'+rows+'\n\n'+
'## 內容與素材核對\n\n'+
'| 項目 | 結果 |\n|---|---|\n'+
'| 六份官方故事卡 | 各兩頁，已擷取文字、渲染封面與檢視官方人物肖像 |\n'+
'| 公版簡報 | 50 頁，完成文字擷取與全部頁面接觸表檢視；編碼異常重點頁另視覺核對 |\n'+
'| Basic 英文 | 每案 112–117 字 |\n| Standard 英文 | 每案 163–173 字 |\n'+
'| Imagine 情境 | 每案 38–41 字，明示為假設情境 |\n'+
'| 聲援信範例 | 每案 71–79 字 |\n| 請願信範例 | 每案 98–116 字 |\n'+
'| 肖像 | 五位 © Private，露絲 © CRISTOSAL；原圖保留比例，沒有 AI 肖像 |\n'+
'| 官方素材連結 | 六份 PDF、六張肖像、六張封面均回應 HTTP 200 |\n'+
'| 瀏覽器錯誤 | 未處理 JavaScript 錯誤 0；本機資源 HTTP 錯誤 0 |\n'+
'| GitHub Pages 子路徑 | /W4R2026/ 實際載入與點擊通過 |\n'+
'| 發布包 | dist 僅含網站 index、css、js、data、assets；原始 source-materials 與 tmp 不納入 |\n\n'+
'## 響應式與視覺檢查\n\n'+
'| 尺寸 | 檢查 |\n|---|---|\n'+
'| 1920 × 1080 | 九個主要路由無水平溢出；已檢視首頁、人物、地圖、寫信截圖 |\n'+
'| 1366 × 768 | 九個主要路由無水平溢出 |\n'+
'| 768 × 1024 | 九個主要路由無水平溢出 |\n'+
'| 390 × 844 | 九個主要路由無水平溢出；選單、閱讀、字彙、地圖與寫信可操作 |\n'+
'| 手機地圖標記 | 44px 觸控範圍；非洲四個標記未互相遮擋 |\n'+
'| 雙指縮放 | 以 Chrome DevTools Protocol 真實觸控輸入測試 Pointer Events 通過 |\n'+
'| reduced-motion | 設定生效，關閉動畫與平滑捲動 |\n\n'+
'## 影片與列印驗證界線\n\n'+
'| 項目 | 實測結果與限制 |\n|---|---|\n'+
'| 2026 官方影片 | 官方活動頁 iframe、YouTube oEmbed、影片頁發布日期已核對 |\n'+
'| 隱私 iframe | youtube-nocookie ID 正確，HTTP '+media.embedStatus+'，播放器容器、標題與發布者載入 |\n'+
'| 實際影音播放 | 自動化嘗試點播放控制逾時，影片仍暫停；未宣稱影音實播通過。請教師在實際校園網路測試，站內已有文字與外部觀看備援 |\n'+
'| 自動播放 | 未啟用；使用者點擊載入影片後才連線 YouTube |\n'+
'| 複製與下載 | 瀏覽器剪貼簿內容與 TXT 實際下載檔內容一致；Windows 換行差異已正規化比較 |\n'+
'| 列印呼叫 | 確認只輸出草稿／反思文字，取消後網站正常 |\n'+
'| 列印視覺 | 已由實際 print CSS 產生一頁 A4 中英反思 PDF，渲染檢視，繁體中文字形正確、沒有裁切 |\n'+
'| 實體印表機 | 未送出任何實體列印工作 |\n'+
'| 裝置範圍 | 自動化桌面 Chromium、模擬觸控；未使用實體 iPhone／Android 裝置 |\n\n'+
'## 截圖\n\n'+
'| 頁面 | 桌面 | 手機 |\n|---|---|---|\n'+
'| 首頁首屏 | [桌面](../screenshots/desktop-home-viewport.png) | [手機](../screenshots/mobile-home-viewport.png) |\n'+
'| 首頁全頁 | [桌面](../screenshots/desktop-home.png) | [手機](../screenshots/mobile-home.png) |\n'+
'| 故事展覽 | [桌面](../screenshots/desktop-stories.png) | [手機](../screenshots/mobile-stories.png) |\n'+
'| 世界地圖 | [桌面](../screenshots/desktop-map.png) | [手機](../screenshots/mobile-map.png) |\n'+
'| 埃及故事 | [桌面](../screenshots/desktop-story-egypt-discover.png) | [手機](../screenshots/mobile-story-egypt-discover.png) |\n'+
'| 寫信工作坊 | [桌面](../screenshots/desktop-action.png) | [手機](../screenshots/mobile-action.png) |\n'+
'| 列印檢視 | [A4 反思預覽 PDF](../screenshots/reflection-print-preview.pdf) | [渲染圖片](../screenshots/reflection-print-preview.png) |\n\n'+
'公開部署、實際寄送與素材公開授權均留待教師決定。本次沒有對外發布，也沒有送出信件或學生資料。\n';
await fs.writeFile(path.join(root,'docs/測試報告.md'),md);
console.log(results.passed+' passed, '+results.failed+' failed; readable report written.');
