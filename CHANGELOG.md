# CHANGELOG

## 2026-12-02 — v17：新增「Minervini 推文精讀」
- 原因：使用者要追蹤 Mark Minervini（@markminervini）的 X 貼文，每篇都做成逐句翻譯＋單字＋文法的英文課。
- 新增 `minervini.html`（單頁，每則貼文一張卡，分頁：逐句／單字／單字卡／文法／解讀）。
- 貼文資料存在 `data/minervini.json`，之後只要加一筆；音檔由 `tools/build_minervini_audio.py` 產生（edge-tts en-US-JennyNeural）→ `minervini-audio/`、`minervini-audio.js`。
- 首頁新增入口卡；網站版本 16 → 17。
- 第一則貼文：2026-11-30（UTC）〈股票見頂時，預估指標會騙人〉。
