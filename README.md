# What If It Happened to You?

Six Stories. One Shared Humanity. / WRITE FOR RIGHTS 2026

完整靜態互動網站，適合台灣高一英語與人權課程。已依教師要求加入六支官方個案影片並部署。正式網址：https://fanny-liu-tcssh.github.io/W4R2026/

## 立即使用

| 方式 | 操作 |
|---|---|
| Windows | 雙擊「啟動網站.cmd」，保留命令列視窗 |
| 已安裝 Node.js | 在本專案資料夾執行 npm start |
| 本機預覽 | http://127.0.0.1:4173 |
| GitHub 子路徑模擬 | http://127.0.0.1:4173/W4R2026/ |
| 關閉伺服器 | 在啟動伺服器的命令列視窗按 Ctrl+C |

請透過 HTTP 伺服器使用，勿直接雙擊 index.html；ES modules 與 JSON fetch 需要正常的網站來源。Node.js 僅用於本機伺服器、檢查及打包，網站本身不需要後端或 npm 套件。

若尚未安裝 Node.js，也可使用已安裝的 Python 3，在資料夾內執行 python -m http.server 4173 --bind 127.0.0.1，再開啟預覽網址。此備用伺服器只用於本機；不要直接對外提供整個專案資料夾。

127.0.0.1 / localhost 只能供目前電腦使用；學生手機不能使用相同網址連到教師電腦。本次未開啟區網或公開服務。

## 已完成的功能

| 區域 | 功能 |
|---|---|
| 首頁 | 黃黑紀實視覺、AI 信件靜物、三項自由暖身、官方影片、寫信馬拉松介紹與成功案例 |
| 導覽 | Home、About、Stories、World Map、Take Action、My Passport、Reflection；繁中／英文介面；Basic／Standard；手機展開選單 |
| 六個故事 | 馬利、香港、埃及、坦尚尼亞、薩爾瓦多、突尼西亞；三大主題篩選 |
| 四階段 | Imagine → Discover → Understand → Respond；自由切換，不強制解鎖 |
| 閱讀 | Basic 約 112–117 字、Standard 約 163–173 字、繁體中文；各案 4–6 個字彙；點擊字義與鍵盤可用對話框 |
| 史實與來源 | 官方肖像、3–4 個時間軸節點、官方 PDF 入口；區分指控、判刑與組織評估；註明版本 |
| 人權概念 | 依個案選取相關 UDHR 條文；每案兩題理解題、可重答與中英解釋，無排行榜 |
| 互動世界地圖 | 本機 Natural Earth GeoJSON／SVG；六個標記、縮放、拖曳、雙指 Pointer Events、鍵盤與文字清單 |
| 探索護照 | 建議探索三案、生活連結反思、選擇寫信人物；同步卡片與地圖進度 |
| 寫信工作坊 | 六位人物各有聲援／請願範例與個別提示；空白編輯器；句型、詞彙、字數、獨立草稿 |
| 草稿工具 | 自動儲存、手動儲存、複製、列印、TXT 下載、確認後清除 |
| 最後反思 | 三題中英引導、可選填、複製、列印、本機保存 |
| 隱私 | 無登入、無個資欄位、無上傳、無分析追蹤、無自動寄信；點擊載入後才連線 YouTube |
| 無障礙 | 鍵盤、跳至內容、字彙對話框、回饋 live region、觸控替代操作、reduced-motion、圖片 alt |

感受、是否寫信與是否參與倡議都不列分數。可直接寫信，也可只閱讀與反思。

## 專案結構

```text
W4R2026/
├── index.html
├── 啟動網站.cmd
├── css/
│   ├── styles.css
│   └── print.css
├── js/
│   ├── app.js
│   ├── state.js
│   ├── utils.js
│   ├── stories.js
│   ├── map.js
│   ├── passport.js
│   └── letter-studio.js
├── data/
│   ├── stories.json
│   ├── rights.json
│   ├── vocabulary.json
│   ├── videos.json
│   ├── world-map.json
│   └── asset-credits.json
├── assets/
│   ├── portraits/      六位官方原始肖像 WebP
│   ├── posters/        六張完整官方封面 WebP
│   ├── documents/      六份提供網站閱讀的官方故事卡 PDF
│   └── illustrations/  已實際使用的生成靜物圖
├── source-materials/   原始教材；gitignore 排除，不發布
├── scripts/            本機伺服器、來源擷取、檢查與打包
├── tests/              Playwright 驗收與 JSON 結果
├── screenshots/        桌面／手機截圖與列印預覽
├── docs/               教師操作、來源差異與測試報告
├── .github/workflows/pages.yml
└── dist/               執行 npm run build 後產生的發布資料夾
```

