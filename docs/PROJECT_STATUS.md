# 專案狀態

最後更新：2026-12-10

## 目前目標

依 CLAUDE.md 將個人網站重構為以真實內容為基礎、具個人辨識度的技術作品集。
採資訊架構方案 A（單頁），暫不引入 vite-ssg；之後若技術文章或專案個案頁增加，再評估多頁與預渲染。

## Issue 與進度

| Issue | 分支 | 狀態 |
|---|---|---|
| #1 移除虛構內容並導入真實個人資料 | `fix/remove-fabricated-content` | 已合併（PR #8，`453eee3`），issue 已關閉 |
| #2 建立 ShowXD 專屬設計規範與設計 token | `feature/design-system` | 已合併（PR #9，`5e112cb`），issue 已關閉 |
| #3 建立 lint 與測試的 CI 品質門檻 | `feature/ci-quality-gate` | 已合併（PR #10，`5eae724`），issue 已關閉；含新門檻的部署已成功 |
| #4 移除 PWA、清理舊 Service Worker 及未使用的依賴 | `refactor/remove-pwa` | 已合併（PR #11，`385e4e9`），issue 已關閉；部署成功，gh-pages 已無 manifest 與 Workbox 檔案 |
| #5 移除聯絡表單與裝飾性特效 | `refactor/remove-decorative-effects` | 已合併（PR #12，`7392d22`），issue 已關閉；部署成功 |
| #6 依新版設計規範重建頁面版面 | `feature/redesign-layout` | 已合併（PR #13，`4b97511`），issue 已關閉；部署成功 |
| #7 補齊 SEO 與語系 metadata | `feature/seo-metadata` | 已合併（PR #14，`ad2e5b2`），issue 已關閉；部署成功，正式網站的 lang、canonical、OG 圖、sitemap、favicon 已確認 |

各分支在前一個合併後，再從最新的 `main` 建立。

## #1 已完成內容

- 移除虛構的經歷、學歷、專案、統計數字、技能百分比、頭像引用與未確認的 Email、X 帳號。
- 經歷、專案、技能改用真實資料；文字放在 `src/locales`，未確認的單位與期間不顯示。
- 技能分成實務使用（`skills`）與學習中（`exploringTopics`）。
- 刪除 `src/data/profile.ts`、`src/components/skills/SkillBar.vue`。
- 改寫 `src/__tests__/data.test.ts`：中英 key 結構一致、內容完整、學習中技能不混入實務技能、連結皆為 https。

驗證結果：`npx vue-tsc --noEmit -p tsconfig.app.json` 通過；`npx vitest run` 11/11 通過；`npm run build` 通過；
以 preview 在 1280px 與手機寬度檢查中英文內容，沒有殘留範本內容、沒有水平溢出。

## #2 已完成內容

- 原 Linear 擷取版 DESIGN.md 移至 `docs/design/linear-reference.md`；新版 `DESIGN.md` 為 ShowXD 規範（Graphite & Steel Blue，對比度已計算並記錄於文件）。
- `uno.config.ts` 為唯一 token 來源，同時輸出 UnoCSS 色彩與 `:root` CSS 變數；刪除 `src/styles/variables.css`。
- 舊配色與舊 shortcuts 標為 legacy 暫留，讓現有畫面維持原樣；#6 遷移元件後刪除。
- 圓角 token 只輸出為 CSS 變數，暫不放進 `theme.borderRadius`，避免改變現有 `rounded-*` 的外觀。
- 字型改為 self-host：`public/fonts` 內含 Inter（variable 400–600，latin、latin-ext）與 JetBrains Mono 400（latin）及 OFL 授權檔；移除 Google Fonts 與 preconnect。中文使用系統字型。
- 元件中寫死的字型名稱改為 `var(--font-sans)`／`var(--font-mono)`；Space Grotesk 不再使用。

驗證結果：`vue-tsc -p tsconfig.app.json` 與 `-p tsconfig.node.json` 通過；vitest 11/11 通過；build 通過；
dist 中所有 `var(--*)` 都有定義、沒有 Google Fonts 引用；以 preview 確認字型從本機載入、沒有外部請求，舊畫面維持不變。
未執行 `npx @google/design.md lint`：需要下載並執行外部套件，未經同意不執行。

## #3 已完成內容

- 新增 `eslint.config.js`（使用已安裝的 `@antfu/eslint-config`，未新增依賴）。
- `typecheck` 改為 `vue-tsc -b`。原本的 `vue-tsc --noEmit` 只檢查 `files: []` 的根 tsconfig，實測刻意放入的型別錯誤仍以 exit 0 通過；`-b` 能正確抓到。
- `lint` 改為只回報、不修改；新增 `lint:fix`。
- 既有違規以自動修正處理（獨立 commit），只有格式或等價改寫；`playwright.config.ts` 改為明確 `import process`。
- 部署 workflow 在 typecheck 前後加入 Lint 與 `npx vitest run`。

驗證結果：`CI=true npm run lint`、`npm run typecheck`、vitest 11/11、build 均通過。
注意：本機在編輯器環境執行 ESLint 時，antfu 會停用部分規則；要和 CI 一致，請加上 `CI=true`。

