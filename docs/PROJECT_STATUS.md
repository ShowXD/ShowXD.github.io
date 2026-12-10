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
| #3 建立 lint 與測試的 CI 品質門檻 | `feature/ci-quality-gate` | 已實作並驗證，未推送；CI 尚未在 GitHub 上實際執行 |
| #4 移除 PWA、清理舊 Service Worker 及未使用的依賴 | 未建立 | 待辦 |
| #5 移除聯絡表單與裝飾性特效 | 未建立 | 待辦 |
| #6 依新版設計規範重建頁面版面 | 未建立 | 待辦 |
| #7 補齊 SEO 與語系 metadata | 未建立 | 待辦 |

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

## 已知問題（之後的 issue 處理）

- `prettier` 與 `format` script 仍存在，但沒有設定檔，預設風格（雙引號、分號）與 ESLint 的格式規則衝突，執行 `npm run format` 會改寫整個 `src/`。建議移除，由 ESLint 負責格式（需確認，屬依賴變更）。
- 測試檔被 `tsconfig.app.json` 排除，不在 typecheck 範圍內；目前由 vitest 執行時發現錯誤。
- `<html lang>` 初始值寫死為 `zh-TW`，預設語系卻是 `en`（#7）。
- 線上版本有註冊 `/sw.js`，移除 PWA 時必須提供自我解除的 `sw.js`（#4）。
- `StatCounter.vue` 已不再被引用，留待 #5 一併移除。
- `public/images/avatar.jpg` 已不再被引用但仍會被部署，是否刪除待確認（見下方 #13）。
- README 仍提到 Formspree 聯絡表單（#5）。
- `@unocss/preset-web-fonts` 在 #2 後已不再使用，移除依賴時一併處理（#4）。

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
15. 興趣區塊要具體列出作品或地點，或只寫一句概括。

## 下一步

1. 確認後推送 `feature/ci-quality-gate`，開 PR 合併 #3，並確認 GitHub Actions 部署成功。
2. 從最新的 `main` 建立 #4 分支：移除 PWA、提供自我解除的 `sw.js`、移除未使用依賴（含 `@unocss/preset-web-fonts`）。
