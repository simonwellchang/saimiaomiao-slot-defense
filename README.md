# 賽喵喵之拉霸防衛戰

**SaiMiaoMiao: Lucky Slot Defense** — v1.0.3

3×3 拉霸召喚守軍、抵擋一波波怪物的網頁防衛遊戲。作者：賽喵喵。

v1.0.3 更新：新增 8 種怪物（毒蘑菇、骷髏弓手、冰霜狼、翼石像鬼、暗影刺客、沼澤巨鱷、熔岩龜、機械傀儡）；指定職業卷價格調整為單格精華 1、雙格精華 3。

## 玩法

- 開局 60 金幣，拉霸一次 18 金幣，第一次必連線。
- 只有連線才召喚守軍；連線不返還金幣，金幣靠擊殺怪物與過波獲得。
- 守軍會自動戰鬥：近戰包抄、遠程後排開火、牧師治療兼攻擊。
- 每波場景與背景音樂不同；王波為血月魔王城。
- 支援桌機與手機（橫式／直式自適應）。

## 上傳到 GitHub

1. 在 GitHub 建立新的 repository（例如 `saimiao-slot-defense`）。
2. 把本資料夾內所有檔案上傳到 repository 根目錄。**注意：`index.html` 以相對路徑連結 favicon，下列 6 個檔案必須和 `index.html` 一起放在根目錄，缺一不可：`favicon.ico`、`favicon-16x16.png`、`favicon-32x32.png`、`android-chrome-192x192.png`、`android-chrome-512x512.png`、`apple-touch-icon.png`；PWA 檔案 `manifest.webmanifest`、`sw.js` 也必須和 `index.html` 同層放在根目錄，否則無法安裝；其餘為 `assets/`、`render.yaml`、`README.md`、`LICENSES.txt`。**
   - 網頁上傳：repo 頁面 **Add file → Upload files**，把檔案和 `assets` 資料夾一起拖進去，Commit。
   - 或用 git：`git init && git add . && git commit -m "SaiMiaoMiao Lucky Slot Defense" && git branch -M main && git remote add origin <你的 repo 網址> && git push -u origin main`
3. 之後更新遊戲：覆蓋 `index.html`（有新素材時連 `assets/` 一起覆蓋；favicon 檔案若已在根目錄不用重傳）再 Commit 即可。

## 部署到 Render

1. 到 [render.com](https://render.com) 登入，**New → Blueprint**（會讀 `render.yaml`）或 **New → Static Site** 連接你的 GitHub repo。
2. Static Site 設定：Build Command 留空，Publish Directory 填 `.`。
3. Deploy 完成後 Render 會給一個 `https://<名稱>.onrender.com` 網址，之後每次 push 到 GitHub 會自動重新部署。

## 或用 GitHub Pages

1. repo **Settings → Pages**。
2. Source 選 **Deploy from a branch**，Branch 選 `main`、資料夾選 `/ (root)`，Save。
3. 等一兩分鐘，網址會是 `https://<你的帳號>.github.io/<repo 名稱>/`。

## 本機遊玩

直接用瀏覽器開啟 `index.html` 即可（`assets/` 需放在同一層）。建議用本機伺服器或部署後遊玩，素材載入最穩定。

## 授權

見 `LICENSES.txt`。遊戲美術為原創像素圖，部分經 SpriteFusion Pixel Snapper（MIT）處理；本作與 Slotbound 無關聯，未使用其素材、名稱或介面。
