// 🧩 文法解釋。格式：區塊索引 → [[原文逐字連續片段, 繁中說明], ...]（每區塊 0–3 條）。
// 片段必須是該區塊文字（去掉 ** 後）的連續片段，tools/check_memo.js 會驗證。
module.exports.gram = {
0: [
 ["That’s what I’m going to address in this memo", "what 引導名詞子句當補語，＝ the thing that I’m going to address。address 在這裡是動詞「處理、探討」。"],
 ["can we do so intelligently", "do so ＝ 代替前面的 invest in artificial intelligence，避免重複；疑問句所以助動詞 can 放在主詞 we 前面（倒裝）。"]
],
1: [
 ["one of the most impactful things the world has ever seen", "one of the + 最高級 + 複數名詞＝「最……的其中之一」；has ever seen 用現在完成式，表示「有史以來到現在」。"],
 ["or technology investing, for that matter", "for that matter 是插入語，意思是「就這一點而言、甚至」，把範圍從 AI 再擴到整個科技投資。"],
 ["don’t have the option to abstain from thinking about it", "abstain from 的 from 是介系詞，後面要接動名詞 thinking；to abstain… 則是修飾 option 的不定詞。"]
],
2: [
 ["the questions I’m wrestling with", "questions 後面省略了關係代名詞 that（當 wrestling with 的受詞），所以介系詞 with 被留在句尾。"],
 ["not all of which are directly relevant to investing in AI", "「部分否定」not all＋介系詞＋關係代名詞 of which：這些問題「不全都」跟投資 AI 直接有關。"],
 ["with security prices for AI and AI-adjacent companies gyrating up and down", "with + 受詞 + 現在分詞（獨立分詞構句），補充「同時股價正在上下劇烈震盪」的背景。"]
],
3: [
 ["not everything is equally predictable, and not all forecasters are equally skilled", "not everything／not all 是部分否定：「不是每件事都一樣可預測」「不是每個預測者都一樣高明」，兩句結構平行。"],
 ["and I think that’s all we have", "夾在破折號中的插入語，I think 後面省略 that；that’s all we have 的 all 後面省略關係代名詞 that。"],
 ["both what we think the future may hold and the chance we can get it right", "both A and B 平行：A 是名詞子句 what we think…，B 是 the chance (that) we can get it right（that 子句說明 chance 的內容）。"]
],
4: [
 ["the fact that people who engage in top-down investing have to be right about the outlook for the economy", "the fact that… 是同位語子句，說明 fact 的內容；裡面 who engage in… 又是修飾 people 的關係子句。"],
 ["which is probably generous", "which 引導非限定關係子句，指的是前面整件事（「60% 的機率」）：這個數字其實算「偏樂觀」。"],
 ["assuming the outcomes are independent of each other", "分詞構句，assuming＝「假設」；因為各事件獨立，機率才能直接相乘（0.6⁴）。"]
],
5: [
 ["an unusually large number of important variables, each of which complicates the decision of how to invest", "a large number of + 複數名詞；each of which 引導非限定關係子句，補充說明「每一個變數」都讓決策更複雜。"],
 ["the evolution of the technology, the demand for compute, the competitive structure, the beneficiaries of the technology, the availability of financing, and the timing of all the above", "六個名詞片語平行，都是 be right about 的受詞；最後一個 timing of all the above 指「以上全部的時機」。"],
 ["something to think about", "something + 不定詞：「值得想一想的事」；about 是 think 的介系詞，被留在句尾。"]
],
6: [
 ["the biggest mistakes are made when people think they do", "do 是代動詞，代替前面的 know everything about an investment；整句是被動語態。"],
 ["can’t be permitted to completely prevent us from taking action", "被動 be permitted to；prevent A from V-ing＝阻止 A 做某事（from 後面接動名詞）。"],
 ["How much and in what form are decisions we each must make", "主詞是 How much and in what form（兩個疑問片語當名詞）；decisions 後面省略 that：「該承擔多少、用什麼形式，是我們每個人都得做的決定」。"]
],
8: [
 ["Before getting more granular", "Before + 動名詞，省略了與主句相同的主詞 I；意思是「在更深入細節之前」。"],
 ["a big-picture, non-financial question that I find particularly interesting", "find + 受詞 + 補語（形容詞）：覺得這個問題特別有趣；that 是 find 的受詞，指 question。"],
 ["some of what it said", "some of + what 子句：what it said 是名詞子句，整個意思是「它說的一部分內容」。"]
],
9: [
 ["what AI is made of", "what 子句裡 be made of 是被動，of 被留在句尾：「AI 是用什麼做成的」。"],
 ["how it actually does what it does", "兩個名詞子句連用：how it does…（它如何運作）、what it does（它所做的事）；後面的 does 是一般動詞，前面 does 則是 do 的第三人稱。"]
],
10: [
 ["have it guess the next word", "使役動詞 have + 受詞 + 原形動詞：「讓它去猜下一個字」。"],
 ["each time it guesses wrong", "each time 當連接詞用，引導副詞子句：「每一次它猜錯的時候」；wrong 在這裡是副詞。"]
],
11: [
 ["these systems are grown rather than designed", "被動語態 + rather than 平行：A rather than B＝「是 A 而不是 B」；grown 在這裡是「培養、長成」的意思。"],
 ["which means it plans ahead", "which 指前面整件事（先選好押韻字再寫句子），再補充它的意義：代表模型會「事先規劃」。"],
 ["like having a complete record of every trade in the market and still not knowing why prices moved", "like 是介系詞，後面接兩個平行的動名詞：having… 和 still not knowing…，作比喻。"]
],
12: [
 ["A model asked how it did a sum", "過去分詞 asked 後置修飾 A model（＝A model that is asked…）；how 引導名詞子句，當 asked 的受詞。"],
 ["a mind-like thing we can inspect completely and still can’t fully explain", "thing 後面省略關係代名詞 that；inspect 與 explain 兩個動詞共用同一個受詞 thing。"],
 ["it may be no more reliable than we are when we explain ourselves", "no more… than＝「和……一樣不」，意思是 AI 解釋自己，不比人類解釋自己更可靠。"]
],
13: [
 ["think about answering the questions that follow below", "about 是介系詞，後面接動名詞 answering；that follow 是修飾 questions 的關係子句。"],
 ["Investors may not have to know all these things", "may not have to＝「可能不必」，否定的是 have to（必要），不是 may。"],
 ["it’s my understanding that few people have significant insight into these matters", "it’s my understanding that… 是「據我所知」的句型；few 不帶 a，表示「幾乎沒有」（否定意味）。"]
],
15: [
 ["What AI is great at is evolving", "what 子句當主詞（AI 擅長的事），介系詞 at 留在句尾；is evolving 的 evolving 是動名詞作補語。"],
 ["was generally summed up as knowing everything that has occurred before, identifying historical patterns, extrapolating them, and using this ability to perform tasks", "被動 be summed up as + 動名詞，四個動名詞 knowing / identifying / extrapolating / using 平行。"],
 ["promises to alter many aspects of life as we presently know it", "promise to＝「有望……」（主詞是事物）；as we presently know it 的 as 是「按照……的樣子」。"]
],
16: [
 ["both stimulating and daunting", "both A and B 連接兩個形容詞，說明這些問題「既引人思考又令人卻步」。"],
 ["will be subject to the answers to some of these", "be subject to ＝「取決於、受……左右」，這裡 to 是介系詞。"]
],
17: [
 ["Can AI’s process be made to reflect our preferences, values, and goals", "make 的被動：主動是 make A reflect（原形），變被動後 to 要補回來：be made to reflect。"],
 ["or will it apply its own", "its own 後面省略了前面重複的名詞，＝ its own preferences, values, and goals。"]
],
18: [
 ["Can AI be depended on to be honest, humble, ethical, and loyal", "片語動詞 depend on 的被動：be depended on to V＝「能被信賴去……」；四個形容詞平行。"],
 ["admit when it’s wrong or doesn’t know an answer", "when 引導名詞子句，當 admit 的受詞：「承認自己錯了或不知道答案的時候」。"],
 ["instead of ours", "ours ＝ our interests，用所有格代名詞避免重複；instead of 後接名詞。"]
],
19: [
 ["How will it do in areas such as creativity", "do 在這裡是「表現」，how will it do＝「它會表現得如何」；such as 用來舉例。"],
 ["different from that of most people", "that 代替前面的 thinking（避免重複），that of most people＝大多數人的思考方式。"],
 ["leading to superior solutions", "現在分詞片語表示結果：「進而帶來更好的解決方案」。"]
],
20: [
 ["think about the future and “blue sky”", "blue sky 在這裡被當成動詞（用引號標示）：「天馬行空地發想」，和 think about 平行。"],
 ["to the same degree as humans", "the same + 名詞 + as：「與人類相同的程度」，as 後面省略 they do。"]
],
21: [
 ["Can it be instructed to furnish primary sources", "被動：instruct A to V（指示 A 去做）→ A be instructed to V。"],
 ["as opposed to published citations", "as opposed to＝「相對於、而不是」，補充說明 primary sources 與已出版的引文不同。"]
],
22: [
 ["If so", "If so＝If this is the case 的省略說法：「若是如此」，承接前一句的疑問。"],
 ["which one to use", "疑問詞 + 不定詞，等於 which one we should use：「該用哪一個」。"]
],
23: [
 ["the ability to do everything a human can do", "破折號之間的同位語，解釋 AGI；everything 後面省略關係代名詞 that。"],
 ["the same things as (a) the average person", "the same things as… 的 as 要接比較對象；後面省略 the average person can do。"],
 ["things AI doesn’t know", "things 後面省略關係代名詞 that；整個與 varying levels of knowledge 並列，都是 of 的受詞。"]
],
24: [
 ["bear on what work will be entrusted to AI", "bear on＝與……有關；what work 是疑問形容詞片語，引導名詞子句，裡面用被動 be entrusted to（被交付給）。"]
],
26: [
 ["As Warren Buffett pointed out about the internet during the tech bubble", "As 在這裡是「正如」，引導方式副詞子句；pointed out 是片語動詞（指出）。"],
 ["an undifferentiated commodity that sells on the basis of price", "sell 當不及物動詞，意思是「賣得出去」；on the basis of＝以……為依據。"],
 ["in which case the economic benefits may go more to the users of AI than to the vendors", "in which case 引導非限定關係子句，意思是「若是那樣的話」；go more to A than to B 平行比較。"]
],
27: [
 ["capabilities that make them monopolies whose products are essential for companies’ success and even survival", "make + 受詞 + 名詞（把它們變成壟斷者）；whose 是所有格關係詞，指 monopolies 的產品。"],
 ["the prices they’ll be able to command", "prices 後面省略關係代名詞 that；command 在這裡是動詞，指「要求得到（高價）」。"],
 ["demonstrating the value of a strong competitive position", "現在分詞構句，表示前面情況的結果／佐證：「這證明了強大競爭地位的價值」。"]
],
28: [
 ["whether and how AI will be taxed", "whether and how 共用同一個被動句 AI will be taxed，兩個疑問詞一起當 about 的受詞。"],
 ["Given that one of AI’s most likely effects will be replacing workers, and given governments’ need to replace the tax revenues", "兩個 given (that) 平行，意思是「鑑於……」，說明後面推論的前提。"],
 ["what’s to say AI won’t be taxed like people", "what’s to say…？是修辭問句，意思是「有什麼理由說……不會？」，語氣是「說不定就會」。"]
],
30: [
 ["How strong are the moats surrounding today’s leaders", "How + 形容詞 + 倒裝；surrounding 是現在分詞，後置修飾 moats。"],
 ["With what degree of certainty", "省略句（省略 can we know），介系詞 with 放在疑問詞前面，與 With what degree 一起構成片語。"]
],
31: [
 ["the speed at which it makes progress", "介系詞 + 關係代名詞：at which 修飾 speed，等於 the speed that it makes progress at。"],
 ["I’m struck by the fact that today’s leading model labs, OpenAI and Anthropic, were unknown to most of us just a few years ago", "be struck by＝「對……印象深刻」；the fact that 子句是同位語；just a few years ago 帶有「才不過」的語氣。"],
 ["companies we’ve never heard of", "companies 後面省略關係代名詞 that；現在完成式 + never，介系詞 of 留在句尾。"]
],
32: [
 ["Think about the probability 20-25 years ago that the leaders then would still be the leaders now", "probability 後面本來接 that 子句（同位語），中間被 20-25 years ago 隔開；would 是以當時的角度看「未來」。"],
 ["It takes a lot to maintain a lead in a rapidly changing technology", "It takes + 名詞 + to V：「要……需要很多（努力）」；rapidly 修飾 changing。"],
 ["how much is a stake in today’s leaders worth", "be worth 後面的受詞被疑問詞 how much 取代並移到句首，所以變成 how much is … worth。"]
],
34: [
 ["estimates a company’s earnings or cash flows in the future, discounts them back to the present, and compares the result with today’s stock price", "同一個主詞接三個動詞（estimates / discounts / compares）平行，描述估值的三個步驟。"],
 ["To predict earnings in the future, we need answers to questions like these", "To + 原形動詞，表目的；like these 修飾 questions，意思是「像下面這樣的問題」。"]
],
37: [
 ["What will each unit cost to produce", "cost 在這裡是動詞（花費）；to produce 說明成本的範圍：「生產每一件要花多少」。"]
],
38: [
 ["will need to be reinvested in developing the next product", "will need to be + 過去分詞（被動）；in 後面接動名詞 developing：「投入在開發下一個產品」。"]
],
40: [
 ["While answering these questions for any company requires dealing with uncertainty", "動名詞 answering 當主詞；require 後面接動名詞 dealing（require + V-ing）。While 表讓步。"],
 ["doing so in connection with AI introduces particularly novel considerations", "doing so＝answering these questions；同樣是動名詞當主詞，與前面形成對比：一般公司 vs. AI。"]
],
41: [
 ["be capable of doing", "be capable of 的 of 是介系詞，所以後面接動名詞 doing。"]
],
42: [
 ["Will the product be priced as a commodity or a unique, essential good", "被動語態 be priced as＝被定價為；兩個名詞 a commodity / a unique, essential good 以 or 並列。"]
],
43: [
 ["How long will chips last", "last 在這裡是不及物動詞（持續、耐用），how long 詢問時間長度。"],
 ["how fast will data-center depreciation have to be charged off", "疑問詞 + 倒裝；will have to be charged off＝被動 + have to（必須被攤提／沖銷）。"]
],
44: [
 ["For how long will today’s breakneck spending race continue", "介系詞 For 與 how long 一起放到句首，後面照疑問句倒裝（will + 主詞）。"]
],
45: [
 ["Will enough money be made to produce a decent return", "被動語態 be made（賺到）；to produce 表目的／結果：能賺到足以產生合理報酬的錢嗎？"]
],
46: [
 ["I don’t remember puzzling over uncertainties of this magnitude", "remember + 動名詞＝「記得（過去）做過」，與 remember to V（記得要去做）不同。"],
 ["as novel and complex as they were", "as + 形容詞 + as + 主詞 + be 放在主詞後面，帶讓步語氣：「儘管它們那麼新穎又複雜」。"],
 ["compared to AI", "過去分詞構句，＝when they are compared to AI：「跟 AI 相比」。"]
],
47: [
 ["let alone companies that mostly consist of conjecture", "let alone＝「更不用說」，用在否定／疑問語境，意思是連一般公司都難了，更別說這種公司。"],
 ["And if we can’t", "can’t 後面省略了前面的 come up with estimates／project 2030 earnings，避免重複。"]
],
48: [
 ["Here’s the test I propose nowadays", "test 後面省略關係代名詞 that（當 propose 的受詞）；Here’s 倒裝引出下文。"],
 ["how confident are you that the actual figure will be between $5 and $15", "how + 形容詞 + that 子句：「你有多確信……」；if 子句用現在式 guess 表示假設的未來。"]
],
50: [
 ["has evolved to refer to the workplaces of AI", "現在完成式表示演變到現在；evolve to refer to＝演變成「指稱……」，兩個 to 一個是不定詞、一個是 refer to 的介系詞。"],
 ["Analogous to auto plants", "形容詞片語放句首修飾後面的主詞 they：「與汽車工廠類似」。"],
 ["they’re where AI is produced, ranging from storing information and training models to providing time on the system", "where 引導名詞子句當補語；ranging from A to B 是分詞構句，A、B 皆為動名詞，說明涵蓋範圍。"]
],
51: [
 ["a cautious approach to participating in it", "approach to 的 to 是介系詞，後面接動名詞 participating。"],
 ["a strategy akin to selling picks and shovels to gold miners rather than trying to figure out which miners will find gold", "a strategy 是同位語；akin to＝類似於；rather than 連接兩個動名詞 selling 與 trying。"],
 ["whoever ends up winning would still need to use the infrastructure", "whoever 是複合關係代名詞（＝ anyone who），在子句中當主詞；end up + 動名詞＝最後……。"]
],
52: [
 ["it’s that solidity that can make data centers appear the safer AI option", "強調句 it’s … that…，強調 that solidity；make + 受詞 + 原形動詞 appear；the safer 是兩者中較安全的那個。"],
 ["that (and the risk of obsolescence) is generally borne by the center user", "主詞是 that（指晶片的成本），括號只是插入語，所以動詞用單數 is；被動 be borne by＝由……承擔。"]
],
53: [
 ["will have to be located and purchased", "will have to be + 兩個過去分詞（located and purchased）：被動語態且平行。"],
 ["citizens opposed to data centers in their backyards", "過去分詞片語 opposed to… 後置修飾 citizens：「反對……的居民」（NIMBY 的概念）。"]
],
56: [
 ["the pace at which they’re constructed", "介系詞 + 關係代名詞 at which 修飾 pace；they’re constructed 是被動。"],
 ["could surprise", "surprise 在這裡是不及物動詞，could 表可能：融資成本「可能出乎意料」（多半是更高）。"]
],
57: [
 ["as implied by the success last week of a number of moratoriums on data center construction", "夾在破折號中的插入語；as implied by＝「如同……所暗示的」，as 後面省略 it is。"],
 ["should make the ones that presently exist or that can be built in the future more profitable and thus more valuable", "make + 受詞 + 比較級形容詞；the ones＝data centers；兩個 that 子句以 or 並列；should 表推論「應該會」。"]
],
58: [
 ["opportunities that are insulated from the uncertainties listed above and won’t be subject to overbuilding and thus oversupply of compute", "that 子句裡兩個動詞片語並列（are insulated from / won’t be subject to）；listed above 是過去分詞後置修飾。"],
 ["even more pronounced than is usual", "even 強調比較級；than 後面直接接 is usual（省略主詞 it），是常見的固定用法。"]
],
60: [
 ["a disproportionate share of what’s going on in the investment environment", "of 後面接 what 名詞子句：「正在發生的事」；go on＝發生。"],
 ["introducing considerable uncertainty for all investors (and all participants in the economy), not just for investors in AI", "現在分詞構句表結果；not just…＝「不只是」，把影響範圍擴大到所有人。"]
],
61: [
 ["represents a small part of the U.S. economy but is responsible for an outsized part of economic growth", "同一個主詞接兩個動詞片語，用 but 對比：占比小、貢獻卻大（small part vs. outsized part）。"]
],
62: [
 ["while the rest of construction is in decline", "while 在這裡表對比：資料中心支出快速上升，「而」其他營建則在衰退；These 指前面的資本支出。"]
],
63: [
 ["grew faster for the “Magnificent 7” – mostly the hyperscalers – than for the rest of the S&P 500", "比較級 faster … than；than 後面保留介系詞 for 讓比較對象對稱（for A than for B）。"]
],
64: [
 ["have been generating large gains from equity investments", "現在完成進行式，強調這個狀況持續到現在。"],
 ["making them top contributors to S&P 500 earnings", "現在分詞構句，表示結果；make + 受詞 + 名詞補語。"]
],
65: [
 ["there are knock-on effects as AI workers and AI-adjacent workers spend their pay on rent, food, cars, and other things far removed from AI itself", "as 在這裡是「隨著、當……時」，說明連鎖效應如何產生；far removed from 是過去分詞片語後置修飾 things。"]
],
66: [
 ["with a group of 42 AI-related companies generating around two-thirds of the S&P 500’s price gains", "with + 受詞 + 現在分詞，補充說明「42 家公司貢獻了約三分之二」的情況。"],
 ["has disproportionately contributed to stock market gains", "現在完成式，搭配 since January 2024，表示從那時到現在的持續影響。"]
],
67: [
 ["has left the S&P 500 highly concentrated in a few AI and tech companies", "leave + 受詞 + 過去分詞（concentrated）：使結果處於某種狀態；a few 是肯定的「幾家」。"]
],
68: [
 ["the factors our economy and markets depend on today", "factors 後面省略關係代名詞 that，介系詞 on 留在句尾：「我們經濟與市場所依賴的因素」。"],
 ["It’s incontrovertible that", "虛主詞 It 代替後面的 that 子句：「無可爭辯的是……」。"],
 ["more vulnerable than they would be if the factors underlying them were broad-based", "與現在事實相反的假設語氣：would be… if… were…（如果因素更分散，就不會這麼脆弱）；underlying 是現在分詞後置修飾。"]
],
69: [
 ["as long as it’s viewed as being accompanied by enough potential return to compensate for the risk", "as long as＝只要（條件）；被動 be viewed as being accompanied by；enough + 名詞 + to V。"],
 ["enough diversification so that a few defaults won’t spoil the overall portfolio outcome", "so that 引導目的／結果子句：「讓少數違約不致破壞整體結果」。"]
],
71: [
 ["comprising debt issued by the hyperscalers, in data-center/project financings, and by other AI-linked borrowers", "分詞構句 comprising（由……組成）；issued 是過去分詞後置，by… / in… / by… 三個介系詞片語平行。"],
 ["representing over one-fifth of total IG supply and taking the share of AI-related bonds in the Bloomberg USD IG Corporate index to around 12%", "兩個現在分詞 representing 與 taking 以 and 並列，都補充說明前面的 $400 billion。"],
 ["into which the hyperscalers don’t directly issue", "介系詞 + 關係代名詞 into which，等於 the hyperscalers don’t directly issue into the market。"]
],
72: [
 ["hundreds of billions of that are likely to continue to be raised each year", "主詞是 hundreds（複數），所以動詞用 are；be likely to + continue to be raised（被動）。"],
 ["What will be the impact on interest rates of AI’s demand for debt capital", "完整的主詞是 the impact of AI’s demand on interest rates，of 片語被放到後面，避免頭重腳輕。"]
],
73: [
 ["since they don’t want to see competition crop up", "兩個 since 平行表原因；see + 受詞 + 原形動詞 crop up（出現）。"],
 ["these companies likely can’t afford to slow their investment in AI just because interest rates may be higher than they expected", "likely 在這裡當副詞（＝probably，美式口語）；can’t afford to＝負擔不起；just because 子句表示「光是因為」。"],
 ["even if it is in short supply and increases in cost", "even if＝即使；it 指 financing；兩個動詞片語平行（is in short supply / increases in cost）。"]
],
74: [
 ["makes it hard for the private sector to find the debt capital it needs", "it 是虛受詞，真正受詞是 to find…；for the private sector 是不定詞的意義主詞；capital 後面省略 that。"],
 ["rate-insensitive hyperscalers willing to pay whatever it takes", "形容詞片語 willing to… 後置修飾 hyperscalers；whatever it takes 是複合關係代名詞子句，意思是「不計代價」。"],
 ["Hasn’t that contributed to the rate rise we’ve seen to date", "否定疑問句帶有「應該是吧？」的期待；現在完成式；rise 後面省略 that。"]
],
75: [
 ["the hundreds of billions of new equity investment required each year, supplementing the companies’ cash flow", "過去分詞 required 後置修飾 investment；supplementing 是現在分詞構句，補充用途。"],
 ["the exceptions being almost $80 billion in 2020 and $140 billion in the boom year of 2021", "獨立分詞構句 the exceptions being…，補充說明例外有哪些。"],
 ["there’s just so much new capital available in a given year", "so much 表示有限的量，just 強調「就只有這麼多」；available 後置修飾 capital。"]
],
76: [
 ["produced massive free cash flow that rendered them debt-free, cash-rich, and highly rated", "render + 受詞 + 形容詞：使它們成為……；三個形容詞（debt-free / cash-rich / highly rated）平行。"],
 ["might their creditworthiness and/or ratings change", "might 表推測，疑問句所以倒裝；and/or 表示兩者之一或兩者皆是。"],
 ["those who lend against the high ratings today and watch as the companies increase their leverage", "those who 後面兩個動詞 lend 與 watch 平行；watch as＝看著（某事）發生。"]
],
77: [
 ["Some of the data-center financing taking place is facilitated by the investment-grade ratings of the hyperscaler tenants", "主詞是 Some of the financing（不可數、視為單數），所以用 is；taking place 後置修飾；被動 be facilitated by。"],
 ["enable tenants or guarantors to terminate their obligation", "enable + 受詞 + to V：使……能夠（終止義務）。"],
 ["and of the potential risk that collateral in the form of chips won’t last as long as the debt", "of 重複出現：be conscious of A and of B；risk that… 是同位語子句；as long as 在這裡是原級比較（跟債務一樣久），不是「只要」。"]
],
78: [
 ["in which companies finance purchases of their products", "in which 引導非限定關係子句，說明 circular transactions 的內容：公司替買自己產品的客戶融資。"],
 ["these transactions the parties would enter into on an arm’s length basis", "transactions 後面省略關係代名詞 that，enter into 的 into 留在句尾；would 表示假設「若沒有特殊關係的話」。"],
 ["is the parent behind the debt or isn’t it", "or isn’t it 後面省略了 behind the debt，是常見的省略寫法。"]
],
79: [
 ["we have the confluence of several factors", "冒號後面的 80–83 四項是 several factors 的具體內容，皆為名詞片語，彼此平行。"]
],
82: [
 ["as described above", "as + 過去分詞，省略了 it is：「如上所述」。"]
],
84: [
 ["a new era, marked by debt concentrated in a single industry, rapid change in industry fundamentals, and a high degree of reliance on the level of future revenues", "marked by 的 by 後面有三個名詞片語並列；concentrated 是過去分詞，後置修飾 debt。"],
 ["the structure/terms through which they do it", "through which＝介系詞 + 關係代名詞；do it 指前面的 back（資助）借款人。"]
],
86: [
 ["someone attempting to deal with the future", "現在分詞片語 attempting… 後置修飾 someone，等於 someone who is attempting。"],
 ["the probability your prediction is correct", "probability 後面省略 that，是同位語子句：「你的預測正確的機率」。"],
 ["It’s my view that with regard to AI – given its technical complexity, unprecedented nature, and high rate of change – that probability is unusually low", "第一個 that 引導名詞子句，但中間被插入語打斷，第二個 that probability 的 that 是指示形容詞「那個機率」。"]
],
87: [
 ["doing so was well beyond my competence", "doing so＝quantifying AI’s predictability；動名詞當主詞；well 加強 beyond 的程度。"],
 ["asked Claude to help by ranking AI on a scale from 1 (unknowable) to 10 (fully predictable)", "ask + 受詞 + to V；by + 動名詞表方式；from … to … 標示量表範圍。"],
 ["reflecting some of the uncertainties discussed above", "現在分詞構句，表示「同時反映」；discussed above 是過去分詞後置修飾 uncertainties。"]
],
88: [
 ["AI as a whole scores about a 3", "score 在這裡是不及物動詞（得到分數）；as a whole＝整體而言。"],
 ["The things investors get paid for", "things 後面省略關係代名詞 that，介系詞 for 留在句尾：「投資人拿報酬所憑藉的東西」。"],
 ["how fast it happens, how big the profits are, and who keeps them", "冒號後三個名詞子句平行，具體列出「難預測的事」：速度、利潤大小、誰得利。"]
],
89: [
 ["parts of the non-AI economy it considers comparable in that regard", "parts 後面省略關係代名詞 that；consider + 受詞 + 形容詞（comparable）；in that regard＝就這方面而言。"],
 ["Here are what it describes as its “judgment calls”", "倒裝句：Here are + 主詞，主詞是名詞子句 what it describes as…；describe A as B＝把 A 描述成 B。"]
],
91: [
 ["which I take to mean “practically unknowable.”", "take A to mean B＝把 A 理解成 B；which 指前面的 score of 2。"],
 ["Ironic, isn’t it, given that Claude belongs to Anthropic", "附加問句 isn’t it；given that＝鑑於，補充說明為何諷刺。"],
 ["both of which have filed for IPOs", "both of which 引導非限定關係子句，補充說明 OpenAI 與 Anthropic 都已申請上市（現在完成式）。"]
],
92: [
 ["geopolitics, which with regard to AI generally means “China.”", "which 引導非限定關係子句，指 geopolitics；with regard to AI 是插入語，說明語境。"],
 ["The U.S. restricts sales to China of the most advanced chips", "完整語序是 sales of the most advanced chips to China；較長的 of 片語放到後面，讓句子平衡。"],
 ["This encourages China to offer low-cost models that can undercut sales of more powerful U.S. models", "encourage + 受詞 + to V；This 指前面整個限制政策；that 子句修飾 models。"]
],
93: [
 ["there’s a lot investors don’t know and can’t predict about AI", "a lot 後面省略關係代名詞 that；know 與 predict 兩個動詞共用同一個受詞 a lot。"],
 ["with regard to which we’re largely in the dark", "介系詞片語 + 關係代名詞；in the dark＝一無所知，largely 修飾 in the dark。"],
 ["with predictability roughly comparable to that of large industrials and regulated utilities", "that 代替前面的 predictability，避免重複；comparable to＝可比擬的。"]
],
95: [
 ["Worry over some of the questions discussed above has begun to surface in recent weeks", "Worry 是不可數名詞，所以用單數 has；現在完成式 has begun to surface＝開始浮現。"],
 ["To these general issues were added some considerations specific to AI", "倒裝句（被動）：介系詞片語放句首，主詞 some considerations 較長，放到後面。"]
],
96: [
 ["open-source models that are free to download", "free to V＝可以自由……；that 子句修飾 models。"]
],
97: [
 ["the unit in which model usage is priced", "in which＝介系詞 + 關係代名詞，等於 the unit that model usage is priced in；is priced 是被動。"]
],
98: [
 ["the possibility of slowing growth in the use of compute", "slowing 是現在分詞當形容詞，修飾 growth：「放緩中的成長」；of 後面接的是名詞片語。"]
],
99: [
 ["reported sales growth that falls short of expectations", "reported 是過去分詞當形容詞（已公布的）；falls short of＝未達；動詞 falls 與單數 growth 一致。"]
],
101: [
 ["whereas in real life things fluctuate between pretty good and not so hot, in the minds of investors they go from flawless to hopeless", "whereas 表對比；兩個介系詞片語放句首（in real life / in the minds of investors），形成現實與心理的對照。"],
 ["The things AI investors are worrying about these days", "things 後面省略關係代名詞 that，worry about 的 about 留在句尾；現在進行式表示「近來」。"],
 ["has rendered them sufficient to darken the mood", "render + 受詞 + 形容詞（sufficient），sufficient to V＝足以……。"]
],
102: [
 ["I want to supply mine", "mine＝my definition（所有格代名詞，避免重複）；冒號後面的 irrational exuberance… 就是他的定義。"],
 ["Are the amounts companies are spending excessive and fated to produce inadequate returns", "amounts 後面省略關係代名詞 that；be fated to V＝註定要；兩個形容詞片語並列。"],
 ["since I last wrote a memo on AI in February", "since + 過去式子句，搭配主句的現在完成式 has changed：從上次寫到現在。"]
],
103: [
 ["will prove powerful and consequential", "prove 在這裡是連綴動詞（結果證明是），後接形容詞；兩個形容詞平行。"],
 ["speaking broadly", "慣用的分詞構句，意思是「廣義地說」，不需要主詞一致。"],
 ["in ways we can’t even imagine", "ways 後面省略 that／in which；even 加強語氣。"]
],
104: [
 ["the revenues that will have to be generated in the future to justify the capital expenditures", "will have to be generated 是被動；to justify 表目的；that 子句修飾 revenues。"],
 ["until we know something about how AI will be used and who will profit", "until 子句用現在式表示未來；how 與 who 兩個名詞子句並列，當 about 的受詞。"]
],
105: [
 ["enables us to reasonably estimate", "enable + 受詞 + to V；reasonably 插在 to 與動詞之間，稱為分裂不定詞，用來修飾 estimate。"],
 ["the prices being paid for stocks or the yields being offered on debt", "being paid / being offered 是現在分詞的被動式，後置修飾 prices 與 yields。"]
],
106: [
 ["some of which I’ve described above", "some of which 引導非限定關係子句，補充說明前面的 questions。"],
 ["this rather complex one", "one 代替前面的 question；rather 修飾 complex，並放在 this 之後。"],
 ["prices for compute high enough to result in adequate returns on the trillions of dollars being invested in it", "形容詞 + enough + to V 後置修飾 prices；being invested 是現在分詞被動，修飾 dollars。"]
],
107: [
 ["The conclusion I draw from my conversations with people I consider knowledgeable", "conclusion 後面省略 that；people (whom) I consider knowledgeable 中，consider + 受詞 + 形容詞。"],
 ["answering this question is largely a matter of faith", "動名詞 answering 當主詞，be a matter of＝是……的問題。"],
 ["a quote attributed to American economist and writer Stuart Chase", "attributed to 是過去分詞後置修飾 quote：「歸於……名下的引言」。"]
],
108: [
 ["For those who believe, no proof is necessary. For those who don’t believe, no proof is possible.", "兩句結構完全對稱（For those who… no proof is…），用平行對比造成格言般的力道。"]
],
109: [
 ["Try as I may", "讓步倒裝：動詞原形 + as + 主詞 + may，等於 No matter how hard I try：「不管我怎麼試」。"]
],
111: [
 ["I consider artificial intelligence the most consequential and least predictable development", "consider + 受詞 + 補語；兩個最高級（the most… and least…）共用同一個 the，並列描述 development。"],
 ["investors needn’t dismiss something just because it’s uncertain", "needn’t＝don’t need to（不必）；just because 子句表示「僅僅因為」。"],
 ["The right response isn’t paralysis but (a) calibrated humility", "not A but B：「不是 A，而是 B」；B 又分成 (a) 與 (b) 兩項並列。"]
],
112: [
 ["may need to get fewer things right", "get + 受詞 + 形容詞（right）：把事情做對；fewer 搭配可數名詞 things。"],
 ["the things that matter – the tenant’s creditworthiness, contract terms, power availability, and residual asset value – are quite different", "破折號中是 things that matter 的具體列舉；主詞 the things 是複數，所以用 are。"],
 ["which of the questions am I or my organization well suited to answer, and which uncertainties am I willing to bear in the absence of that expertise", "兩個疑問句平行，保留倒裝；be suited to V＝適合做；in the absence of＝缺乏……的情況下。"]
],
113: [
 ["Everything else being equal", "獨立分詞構句，意思是「其他條件不變時」，是固定說法。"],
 ["sufficiently cheaper than the more predictable ones", "ones 代替 sectors；sufficiently 修飾比較級 cheaper；the more predictable 指「較可預測的那些」。"],
 ["thinking about intrinsic value and thus cheapness is greatly complicated by the questions raised above", "動名詞片語當主詞，動詞用單數 is；被動 be complicated by；raised above 是過去分詞後置。"]
],
114: [
 ["questions that might help you reach your decisions", "help + 受詞 + 原形動詞（省略 to）：幫助你做決定。"]
],
115: [
 ["How many things have to go right for me to earn an acceptable return", "for me to earn 是不定詞的意義主詞；go right＝進展順利。"]
],
116: [
 ["If my central assumptions prove wrong, how much could I lose", "prove wrong＝結果證明是錯的（連綴動詞）；if 子句用現在式，主句用 could 表可能。"]
],
117: [
 ["Which risks am I being compensated for", "進行式被動 am being compensated for；介系詞 for 被留在句尾。"]
],
119: [
 ["the risk I’m already carrying", "risk 後面省略關係代名詞 that；現在進行式 + already，表示已經在承擔。"]
],
120: [
 ["it’s unusually important to accept that you don’t know everything", "虛主詞 it 代替後面的不定詞 to accept…；that 子句當 accept 的受詞。"],
 ["The thing to ponder is", "不定詞 to ponder 後置修飾 The thing：「值得思考的事」。"],
 ["and what’s the probability it won’t", "it won’t 後面省略了 disappoint，避免重複。"]
],
121: [
 ["a great quote I happened upon the other day", "quote 後面省略關係代名詞 that；happen upon＝偶然發現，upon 的受詞就是 quote。"]
],
122: [
 ["wouldn’t it be better to wait until things clear up a bit", "否定疑問句帶有建議、反問的語氣：不是更好嗎？；until 子句用現在式；clear up＝（情況）明朗。"],
 ["Before reaching for that crutch, face up to two unpleasant facts", "Before + 動名詞（省略主詞 you）；祈使句；face up to 的 to 是介系詞。"],
 ["The future is never clear; you pay a very high price in the stock market for a cheery consensus", "冒號後面的 two facts，兩個事實以分號並列；pay a price for＝為……付出代價。"]
],
123: [
 ["The perfect ending for a memo on AI, isn’t it", "省略了 It’s 的名詞片語，後面直接接附加問句 isn’t it，是口語說法。"]
],
124: [
 ["Note, however, that it came from one of my oldest files", "Note that…（請注意）加插入語 however；one of my oldest files＝最舊的檔案之一。"],
 ["give Warren the last word", "雙受詞結構 give + 人 + 物：讓 Warren 說最後一句話。"]
]
};
