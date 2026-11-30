// 文法解釋：片語必須是區塊文字的逐字連續片段
// 格式：區塊索引 → [[原文片段, 繁中說明], ...]（tools/check_bubble.js 會驗證）
module.exports.gram = {
0: [
 ["it was right, and it was right fast","兩個 right 前後呼應，fast 當副詞：不只對，而且「對得快」。"],
 ["after having written for almost ten years without receiving any","after + having + 過去分詞（完成式動名詞）：寫作這件事早於「發表第一篇有回應的備忘錄」；any 代替 any response，省略了名詞，避免重複。"],
 ["One of the first great investment adages I learned in the early 1970s is that","adages 後面省略關係代名詞 that（I learned 修飾 adages）；is that ... 的 that 子句是補語，引出格言內容。"]
],
1: [
 ["Some of what I write here will be familiar to anyone who read my December memo","familiar to + 人＝對某人而言熟悉；anyone who read ... 的 who 子句修飾 anyone（任何讀過的人）。"]
],
2: [
 ["having stopped analyzing stocks nearly five decades ago","分詞構句：having + 過去分詞，表示動作比主句更早發生，補充說明 I’m a credit investor 的原因。decade＝十年。"],
 ["Since I’m a credit investor, having stopped analyzing stocks nearly five decades ago, and since I’ve never ventured far","兩個 since 都是「既然……」的原因子句並列；兩個原因共同導出後面的主句 I’m certainly not going to say much。"]
],
3: [
 ["participate in – and lose money due to – two spectacular bubbles","破折號插入語：participate in 與 lose money due to 兩個動詞片語共用同一個受詞 two spectacular bubbles。"],
 ["the financial institutions that had created them and retained some","過去完成式 had created ... and retained：這些機構在虧損發生之前就已經製造並留下了部分券；some 指 some of them（部分這類證券）。"]
],
4: [
 ["Suffice it to say","Suffice it to say (that)...＝只要說……就夠了、簡單講。suffice 用原形，是固定的虛擬語氣說法。"],
 ["shows that:","冒號之後的三個清單項目，都是 shows that 後面的名詞子句內容，各自接續主詞。"],
 ["a small number of stocks have dominated the S&P 500 in recent years and have been responsible for","兩個現在完成式並列（have dominated / have been responsible for），表示從近幾年一路延續到現在的狀態。"]
],
6: [
 ["roughly double the leaders’ share five years ago","double 在這裡是「兩倍（的量）」，that percentage is roughly double ... 即「大約是……的兩倍」；share＝占比。"]
],
8: [
 ["highest percentage since 1970","since + 年份＝自那時以來；the highest ... since 1970 表示五十多年來的最高。"],
 ["It’s also important to note that","It is + 形容詞 + to note that ...：虛主詞 it 代替後面真正的主詞（不定詞片語與 that 子句），強調「這點值得注意」。"],
 ["Thus, it’s clear that (a)","it’s clear that + 子句：(a)(b) 兩個子句並列，是 that 子句的兩個內容；Thus 表示由前面的數據推導出結論。"]
],
10: [
 ["is more a state of mind than a quantitative calculation","more A than B＝與其說是 B，不如說是 A。quantitative＝可量化的，與 qualitative（質化的）相對。"],
 ["for as long as I’ve been in the investment business","for as long as＝只要（有多久就多久）；現在完成式 have been 表示從過去一路到現在。"],
 ["for which I have to request translation","介系詞 + which 的關係子句：request translation for the terms，把 for 提前到 which 前面，是較正式的寫法，修飾 terms。"]
],
11: [
 ["not only reflects a rapid rise in stock prices, but it is a temporary mania","not only A but (also) B＝不只 A，也 B；這裡 but 後面省略了 also，並且重複主詞 it 改成新子句。"],
 ["characterized by – or, perhaps better, resulting from –","characterized by＝以……為特徵；Marks 用 or, perhaps better 當場修正措辭，改成 resulting from（由……造成），把「特徵」升級為「成因」。"]
],
12: [
 ["to borrow a term from","to borrow a term from ...＝借用……的說法；不定詞 to 引導插入語。"]
],
13: [
 ["a belief that they can’t miss","a belief that ... 的 that 子句是「同位語子句」，說明 belief 的內容（相信它們絕不會失手），不是關係子句。"]
],
14: [
 ["if one fails to participate","fail to + 原形＝沒能……；one 是正式文體裡泛指「人」的主詞。"],
 ["fear of being left behind","介系詞 of 後面接被動動名詞 being left：害怕「被丟下」；left behind 的動作者不重要，所以用被動。"]
],
15: [
 ["there’s no price too high","no + 名詞 + too + 形容詞＝再……的……都不算太……。這句話本身就是泡沫心態的標誌。"],
 ["conviction that, for these stocks,","conviction that ... 是同位語子句；for these stocks 是插入的限定語，限縮「再高都不嫌高」的適用對象。"]
],
16: [
 ["terrified that your officemate/golf partner/brother-in-law/competitor will own the asset in question and you won’t","won’t 後面省略 own the asset；用斜線並列四種人，強調「身邊每個人」的比較壓力。in question＝正被談論的。"],
 ["there is nothing so disturbing to one’s well-being and judgment as to see a friend get rich","nothing so ... as ...＝沒有什麼比……更……；see + 受詞 + 原形動詞（看見朋友致富）。"],
 ["it’s hard to conclude there’s a price at which you shouldn’t buy","虛主詞 it + hard + to conclude；there’s a price at which ... 是「介系詞 + which」的關係子句，修飾 price（買了就不該的價位）。"]
],
17: [
 ["a more disciplined investor might say","might 表示「可能會這麼說」的推測語氣，用來對照出另一種更有紀律的說法。"],
 ["I’ve long believed a psychological diagnosis is more effective","現在完成式 have long believed 表示長久以來的信念；believed 後省略 that，子句內用比較級 more effective（比起看估值）。"],
 ["I consider it a sure sign that a bubble is brewing","consider + 受詞 + 受詞補語：it 是受詞，a sure sign 是補語（我認為它是明確徵兆）；that 子句是 sign 的同位語。"]
],
18: [
 ["I can’t do so often enough","can’t ... enough＝再怎麼……都不夠；do so 代替前面的 write about it，整句是「這件事我怎麼寫都不嫌多」。"]
],
19: [
 ["has left most investors licking their wounds and highly dispirited","leave + 受詞 + V-ing / 形容詞：使投資人處於「正在舔傷口」且「情緒低落」的狀態，兩個補語並列。"],
 ["are capable of imagining that there could be improvement ahead","be capable of + V-ing：有能力去想像；imagining 後面接 that 子句，could 表示「有可能」。"]
],
21: [
 ["a period in which the economic news has been great, companies have reported soaring earnings, and stocks have appreciated wildly","a period in which ...：介系詞 + which 的關係子句修飾 period；裡面三個現在完成式並列，表示到現在為止累積下來的好消息。"]
],
22: [
 ["It’s not a matter of what’s happening in the macro world; it’s how people view the developments","It’s not a matter of A; it’s B＝重點不在 A，而在 B；macro＝總體的（macroeconomic 的縮寫）。"],
 ["it can be hard to find anything that’s reasonably priced","虛主詞 it + hard + to find；anything that’s reasonably priced 是帶關係子句的受詞。can 表示這種情況「可能發生」。"]
],
23: [
 ["either too positive or too negative","either ... or ...＝不是……就是……，兩個極端；Marks 認為崩盤與泡沫都是心理失衡。"],
 ["times when extreme events cause people to lose their objectivity and view the world through highly skewed psychology","times when ...：關係副詞 when 修飾 times；cause + 受詞 + to + 原形，lose 與 view 兩個動詞並列，共用 to。"]
],
24: [
 ["bringing in segments of the population that are normally aloof from such ventures","bringing in ... 是分詞構句，表示「結果」；aloof from＝與……保持距離、不參與；ventures＝（有風險的）投機事業。"],
 ["see others making profits from speculative purchases and resales","感官動詞 see + 受詞 + V-ing：看見別人「正在」獲利，強調過程。"],
 ["what have been described as “manias” or “bubbles.”","what 引導名詞子句（被描述為……的東西），動詞用現在完成被動 have been described as，表示一直以來被這樣稱呼。"]
],
25: [
 ["Legend has it that","Legend has it that + 子句＝傳說……；have it＝說、主張。"],
 ["it’s psychological extremeness that marks a bubble","強調句 It is ... that ...：把 psychological extremeness 放在 it is 後面強調，意思是「真正標記出泡沫的，正是心理上的極端」。"],
 ["when he heard the dads at his son’s soccer game bragging about the tech stocks they owned","非限定關係副詞 when 補充說明時間；hear + 受詞 + V-ing（聽見爸爸們正在吹噓）；they owned 前省略關係代名詞 that。"]
],
27: [
 ["the thrust of a rocket ship that breaks free of the limits imposed by gravity and attains escape velocity","比喻：escape velocity＝脫離速度（火箭擺脫地球重力所需的最低速度）。imposed by gravity 是過去分詞片語，修飾 limits。"],
 ["what is it that permits investors to get away from rational thinking","分裂疑問句 what is it that ...：把疑問詞放在 is it 前，用來強調提問的焦點。"]
],
28: [
 ["the Crown","the Crown＝英國王室（君主政府）；had awarded 用過去完成式，說明授予壟斷權發生在泡沫之前。"],
 ["ones like (a) the 1630s craze in Holland","ones 是代名詞，代替前面的 manias，避免重複；like 後面用 (a)(b) 列出兩個例子。"]
],
29: [
 ["those stocks had never sold at more than an x% premium over the average","過去完成式 had never sold：這是歷史學家回頭看「在那之前」的紀錄，所以時態比 point out 更早。"],
 ["keeping a favored group grounded on terra firma","分詞構句，表示結果：keep + 受詞 + 過去分詞（使它保持被固定在地面上）。"]
],
30: [
 ["meaning there is no history","meaning 引導的分詞片語，補充解釋前面的 new：所謂新，就是沒有歷史可比較。"],
 ["there’s nothing to temper enthusiasm","nothing + 不定詞 to temper：後置修飾，「沒有任何東西可以用來降溫」。"],
 ["Who’s willing to throw a wet blanket over that party or sit out that dance?","修辭問句：表面是問，實際答案是「沒有人」，用來加強語氣。"]
],
31: [
 ["Con men sell the emperor an allegedly gorgeous suit of clothes that only intelligent people can see","sell + 人 + 物（雙受詞）；that only intelligent people can see 是關係子句，修飾 suit of clothes。"],
 ["since that would mark them as unintelligent","would 表示「如果那樣做就會」的假想結果；mark A as B＝把 A 標示成 B。"],
 ["Most people would rather go along with a shared delusion that’s making investors buckets of money than say something to the contrary","would rather A than B（原形）：寧可 A 也不 B；that’s making ... 是關係子句，make + 人 + 物（雙受詞）。"]
],
33: [
 ["experience is what you got when you didn’t get what you wanted","常見的格言句型：what 子句當補語；用過去式講「已經得到的東西」。"],
 ["As was the case with most of the so-called “money-center banks,”","As was the case with ...＝就像……的情形一樣；was 提前，是固定的倒裝式說法，連接前後兩件相同的事。"],
 ["were considered to be so good that (a) nothing bad could ever happen","so + 形容詞 + that ...：好到以致於……；could 用過去式，是因為整句描述的是 1969 年當時人們的想法。"]
],
34: [
 ["As a result of the popularity that was conferred on them","confer on＝授予、賦予；the popularity that was conferred on them＝被賦予它們的人氣。"],
 ["since there hadn’t been one for so long, investors had forgotten what a bubble looks like","過去完成式 had forgotten：忘記發生在「被這波熱潮吸引」之前；what a bubble looks like 是名詞子句當受詞，用現在式說一般事實。"],
 ["if you bought these stocks on the day I started work and held them tenaciously for five years, you lost well over 90% of your money","這是對過去事實的條件句：if 子句與主句都用過去式（並非假設語氣），意思是「當年真的這樣做的人，結果是……」。"]
],
35: [
 ["bad things actually did happen to several of the companies","did 是強調用的助動詞，肯定語氣：真的發生了壞事（相對於「只是估值太高」）。"],
 ["it turned out these stocks had been selling at prices that actually were too high","it turned out + 子句（後來發現……）；had been selling 過去完成進行式：在崩跌之前一直處於這個價位。"]
],
36: [
 ["caused me to formulate some guiding principles that carried me through the next 50-odd years","cause + 受詞 + to + 原形：使我去制定；that carried me through 是關係子句，修飾 principles。"]
],
37: [
 ["It’s not what you buy, it’s what you pay that counts","what you buy 與 what you pay 對比，what 子句當名詞用；counts＝重要（count 當不及物動詞）。"]
],
38: [
 ["buying things well","well 是副詞，「買得好」指價格合理、買在對的價位，而不是買到「好東西」。"],
 ["doesn’t come from buying good things, but from buying things well","not A but B 的平行結構：from 後面都接動名詞片語；A 與 B 詞組對稱，凸顯「買什麼」與「怎麼買」的差別。"]
],
39: [
 ["few assets so bad that they can’t get cheap enough to be a bargain","so ... that ... 句型加上 can’t：沒有壞到「便宜得不值得買」的程度；bargain＝物超所值的便宜貨。"],
 ["There’s no asset so good that it can’t become overpriced","There’s no + 名詞 + so + 形容詞 + that ...：沒有哪種資產好到不可能被高估，用否定句型表達「再好的東西也有價錢過高的時候」。"]
],
41: [
 ["The disrupters can be disrupted","disrupter＝顛覆既有秩序的新進者；被動語態說明「顛覆者也可能被顛覆」。supplant＝取代。"],
 ["The bubbles I’ve lived through","bubbles 後面省略關係代名詞 that（that I’ve lived through），現在完成式表示至今的經歷。"],
 ["investors who by definition lack experience in this new field often fail to grasp that even a bright newcomer can be supplanted","who 子句中 by definition 是插入語；fail to grasp that ...＝沒能領會……；that 子句裡 can be supplanted 是被動語態。"]
],
42: [
 ["I insisted that I could get by with just WordPerfect for word processing and Lotus 1-2-3 for spreadsheets","insist that + 子句：堅持說……；could 是過去時間中的可能性（配合 insisted 的過去式）；兩個「for + 用途」平行。"]
],
43: [
 ["would run a box on the front page","would + 原形＝過去的習慣；run a box＝刊登一個框（版面）。"],
 ["It just gets taken too far","get + 過去分詞的被動語態（比 be 更口語，強調變化的過程）：事情被推得太過頭。"],
 ["they’d lost 99%","they’d＝they had：這裡用過去完成式，表示在那個時間點之前就已經跌了 99%。"]
],
44: [
 ["only to evaporate when reality sets in","only to + 原形：表示「結果出乎意料」，先被高估，卻只是為了後來蒸發；when reality sets in＝現實浮現時。"],
 ["the damage done by negative surprises","done by ... 是過去分詞片語，後置修飾 damage（由負面意外所造成的傷害）。"]
],
45: [
 ["too high a stock price","too + 形容詞 + a + 名詞＝太……的……，是固定詞序（不能寫成 a too high stock price）。"]
],
46: [
 ["there by definition is no historical indicator of what an appropriate valuation might be","by definition 是插在 there is 中間的副詞；of 後面接 what 名詞子句，裡面 might 表示推測。"]
],
47: [
 ["the companies’ potential hasn’t yet been turned into steady-state profits","現在完成被動 hasn’t yet been turned：到目前為止還沒被轉換成；yet 放在 not 之後強調尚未。"],
 ["they often didn’t have revenues to value","revenues to value：不定詞 to value 後置修飾 revenues，語意是「可供估值的營收」，被動意味。"],
 ["regardless of whether these measurables could be turned into revenues and profits","regardless of whether ...：不論是否……；whether 子句當 of 的受詞，裡面 could be turned 是被動。"]
],
48: [
 ["can’t imagine there being any downside","imagine + there being ...：動名詞 being 前有 there，表示「想像有……的存在」，語氣比 imagine that there is 更簡潔。"]
],
49: [
 ["thrive, or perhaps even survive","thrive＝繁榮興旺；or perhaps even survive 用「甚至只是存活」層層遞減，語氣上是在強調淘汰率之高。"],
 ["it’s not infrequent for investors to treat all contenders in a new field as likely to succeed","not infrequent 是雙重否定（less 的委婉說法）＝常常；for investors 是不定詞 to treat 的意義主詞；treat A as B＝把 A 當成 B。"]
],
50: [
 ["it’s mathematically worth investing in even if it’s only 1% likely to succeed","even if＝即使；理由是期望值：1% 的機率乘以 200 倍的回報，仍大於付出的成本。"],
 ["And what doesn’t have a 1% likelihood of success?","修辭問句：實際意思是「沒有什麼東西不是有 1% 的機會」，用來諷刺這種心態幾乎可以替任何事情辯護。"],
 ["there are few limits on what they’ll support or the prices they’ll pay","on 的受詞有兩個並列：what 子句與 the prices (that) they’ll pay（省略關係代名詞）。"]
],
51: [
 ["That’s where the bubble comes in.","where 子句當補語：「這正是泡沫登場的地方」；come in＝登場、介入。"]
],
53: [
 ["so that you’ll have a positive return on your money","so that + 子句：表示目的（為了使你能夠……）。"]
],
54: [
 ["they’ll go on making money for many more","go on + V-ing：繼續做；many more 後面省略 years。"],
 ["the process of discounting makes $1 of profit in the future worth less than $1 today","make + 受詞 + 形容詞（worth less than ...）：使未來 1 美元的價值「低於」今天的 1 美元。"],
 ["This is typically described as meaning","be described as + V-ing：被說成是意味著……；用被動表示「一般人都這樣講」，接著作者補充這個說法其實不夠精確。"]
],
55: [
 ["after giving them credit for significant earnings growth","give someone credit for＝肯定某人的……；after + V-ing 表示「即使已經先承認它們有高成長」。"],
 ["Not that I recall","Not that I recall＝就我記得並沒有，客氣而保留的否定，省略了 they did so。"],
 ["if they thought about it at all","if ... at all＝如果真有的話（暗示可能根本沒想過）。"]
],
56: [
 ["based on ideas more than metal","more than 在這裡連接兩個名詞：偏重點子（軟體、設計等無形資產），多於金屬（實體製造）。"],
 ["the marginal cost of producing an additional unit is low, meaning their marginal profitability is unusually high","meaning 引導的分詞片語，表示「這意味著」：由低成本推出高獲利率。"]
],
57: [
 ["don’t trade at the p/e ratios investors applied to the Nifty Fifty","ratios 後面省略關係代名詞 that（that investors applied），修飾 p/e ratios。"],
 ["While double the average post-war p/e on the S&P 500","While 後面省略 it is：While (it is) double ...；用來讓步，與後面的 cheap 形成對比。"]
],
58: [
 ["undoubtedly looks worse than the reality","looks worse than the reality＝看起來比實際更糟；原因是併購而非失敗讓部分名字消失。"],
 ["It’s worth noting, for example, that only about half the Nifty Fifty","It’s worth + V-ing：值得……；虛主詞 it 引出後面的 that 子句，for example 是插入語。"],
 ["how many people make their own clothing these days?","修辭問句：暗示答案是「幾乎沒有」，為了說明這家公司為何消失。"]
],
59: [
 ["Another indication of how hard it is to persist can be seen in","主詞是 Another indication of ...；how hard it is to persist 是名詞子句（虛主詞 it + to persist）；can be seen in 是被動。"]
],
62: [
 ["however","however 插在句中（前後有逗號）當轉折副詞：和前一份名單對比，只剩六家仍在前二十名。still in the top twenty＝仍然位居前二十。"]
],
64: [
 ["of today’s Magnificent Seven, only Microsoft was","of + 群體，only + 一員：在七巨頭之中只有微軟；24 years ago 對應 2000 年初。"]
],
65: [
 ["as though the firms are sure to remain leaders for decades","as though＝彷彿；後面接 are，表示投資人真的這樣看待。"],
 ["change seems to be more the rule than persistence","more the rule than ...＝更像通則而不是……；the rule＝常態，相對於 the exception（例外）。"],
 ["Some do and some don’t","do 與 don’t 是代動詞，代替 remain leaders，避免重複；前後兩個子句平行對比。"]
],
67: [
 ["as the fervor for a bubble group spreads to everything","as 在這裡表示「隨著」，同時發生的變化：熱情擴散，泡沫就從一小群股票蔓延到整個市場。"]
],
68: [
 ["borne aloft by","borne aloft＝被托舉到高處；borne 是 bear 的過去分詞，文學性的被動語態，指被兩股力量托高。"],
 ["new academic research showing there had never been a long period in which the S&P 500 failed to outperform bonds, cash, and inflation","showing 分詞片語後置修飾 research，後面省略 that；had never been 過去完成式；a long period in which ... 是介系詞 + which 的關係子句；failed to outperform A, B, and C 是三項並列。"],
 ["caused the annual return on the index to average more than 20% for the decade","cause + 受詞 + to + 原形：使年報酬平均超過 20%；average 在這裡當動詞，表示「平均為」。"]
],
69: [
 ["the riskiest thing in the world is the belief that there’s no risk","最高級 the riskiest + 同位語子句 the belief that ...：把「相信沒有風險」說成最危險的事，形成悖論。"],
 ["to a point from which they were destined to do just that","a point from which ...：介系詞 + which 的關係子句；be destined to V＝注定要；do just that 代替 perform poorly for a long period。"],
 ["investors deserted stocks en masse, causing the S&P 500 to have a cumulative return of zero","causing 分詞構句，表示前面動作造成的結果；cause + 受詞 + to have ...。"]
],
70: [
 ["I attribute to Warren Buffett","attribute A to B＝把 A 歸因於（或歸功於）B；I attribute to ... a quote 說明他認為這句話出自巴菲特，但並不確定。"],
 ["so highly priced relative to their earnings that they’ll be risky","so ... that ...＝如此……以致……；relative to＝相對於。"]
],
71: [
 ["caused the decline to be delayed until 2000","cause + 受詞 + to be + 過去分詞：使……被延後；until 2000 指下跌延到 2000 年才出現。"],
 ["there were only four times in the history of the S&P 500 when it returned 20% or more for two years in a row","when 子句修飾 times（關係副詞）；in a row＝連續；return 當不及物動詞，表示「報酬為」。"]
],
74: [
 ["the optimism that has prevailed in the markets since late 2022","現在完成式 has prevailed + since：從 2022 年底一路延續到現在；that 引導關係子句修飾 optimism。"]
],
75: [
 ["the fact that its stocks in most industrial groups sell at higher multiples than stocks in those industries in the rest of the world","the fact that ... 是同位語子句（說明 fact 的內容）；than 後面用 stocks in those industries 與前面 its stocks 對比。"]
],
76: [
 ["the extension of that positive psychology to other high-tech areas","the extension of A to B＝把 A 延伸到 B，是名詞化的寫法（extend that psychology to ...）。"],
 ["the enthusiasm that is being applied to the new thing of AI","現在進行式被動 is being applied：熱情「正在被」套用到 AI 上，強調正在進行。"]
],
77: [
 ["the implicit presumption that the top seven companies will continue to be successful","the presumption that ... 是同位語子句，that 之後說明 presumption 的具體內容；will continue 表示對未來的假設。"]
],
78: [
 ["the possibility that some of the appreciation of the S&P has stemmed from automated buying","the possibility that ... 同位語子句；has stemmed 現在完成式：到現在為止，漲幅有一部分源自於此。"]
],
79: [
 ["doesn’t suggest an overabundance of caution","overabundance＝過量；這是反話（understatement）：實際意思是「大家一點也不謹慎」。"],
 ["the fact that its price rose 465% in the last two years doesn’t suggest an overabundance of caution","主詞是長的名詞子句 the fact that ...，動詞是 doesn’t suggest；過去式 rose 搭配 in the last two years 說明漲幅。"]
],
80: [
 ["just as I’m about to release a memo for publication","just as＝正當……的時候；be about to + 原形＝即將。"]
],
81: [
 ["meaning there are just short of 324 monthly observations","meaning 分詞片語補充說明：由「每月一格」推得總數；just short of＝差一點到。"]
],
84: [
 ["when people bought the S&P at p/e ratios in line with today’s multiple of 22, they always earned","用過去式描述歷史樣本中的規律，always 強調每次都是這樣；是已發生的事實，不是假設。"]
],
85: [
 ["shouldn’t come as a surprise","come as a surprise＝令人意外；shouldn’t 表示「不該感到意外」。"],
 ["the price paid for it","paid for it 是過去分詞片語，後置修飾 price（為它所付的價格）。"]
],
86: [
 ["bringing the multiples back to earth","back to earth＝回到地面，回歸現實；呼應前面的 terra firma。bringing ... 是分詞構句，表示伴隨的結果。"],
 ["if stocks were to sit still for the next ten years","if + were to + 原形：對未來的假設（萬一……），語氣比單純的 if 更帶假設意味；that’s certainly true 則是對這個假設情境的肯定。"],
 ["such as we saw in 1973-74 and 2000-02","such as we saw ...：as 在這裡是關係代名詞，we saw 是它的子句，意思是「像我們看過的那種（下跌）」。"]
],
87: [
 ["The above are the things to worry about","things to worry about：不定詞後置修飾 things，介系詞 about 留在句尾；The above 指前面的清單。"]
],
89: [
 ["so their high p/e ratios could be warranted","could 表示「有可能」，語氣比 can 更保留；could be warranted 是被動，意思是「有可能是合理的」。"]
],
90: [
 ["I don’t hear people saying","感官動詞 hear + 受詞 + V-ing：沒聽到有人在說；現在簡單式否定，表示「我沒有觀察到這種現象」。"]
],
91: [
 ["while high-priced and perhaps frothy","while 後面省略 they are：while (they are) high-priced and perhaps frothy，讓步用法，與後面的 don’t seem nutty 形成對比。"]
],
92: [
 ["lay out the facts as I see them","lay out＝攤開陳述；as I see them＝依我所見（插入的方式副詞子句）。"],
 ["just as I did 25 years ago","did 是代動詞，代替前面 lay out the facts and suggest how you might think about them，避免重複。"]
],
93: [
 ["keep reading for the next 25","keep + V-ing＝持續做；the next 25 省略 years，半開玩笑地暗示他打算再寫 25 年。"]
]
};
