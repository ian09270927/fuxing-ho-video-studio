# 福星何大師｜品牌影片實作室

把一張素材圖或一個教學主題，做成看得懂、做得到的影片。

作者／品牌客製：**福星何大師**。風格：深寶藍 × 典雅金 × 暖白；專業、親切、幽默、實戰。核心價值：成就他人。

這是可安裝的 Codex Skill，附台灣繁中流程、鏡頭配方、可執行 Remotion 工程與 24 秒品牌示範。產品展示、AI 實作教學及有來源的科普片依內容選鏡頭；不只替換原作者姓名。

## 看成品與流程

- [配樂版 MP4](examples/brand-mug/out/fuxing-ho-brand-mug-v1.mp4)
- [無配樂保留音效版](examples/brand-mug/out/fuxing-ho-brand-mug-no-bgm-v1.mp4)
- [Skill 本體](SKILL.md)
- [安裝、操作與完整製作流程](docs/操作流程.md)
- [驗證結果](docs/驗證結果.md)
- [素材來源與授權](docs/素材與授權.md)

![福星何大師品牌示範](docs/preview.jpg)

## 快速使用

安裝後對 Codex 說：

> 使用 $fuxing-ho-video-studio，把這個主題做成福星何大師風格的影片，直接交付成片、工程及製作流程。

Windows 在 repo 根目錄安裝：

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/install-skill.ps1
```

重現影片及開工作台的完整指令見操作流程。圖像生成優先使用內建 imagegen；已附生成的概念杯素材。單張產品圖採 2.5D 運鏡，真正多角度旋轉需另外的照片或 3D 模型。

## 資料夾

```text
SKILL.md                 技能入口
agents/openai.yaml       Codex 顯示資訊
references/              品牌、製作、教學科普、鏡頭與驗收
assets/                  品牌 tokens 與製作簡報
scripts/                 素材準備、工作台、安裝與檢查
examples/brand-mug/      可執行工程、生成圖片、CC0 音效與成片
docs/                    流程、提示詞、來源及驗證結果
LICENSE + NOTICE         原始授權與客製來源說明
```

部分鏡頭技術改編自 [video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft)（Copyright 2026 Wei Yihao，Apache-2.0）。新品牌流程與教學署名為福星何大師；保留上游作者與授權，不代表上游背書。音樂、字型及圖片來源另見素材文件。
