# StoryIsle 示範頁

線上版：https://youchenjiang.github.io/app-storyisle/

純前端的示範，three.js 畫的 3D 群島。朋友、照片、小說內容都是寫死的假資料，沒有後端，不會傳出任何東西。

- `src/`：原始碼。`index.html`、`js/main.js`（場景、狀態、互動）、`js/art.js`（低多邊形模型、水面、橋）、`js/photos.js`（畫出來的照片）、`js/sfx.js`（用 WebAudio 合成的音效）、`fonts/`。
- `dist/`：打包好的頁面，`js/app.js` 一個檔案包含全部程式和 three.js。
- `test/pick-test.mjs`：「選照片、確認手機猜的對不對」流程的自動測試。

## 直接開

```sh
npx serve dist
```

## 改完重新打包

```sh
npm install
npm run build
```

`npm run build` 會把 three.js 從 `node_modules` 複製到 `src/vendor/`（不進版控），再用 esbuild 打包成 `dist/`。版本固定在 three 0.188.0、esbuild 0.28.2，用這兩個版本打包出來的結果和 `dist/` 裡現有的檔案完全相同。

打包後 `src/` 也可以不經打包直接開：`npx serve src`。

## 測試腳本

`test/pick-test.mjs` 另外需要 `puppeteer-core` 和 `@sparticuz/chromium`，而且預設頁面開在 `http://127.0.0.1:8381`。這兩個套件沒有寫進 `package.json`，要跑再自己裝。

## 字型

頁面實際用到的只有 DM Sans 和 Lora。`fonts/` 裡的 Fredoka 和 Nunito 是換畫風之前留下來的，現在沒有用到。

## 沒測過的

實體手機和 Safari 都沒測過，只在無頭的 Chromium 裡跑過。
