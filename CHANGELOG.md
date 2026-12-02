# CHANGELOG

## 2026-12-03 — v20：Minervini 專區字體加大，文法加上教學例句與發音
- 原因：使用者要求逐句、文法、單字、解說的字都大一點，並且文法要有例子和自然發音。
- 只改 Minervini 頁（`minervini.html` 內的 `.mv-*` 樣式），Howard Marks 課程頁不受影響。英文句 21→22px，中譯 19→20px；文法標題／原文 17→20px、說明 17→18px；單字與解讀說明 15–16→18px，單字本身 22→24px、中文與例句 18–19px。
- 既有 4 則貼文、16 個文法點各加 2 個教學例句（優先交易／投資情境，附中文；自行撰寫，不是 Minervini 原文，也不含具體市場數字），每句有播放鈕，音檔用 edge-tts en-US-AndrewNeural 產生。
- `tools/build_minervini_audio.py` 會一併為文法教學例句產生音檔；`data/minervini.json` 的 `grammar` 新增 `examples:[{en,zh}]`。版本 v19 → v20。


## 2026-12-02 — v19：Minervini 推文精讀新增 1 則（12/2）
- 原因：新增 Minervini 2026-12-02 推文（保持開放心態／湖與鄰居的籬笆）精讀與語音。
- 貼文 2128137527320088971（台北 2026-12-02 22:41）：逐句中英、12 個單字、4 點文法（含原文 experience and skill grows 主詞動詞不一致的說明）、市場解讀；附圖內容寫在「解讀」的事實欄。
- 音檔用 en-US-AndrewNeural 產生（句子、單字、例句）。版本 v18 → v19。

## 2026-12-02 — v18：Minervini 推文精讀新增 2 則（12/1）
- 新增 2127801731266314586（修正後用試單、看到跟進才加碼）與 2127828211870367796（我不改變看法，我改變部位；引用 @WillTradeYou 的回覆）。
- 兩則都有逐句中英、單字、文法、市場解讀；音檔用 en-US-AndrewNeural 產生。版本 v17 → v18。

## 2026-12-02 — v17（同一 PR）：Minervini 音檔改用較自然的男聲，句子加逐句控制
- 原因：使用者想要「真人語音」。沒有 Minervini 本人朗讀的錄音，所以改用盒子上最自然的合成聲音：edge-tts `en-US-AndrewNeural`（美式男聲、對話式）。Whisper 轉寫檢查 30 個音檔，平均字錯率約 0.10，只有「worth his weight in」這個短片語被誤聽。
- 原本的 Jenny 音檔已刪除，句子和單字（含例句）全部重產；檔名雜湊含聲音名稱，換聲音會自動重產。
- 逐句分頁：每句獨立音檔，附 ▶ 播放／🔁 再聽按鈕；新增「單段循環」勾選、「▶ 全文連續播放」按鈕。每個單字也有獨立音檔（🔊）。
- `tools/build_minervini_audio.py` 同步更新，之後新貼文用同一個聲音。

## 2026-12-02 — v17：新增「Minervini 推文精讀」
- 原因：使用者要追蹤 Mark Minervini（@markminervini）的 X 貼文，每篇都做成逐句翻譯＋單字＋文法的英文課。
- 新增 `minervini.html`（單頁，每則貼文一張卡，分頁：逐句／單字／單字卡／文法／解讀）。
- 貼文資料存在 `data/minervini.json`，之後只要加一筆；音檔由 `tools/build_minervini_audio.py` 產生（edge-tts en-US-JennyNeural）→ `minervini-audio/`、`minervini-audio.js`。
- 首頁新增入口卡；網站版本 16 → 17。
- 第一則貼文：2026-11-30（UTC）〈股票見頂時，預估指標會騙人〉。