## #4 已完成內容

- 移除 `vite-plugin-pwa`、manifest 與 apple-touch-icon 連結，以及 `vite.config.ts` 中 three、gsap 的 manualChunks。
- 新增自我解除的 `public/sw.js`：舊訪客的瀏覽器更新 SW 時取得此檔，刪除 `workbox-` 開頭的快取、解除註冊並重新載入頁面。只刪除 Workbox 快取，因為同一 origin 下的其他 GitHub Pages 專案共用快取空間。
- **`public/sw.js` 至少保留到 2027-06，之後再刪除。**
- 移除未使用的依賴（皆已確認沒有引用）：`vite-plugin-pwa`、`three`、`gsap`、`@vueuse/motion`、`@vueuse/core`、`@unocss/preset-web-fonts`、`prettier`（含 `format` script）、`@unocss/preset-attributify`、`@unocss/preset-icons`、`@unocss/preset-uno`、`@unocss/transformer-directives`、`@vue/tsconfig`。
- lockfile 以 `npm uninstall` 重新產生：比對後沒有任何套件版本變動、沒有新增套件，只移除 330 個套件。

驗證結果：lint、typecheck、vitest 11/11、build 均通過；dist 沒有 manifest 或 registerSW。
遷移測試：以目前線上的 `gh-pages` build 在 localhost 註冊舊 SW（確認有 `workbox-precache` 快取），再於同 origin 改為提供新 build 並重新整理，
結果 SW 已解除註冊、不再控制頁面、Workbox 快取被刪除、另外建立的非 Workbox 快取保留，頁面顯示新版本。

## #5 已完成內容

- 刪除 `ContactForm`、`ParticleBackground`、`TypewriterText`、`CustomCursor`、`GlowCard`、`ScrollToTop`、`StatCounter` 元件，以及 `useCursor`、`useReducedMotion` composable。
- Hero 移除粒子背景、漸層與彈跳動畫；tagline 改為靜態文字（以 ` · ` 串接），保留捲動指示按鈕（是否保留於 #6 決定）。
- Contact 只保留社群連結，移除表單與 `contact.form` 翻譯字串。
- 移除未使用的 `useStaggerAnimation`、`scrollToTop`（及其測試）、`main.css` 中的 `.gradient-text`／`.glass`／`.glow-*`，以及 `uno.config.ts` 的 `glow-*`、`z-cursor` 變數與 `gradient-pink`、`glow-card` shortcuts。
- README 中英文移除 Formspree、粒子、打字機、自訂游標、聯絡表單的描述。

驗證結果：`CI=true npm run lint`、`npm run typecheck`、vitest 10/10（少 1 個是刪除的 `scrollToTop` 測試）、build 均通過；
dist 中所有 `var(--*)` 都有定義，src 與 dist 沒有 Formspree 或已刪除元件的引用。

## #6 已完成內容

- 區塊依序為 Hero（`#top`）、Principles、Work、Experience、Toolbox、Beyond Code、Contact；About 併入 Hero 並刪除 `AboutSection.vue`。
- 導覽改為 `<a href="#id">`，每個區塊都能 deep link；`useSmoothScroll` 與 `useScrollAnimation` 刪除（捲動交給瀏覽器與 `scroll-margin-top`；不再有進場動畫，內容不依賴動畫才顯示）。
- `useActiveSection` 改用導覽列下方的偵測帶判斷目前區塊，避免區塊高於視窗時永遠不會觸發。
- Navbar 重寫：56px sticky、active 項目用 accent 底線；768px 以下改為選單按鈕（`aria-expanded`、Esc 關閉並把焦點還給按鈕）；刪除 `MobileMenu.vue`。
- 無障礙：skip link（第一個可聚焦元素）、全站 focus ring、觸控目標至少 44px、標題階層 h1 → h2 → h3、專案篩選改用 `fieldset` + `legend`、外部連結附「在新分頁開啟」的螢幕閱讀器文字。
- `uno.config.ts`：刪除 legacy 配色與 shortcuts；`presetUno` 改為 `presetWind3`（同一實作的新名稱）；radius 對應到 `rounded-*`；新增 `type-*` 字級與 `container-page`、`section-block`、`card`、`tag`、`text-link`、`btn-*` shortcuts；`src/data` 納入 UnoCSS 掃描（社群圖示 class 定義在這裡，之前沒有被產生）。
- reset 由 `normalize.css` 改為同套件的 `tailwind.css`：normalize 不設定 `border-style` 也不重設按鈕，導致 `border` utility 無效、按鈕有灰底。
- CJK：`:lang(zh-TW)` 下標題字距 0、內文行高 1.75、mono 樣式改用 sans；`i18n.ts` 啟動時同步 `<html lang>`，讓這些規則在首次渲染就生效。中文 bio 改為單行字串，避免句號後出現多餘空白。
- Toolbox 改為依類別分組一次全部顯示（不再需要篩選）；學習中主題以虛線 tag 的獨立區塊呈現。
- 新增 `e2e/smoke.spec.ts`（skip link、導覽到六個區塊、語系切換與 `<html lang>`、中英文無水平溢出）；`vitest.config.ts` 限定 `src/**`，避免 Vitest 誤抓 Playwright 測試。
- README 與 DESIGN.md「Implementation status」同步更新。

