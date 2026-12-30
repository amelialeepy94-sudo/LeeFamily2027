# 李氏佛堂｜設壇安座電子邀請網站

## 內容
- 手機優先電子邀請函
- 典禮資訊及流程
- 姓名與祝福留言表單
- Supabase 儲存及跨裝置即時祝福牆（需完成以下設定）

## 先設定即時留言資料庫
1. 到 https://supabase.com 建立免費專案。
2. 打開 SQL Editor，貼上並執行 `supabase-setup.sql`。
3. 到 Project Settings → API，複製 Project URL 及 anon/public key（或 publishable key）。
4. 編輯 `script.js` 最上方：
   - `YOUR_SUPABASE_PROJECT_URL`
   - `YOUR_SUPABASE_ANON_OR_PUBLISHABLE_KEY`
5. 儲存後再上傳 GitHub。

注意：前端只能使用 anon/public/publishable key，絕不可放 service_role 或 secret key。公開讀取政策代表任何訪客都能看到留言；請勿收集敏感個人資料。若要先審核留言，需另加管理介面及審核欄位。

## 發布到 GitHub Pages
1. 建立 GitHub repository，例如 `li-family-altar`.
2. 上傳 `index.html`、`style.css`、`script.js`。
3. Repository → Settings → Pages。
4. Build and deployment 選 Deploy from a branch。
5. Branch 選 `main`，資料夾選 `/ (root)`，按 Save。
6. 等待 GitHub Pages 發布，使用顯示的 `https://你的帳號.github.io/專案名稱/` 網址。
7. 用該網址製作 QR Code，印在現場桌卡或海報上。

## 大螢幕展示
開啟同一個 GitHub Pages 網址並捲動至「祝福牆」。訪客送出留言後，畫面會透過 Supabase Realtime 更新；另有每 10 秒同步一次的備援。
