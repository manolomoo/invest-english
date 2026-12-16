# 單字複習（vocab-review.html）

- 牌組在執行時從資料檔產生，**新增課文不需任何額外步驟**：`data/minervini.json`、`ackman.json`、`annawong.json`（posts[].vocab）、`data/x-reads.json`、`data/marks-pool.json`（words）、`bubble-data.js`（BUBBLE.vocab）。
- 去重 key：小寫、去頭尾空白、統一彎引號的 `w`；合併時保留有 KK、有說明的那筆，來源全部列出。缺 KK 的字就不顯示音標（不從字典補，避免片語查到錯誤內容）。Marks 單字的情境說明從各課資料檔（lessonNN-data.js 的 `cards[].def`、memo 的 `vocab[].exp`）依序載入補上。
- 語音：動態載入既有 `*-audio.js`（`?v=PAGEVER`），先精確、再不分大小寫比對，找不到字就退回例句音檔；不產生新音檔。**新增一種音檔對照表時，要把檔名加進頁面的 AUDIO 清單。**
- 排程：記得 → 升一盒（1、3、7、14、30、60 天）；模糊 → 盒子不變、明天再來；忘了 → 回第 0 盒、本輪隊尾再出現一次、明天到期。新卡每天最多 10 張，順序固定（X 名人／交易者推文依日期新到舊，再 Marks）。日期用 Asia/Taipei。
- localStorage key：`invVocabSRS1` = `{cards:{key:{b:盒子,d:到期日,r:最後評分日}}, day, newDone:[今天第一次評分的新卡], deck:牌組大小}`。每天新卡上限只算今天第一次評分的新卡，切換來源篩選共用同一個額度。首頁的「今天 N 個」也讀這個 key。

## 記憶圖與 KK 補充（v61）
- 圖的優先順序：`bubble-vocab-img.js`（BUBBLE_VIMG）→ `dict/icons.js`（VICON，emoji 會自動換成 `vocab-img/` 插畫）→ `vocab-review-icons.js`（`VR_ICON_EXTRA`，手動補的圖示，key 用小寫）。都沒有就不顯示圖。
- 新增課文的新單字若在 `dict/icons.json` 有圖示就會自動有圖；沒有的話可在 `vocab-review-icons.js` 補一個貼切的 emoji（需是 `tools/vocab_img_map.json` 裡有插畫的 emoji）。
- 缺 KK 的字從 `dict/vocab-review-kk.json` 補（來源 ECDICT），沒有就不顯示。

## 記憶法（v63 樣品）
- 檔案 `dict/memory-hooks.json`；key＝小寫、去頭尾空白、統一彎引號的單字（同牌組去重 key）。
- 欄位：`type`（root＝字根／字首字尾拆解，story＝字源故事，usage＝用法或易混字對比）、`lines`（1～3 行繁體中文）、`src`（查證來源網址陣列，不顯示）。
- 每個字只放一招最好記的；字源、字根必須查證過（如 Etymonline），查不到就改用易混字或用法；不要顯示 src。
- 新增或修改只要改 JSON，不用改程式；沒有的字就不顯示按鈕。
- 顯示位置：vocab-review.html 卡片背面；X 投資名人課程頁單字彈窗。
- v64：補到 360／476 字；其餘 116 字沒有可靠又好記的記憶法（多為基本字、功能片語或字源不明），刻意不放。來源以英文 Wiktionary（https://en.wiktionary.org/wiki/字）為主，部分用 Etymonline；少數用法說明參考站上課文的單字 note。
