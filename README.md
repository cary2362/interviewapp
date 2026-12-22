# 桃勤面試複習（PWA + Firebase）

桃園航勤運務員面試複習網頁 App：公司概況、經營理念、九大服務、71 家合作航空、官網最新消息同步、三位面試者經驗、題庫練習、筆試練習、地勤必考單字卡、英文廣播朗讀、航空代字。
可以在手機「加到主畫面」當 App 使用；登入 Google 後，單字進度、題庫回答、準備清單、已讀公告會在手機和電腦之間同步。

## 檔案

| 路徑 | 用途 |
|---|---|
| `index.html`, `css/`, `js/`, `icons/`, `manifest.webmanifest`, `sw.js` | App 本體（放上 GitHub Pages 的就是這些） |
| `js/data.js` | **複習內容都在這裡**（服務、航空、單字、題庫、練習題、公告快照） |
| `js/config.js` | **Firebase 設定填這裡**（`null` = 本機模式） |
| `js/store.js` | 本機儲存與 Firestore 同步（`users/{uid}/progress/main`） |
| `js/srs.js` | 智慧複習的排程（隔 1、2、4、7、14、30 天）、單字對答案、每日選擇題（每天 5 題，答錯隔天再考） |
| `js/mock.js` | 模擬筆試：出題、計時、計分、訂正（題型來自面試經驗，時間與配分自訂） |
| `js/ui.js` | 介面元件：換頁動畫、底部面板、對話框、提示訊息（做法和股票帳、旅帳相同） |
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
有新公告就顯示 NEW 與「公告」分頁上的紅色數字。連不上時顯示上次存下的清單。

## 更新網站

改完 commit + push；並把 `sw.js` 的 `CACHE` 版本號和 `index.html` 裡 `app.css?v=`、`app.js?v=` 的版本號一起 +1，手機和電腦才不會新舊檔案混用。
