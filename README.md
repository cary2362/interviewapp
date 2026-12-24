# 桃勤面試複習（PWA + Firebase）

桃園航勤運務員面試複習網頁 App，分成五頁：

- **總覽**：今天的準備進度、連續天數、5 項今日任務
- **練習**：筆試（模擬筆試、每日選擇題、每日中英互翻、公司題默寫、段落英翻中）和口說（整場模擬面試、單題練習、廣播朗讀、英文代字）
- **單字**：地勤必考單字卡（依分類收合）、句子中翻英
- **面試**：流程與準備清單、三位面試者經驗、題庫
- **公司**：概況、經營理念、九大服務、71 家合作航空、官網公告同步

可以在手機「加到主畫面」當 App 使用；登入 Google 後，單字進度、題庫回答、準備清單、練習紀錄、今日任務、已讀公告會在手機和電腦之間同步。

## 檔案

| 路徑 | 用途 |
|---|---|
| `index.html`, `css/`, `js/`, `icons/`, `manifest.webmanifest`, `sw.js` | App 本體（放上 GitHub Pages 的就是這些） |
| `js/data.js` | **複習內容都在這裡**（服務、航空、單字、題庫、練習題、公告快照） |
| `js/config.js` | **Firebase 設定填這裡**（`null` = 本機模式） |
| `js/store.js` | 本機儲存與 Firestore 同步（`users/{uid}/progress/main`） |
| `js/srs.js` | 智慧複習的排程（隔 1、2、4、7、14、30 天）、單字對答案、每日選擇題（每天 5 題，答錯隔天再考）、互翻和默寫的出題順序、連續天數 |
| `js/mock.js` | 模擬筆試：出題、計時、計分、訂正（題型來自面試經驗，時間與配分自訂） |
| `js/interview.js` | 整場模擬面試：朗讀 → 自我介紹 → 連問 5 題 → 反問，每題倒數（秒數自訂，不留紀錄）；單題練習 |
| `js/drill.js` | 每日中英互翻（自己評分）、公司題默寫（自動對答案） |
| `js/ui.js` | 介面元件：換頁動畫、底部面板、放大的明細卡、對話框、頂部提示膠囊、滾動數字（做法和股票帳、旅帳相同） |
| `CLAUDE.md` | 給 Claude 看的工作說明：固定規則、已決定的事、待辦、踩過的坑 |
| `firestore.rules` | 資料庫安全規則（貼到 Firebase 主控台） |
| `Screenshot_*.jpg` | 面試趣截圖（**不會**上傳 GitHub） |
| `serve.ps1` | 本機測試：`.\serve.ps1` 後開 http://localhost:5173 |

## 一、設定 Firebase（新專案 interviewapp，約 10 分鐘）

1. https://console.firebase.google.com →「建立專案」→ 名稱 `interviewapp` → Google Analytics 關掉。
2. **Authentication** →「開始使用」→「登入方式」→ 啟用 **Google** → 選支援電子郵件 → 儲存。
3. **Firestore Database** →「建立資料庫」→ 位置 `asia-east1 (台灣)` →「以正式版模式啟動」。
   建好後到「規則」分頁，把 `firestore.rules` 的內容整個貼上 →「發布」。
4. 齒輪「專案設定」→ 下方「你的應用程式」→ `</>`（網頁）→ 暱稱 `interviewapp`，**不用**勾 Hosting → 註冊。
   把畫面上 `const firebaseConfig = { ... }` 整段複製給 Claude。
5. 「Authentication → 設定 → 授權網域」新增 `cary2362.github.io`。

## 二、GitHub Pages

網址：`https://cary2362.github.io/interviewapp/`

## 三、裝到手機

Chrome / Samsung Internet 開網址 → 選單 →「加到主畫面／安裝應用程式」。

## 官網最新消息怎麼同步

每次打開 App（間隔 30 分鐘以上）會透過 `r.jina.ai` 讀取 https://www.tias.com.tw/news 的清單，
有新公告就顯示 NEW 與「公司」分頁上的紅色數字。連不上時顯示上次存下的清單。

## 更新網站

改完 commit + push；並把四個版本號一起 +1：`sw.js` 的 `CACHE`、`js/app.js` 的 `VERSION`、`index.html` 的 `app.css?v=` 和 `app.js?v=`，手機和電腦才不會新舊檔案混用。