驗證結果：`CI=true npm run lint`、`npm run typecheck`、vitest 9/9、`npm run build`、`playwright test` 10/10（Desktop Chrome、Pixel 5）均通過；
dist 中所有 `var(--*)` 都有定義、沒有舊配色。以 preview 檢查 375（中文、選單展開）、768（中英文）、1280、1440 px：無水平溢出、768px 英文導覽放得下、目前區塊標示正確。
本機原本沒有 Playwright 瀏覽器，已以 `npx playwright install chromium` 安裝（使用者快取，不影響專案檔案）。

## #7 已完成內容

- `index.html`：`lang="en"`（預設語系）、canonical、Open Graph（`profile`）、Twitter card、`theme-color` 改為 canvas 色；favicon 改為 `public/favicon.svg`。
- JSON-LD `Person` 只放已確認的事實：姓名、中文名與 ShowXD、職稱 Software Engineer、網址、逢甲大學、GitHub 與 LinkedIn。
- 社群預覽圖 `public/og-image.png`（1200×630）：以站上自架字型與 design token 渲染後截圖，內容只有姓名、職稱與網址。
- 新增 `public/sitemap.xml`（單一 URL；語系由前端切換，沒有獨立網址，所以不加 hreflang）；`robots.txt` 原本已指向 sitemap，不需修改。
- `App.vue` 以 `watchEffect` 依語系同步 `<html lang>`、`document.title`、meta description；`localStorage` 中不支援的語系值改回 `en`。
- `@unhead/vue` 未被使用，依決定以 `npm uninstall` 移除（lockfile 只刪除該套件及其相依，沒有其他版本變動）。
- e2e 新增 title／description 同步與不支援語系的 fallback 測試。

驗證結果：lint、typecheck、vitest 9/9、build、`playwright test` 12/12 均通過；dist 的 `index.html` 含正確 lang、canonical、og:image，JSON-LD 可解析；preview 上 `og-image.png`、`sitemap.xml`、`favicon.svg` 均回應 200 且 content type 正確。
Lighthouse（preview、navigation 模式）：手機與桌面皆為 Accessibility 100、Best Practices 100、SEO 100。唯一未通過的是 Agentic Browsing 類別的 `llms.txt`，不在本 issue 範圍。

## 已知問題（之後的 issue 處理）

- 測試檔被 `tsconfig.app.json` 排除，不在 typecheck 範圍內；目前由 vitest 執行時發現錯誤。
- 爬蟲看到的 meta 與 OG 只有英文版；中文版只在前端切換，沒有獨立網址。
- 社群預覽圖是靜態檔，姓名或職稱改變時需要重新產生。
- e2e 測試尚未加入 CI（需要在 workflow 安裝瀏覽器，屬 CI 變更，待決定）。
- 專案標題只有英文（`src/data/projects.ts`），中文版也顯示英文標題。
- `public/images/avatar.jpg` 已不再被引用但仍會被部署，是否刪除待確認（見下方 #13）。

## 待確認資訊

未確認前，對應欄位不顯示，不阻擋開發。

1. 英文姓名拼法（目前沿用 `Xue Yi-Zhan`）；是否使用「阿薛」。
2. 公開的 Email。
3. 現職：是否公開公司名稱、確切職稱、到職年月。
4. 碩士：在學年份、論文正式名稱（中英文）、是否提及指導教授或實驗室。
5. AI 程式教育平台：是否有公開網址或 repo、微調的模型。
6. 神經網路模型比較：比較的模型、是否發表、是否提及合作教授。
7. 教授的 Django 網站：能否寫出網站或單位名稱。
8. 大學：校名與年份。
9. 牛奶產量預測競賽：正式名稱、主辦單位、年份。
10. CPE：是否顯示分數或級別。
11. Jetson Nano、Arduino 專案：年份、個人或團隊、負責部分、是否有 repo 或照片。
12. 即時影像串流專案：公開程度，以及可列出的技術名詞（目前不列任何技術標籤）。
13. `public/images/avatar.jpg` 是否為本人照片、可否公開；不使用的話是否刪除。
14. 顯示的地點（目前為「台灣」；出生地不建議公開）。
15. 興趣區塊要具體列出作品或地點，或只寫一句概括（目前只列四個類別）。
16. Principles 四條原則的說明句是依原則名稱撰寫的，請確認用詞是否符合本人想法。

## 下一步

#1–#7 全部完成並部署。

1. 依「待確認資訊」清單補齊內容（姓名拼法、Email、現職、學歷細節等）。
2. 用社群平台的分享預覽工具確認正式網站的 OG 圖片。
3. 評估：e2e 加入 CI、專案標題中文版、`llms.txt`、刪除未使用的 `public/images/avatar.jpg`。
