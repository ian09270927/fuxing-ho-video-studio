# 鏡頭配方與實作

本套件內有可執行的品牌杯範例，不需要先安裝整個上游工具即可輸出。完整鏡頭庫及工作台按需用 `node scripts/setup-upstream.mjs` 取得，固定在上游版本 `c358f0c84e17d731fd4b16a96b4389675c8dc4bd`，放入忽略提交的 vendor/video-shotcraft。

## 範例四鏡頭

| 卡名／變體 | 主動作與適配 | 精確範例路徑 |
| --- | --- | --- |
| spotlight-hero-card | 聚光鎖定→推近→輕抬→兩段掃描→落位。將 UI 卡片改為杯子，透視縮小至 6 度，淡框承托掃描。 | demos/opening/spotlight-hero-card/SpotlightHeroCard.tsx |
| depth-layer-moves · multiplane | 三層速度 0.35／0.7／1.4，130 幀滑軌，後段微浮起。 | demos/camera/depth-layer-moves/MultiplaneReal.tsx |
| quad-split-parallel-scenes | 四線錯拍。保留杯口字卡 6/11/16/21、杯耳推近37–47、文字14/30/49、整杯25與文案56；省略原 UI 的27/33/44/52狀態，屬簡化適配。 | demos/rhythm/quad-split-parallel-scenes/QuadSplitParallelScenes.tsx |
| logo-shrink-wordmark-lockup | 圓環收束→剎車→向左讓位→逐字入場→標語。換成概念星形與福星何大師字標。 | demos/outro/logo-shrink-wordmark-lockup/LogoShrinkWordmarkLockup.tsx |

這些路徑均相對上游 repo。卡片說明在 references/shots/ 的 opening、camera、rhythm、outro 對應資料夾；[官方動態樣片](https://vincentwei1021.github.io/video-shotcraft/) 可以先看效果。新的卡片選擇必須閱讀該卡與精確變體，不能憑名字猜動畫。

品牌杯範例已完成這四張卡的客製適配；要換主題可先改 assets/brand-tokens.json 的 example 欄位、public/mug.png 與 src/timeline.ts。圖片單角度轉成 2.5D，並沒有提供真正 3D 模型。

## 上游工作台

執行 `node scripts/open-workbench.mjs`。首次會安裝上游工作台套件，並把範例以 workbench.ts 清單匯入。可以調整片段位置、字卡參數、配樂與音效；若要重新編排資訊或換直式比例，需要調整組件構圖。

品牌成片和工作台匯入結果的圖層順序、字型與變換應一致。使用上游 parity.mjs 檢查時，Windows 可使用明確 Python 路徑及真實 public 目錄，避免把 junction 當普通目錄遞迴複製。這次福星何大師版的工作台像素比對是否已執行，見 docs/驗證結果.md；不可沿用舊森綠版結果當本版通過。

## 輸出

詳細指令見 docs/操作流程.md。範例需要 Node.js、npm、ffmpeg、Python 及 NumPy。Remotion 和第三方字型等工具的使用條件各自適用，不因本 Skill 的程式碼授權而改變。
