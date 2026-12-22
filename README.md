# Zhao Anni 作品集 / Portfolio

純靜態網站。解壓後直接開啟 `index.html` 即可預覽。繁中是預設語言，右上角可以切換英文。網站可放在 GitHub Pages 的專案子路徑。

## GitHub Pages

1. 把本資料夾中的所有檔案上傳至 GitHub repository 的根目錄，保留 `assets/` 目錄及 `.nojekyll`。
2. 在 repository 的 **Settings → Pages** 選擇 **Deploy from a branch**，選 `main` 和 `/ (root)`，儲存。
3. GitHub Pages 會在同一頁顯示網站網址。

頁面使用可直接分享的分類連結，例如 `#promotion`、`#stage`、`#design`、`#media`、`#photo` 和 `#experience`。英文版可以用 `?lang=en#promotion` 等網址分享。

## 編輯

- `works.js` 存放各案例的中英文、圖片和觀看連結。
- `app.js` 存放首頁介紹和電郵。
- `style.css` 存放版式與色彩。
- `assets/` 存放網站展示用圖片。

`Jasmine` 依你提供的 YouTube 連結做外部觀看按鈕。GitHub Pages 上線後，網站訪客可以點開這個不公開影片連結。若要移除，刪除 `works.js` 中該作品的 `link` 與 `action`。
