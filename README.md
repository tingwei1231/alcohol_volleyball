# 酒精排球 Alcohol Volleyball

2026/12/11（五）晚上 7:00 於三場舉辦。活動主頁提供比賽規則、酒單、猜拳分組與遊戲牌介紹，另有一個獨立的主持人抽牌頁。網站使用純 HTML、CSS 和 JavaScript，無需安裝套件或建置。

## 本機預覽

- 開啟 [index.html](./index.html) 查看活動主頁。
- 開啟 [draw.html](./draw.html) 查看主持人抽牌頁。牌組開關預設關閉，此時頁面會顯示活動當天開放的提示。

## 部署到 GitHub Pages

1. 在 GitHub 建立一個空的 repository。若本機資料夾尚未初始化 Git，在專案目錄執行以下指令，將 `OWNER` 和 `REPOSITORY` 換成實際名稱。

   ```bash
   git init -b main
   git add index.html draw.html style.css cards.js main.js draw.js .nojekyll README.md
   git commit -m "Add Alcohol Volleyball website"
   git remote add origin https://github.com/OWNER/REPOSITORY.git
   git push -u origin main
   ```

2. 進入 repository 的 **Settings → Pages**，在 **Source** 選擇 **Deploy from a branch**，再選擇 **main** 和 **/(root)**，按下 **Save**。 [GitHub Pages 官方設定說明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
3. 部署完成後，從 Pages 設定頁取得活動主頁網址。將網址尾端接上 `draw.html`（以斜線分隔），即可將抽牌頁連結提供給主持人。

## 活動當天開放遊戲牌

1. 在 [cards.js](./cards.js) 將 `const SHOW_GAME_CARDS = false;` 改成 `const SHOW_GAME_CARDS = true;`。
2. 提交變更並推送到 GitHub Pages 的發布分支。部署完成後，主頁會顯示遊戲牌介紹和導覽連結，主持人頁會開放抽牌。
3. 主持人使用同一台手機的同一個瀏覽器抽牌。重新整理或關閉後再開啟，會保留上次牌面與剩餘牌庫。抽完第 15 張後會保留牌面，下次按「抽取遊戲牌」時自動開始新一輪。按「重新洗牌」並確認後，會清空牌面並重置為 15 張。

牌組開關控制頁面顯示，活動前仍可從前端原始碼讀取牌組內容。抽牌功能開放後，持有抽牌頁網址的人都可開啟。

## 更新活動內容

| 項目 | 檔案 |
| --- | --- |
| 活動資訊、比賽規則與分組流程 | [index.html](./index.html) |
| 酒單與猜拳名單 | [main.js](./main.js) |
| 牌組開關、牌名、文字與圖片 | [cards.js](./cards.js) |
| 色彩、排版與翻牌樣式 | [style.css](./style.css) |

要替換猜拳名單，修改 `main.js` 中各組的單字代號。要補上牌面圖片，在 `cards.js` 對應卡牌的第三欄填入相對路徑，例如 `./images/dizzy.webp`，並一併上傳圖片。主頁與抽牌頁會使用同一份圖片設定。