## 素材、影片與待確認事項

| 素材 | 來源／現況 |
|---|---|
| 主要故事 | 教師提供的 2026 公版簡報與六份官方故事卡 |
| 原始肖像 | 五位 © Private；Ruth López © CRISTOSAL；來源與版權記錄於 data/asset-credits.json |
| 2026 影片 | yQ4EclnUENA；2026 官方頁 iframe、YouTube oEmbed 與發布日期交叉核對 |
| 發布者 | 國際特赦組織台灣分會 Amnesty International Taiwan，@TWAmnesty |
| 影片日期 | 2026-10-22；核對日 2026-12-03 |
| 2024 備用影片 | yH7qpdX1by0；保留正確 2024 標示，未用來冒充今年官方影片 |
| 人物專屬影片 | 六支教師提供的官方影片，已核對標題及發布者，置於各人物 Discover 階段 |
| 地圖 | Natural Earth 1:110m 公有領域陸地資料，本機載入，不使用外部地圖 API |
| AI 靜物 | 內建 image_gen 生成，已存入 assets/illustrations 並實際使用；沒有生成人物肖像 |
| 公開授權 | 公開部署前，需教師確認官方教材、PDF、封面及第三方攝影的公開重製授權 |
| 最新寄送指引 | 實際寄出前由師生核對官方指引；網站不寄信、不發文 |

官方影片：[2026 版本](https://www.youtube.com/watch?v=yQ4EclnUENA)、[2024 備用](https://www.youtube.com/watch?v=yH7qpdX1by0)。

官方活動來源：[2026 寫信馬拉松](https://www.amnesty.tw/take-action/writeforrights/2026)、[寫信馬拉松介紹](https://www.amnesty.tw/take-action/writeforrights/about)。

詳見 [來源與差異紀錄](docs/來源與差異紀錄.md) 與 [圖像生成提示詞](docs/imagegen-prompts.md)。

## 教師更新內容的方法

建議先備份 data 資料夾，使用 VS Code 或其他純文字編輯器。JSON 必須使用雙引號，最後一個項目後不要加逗號。學生草稿不在專案檔案中，不會因修改 JSON 自動上傳。

| 想修改什麼 | 修改位置 | 注意事項 |
|---|---|---|
| 人物故事／時間軸 | data/stories.json 的 basic、standard、zh、timeline | 不補造日期；區分指控與評估；更新 sourceVersion |
| 人物訴求與收信人 | recipient、greeting、appeal、appealFact、appealExample | 依官方最新版逐一核對；範例是獨立文字欄位，要同步更新 |
| 聲援寫作 | support、zhSupport、solidarity、safety、safetyEn | 坦尚尼亞寫給家人；馬利政府信保留安全提醒 |
| 官方影片 | data/videos.json 的 primary | 更新 id、title、publisher、year、publishedAt、verification、verifiedAt；先核對真實 ID |
| 英文程度 | basic／standard 段落陣列 | Basic 100–130 字；Standard 150–180 字；以高中可理解語言忠實改寫 |
| 重點字彙 | 故事 vocab 與 data/vocabulary.json | 每案 4–6 個；字彙字串須與定義鍵名一致 |
| 人權條文 | rights 陣列、links 陣列、data/rights.json | rights 與 links 順序、長度需一致；避免所有案例一律套同條文 |
| 照片與 PDF | portrait、poster、pdf 相對路徑 | 官方照片保留比例、正確 alt 與版權；不以 AI 肖像替代 |
| 配色、字級 | css/styles.css | 留意手機、投影與對比度 |

例如更新影片時，primary.id 只放 YouTube ID「yQ4EclnUENA」，不要放整段網址。網站會自動組成隱私 iframe 與外部觀看連結。

### 新增或移除人物

1. 複製 stories.json 中一個完整人物物件，設定唯一 id。
2. 填入中英文姓名、國家、兩種英文閱讀、中文、情境、時間軸、字彙、權利、理解題、反思與兩種寫信範例。
3. theme 使用 voice、family 或 choice；coords 使用 [經度, 緯度]，僅作國家／地區示意。
4. 將官方肖像、封面與 PDF 放入相應 assets 子資料夾，填入正確相對路徑。
5. 在 asset-credits.json 加入相同 id、source、documentId、portraitCopyright 等來源資料。
6. 保存後重新整理；故事卡、寫信選單、護照與地圖會依資料產生。新增密集地區時，可在 js/map.js 的 offsets 調整標記引線。
7. 若案例總數改變，首頁品牌文案「Six Stories」與目前六案專用驗收名單也需調整；核心畫面不必重寫。
8. 執行檢查，重新走過手機與桌面流程，再更新來源紀錄。

scripts/build_content.py 是本次初版資料的重建腳本。教師直接修改 JSON 後，不要再執行此腳本，以免還原成初版內容。更換來源時，請保留舊版本與差異紀錄。

## 測試與截圖

| 命令／檔案 | 用途 |
|---|---|
| npm run check | 驗證六案結構、字數、資料關聯、安全重點與本機資源存在 |
| npm test | Playwright 實際瀏覽器驗收；需已有 Playwright 與 Microsoft Edge |
| node tests/verify-media.mjs | 影片容器／metadata、首頁視窗截圖、實際列印 PDF 預覽 |
| tests/results.json | 詳細瀏覽器測試結果 |
| tests/content-check.json | 各案故事、情境與範例字數 |
| tests/media-check.json | 外部影片與列印查核記錄 |
| screenshots/ | 桌面、手機首頁、故事、地圖、寫信截圖 |
| docs/測試報告.md | 教師可讀的測試摘要與驗證界線 |

測試涵蓋 1920×1080、1366×768、768×1024、390×844。測試程式使用獨立瀏覽器設定檔，不會清除教師日常瀏覽器的資料。

本機已使用 Codex 隨附 Playwright。如需在另一台電腦重跑，可在此資料夾安裝開發依賴 npm install --save-dev playwright，並使用已安裝的 Edge；或以 PLAYWRIGHT_CHANNEL 設定其他可用瀏覽器。這些測試依賴不需要上傳到 GitHub Pages。

## GitHub Pages 部署指南

本次沒有執行下列上傳或發布步驟。請先完成素材授權與內容確認。

1. 確認官方教材、PDF、人物與情境攝影可公開重製；必要時先取得權利人授權。
2. 在本機執行 npm run check 與 npm test，確認內容及互動。
3. 執行 npm run build。dist 只包含 index.html、css、js、data、assets 與 .nojekyll，不包含 source-materials、tmp、測試或學生紀錄。
4. 由教師建立 GitHub repository，將網站專案的程式、data、assets、scripts、tests、package.json 與 .github 等上傳；不要上傳 source-materials、tmp 或 node_modules。Git 上傳時 .gitignore 會排除原始來源；手動網頁拖曳上傳請自行避開這些資料夾。
5. Repository Settings → Pages → Source 選 GitHub Actions。
6. Actions → Publish approved classroom website → Run workflow，手動啟動發布。
7. 等待兩個工作成功後，開啟 Pages 提供的網址，例如 https://帳號.github.io/W4R2026/。
8. 用手機檢查故事卡、地圖、PDF、影片與草稿。首次使用 GitHub Pages 不會自動帶入本機網址的草稿。

workflow 只設定 workflow_dispatch 手動發布，沒有設定 push 自動上線。公開之前的最終選擇由教師掌握。

若採另一種部署服務，也只上傳 dist 的內容。所有網站路徑皆為相對路徑，已測試 repository 子路徑。dist 包含供閱讀的六份故事卡 PDF，所以仍須先確認其公開使用授權。

## 教學與來源文件

| 文件 | 內容 |
|---|---|
| [教師操作說明](docs/教師操作說明.md) | 50 分鐘安排、提問串、分層閱讀、草稿與隱私說明 |
| [來源與差異紀錄](docs/來源與差異紀錄.md) | 官方資料、影片查核、原卡差異與授權待辦 |
| [圖像生成紀錄](docs/imagegen-prompts.md) | 最終資產位置、使用工具、完整提示詞 |
| [測試報告](docs/測試報告.md) | 實測結果與外部環境限制 |

