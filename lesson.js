(() => {
  const sim = document.querySelector(".simulation");
  if (sim) {
    const caption = sim.querySelector("[data-caption]");
    const items = [...sim.querySelectorAll(".sim-item")];
    const total = Math.max(1, Number(sim.dataset.steps || 4));
    let step = 0;
    const render = () => {
      sim.dataset.current = step;
      items.forEach((item, index) => item.classList.toggle("is-active", index < step));
      if (sim.dataset.sim === "sorting" && step > 0) [...sim.querySelectorAll(".sort-bar")].sort((a, b) => Number(a.dataset.value) - Number(b.dataset.value)).forEach((bar, i) => { bar.style.order = i; });
      if (sim.dataset.sim === "dp") sim.querySelectorAll(".dp-cell").forEach((cell, i) => cell.classList.toggle("is-filled", i < step));
      if (sim.dataset.sim === "graph") sim.querySelectorAll(".graph-edge").forEach((edge, i) => edge.classList.toggle("is-active", i < step));
      if (sim.dataset.sim === "segment") sim.querySelectorAll(".tree-node").forEach((node, i) => node.classList.toggle("is-active", i < step));
      if (sim.dataset.sim === "divide") sim.classList.toggle("is-split", step >= 2);
      const messages = { sorting: ["資料尚未排序", "比較相鄰元素", "把較小值往左移", "重複掃描剩餘區間", "完成排序"], dp: ["從空白表格開始", "填入基礎狀態", "使用前一格推導", "完成主要轉移", "得到最佳答案"], graph: ["站在起點", "拜訪第一層鄰居", "繼續擴展下一層", "標記已走訪節點", "找到最短路徑"], segment: ["根節點代表整段", "切成左右區間", "往需要的區間走", "合併子節點答案", "完成查詢"], divide: ["完整問題", "切成左右子問題", "分別遞迴處理", "合併兩邊答案", "完成分治"] };
      if (caption) caption.textContent = messages[sim.dataset.sim]?.[step] || ("步驟 " + step);
      const progress = sim.querySelector("[data-progress]");
      if (progress) progress.textContent = "步驟 " + step + " / " + total;
    };
    sim.querySelector("[data-action=prev]")?.addEventListener("click", () => { step = Math.max(0, step - 1); render(); });
    sim.querySelector("[data-action=next]")?.addEventListener("click", () => { step = Math.min(total, step + 1); render(); });
    sim.querySelector("[data-action=reset]")?.addEventListener("click", () => { step = 0; render(); });
    render();
  }
  document.querySelectorAll(".quiz").forEach((quiz) => {
    quiz.querySelectorAll("[data-answer]").forEach((button) => button.addEventListener("click", () => {
      const feedback = quiz.querySelector("[data-feedback]");
      const correct = button.dataset.answer === "correct";
      quiz.querySelectorAll("[data-answer]").forEach((item) => item.classList.remove("selected-correct", "selected-wrong"));
      button.classList.add(correct ? "selected-correct" : "selected-wrong");
      if (feedback) feedback.textContent = correct ? "答對了！繼續保持這個思考方向。" : "再想一下：先回到本頁的核心概念。";
    }));
  });
})();

const topicDetails = {
  "phase-1-01-program-structure.html": {
    intro: "一支 C++ 程式不是一開始就執行。#include 先把工具帶入，using namespace std 讓標準函式庫名稱較短，main() 則是程式真正開始執行的入口。把這三個區塊分開看，就能讀懂最基本的程式骨架。",
    use: "每一題競賽程式都需要入口與常用輸入輸出工具。熟悉這個骨架後，你能快速找到程式從哪裡開始，也能判斷編譯錯誤是缺少標頭、名稱空間，還是 main 寫錯。",
    steps: ["先看到完整原始碼，分出標頭、名稱空間與入口。", "載入 iostream，讓 cin、cout 等輸入輸出工具可用。", "使用 std 名稱空間，讓程式可以直接寫 cout 而不用每次加 std::。", "進入 main()，把執行焦點移到真正的指令區塊。", "執行 main 裡的第一行，程式骨架完成接上實際工作。"],
    focus: "include 是準備工具，using namespace 是簡化名稱，main() 是執行起點。"
  },
  "phase-1-02-input-output.html": {
    intro: "cin 與 cout 是程式的兩個主要通道。cin 把測試資料放進變數，cout 把變數內容送到畫面；endl 與 \\n 都能換行，但 endl 還會立刻刷新輸出緩衝區。",
    use: "競賽題目的輸入通常包含數字、字串與多筆資料，輸出則必須完全符合題目格式。學會用空白、換行與連續讀取，就能穩定處理大量測資。",
    steps: ["先讓輸入資料停在程式外部，觀察它還沒有進入變數。", "cin 讀取第一個值，資料移進對應的變數。", "程式依序讀取下一個值，空白會被當成分隔符號。", "cout 把處理後的結果送到輸出區。", "用 \\n 或 endl 排好格式，得到題目要求的完整輸出。"],
    focus: "輸出答案時不只要算對，空白與換行也要符合格式；大量輸出時通常優先使用 \\n。"
  },
  "phase-1-03-variables-types.html": {
    intro: "變數是程式中有名字的儲存空間，資料型態決定這格空間如何解讀，const 則把資料設定成唯讀。比如 int 保存整數、double 保存小數，宣告時也可以同時放入初始值。",
    use: "分數、計數器、座標、答案與限制值都需要變數保存。把固定規則寫成 const，可以避免不小心改掉模數、陣列大小或題目的上限。",
    steps: ["先觀察還沒有宣告資料時，記憶體中的儲存格是空的。", "int 建立整數變數，並把 80 寫入 score。", "double 建立能保存小數的變數，rate 取得 0.75。", "const int 建立 MAX，數值 100 寫入後便鎖定。", "修改一般變數 score，對照常數 MAX 為什麼不能被改寫。"],
    focus: "看到宣告時同時問三件事：名稱是什麼、型態怎麼解讀、之後能不能修改。"
  },
  "phase-1-04-operators.html": {
    intro: "運算子是用來組合或比較資料的符號。加減乘除處理數值，% 取得餘數，==、<、> 等符號比較條件；整數相除時，小數部分會被捨去。",
    use: "計算分數、判斷奇偶、切割數字、比較大小與建立條件都會用到運算子。理解優先順序與整數除法，可以避免答案只差一點卻整題錯誤。",
    steps: ["先把兩個整數放到運算式中，確認每個值的型態。", "執行乘除與加減，依照運算子的優先順序計算。", "做整數除法，觀察 17 / 5 只留下商 3。", "使用 17 % 5 取得餘數 2，判斷還剩多少。", "把運算結果拿去比較或判斷，形成下一步程式流程。"],
    focus: "整數除法會捨去小數；想知道餘數就用 %，想保留小數則要使用浮點型態。"
  },
  "phase-1-05-conditions.html": {
    intro: "條件判斷讓程式依照資料走不同路線。if 先檢查布林條件，else 處理不符合的情況，switch 則適合把同一個值和多個固定選項逐一比對。",
    use: "成績分級、邊界判斷、遊戲規則與題目分類都需要條件。把條件寫成清楚的分支，可以讓程式只執行符合目前狀態的部分。",
    steps: ["先把目前資料放在判斷入口，例如分數或選項。", "計算 if 的條件，得到 true 或 false。", "條件為真時進入 if 分支，其他分支暫時不執行。", "條件為假時改走 else，或在 switch 找到對應 case。", "執行分支內容後離開判斷，回到共同的下一行。"],
    focus: "每一個分支都要想清楚是否互斥、邊界是否涵蓋，以及 switch 是否需要 break。"
  },
  "phase-1-06-loops.html": {
    intro: "迴圈把同一段工作重複執行。for 適合知道次數的情況，while 適合只知道繼續條件的情況，do while 則保證本體至少先執行一次。",
    use: "讀取陣列、重複計算、枚舉答案與處理多筆輸入都離不開迴圈。掌握初始化、條件與更新三個位置，就能控制迴圈何時開始與結束。",
    steps: ["設定計數器或初始狀態，準備第一次執行。", "檢查繼續條件，只有條件成立才進入本輪。", "執行本輪工作，例如讀取一個元素或累加答案。", "更新計數器、指標或狀態，準備下一輪。", "條件失敗時離開迴圈，保留最後得到的結果。"],
    focus: "最常見的錯誤是忘記更新狀態造成無限迴圈，或把 < 寫成 <= 導致多跑一輪。"
  },
  "phase-1-07-nested-loops.html": {
    intro: "巢狀迴圈就是在一個迴圈裡再放另一個迴圈。外層通常選定列、區間或大方向，內層則完成該列或該範圍的每一個小工作。",
    use: "二維表格、乘法表、所有配對、棋盤掃描與 O(n²) 的簡單演算法都會使用巢狀迴圈。讀懂內外層的責任，就不會把索引搞混。",
    steps: ["外層先選定第一個狀態，例如第 0 列。", "內層從起點開始，依序處理這一列的每一格。", "內層結束後回到外層，換到下一列或下一個區間。", "重複掃描，觀察每個外層狀態都會重新啟動內層。", "外層結束時，整張表或所有配對才算處理完成。"],
    focus: "先說清楚外層代表什麼、內層代表什麼，再檢查每一層的索引範圍與時間複雜度。"
  },
  "phase-1-08-functions.html": {
    intro: "函式把一段有名字的工作包起來。呼叫端傳入參數，函式在自己的區域裡計算，最後用 return 把結果交回去；沒有回傳資料時則使用 void。",
    use: "把重複的計算拆成函式，可以讓主程式短很多，也方便測試與修改。競賽中常把 DFS、判斷質數、合併區間等工作各自寫成函式。",
    steps: ["主程式準備資料，決定要呼叫哪一個函式。", "把引數複製或傳入參數，建立函式自己的工作環境。", "執行函式本體，只處理這個函式負責的任務。", "用 return 產生結果，控制權回到原本的呼叫位置。", "呼叫端接住結果，繼續執行後面的流程。"],
    focus: "參數是函式收到的資料，回傳值是函式交出的答案；兩者方向不要混在一起。"
  },
  "phase-1-09-one-dimensional-array.html": {
    intro: "一維陣列把相同型態的資料連續放在一起，使用索引找到每一格。C++ 陣列索引從 0 開始，所以長度為 n 的陣列最後一格是 n-1。",
    use: "當題目有一串數字、成績或狀態時，陣列可以保存所有資料，讓程式用迴圈統一處理。它也是前綴和、排序與 DP 表格的基本材料。",
    steps: ["建立固定長度的陣列，先看到每個索引位置。", "從 index 0 開始放入第一個資料。", "沿著索引往右移動，讀取或修改目前元素。", "掃描到最後一格 n-1，確認沒有超出範圍。", "把所有元素的處理結果整理成答案。"],
    focus: "陣列最重要的安全規則是索引不能小於 0，也不能大於等於陣列長度。"
  },
  "phase-1-10-two-dimensional-array.html": {
    intro: "二維陣列可以想成有列與欄的表格。第一個索引決定第幾列，第二個索引決定該列中的第幾欄，常用兩層迴圈逐格走訪。",
    use: "棋盤、地圖、影像像素與 DP 表格都適合用二維陣列表示。先固定列再掃欄，能讓資料位置與題目圖形一一對應。",
    steps: ["先建立列與欄，畫出整張表格的座標。", "外層選定列，內層從該列的第一欄開始。", "走到目前座標 (r,c)，讀取或更新這一格。", "內層走完後換到下一列，重複同樣的欄掃描。", "所有列都完成後，整張表才算走訪完畢。"],
    focus: "記住 arr[row][column] 的順序，並確認兩層迴圈的範圍沒有把列與欄寫反。"
  },
  "phase-1-11-strings.html": {
    intro: "string 是可以保存文字的容器，本質上是一串依序排列的字元。除了讀取單一字元，也能使用長度、串接、比較與切割等操作處理整段文字。",
    use: "題目中的姓名、指令、括號序列與單字都會用到字串。用 string 取代手動管理字元陣列，可以減少長度計算與記憶體管理的錯誤。",
    steps: ["建立字串，讓每個字元按照索引排列。", "從 index 0 讀取第一個字元，觀察字串的順序。", "沿著索引讀到中間字元，或使用 size() 取得長度。", "串接、交換或修改指定字元，形成新的內容。", "比較或輸出最後字串，得到題目需要的文字結果。"],
    focus: "字串的索引仍然從 0 開始；讀取前先確認長度，避免存取不存在的字元。"
  },
  "phase-1-12-pointers-references-recursion.html": {
    intro: "指標保存另一個變數的位址，參照則是同一份資料的另一個名字；遞迴則是函式呼叫自己，把大問題拆成更小的同類問題。三者都需要特別注意資料目前位於哪裡。",
    use: "指標與參照常用來修改呼叫端資料、傳遞大型結構或建立鏈結資料結構；遞迴適合樹、分治與回溯。它們能表達複雜關係，但也更需要清楚的終止條件。",
    steps: ["先建立原始資料，標出它的值與記憶體位置。", "指標保存位址，參照直接連到同一格資料。", "遞迴函式把目前問題縮小，呼叫下一層。", "到達 base case 後停止繼續呼叫，開始逐層返回。", "每一層拿回結果，最後回到最外層完成答案。"],
    focus: "遞迴一定要有 base case；指標使用前要確認不是空指標，參照則不能脫離它綁定的資料。"
  },
  "phase-2-01-pair-vector.html": {
    intro: "pair 把兩個相關的值綁在一起，例如座標 (x,y) 或 (值, 編號)；vector 則是可以動態增長的一維容器，資料仍然按照索引連續排列。",
    use: "pair 常用在排序與圖的邊，vector 幾乎是競賽中最常用的容器。兩者搭配後，可以保存一串結構化資料，而且能用迴圈、sort 與索引快速處理。",
    steps: ["先準備一組相關資料，觀察 pair 如何把兩個欄位綁在一起。", "把 pair 放進 vector，形成一串可管理的元素。", "vector 擴充容量並在尾端加入新資料。", "用索引或迴圈讀取每一個 pair 的 first 與 second。", "整理整個容器，得到排序或查詢需要的資料順序。"],
    focus: "pair 是一個元素的兩個欄位，vector 是很多元素的容器；不要把兩者的角色混為一談。"
  },
  "phase-2-02-stack-queue-deque.html": {
    intro: "stack、queue、deque 都是限制資料進出的容器。stack 遵守後進先出，queue 遵守先進先出，deque 則允許從前端與後端都加入或取出。",
    use: "stack 用在括號配對與 DFS，queue 用在 BFS 與排隊模擬，deque 適合滑動視窗或需要兩端操作的問題。選對容器可以直接得到正確的資料順序。",
    steps: ["先把第一筆資料放入容器，觀察它所在的位置。", "依照容器規則從頂端、前端或後端加入資料。", "加入第二筆資料後，比較三種容器的排列方式。", "取出下一筆資料，確認 stack、queue、deque 的順序差異。", "重複加入與取出，直到容器清空並完成模擬。"],
    focus: "先問問題需要哪一種順序：最後加入的先出、最早加入的先出，還是兩端都能操作。"
  },
  "phase-2-03-map-set.html": {
    intro: "map 保存 key 對應 value 的資料，並按照 key 排序；set 只保存不重複的 key，也會維持有序。它們都能在插入、刪除與查找時維持穩定效率。",
    use: "需要統計次數、按照名稱查值、去除重複或取得有序資料時，map 與 set 很方便。它們會自動維持結構，不必自己寫排序與查重。",
    steps: ["先建立空的有序結構，準備放入 key。", "插入第一筆 key-value 或單一 key。", "加入更多資料，樹狀結構會依 key 排好位置。", "查找指定 key，沿著有序結構找到答案或確認不存在。", "刪除或走訪資料，輸出仍按照 key 的順序排列。"],
    focus: "map 的 key 必須唯一；想保存重複次數時應該更新 value，而不是重複插入同一個 key。"
  },
  "phase-2-04-unordered-containers.html": {
    intro: "unordered_map 與 unordered_set 使用雜湊表，把 key 經過雜湊函式分配到不同桶子，因此不保證排序，但平均能很快完成查找、插入與刪除。",
    use: "只在意某個 key 是否出現、或想快速統計頻率時，unordered 容器通常比有序容器更直接。它很適合大資料量的計數與存在性判斷。",
    steps: ["先把 key 送進雜湊函式，得到它應該放入的桶子。", "把資料放到對應位置，重複 key 會更新或被視為已存在。", "查詢同一個 key，直接跳到可能的桶子。", "處理碰撞，逐一確認桶子中的候選資料。", "完成查找後輸出結果，但不依賴容器的排列順序。"],
    focus: "unordered 不代表資料隨機；它代表容器不保證排序，因此不能用它來期待由小到大的走訪結果。"
  },
  "phase-2-05-sort-reverse.html": {
    intro: "sort 會依照比較規則重新排列區間內的元素，reverse 則把目前順序前後翻轉。兩者都是處理序列時最常用的 STL 工具。",
    use: "很多演算法會先排序，才能使用二分搜尋、雙指標或貪心策略。reverse 可以快速改成反向順序，不必自己交換整段資料。",
    steps: ["先觀察原始序列，元素目前沒有符合目標順序。", "sort 比較需要調整的元素，找出下一個應在前面的值。", "交換或移動元素，讓前面的區域逐漸有序。", "繼續處理剩餘區間，直到所有位置完成。", "必要時使用 reverse，將完整序列翻成相反方向。"],
    focus: "sort 的第二個參數可以改變排序規則；使用自訂比較函式時要維持一致的比較邏輯。"
  },
  "phase-2-06-bounds.html": {
    intro: "lower_bound 找到第一個大於或等於 target 的位置，upper_bound 找到第一個大於 target 的位置。兩者都要求資料先排序，並用二分方式縮小搜尋範圍。",
    use: "它們可以快速找插入位置、統計某個值出現幾次，或找出一段值落在某個範圍的資料。比起逐一掃描，排序後的查找更有效率。",
    steps: ["先把資料排列成遞增順序，標出搜尋的左右邊界。", "取中間位置，與 target 比較大小。", "依照比較結果捨去不可能的半邊。", "重複縮小範圍，直到找到第一個符合的位置。", "用 upper_bound - lower_bound 算出 target 的出現次數。"],
    focus: "lower_bound 包含等於，upper_bound 排除等於；差一個等號就會讓邊界答案不同。"
  },
  "phase-2-07-priority-queue.html": {
    intro: "priority_queue 每次都把優先權最高的元素放到頂端，預設是最大的值先出。它不是按照加入時間取出，而是按照比較結果決定下一個元素。",
    use: "需要一直取目前最小或最大值時，priority_queue 可以避免每次重新排序。Dijkstra、工作排程與合併多個序列都常用它。",
    steps: ["先建立空的堆，準備放入有優先權的資料。", "加入第一個元素，堆頂成為目前最重要的值。", "加入其他元素，結構向上調整維持堆的規則。", "取出 top，拿到目前優先權最高的元素。", "重複 push 與 pop，直到所有工作依優先順序處理完。"],
    focus: "priority_queue 預設最大值優先；要做最小堆時，要使用 greater 或反轉比較規則。"
  },
  "phase-3-01-brute-force.html": {
    intro: "暴力枚舉直接把所有可能的選擇一一試過，再檢查哪一個符合條件。它不一定最快，但最容易寫出正確的基準答案。",
    use: "資料很小、需要驗證複雜演算法，或題目要求檢查所有組合時，暴力法是可靠起點。先寫出暴力解，也能幫助找出最佳化方向。",
    steps: ["先列出一個候選答案的所有選擇位置。", "依序生成第一種可能，不能跳過任何合法情況。", "檢查目前組合是否符合題目條件。", "保存最好或所有符合的結果，繼續測試下一種。", "枚舉結束後比較結果，得到完整答案。"],
    focus: "暴力法的關鍵是確認沒有漏掉情況，再估算總嘗試次數是否真的能在時間限制內完成。"
  },
  "phase-3-02-simulation.html": {
    intro: "模擬不是套用固定公式，而是照著題目描述，一步一步維護狀態。每次事件發生時，更新相關資料，最後的狀態就是答案。",
    use: "遊戲規則、排隊流程、機器人移動與日曆變化都適合模擬。只要把題目的文字規則翻成明確的更新順序，就能避免憑感覺處理。",
    steps: ["把題目中的物件與狀態畫成可追蹤的資料。", "讀取下一個事件，確認它發生的時間與對象。", "依照規則更新位置、數值或開關狀態。", "檢查更新後是否觸發新的事件或特殊情況。", "所有事件處理完後，輸出最後狀態。"],
    focus: "模擬最怕更新順序錯誤；每次只處理一個事件，並在紙上驗證邊界案例。"
  },
  "phase-3-03-sorting-algorithms.html": {
    intro: "排序把資料重新排列成指定順序。不同排序法的核心差在於比較與移動元素的方式，以及它們需要的時間與額外記憶體。",
    use: "排序是二分搜尋、貪心、雙指標與許多資料處理的前置步驟。理解排序過程後，也能判斷題目是否只需要順序而不必保留原位置。",
    steps: ["先觀察尚未排序的序列與目標方向。", "選擇目前要放到前面的元素或比較相鄰元素。", "把不符合順序的元素交換或移動。", "縮小尚未完成的區間，繼續整理剩餘資料。", "所有位置有序後，得到完整排序結果。"],
    focus: "先確認要遞增還是遞減；再估算 O(n log n) 或 O(n²) 是否符合資料範圍。"
  },
  "phase-3-04-prefix-sum.html": {
    intro: "前綴和把從開頭累加到每個位置的結果先存起來。知道 prefix[i] 後，任意連續區間的總和可以用兩個前綴值相減得到。",
    use: "大量區間總和查詢最適合前綴和。先花 O(n) 建表，之後每次查詢只要 O(1)，很適合查詢次數遠大於修改次數的題目。",
    steps: ["從原始陣列的第一格開始建立 prefix。", "把目前元素加到前一個前綴值，得到新的累積總和。", "繼續向右，讓每個位置都保存從起點累積的結果。", "查詢 [l,r] 時取 prefix[r] 減去 prefix[l-1]。", "用一次減法回答整段區間，不再逐格重算。"],
    focus: "通常會多開 prefix[0]=0，讓從 index 0 開始的區間也能用同一個公式處理。"
  },
  "phase-3-05-difference-array.html": {
    intro: "差分陣列記錄相鄰位置的變化量，而不是每格的原始值。對區間 [l,r] 加上 x 時，只要在 l 增加 x、在 r+1 減少 x，最後再做一次前綴和還原。",
    use: "當區間修改很多、最後才需要整個陣列結果時，差分能把每次 O(n) 的更新降成 O(1)。它是處理大量範圍加法的簡潔工具。",
    steps: ["先把原始陣列轉成相鄰元素的差值。", "對區間 [l,r] 修改，只在左右邊界記錄兩個變化。", "累積多次區間操作，差分表只留下邊界事件。", "從左到右做前綴和，把變化還原成每格的總增量。", "把增量加回原值，得到最後陣列。"],
    focus: "r+1 必須在陣列範圍內才能寫入；若區間到最後一格，可以只處理左邊界。"
  },
  "phase-3-06-binary-search.html": {
    intro: "二分搜尋利用資料具有單調性，每次檢查中間位置後，就能排除一半不可能的答案。它不只搜尋陣列，也常用來猜答案並檢查可行性。",
    use: "找有序資料的位置、最小可行值、最大可行值與時間上限時，二分搜尋能把線性嘗試降成對數次。重點是先找到『答案具有單調性』。",
    steps: ["先決定答案範圍 left 到 right，以及條件是否單調。", "取中間值 mid，檢查它可不可行或是否等於目標。", "可行時保留更好的半邊，不可行時捨去另一半。", "重複移動邊界，直到搜尋範圍縮成答案位置。", "輸出最後保留下來的最小或最大可行值。"],
    focus: "先寫清楚『可行的答案會連成一段』，再決定要找第一個 true 還是最後一個 true。"
  },
  "phase-3-07-greedy.html": {
    intro: "貪心法每一步都選擇當下看起來最好的選項，期待這些局部最佳最後組成全域最佳。它速度快，但必須有證明或可靠的交換論證。",
    use: "排程、區間選擇、找最少硬幣與最小生成樹都可能使用貪心。遇到題目時不能只因為直覺合理就使用，必須確認局部選擇不會破壞最佳答案。",
    steps: ["先定義目前可以選擇的候選集合。", "依照排序或優先規則挑出當下最有利的選項。", "把選項加入答案，並移除已經不能再使用的候選。", "檢查剩餘問題是否仍然符合相同規則。", "重複選擇直到沒有候選，得到完整方案。"],
    focus: "貪心最重要的不是寫出選擇，而是說明為什麼交換任何更差的選擇不會得到更好答案。"
  },
  "phase-3-08-two-pointers.html": {
    intro: "雙指標用 left 與 right 同時代表一段範圍，依照條件移動其中一個指標。因為指標通常只向前走，能把兩層掃描壓成一次線性走訪。",
    use: "有序陣列找兩數和、最短區間、滑動視窗與合併序列都常用雙指標。先確認範圍擴大或縮小時，條件是否保持單調。",
    steps: ["先讓 left、right 指向目前考慮的範圍。", "把 right 向右移，加入新的元素或擴大視窗。", "檢查目前範圍是否符合題目條件。", "若條件太大或太小，移動 left 並移除左側元素。", "持續記錄最好答案，直到指標走完序列。"],
    focus: "每個指標最多走 n 次，所以要清楚說明為什麼移動後不需要回頭。"
  },
  "phase-4-01-bfs-dfs.html": {
    intro: "BFS 與 DFS 都是在圖或樹上走訪。BFS 使用 queue 一層一層擴展，適合無權圖最短距離；DFS 沿著一條路走到底，再返回探索其他分支。",
    use: "BFS 常用於最短步數與分層，DFS 常用於連通區塊、找環、拓撲排序與回溯。兩者都需要 visited，避免在有環圖中重複走訪。",
    steps: ["從起點 S 開始，標記它已經走訪。", "BFS 取出目前層的節點加入下一層；DFS 則沿著第一條分支深入。", "看到尚未走過的鄰居就標記並加入待處理結構。", "BFS 逐層完成，DFS 遇到底部後返回上一層。", "所有可達節點都被處理後，走訪完成。"],
    focus: "想要最短邊數用 BFS；只想探索結構或做遞迴分解時常用 DFS。"
  },
  "phase-4-02-dsu.html": {
    intro: "DSU（Disjoint Set Union）維護很多互不相交的集合。每個元素透過 parent 指向代表元，find 找代表，union 把兩個集合合併；路徑壓縮與按大小合併能讓操作很快。",
    use: "DSU 適合處理動態連通性、判斷兩點是否同組與 Kruskal 最小生成樹。它不直接提供路徑內容，但能高效率回答『是否已經連在一起』。",
    steps: ["一開始每個元素各自成為自己的集合代表。", "find 沿著 parent 往上走，找到根代表。", "union 兩個不同代表，將其中一棵樹接到另一棵。", "路徑壓縮讓沿途節點直接指向代表。", "再次查詢時，可以快速判斷兩元素是否屬於同一集合。"],
    focus: "union 前先 find；如果兩個元素的代表相同，代表它們早已連通，不能重複計算合併。"
  },
  "phase-4-03-bit.html": {
    intro: "BIT（Binary Indexed Tree，也叫 Fenwick Tree）用特殊的二進位分段保存前綴資訊。它支援單點更新與前綴查詢，兩者都只需要沿著索引跳幾個位置。",
    use: "需要一邊修改元素、一邊查詢前綴和或區間和時，BIT 比重新計算整段有效率。它也能用來計算逆序對與維護頻率。",
    steps: ["先把每個索引對應到 BIT 負責的區間。", "單點更新時，沿著 lowbit 跳到所有包含該位置的節點。", "查詢前綴時，從 index 往前跳並累加負責區間。", "用兩個前綴和相減，取得任意區間的結果。", "重複更新與查詢，觀察每次只走少量節點。"],
    focus: "BIT 的索引跳躍由 lowbit 決定；一個操作不是只改一格，而是要更新所有覆蓋它的節點。"
  },
  "phase-4-04-segment-tree.html": {
    intro: "線段樹把一段陣列遞迴切成左右區間，每個節點保存自己區間的資訊，例如總和、最小值或最大值。根節點代表整段，葉節點代表單一元素。",
    use: "當題目同時有區間查詢與單點更新，而且資料量很大時，線段樹能把兩種操作都維持在 O(log n)。它比逐格掃描更適合動態資料。",
    steps: ["先把陣列的八個元素放到最底層葉節點。", "由下往上合併相鄰區間，計算父節點的答案。", "完成根節點，讓它保存整個 [0,7] 的總和。", "查詢 [2,5] 時，只走訪能完整覆蓋的必要節點。", "更新 a[3] 後沿著父子路徑重算，不影響無關區間。"],
    focus: "每個節點都代表一個區間；查詢與更新只走必要路徑，這就是線段樹比暴力掃描快的原因。"
  },
  "phase-4-05-lazy-propagation.html": {
    intro: "Lazy Propagation 是線段樹處理區間更新的技巧。當一整段都要加值時，先在目前節點記錄 lazy 標記，不急著把更新逐格傳到底層。",
    use: "區間加法加上區間查詢、區間覆蓋與區間最小值等問題，都能用 lazy 標記避免每次更新 O(n)。只有真的需要子區間資訊時才下推標記。",
    steps: ["找到完全被更新範圍覆蓋的節點，先修改它的區間答案。", "把更新量記在 lazy，表示子節點日後也要收到。", "查詢深入子樹前，先 push 把標記傳給左右子節點。", "子節點使用新值繼續查詢或更新。", "返回時重新合併左右答案，維持整棵樹正確。"],
    focus: "lazy 不是忘記更新，而是把更新延後；每次進入子節點前都要先 push。"
  },
  "phase-4-06-dijkstra.html": {
    intro: "Dijkstra 從起點出發，反覆選取目前距離最小的未確定節點，再用它嘗試放鬆鄰邊。只要所有邊權非負，被確定的距離就不會再變小。",
    use: "它適合求單一起點到其他節點的非負權最短路。搭配 priority_queue，可以有效處理稀疏的大圖。",
    steps: ["起點距離設為 0，其餘節點先設成無限大。", "從堆中取出目前距離最小的節點。", "沿著它的每條邊計算新距離，若更短就更新。", "把被改善的鄰居放入優先佇列，等待下一輪。", "所有可達節點確定後，得到起點到各點的最短距離。"],
    focus: "Dijkstra 不能直接處理負權邊；取出最小距離時，要跳過已經過期的堆資料。"
  },
  "phase-4-07-bellman-ford.html": {
    intro: "Bellman-Ford 反覆掃描所有邊，嘗試用 u 到 v 的路徑改善 dist[v]。最多做 V-1 輪就能得到最短路，也能額外檢查負環。",
    use: "當圖中可能有負權邊，或題目要求偵測負權環時，Bellman-Ford 比 Dijkstra 合適。它較慢，但適用的圖更廣。",
    steps: ["先把起點距離設為 0，其餘設成無限大。", "掃描每一條邊，檢查從 u 經過這條邊是否更短。", "把改善結果寫回 dist，讓下一輪使用。", "重複 V-1 輪，讓最短路逐層向外傳播。", "再掃一次；若仍能改善，表示存在可達負權環。"],
    focus: "放鬆邊時要先確認 dist[u] 不是無限大，否則會把不存在的路徑當成合法距離。"
  },
  "phase-4-08-floyd.html": {
    intro: "Floyd-Warshall 用 DP 逐步允許更多中繼點。dist[i][j] 表示 i 到 j 的目前最短距離，每次比較直接走與經過 k 的路徑。",
    use: "當節點數不大、需要所有點對最短路徑時，Floyd 寫法簡單而且一次得到完整距離矩陣。它也能自然處理負邊，但不能有負環。",
    steps: ["建立距離矩陣，自己到自己設為 0，沒有邊設為無限大。", "選定中繼點 k，準備允許路徑經過它。", "逐一檢查 i 到 j 是否能透過 k 變短。", "更新整張矩陣，再換下一個中繼點。", "所有 k 完成後，矩陣中的每一格就是最短距離。"],
    focus: "三層迴圈的順序是 k、i、j；k 放最外層才能符合逐步開放中繼點的 DP 定義。"
  },
  "phase-4-09-mst.html": {
    intro: "最小生成樹在連通無向圖中選出 n-1 條邊，連通所有節點且總權重最小。Kruskal 從小邊開始選，Prim 則從已加入的樹向外擴展。",
    use: "鋪設最省的道路、電纜或網路連線時，可以把問題轉成最小生成樹。Kruskal 搭配 DSU 很適合邊數較多、需要排序的情況。",
    steps: ["先把所有邊依權重由小到大排列，或準備從起點擴展。", "選擇目前最便宜且不會形成環的邊。", "用 DSU 或已加入集合確認兩端是否已連通。", "接受合法邊並合併兩個部分，持續擴大樹。", "選滿 n-1 條邊後，所有節點連通且總成本最小。"],
    focus: "MST 要避免環；選邊時不能只看局部便宜，還要確認加入後不會破壞連通結構。"
  },
  "phase-5-01-one-dimensional-dp.html": {
    intro: "一維 DP 用一條表格保存同一個狀態在不同位置或時間的最佳答案。每個 dp[i] 通常由更早的狀態轉移而來。",
    use: "爬樓梯、最大子段和、簡單背包與序列最佳化都可用一維 DP。它能把重複計算過的子問題存下來，從指數時間降到線性或多項式時間。",
    steps: ["先定義 dp[i] 代表的實際意思，而不是先急著寫公式。", "填入最小規模的初始狀態，也就是 base case。", "使用前面已算好的狀態，計算目前位置的候選答案。", "選擇最大、最小或總和，寫入 dp[i]。", "最後讀取目標位置，得到整個問題的答案。"],
    focus: "DP 最重要的是狀態定義；只要 dp[i] 的意思不清楚，轉移式再漂亮也容易寫錯。"
  },
  "phase-5-02-two-dimensional-dp.html": {
    intro: "二維 DP 用兩個維度描述狀態，例如前 i 個物品與容量 j，或字串的前 i、前 j 個字元。每格答案通常依賴上方、左方或斜前方的格子。",
    use: "網格路徑、兩個序列比較、區間選擇與需要兩個條件的最佳化問題，都可以用二維表格清楚記錄狀態。",
    steps: ["先畫出兩個維度的座標，確認每格代表什麼。", "填入邊界狀態，例如第一列與第一欄。", "依照轉移方向計算目前格子的候選值。", "把相鄰狀態合併成最大值、最小值或可達性。", "走到目標格，讀出完整問題的答案。"],
    focus: "先決定表格的列與欄各自代表什麼，再按照依賴方向填表，避免使用尚未計算的格子。"
  },
  "phase-5-03-knapsack-dp.html": {
    intro: "背包 DP 在有限容量下決定每件物品要不要選。常見的 0/1 背包每件只能使用一次，狀態通常表示目前容量能得到的最大價值。",
    use: "選物品、分配預算、裝載資源與達成目標容量都可建模成背包。它訓練你把『選或不選』轉成兩種狀態比較。",
    steps: ["先設定背包容量與每件物品的重量、價值。", "對目前物品，先保留不選它的舊答案。", "若容量足夠，再比較選入物品後的價值。", "把較好的選擇寫入對應容量的 dp。", "處理完所有物品後，讀取目標容量的最佳價值。"],
    focus: "0/1 背包的一維寫法通常要讓容量由大到小走，避免同一件物品在同一輪被重複使用。"
  },
  "phase-5-04-lcs-lis.html": {
    intro: "LCS 找兩個序列的最長共同子序列，元素不必連續；LIS 找單一序列中嚴格遞增的最長子序列。兩者都在問『保留哪些元素能形成最長結果』。",
    use: "版本差異、文字比較、訊號分析與序列結構都會遇到 LCS 或 LIS。掌握它們能理解許多更進階的序列 DP。",
    steps: ["先把序列的前綴畫成狀態表，明確目前考慮到哪裡。", "LCS 比較兩個尾端是否相同；LIS 比較新元素能接在哪裡。", "若可以接續，就從前一個狀態轉移。", "若有多種選擇，就保留長度較大的結果。", "完成所有狀態後回傳最長長度或回溯實際序列。"],
    focus: "子序列可以跳過元素但不能改變順序；不要把它和必須連續的子陣列混淆。"
  },
  "phase-5-05-interval-dp.html": {
    intro: "區間 DP 把一段連續範圍 [l,r] 當成一個狀態，枚舉最後一次切分點 k，把大區間答案由左右小區間合併而來。",
    use: "矩陣鏈乘法、石子合併、括號配對與區間遊戲都常使用區間 DP。它適合問題的結構天然由連續子區間組成的情況。",
    steps: ["先從長度最短的區間開始，填入單一元素或空區間的初值。", "增加區間長度，固定左端點與右端點。", "枚舉區間內每個可能的切分點 k。", "把左右子區間答案與合併成本組合，取最好值。", "區間長度擴展到整段後，得到最終答案。"],
    focus: "區間 DP 的填表順序通常是長度由小到大，因為大區間一定依賴更短的區間。"
  },
  "phase-5-06-tree-dp.html": {
    intro: "樹形 DP 把每個節點的答案交給子樹先計算，再由父節點合併。因為樹沒有環，從葉節點回傳到根節點就能完成整體最佳化。",
    use: "樹上的最大獨立集、子樹大小、距離、染色與選點問題都能用樹形 DP。常見寫法是 DFS 搭配每個節點的多種狀態。",
    steps: ["從根節點 DFS，先走到最深的葉節點。", "葉節點先建立最小狀態，沒有子節點可再分。", "返回父節點時，讀取每個子樹的答案。", "依照父子選擇限制合併狀態，例如選父就不能選子。", "一路回到根節點，根的最佳狀態就是整棵樹的答案。"],
    focus: "樹形 DP 要先決定 DFS 的父子方向，並確定每個狀態是否已包含父節點對它的限制。"
  },
  "phase-5-07-bitmask-dp.html": {
    intro: "狀態壓縮 DP 用一個二進位數字表示一組集合。第 k 位是 1 代表第 k 個元素已選，透過位元運算就能快速新增、移除與檢查元素。",
    use: "元素數量很小但組合很多時，例如旅行商、分配任務與子集合計數，bitmask 能把集合狀態放進陣列索引。",
    steps: ["先把空集合表示成 mask = 0，每一位對應一個元素。", "檢查某一位是否為 1，判斷元素是否已在集合。", "把未選元素的位元設成 1，轉移到新集合。", "使用 dp[mask] 保存目前集合的最佳結果。", "所有 mask 都處理後，從完整集合或符合條件的集合取答案。"],
    focus: "先確認每一個 bit 代表哪個元素；位元順序弄錯會讓所有集合狀態一起偏掉。"
  },
  "phase-5-08-digit-dp.html": {
    intro: "Digit DP 用逐位建立數字的方式，統計某個上限內符合條件的數字。狀態常包含目前位置、前綴限制 tight、是否仍在前導零，以及題目需要的統計資訊。",
    use: "統計數字出現次數、數位和、不能含某些連續模式的數量時，直接枚舉每個數字會太慢，Digit DP 可以把相同前綴狀態合併。",
    steps: ["把上限數字拆成由高位到低位的數字陣列。", "決定目前位置能選的 digit，tight 決定是否受上限限制。", "選一個 digit 後更新數位和、餘數或前一位狀態。", "走到最後一位，將符合條件的狀態計入答案。", "用 F(R)-F(L-1) 得到區間 [L,R] 的統計結果。"],
    focus: "tight 與 leading zero 是 Digit DP 最容易漏掉的狀態；它們分別處理上限與數字尚未真正開始的情況。"
  },
  "phase-6-01-number-theory.html": {
    intro: "數論研究整數的結構與運算規律。競賽常見主題包含質數、最大公因數、最小公倍數、快速冪、模運算與因數分解。",
    use: "當題目出現整除、週期、餘數或大整數次方時，數論公式通常能把大量枚舉變成幾次快速運算。",
    steps: ["先辨認題目中的整除、餘數或質因數結構。", "用 gcd、篩法或快速冪等工具建立必要資訊。", "把大問題轉成較小的整數性質或模運算。", "利用週期、互質或因數關係縮小計算量。", "檢查邊界值與負數、零等特殊情況後輸出答案。"],
    focus: "數論題通常不是要試遍所有數字，而是找出整除關係背後的不變量或週期。"
  },
  "phase-6-02-string-algorithms.html": {
    intro: "字串演算法專門處理長文字中的比對、搜尋與重複結構。KMP、Z algorithm、Rolling Hash 等方法都在利用已知資訊，避免從頭重複比較。",
    use: "找模式出現位置、計算前綴與後綴、判斷字串相等或處理大量子字串查詢時，進階字串演算法能把 O(nm) 降到接近線性。",
    steps: ["先把文字與模式的索引位置畫出來。", "預處理模式或前綴資訊，找出可重用的匹配結果。", "比較目前字元，成功時向前延伸匹配長度。", "失敗時跳到已知的候選邊界，不回頭重比全部字元。", "掃描完成後回報所有匹配位置或雜湊比較結果。"],
    focus: "進階字串法的核心是『失敗後仍保留多少已知資訊』，不是單純把比較速度加快。"
  },
  "phase-6-03-advanced-segment-tree.html": {
    intro: "進階線段樹把普通線段樹的區間資訊再擴充，例如維護最大值與次大值、支援區間取 min/max，或結合多種資料讓更新仍然快速。",
    use: "當區間操作互相影響、普通 lazy 標記無法單獨描述時，進階線段樹可以保存更多節點資訊並判斷何時能提前停止遞迴。",
    steps: ["先確認節點需要保存哪些摘要資訊。", "更新區間時判斷目前節點是否能直接套用操作。", "若資訊不足以直接更新，就把操作往左右子樹下推。", "子節點完成後重新合併最大值、次大值或其他摘要。", "查詢時只走必要節點，保持整棵樹的摘要正確。"],
    focus: "進階線段樹的難點是節點資訊設計；先證明這些資訊足以合併，再決定如何 lazy。"
  },
  "phase-6-04-divide-conquer-optimization.html": {
    intro: "分治優化先把問題切成子問題，再利用答案的單調性、四邊形不等式或決策點移動，減少每個狀態要枚舉的切分位置。",
    use: "當 DP 轉移有一層枚舉切點而導致 O(n²) 或 O(n³) 時，分治優化可能把搜尋範圍大幅縮小，處理更大的資料。",
    steps: ["先寫出原本的 DP 轉移，找出每個狀態的最佳切分點。", "觀察最佳切分點是否隨著區間或位置單調移動。", "分治處理中間狀態，只在合法的決策範圍內枚舉。", "把左半與右半的決策範圍遞迴傳下去。", "合併所有狀態，得到比暴力轉移更快的結果。"],
    focus: "不要只背模板；分治優化成立前，必須確認最佳決策的單調性或題目要求的數學條件。"
  },
  "phase-6-05-network-flow.html": {
    intro: "網路流把圖上的邊想成有容量的管道，從 source 將流量送到 sink。每條邊不能超過容量，並且中間節點遵守流入等於流出的守恆。",
    use: "最大配對、工作分配、二分圖匹配、運輸與容量限制都能轉成最大流。最小割還能說明限制總流量的瓶頸在哪裡。",
    steps: ["建立 source、sink 與有容量的方向邊。", "在殘餘圖中尋找一條仍有容量的增廣路徑。", "沿路取最小剩餘容量，增加這次可送的流量。", "更新正向與反向殘餘邊，允許之後修正先前選擇。", "找不到增廣路徑時，累積流量就是最大流。"],
    focus: "反向邊不是多餘的邊，它讓演算法能撤回先前的流量並重新安排更好的分配。"
  },
  "phase-6-06-scc.html": {
    intro: "強連通分量（SCC）是有向圖中任意兩點都能互相到達的最大集合。常用 Kosaraju 或 Tarjan 把複雜有向圖壓縮成沒有環的 DAG。",
    use: "SCC 能分析互相依賴的模組、縮小有向圖、做 DAG DP 與判斷哪些節點屬於同一個循環區塊。",
    steps: ["第一次 DFS 記錄節點完成時間，留下圖的後序順序。", "反轉所有邊，保留每個節點的連通關係方向。", "依完成時間反向取出節點，從尚未走訪的點重新 DFS。", "這次 DFS 找到的整群節點就是一個 SCC。", "把每個 SCC 縮成一點，形成更容易處理的 DAG。"],
    focus: "SCC 是有向圖的概念；無向圖只要找連通分量，不需要兩次方向相反的走訪。"
  },
  "phase-6-07-advanced-graph.html": {
    intro: "圖論進階會把走訪、最短路、連通性、拓撲與樹的技巧組合起來，處理更複雜的節點關係與限制。重點是先辨認圖的性質，再挑工具。",
    use: "競賽中的大型圖問題常同時包含方向、權重、環、狀態與多種查詢。把圖轉成 DAG、縮點、分層或建立輔助圖，才能讓問題變得可計算。",
    steps: ["先確認圖是有向或無向、是否有權重，以及是否可能有環。", "選擇走訪、最短路、DSU、SCC 或流等合適的基本工具。", "把原圖轉成分層圖、縮點圖或其他更簡單的結構。", "在新結構上做 DP、貪心或再次走訪，整合局部答案。", "檢查特殊圖形與邊界案例，輸出完整的圖論結果。"],
    focus: "進階圖論不是記更多演算法，而是先讀出圖的結構，再選能利用這個結構的演算法。"
  }
};

const getTopicFile = () => {
  const match = location.href.match(/([^/?#]+\.html)(?:[?#]|$)/);
  return match?.[1] || "";
};

const getTopicDetails = () => topicDetails[getTopicFile()];

const scene = (type, data = {}) => ({ type, ...data });
const topicAnimations = {
  "phase-1-01-program-structure.html": scene("flow", { items: ["#include <iostream>", "using namespace std", "int main()", "執行 cout", "輸出完成"] }),
  "phase-1-02-input-output.html": scene("flow", { items: ["輸入：7 3", "x = 7、y = 3", "sum = x + y", "cout << sum", "輸出：10"] }),
  "phase-1-04-operators.html": scene("flow", { items: ["17、5", "17 / 5", "商 = 3", "17 % 5", "餘數 = 2"] }),
  "phase-1-05-conditions.html": scene("graph", { mode: "branch", nodes: ["分數 72", "score >= 60？", "if：及格", "else：不及格"], edges: [[0, 1], [1, 2], [1, 3]], visitedStates: [[0], [0, 1], [0, 1, 2], [0, 1, 2], [0, 1, 2]] }),
  "phase-1-06-loops.html": scene("array", { mode: "scan", values: [2, 4, 6, 8, 10], label: "for：i 從 0 走到 4" }),
  "phase-1-07-nested-loops.html": scene("grid", { rows: 3, cols: 4, values: ["(0,0)", "(0,1)", "(0,2)", "(0,3)", "(1,0)", "(1,1)", "(1,2)", "(1,3)", "(2,0)", "(2,1)", "(2,2)", "(2,3)"], mode: "fill", label: "外層列 r、內層欄 c" }),
  "phase-1-08-functions.html": scene("stack", { mode: "call", states: [["main()"], ["main()", "add(3, 4)"], ["main()", "add：a + b"], ["main()", "return 7"], ["main()：答案 = 7"]] }),
  "phase-1-09-one-dimensional-array.html": scene("array", { mode: "max", values: [4, 7, 2, 9, 5], label: "掃描陣列並更新最大值" }),
  "phase-1-10-two-dimensional-array.html": scene("grid", { rows: 3, cols: 4, values: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"], mode: "scan", label: "row-major：先列後欄" }),
  "phase-1-11-strings.html": scene("array", { mode: "string", values: ["C", "O", "D", "E"], label: "逐字元讀取 string" }),
  "phase-1-12-pointers-references-recursion.html": scene("stack", { mode: "recursion", states: [["main：n = 3"], ["main：n = 3", "f(2)"], ["main：n = 3", "f(2)", "f(1)"], ["main：n = 3", "f(2)", "f(1)", "base case"], ["返回：1 → 2 → 3"]] }),
  "phase-2-01-pair-vector.html": scene("array", { mode: "vector", values: ["(1,4)", "(2,7)", "(3,2)", "(4,9)"], label: "vector<pair<int,int>>" }),
  "phase-2-02-stack-queue-deque.html": scene("stack", { mode: "containers", states: [["stack：—", "queue：—", "deque：—"], ["stack：A", "queue：A", "deque：A"], ["stack：B → A", "queue：A → B", "deque：A → B"], ["pop：B", "front：A", "pop_front：A"], ["剩下：A", "剩下：B", "剩下：B"]] }),
  "phase-2-03-map-set.html": scene("tree", { mode: "ordered", nodes: [{ label: "key 2", value: "B" }, { label: "key 1", value: "A" }, { label: "key 3", value: "C" }, { label: "set：5", value: "" }, { label: "set：8", value: "" }], edges: [[0, 1], [0, 2], [2, 3], [2, 4]] }),
  "phase-2-04-unordered-containers.html": scene("hash", { buckets: 4, values: ["apple", "banana", "apple", "cat"], label: "雜湊桶：平均 O(1) 查找" }),
  "phase-2-05-sort-reverse.html": scene("sort", { states: [[4, 1, 3, 2], [1, 4, 3, 2], [1, 3, 4, 2], [1, 3, 2, 4], [4, 2, 3, 1]], label: "sort 後再 reverse" }),
  "phase-2-06-bounds.html": scene("array", { mode: "bounds", values: [1, 2, 2, 2, 5, 8], label: "target = 2：找左右邊界" }),
  "phase-2-07-priority-queue.html": scene("tree", { mode: "heap", nodes: [{ label: "9", value: "top" }, { label: "7", value: "" }, { label: "6", value: "" }, { label: "3", value: "" }, { label: "4", value: "" }, { label: "2", value: "" }, { label: "5", value: "" }], edges: [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]] }),
  "phase-3-01-brute-force.html": scene("grid", { rows: 2, cols: 4, values: ["{A,B}", "{A,C}", "{B,C}", "{A,B,C}", "✓", "✗", "✗", "✓"], mode: "candidates", label: "逐一檢查所有組合" }),
  "phase-3-02-simulation.html": scene("flow", { items: ["位置 x = 0", "事件：向右", "位置 x = 1", "事件：向右", "位置 x = 2"], label: "照事件順序更新狀態" }),
  "phase-3-03-sorting-algorithms.html": scene("sort", { states: [[5, 2, 8, 1, 4], [2, 5, 8, 1, 4], [1, 2, 5, 8, 4], [1, 2, 4, 5, 8], [1, 2, 4, 5, 8]], label: "比較、交換、完成排序" }),
  "phase-3-04-prefix-sum.html": scene("array", { mode: "prefix", values: [2, 4, 1, 3, 5], label: "prefix：前面元素的累積總和" }),
  "phase-3-05-difference-array.html": scene("array", { mode: "difference", values: [2, 2, 2, 2, 2], label: "區間 [1,3] 全部加 3" }),
  "phase-3-06-binary-search.html": scene("array", { mode: "binary", values: [1, 3, 5, 7, 9, 11, 13], label: "target = 9：每次排除一半" }),
  "phase-3-07-greedy.html": scene("interval", { intervals: [[1, 3], [2, 5], [4, 6], [6, 8]], label: "每次選最早結束的區間" }),
  "phase-3-08-two-pointers.html": scene("array", { mode: "pointers", values: [1, 2, 4, 6, 8, 9], label: "left + right 尋找總和 10" }),
  "phase-4-01-bfs-dfs.html": scene("graph", { mode: "visit", nodes: ["S", "A", "B", "C", "T"], edges: [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4]], visitedStates: [[0], [0, 1, 2], [0, 1, 2, 3], [0, 1, 2, 3, 4], [0, 1, 2, 3, 4]], edgeStates: [[0], [0, 1], [0, 1, 2, 3], [0, 1, 2, 3, 4], [0, 1, 2, 3, 4]] }),
  "phase-4-02-dsu.html": scene("graph", { mode: "groups", nodes: ["1", "2", "3", "4", "5"], edges: [[0, 1], [1, 2], [3, 4]], groupStates: [[0, 1, 2, 3, 4], [0, 1, 2, 3, 4], [0, 1, 2, 3, 4], [0, 1, 2, 3, 4], [0, 1, 2, 3, 4]], edgeStates: [[], [0], [0, 1], [0, 1, 2], [0, 1, 2]] }),
  "phase-4-03-bit.html": scene("bit", { values: [2, 1, 3, 4, 2, 5, 1, 3], label: "BIT：更新 index 3，查詢前綴" }),
  "phase-4-05-lazy-propagation.html": scene("tree", { mode: "lazy", nodes: [{ label: "[0,7]", value: "sum=36" }, { label: "[0,3]", value: "sum=10" }, { label: "[4,7]", value: "sum=26" }, { label: "[0,1]", value: "3" }, { label: "[2,3]", value: "7" }, { label: "[4,5]", value: "11" }, { label: "[6,7]", value: "15" }], edges: [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]] }),
  "phase-4-06-dijkstra.html": scene("graph", { mode: "distance", nodes: ["S", "A", "B", "C", "T"], edges: [[0, 1, "4"], [0, 2, "2"], [2, 1, "1"], [1, 3, "3"], [2, 3, "5"], [3, 4, "2"]], nodeValueStates: [["0", "∞", "∞", "∞", "∞"], ["0", "4", "2", "∞", "∞"], ["0", "3", "2", "∞", "∞"], ["0", "3", "2", "6", "∞"], ["0", "3", "2", "6", "8"]] }),
  "phase-4-07-bellman-ford.html": scene("graph", { mode: "relax", nodes: ["S", "A", "B", "T"], edges: [[0, 1, "4"], [0, 2, "5"], [1, 2, "-2"], [2, 3, "3"]], nodeValueStates: [["0", "∞", "∞", "∞"], ["0", "4", "5", "∞"], ["0", "4", "2", "∞"], ["0", "4", "2", "5"], ["0", "4", "2", "5"]], edgeStates: [[], [0, 1], [0, 1, 2], [0, 1, 2, 3], [0, 1, 2, 3]] }),
  "phase-4-08-floyd.html": scene("matrix", { rows: 4, cols: 4, values: ["0", "4", "∞", "∞", "∞", "0", "-2", "∞", "∞", "∞", "0", "3", "∞", "∞", "∞", "0"], label: "k：允許的中繼點逐步增加" }),
  "phase-4-09-mst.html": scene("graph", { mode: "mst", nodes: ["A", "B", "C", "D", "E"], edges: [[0, 1, "1"], [1, 2, "2"], [0, 2, "4"], [2, 3, "1"], [3, 4, "3"], [1, 4, "5"]], edgeStates: [[], [0], [0, 3], [0, 3, 1], [0, 3, 1, 4], [0, 3, 1, 4]] }),
  "phase-5-01-one-dimensional-dp.html": scene("array", { mode: "dp1", values: [1, 1, 2, 3, 5, 8], label: "dp[i]：前兩階推導目前答案" }),
  "phase-5-02-two-dimensional-dp.html": scene("grid", { rows: 4, cols: 5, values: ["0", "1", "2", "3", "4", "1", "1", "2", "3", "4", "2", "2", "2", "3", "4", "3", "3", "3", "3", "4"], mode: "dp", label: "每格由上方與左方狀態轉移" }),
  "phase-5-03-knapsack-dp.html": scene("grid", { rows: 3, cols: 6, values: ["0", "0", "0", "0", "0", "0", "0", "0", "6", "6", "6", "6", "0", "0", "6", "10", "12", "12"], mode: "dp", label: "物品逐列加入背包表格" }),
  "phase-5-04-lcs-lis.html": scene("grid", { rows: 4, cols: 5, values: ["0", "0", "0", "0", "0", "0", "1", "1", "1", "1", "0", "1", "2", "2", "2", "0", "1", "2", "2", "3"], mode: "dp", label: "比較序列尾端並延長長度" }),
  "phase-5-05-interval-dp.html": scene("grid", { rows: 4, cols: 4, values: ["0", "2", "5", "9", "", "0", "3", "7", "", "", "0", "4", "", "", "", "0"], mode: "triangle", label: "區間長度由短到長" }),
  "phase-5-06-tree-dp.html": scene("tree", { mode: "dp", nodes: [{ label: "root", value: "?" }, { label: "A", value: "?" }, { label: "B", value: "?" }, { label: "C", value: "3" }, { label: "D", value: "2" }, { label: "E", value: "4" }, { label: "F", value: "1" }], edges: [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]] }),
  "phase-5-07-bitmask-dp.html": scene("bitmask", { values: ["000", "001", "010", "011", "100", "101", "110", "111"], label: "每一個 bit 代表是否選取元素" }),
  "phase-5-08-digit-dp.html": scene("array", { mode: "digit", values: ["3", "7", "4", "2"], label: "從高位到低位建立狀態" }),
  "phase-6-01-number-theory.html": scene("flow", { items: ["gcd(48,18)", "48 % 18 = 12", "18 % 12 = 6", "12 % 6 = 0", "答案 gcd = 6"] }),
  "phase-6-02-string-algorithms.html": scene("array", { mode: "match", values: ["a", "b", "a", "b", "a", "c", "a"], label: "模式 aba：失敗後沿用前綴資訊" }),
  "phase-6-03-advanced-segment-tree.html": scene("tree", { mode: "advanced", nodes: [{ label: "[0,7]", value: "max=9" }, { label: "[0,3]", value: "max=7" }, { label: "[4,7]", value: "max=9" }, { label: "[0,1]", value: "4" }, { label: "[2,3]", value: "7" }, { label: "[4,5]", value: "6" }, { label: "[6,7]", value: "9" }], edges: [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]] }),
  "phase-6-04-divide-conquer-optimization.html": scene("tree", { mode: "divide", nodes: [{ label: "DP[0..7]", value: "" }, { label: "左半", value: "" }, { label: "右半", value: "" }, { label: "0..3", value: "k=1" }, { label: "4..7", value: "k=5" }], edges: [[0, 1], [0, 2], [1, 3], [2, 4]] }),
  "phase-6-05-network-flow.html": scene("graph", { mode: "flow", nodes: ["S", "A", "B", "T"], edges: [[0, 1, "0/5"], [0, 2, "0/4"], [1, 3, "0/3"], [2, 3, "0/6"], [1, 2, "0/2"]], edgeStates: [[], [0, 2], [0, 2, 1, 3], [0, 2, 1, 3, 4], [0, 2, 1, 3, 4]] }),
  "phase-6-06-scc.html": scene("graph", { mode: "scc", nodes: ["A", "B", "C", "D", "E"], edges: [[0, 1], [1, 2], [2, 0], [2, 3], [3, 4], [4, 3]], groupStates: [[0], [0, 1], [0, 1, 2], [0, 1, 2, 3], [0, 1, 2, 3, 4]], edgeStates: [[0], [0, 1], [0, 1, 2], [0, 1, 2, 3], [0, 1, 2, 3, 4]] }),
  "phase-6-07-advanced-graph.html": scene("graph", { mode: "advanced", nodes: ["S", "A", "B", "C", "D", "T"], edges: [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [4, 5], [2, 5]], visitedStates: [[0], [0, 1, 2], [0, 1, 2, 3], [0, 1, 2, 3, 4], [0, 1, 2, 3, 4, 5]], edgeStates: [[0], [0, 1], [0, 1, 2, 3], [0, 1, 2, 3, 4], [0, 1, 2, 3, 4, 5]] })
};

const codeExamples = {
  "phase-1-01-program-structure.html": { lines: ["#include <iostream>", "using namespace std;", "int main() {", "  cout << \"Hello\";", "}" ] },
  "phase-1-02-input-output.html": { lines: ["int x, y;", "cin >> x >> y;", "int sum = x + y;", "cout << sum;", "return 0;" ] },
  "phase-1-03-variables-types.html": { lines: ["int score = 80;", "double rate = 0.75;", "const int MAX = 100;", "score = 95;", "cout << score;" ], active: [0, 0, 1, 2, 3, 4] },
  "phase-1-04-operators.html": { lines: ["int a = 17, b = 5;", "int quotient = a / b;", "int remainder = a % b;", "bool ok = quotient > remainder;", "cout << quotient << remainder;" ] },
  "phase-1-05-conditions.html": { lines: ["int score = 72;", "if (score >= 60) {", "  cout << \"pass\";", "} else {", "  cout << \"fail\";" ] },
  "phase-1-06-loops.html": { lines: ["int sum = 0;", "for (int i = 0; i < 5; i++) {", "  sum += a[i];", "}", "cout << sum;" ] },
  "phase-1-07-nested-loops.html": { lines: ["for (int r = 0; r < 3; r++) {", "  for (int c = 0; c < 4; c++) {", "    grid[r][c] = r * 4 + c;", "  }", "}" ] },
  "phase-1-08-functions.html": { lines: ["int add(int a, int b) {", "  int result = a + b;", "  return result;", "}", "cout << add(3, 4);" ] },
  "phase-1-09-one-dimensional-array.html": { lines: ["int a[] = {4, 7, 2, 9, 5};", "int best = a[0];", "for (int x : a) {", "  best = max(best, x);", "}" ] },
  "phase-1-10-two-dimensional-array.html": { lines: ["for (int r = 0; r < R; r++) {", "  for (int c = 0; c < C; c++) {", "    cin >> grid[r][c];", "  }", "}" ] },
  "phase-1-11-strings.html": { lines: ["string s = \"CODE\";", "for (int i = 0; i < s.size(); i++) {", "  char ch = s[i];", "  cout << ch;", "}" ] },
  "phase-1-12-pointers-references-recursion.html": { lines: ["int f(int n) {", "  if (n == 0) return 0;", "  int smaller = f(n - 1);", "  return smaller + 1;", "}" ] },
  "phase-2-01-pair-vector.html": { lines: ["vector<pair<int,int>> a;", "a.push_back({1, 4});", "a.push_back({2, 7});", "sort(a.begin(), a.end());", "cout << a[0].first;" ] },
  "phase-2-02-stack-queue-deque.html": { lines: ["stack<int> st;", "queue<int> qu;", "deque<int> dq;", "st.push(2); qu.push(2); dq.push_back(2);", "st.pop(); qu.pop(); dq.pop_front();" ] },
  "phase-2-03-map-set.html": { lines: ["map<int, char> mp;", "mp[2] = 'B';", "mp[1] = 'A';", "set<int> s = {5, 8};", "cout << mp.begin()->second;" ] },
  "phase-2-04-unordered-containers.html": { lines: ["unordered_map<string,int> count;", "count[\"apple\"]++;", "count[\"banana\"]++;", "unordered_set<string> seen;", "seen.insert(\"apple\");" ] },
  "phase-2-05-sort-reverse.html": { lines: ["vector<int> a = {4, 1, 3, 2};", "sort(a.begin(), a.end());", "// a = {1, 2, 3, 4}", "reverse(a.begin(), a.end());", "// a = {4, 3, 2, 1}" ] },
  "phase-2-06-bounds.html": { lines: ["vector<int> a = {1, 2, 2, 2, 5, 8};", "int target = 2;", "auto L = lower_bound(a.begin(), a.end(), target);", "auto R = upper_bound(a.begin(), a.end(), target);", "cout << R - L;" ] },
  "phase-2-07-priority-queue.html": { lines: ["priority_queue<int> pq;", "pq.push(6);", "pq.push(9);", "pq.push(7);", "cout << pq.top();" ] },
  "phase-3-01-brute-force.html": { lines: ["for (int mask = 0; mask < (1 << n); mask++) {", "  choose(mask);", "  if (valid()) {", "    answer = max(answer, score());", "  }", "}" ] },
  "phase-3-02-simulation.html": { lines: ["int position = 0;", "for (Event e : events) {", "  if (e.type == RIGHT) position++;", "  else position--;", "}" ] },
  "phase-3-03-sorting-algorithms.html": { lines: ["for (int i = 0; i < n; i++) {", "  for (int j = 0; j + 1 < n - i; j++) {", "    if (a[j] > a[j + 1])", "      swap(a[j], a[j + 1]);", "  }" ] },
  "phase-3-04-prefix-sum.html": { lines: ["prefix[0] = 0;", "for (int i = 0; i < n; i++) {", "  prefix[i + 1] = prefix[i] + a[i];", "}", "rangeSum = prefix[r + 1] - prefix[l];" ] },
  "phase-3-05-difference-array.html": { lines: ["diff[l] += value;", "diff[r + 1] -= value;", "for (int i = 1; i < n; i++)", "  diff[i] += diff[i - 1];", "a[i] += diff[i];" ] },
  "phase-3-06-binary-search.html": { lines: ["int L = 0, R = n - 1;", "while (L <= R) {", "  int M = (L + R) / 2;", "  if (a[M] < target) L = M + 1;", "  else R = M - 1;" ] },
  "phase-3-07-greedy.html": { lines: ["sort(intervals.begin(), intervals.end(), byEnd);", "int lastEnd = -1;", "for (auto [l, r] : intervals) {", "  if (l >= lastEnd) { answer++; lastEnd = r; }", "}" ] },
  "phase-3-08-two-pointers.html": { lines: ["int left = 0, right = n - 1;", "while (left < right) {", "  int sum = a[left] + a[right];", "  if (sum < 10) left++;", "  else if (sum > 10) right--;" ] },
  "phase-4-01-bfs-dfs.html": { lines: ["queue<int> q; q.push(start);", "visited[start] = true;", "while (!q.empty()) {", "  int u = q.front(); q.pop();", "  for (int v : graph[u]) if (!visited[v]) { visited[v] = true; q.push(v); }" ] },
  "phase-4-02-dsu.html": { lines: ["int find(int x) {", "  return parent[x] == x ? x : parent[x] = find(parent[x]);", "}", "void unite(int a, int b) {", "  parent[find(a)] = find(b);" ] },
  "phase-4-03-bit.html": { lines: ["void add(int i, int value) {", "  for (; i <= n; i += i & -i) bit[i] += value;", "}", "int sum(int i) {", "  int ans = 0; for (; i > 0; i -= i & -i) ans += bit[i]; return ans;" ] },
  "phase-4-04-segment-tree.html": { lines: ["void build(int p, int l, int r) {", "  if (l == r) tree[p] = a[l];", "  else {", "    build(p*2, l, mid); build(p*2+1, mid+1, r);", "    tree[p] = tree[p*2] + tree[p*2+1];" ] },
  "phase-4-05-lazy-propagation.html": { lines: ["void apply(int p, int len, int value) {", "  tree[p] += len * value;", "  lazy[p] += value;", "}", "void push(int p) { /* 傳給左右子節點 */ }" ] },
  "phase-4-06-dijkstra.html": { lines: ["dist[start] = 0; pq.push({0, start});", "while (!pq.empty()) {", "  auto [d, u] = pq.top(); pq.pop();", "  for (auto [v, w] : graph[u])", "    if (dist[v] > d + w) dist[v] = d + w;" ] },
  "phase-4-07-bellman-ford.html": { lines: ["dist[start] = 0;", "for (int round = 1; round < V; round++)", "  for (Edge e : edges)", "    dist[e.to] = min(dist[e.to], dist[e.from] + e.w);", "// 再掃一次可檢查負環" ] },
  "phase-4-08-floyd.html": { lines: ["for (int k = 0; k < n; k++)", "  for (int i = 0; i < n; i++)", "    for (int j = 0; j < n; j++)", "      dist[i][j] = min(dist[i][j],", "        dist[i][k] + dist[k][j]);" ] },
  "phase-4-09-mst.html": { lines: ["sort(edges.begin(), edges.end(), byWeight);", "for (Edge e : edges) {", "  if (find(e.u) == find(e.v)) continue;", "  unite(e.u, e.v);", "  answer += e.weight;" ] },
  "phase-5-01-one-dimensional-dp.html": { lines: ["dp[0] = 1; dp[1] = 1;", "for (int i = 2; i <= n; i++) {", "  dp[i] = dp[i - 1] + dp[i - 2];", "}", "cout << dp[n];" ] },
  "phase-5-02-two-dimensional-dp.html": { lines: ["dp[0][0] = 1;", "for (int r = 0; r < R; r++)", "  for (int c = 0; c < C; c++)", "    dp[r][c] += dp[r - 1][c];", "    dp[r][c] += dp[r][c - 1];" ] },
  "phase-5-03-knapsack-dp.html": { lines: ["vector<int> dp(capacity + 1);", "for (Item item : items)", "  for (int c = capacity; c >= item.weight; c--)", "    dp[c] = max(dp[c], dp[c - item.weight] + item.value);", "cout << dp[capacity];" ] },
  "phase-5-04-lcs-lis.html": { lines: ["for (int i = 1; i <= n; i++)", "  for (int j = 1; j <= m; j++)", "    if (a[i] == b[j]) dp[i][j] = dp[i-1][j-1] + 1;", "    else dp[i][j] = max(dp[i-1][j], dp[i][j-1]);", "answer = dp[n][m];" ] },
  "phase-5-05-interval-dp.html": { lines: ["for (int len = 2; len <= n; len++)", "  for (int l = 0; l + len <= n; l++) {", "    int r = l + len;", "    for (int k = l + 1; k < r; k++)", "      dp[l][r] = min(dp[l][r], dp[l][k] + dp[k][r] + cost);" ] },
  "phase-5-06-tree-dp.html": { lines: ["void dfs(int u, int parent) {", "  dp[u][0] = 0; dp[u][1] = value[u];", "  for (int v : tree[u]) if (v != parent) {", "    dfs(v, u);", "    dp[u][1] += dp[v][0]; dp[u][0] += max(dp[v][0], dp[v][1]);" ] },
  "phase-5-07-bitmask-dp.html": { lines: ["dp[0] = 0;", "for (int mask = 0; mask < (1 << n); mask++)", "  for (int bit = 0; bit < n; bit++)", "    if (!(mask & (1 << bit)))", "      dp[mask | (1 << bit)] = min(dp[mask | (1 << bit)], dp[mask] + cost[bit]);" ] },
  "phase-5-08-digit-dp.html": { lines: ["long long solve(string s) {", "  memset(dp, -1, sizeof(dp));", "  return dfs(0, 0, true, false);", "}", "// pos、sum、tight、started 組成狀態" ] },
  "phase-6-01-number-theory.html": { lines: ["int gcd(int a, int b) {", "  while (b != 0) {", "    int r = a % b; a = b; b = r;", "  }", "  return a;" ] },
  "phase-6-02-string-algorithms.html": { lines: ["vector<int> pi(m);", "for (int i = 1; i < m; i++) {", "  while (j > 0 && p[i] != p[j]) j = pi[j - 1];", "  if (p[i] == p[j]) j++;", "  pi[i] = j;" ] },
  "phase-6-03-advanced-segment-tree.html": { lines: ["Node merge(Node left, Node right) {", "  Node result;", "  result.max1 = max(left.max1, right.max1);", "  result.max2 = max(second candidates);", "  return result;" ] },
  "phase-6-04-divide-conquer-optimization.html": { lines: ["solve(left, right, optL, optR) {", "  int mid = (left + right) / 2;", "  for (int k = optL; k <= optR; k++)", "    best = min(best, dp[k] + cost(k, mid));", "  solve(left, mid - 1, optL, bestK);" ] },
  "phase-6-05-network-flow.html": { lines: ["while (findAugmentingPath()) {", "  int add = INF;", "  for (Edge e : path) add = min(add, e.cap);", "  for (Edge e : path) e.cap -= add;", "  maxFlow += add;" ] },
  "phase-6-06-scc.html": { lines: ["void dfs1(int u) {", "  visited[u] = true;", "  for (int v : graph[u]) if (!visited[v]) dfs1(v);", "  order.push_back(u);", "}", "// 反轉邊後依 order 找分量" ] },
  "phase-6-07-advanced-graph.html": { lines: ["buildGraph();", "compressOrLayerGraph();", "for (int u : topologicalOrder)", "  for (Edge e : graph[u])", "    dp[e.to] = max(dp[e.to], dp[u] + e.score);" ] }
};

const topicElement = (tag, className, text = "") => {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== "") element.textContent = text;
  return element;
};

const attachTopicCode = (demo, file) => {
  const config = codeExamples[file];
  if (!config) return () => {};
  const panel = topicElement("section", "topic-code-example");
  panel.setAttribute("aria-label", "與動畫同步的 C++ 範例程式碼");
  const header = topicElement("div", "topic-code-header");
  header.append(topicElement("strong", "", "同步程式碼"), topicElement("span", "", "C++"));
  const codeLines = topicElement("div", "topic-code-lines");
  const lines = config.lines.map((text, index) => {
    const line = topicElement("div", "topic-code-line");
    line.append(topicElement("span", "topic-code-number", String(index + 1).padStart(2, "0")));
    line.append(topicElement("code", "", text));
    codeLines.append(line);
    return line;
  });
  panel.append(header, codeLines);
  demo.append(panel);
  return (step) => {
    const activeIndex = config.active?.[Math.min(step, config.active.length - 1)] ?? Math.min(step, lines.length - 1);
    lines.forEach((line, index) => line.classList.toggle("is-current", index === activeIndex));
  };
};

const topicSvg = (tag, attrs = {}) => {
  const element = document.createElementNS("http://www.w3.org/2000/svg", tag);
  Object.entries(attrs).forEach(([key, value]) => element.setAttribute(key, value));
  return element;
};

const topicCell = (value, index, className = "") => {
  const cell = topicElement("div", `topic-cell ${className}`.trim(), value);
  cell.dataset.index = index;
  return cell;
};

const buildFlowScene = (stage, config) => {
  const canvas = topicElement("div", "topic-flow-canvas");
  const track = topicElement("div", "topic-flow-track");
  const items = config.items.map((item, index) => {
    const element = topicElement("div", "topic-flow-item", item);
    element.dataset.index = index;
    track.append(element);
    return element;
  });
  canvas.append(track);
  if (config.label) canvas.append(topicElement("p", "topic-scene-label", config.label));
  stage.append(canvas);
  return (step) => items.forEach((item, index) => {
    item.classList.toggle("is-reached", index <= step);
    item.classList.toggle("is-current", index === step);
  });
};

const buildArrayScene = (stage, config) => {
  const canvas = topicElement("div", "topic-array-canvas");
  const rows = {};
  const makeRow = (name, values) => {
    const row = topicElement("div", "topic-row");
    row.append(topicElement("span", "topic-row-label", name));
    const cells = values.map((value, index) => topicCell(value, index));
    cells.forEach((cell) => row.append(cell));
    canvas.append(row);
    rows[name] = cells;
  };
  makeRow(config.mode === "vector" ? "vector" : "資料", config.values);
  if (config.mode === "prefix") makeRow("prefix", config.values.map(() => "—"));
  if (config.mode === "difference") {
    makeRow("差分", config.values.map((_, index) => index === 0 ? "2" : "0"));
    makeRow("更新後", config.values.map(() => "—"));
  }
  if (config.mode === "match") makeRow("pattern", ["a", "b", "a"]);
  const marker = topicElement("div", "topic-array-marker");
  canvas.append(marker);
  if (config.label) canvas.append(topicElement("p", "topic-scene-label", config.label));
  stage.append(canvas);
  const prefix = config.values.reduce((acc, value) => {
    acc.push((acc.at(-1) || 0) + Number(value || 0));
    return acc;
  }, []);
  const maxStates = [0, 1, 1, 3, 3];
  const bounds = [[0, 5], [0, 2], [2, 2], [2, 2], [2, 2]];
  const lowerStates = [0, 0, 1, 1, 1];
  const upperStates = [6, 6, 6, 4, 4];
  const pointerStates = [[0, 5], [0, 5], [1, 5], [2, 4], [2, 3]];
  return (step) => {
    const values = [...(config.values || [])];
    Object.values(rows).flat().forEach((cell) => cell.classList.remove("is-reached", "is-current", "is-best", "is-range", "is-pointer"));
    if (config.mode === "prefix") {
      rows.prefix.forEach((cell, index) => { cell.textContent = index <= step ? String(prefix[index]) : "—"; cell.classList.toggle("is-reached", index <= step); cell.classList.toggle("is-current", index === step); });
      rows["資料"].forEach((cell, index) => cell.classList.toggle("is-reached", index <= step));
    } else if (config.mode === "difference") {
      const updated = step >= 2 ? [2, 5, 5, 5, 2] : [2, 2, 2, 2, 2];
      const diff = step >= 1 ? [2, 3, 0, 0, -3] : [2, 0, 0, 0, 0];
      rows["資料"].forEach((cell, index) => { cell.textContent = values[index]; cell.classList.toggle("is-reached", index <= step); });
      rows["差分"].forEach((cell, index) => { cell.textContent = diff[index]; cell.classList.toggle("is-reached", index <= step); });
      rows["更新後"].forEach((cell, index) => { cell.textContent = step >= 2 ? updated[index] : "—"; cell.classList.toggle("is-reached", step >= 2); cell.classList.toggle("is-current", index === step && step >= 2); });
    } else if (config.mode === "binary") {
      const range = bounds[Math.min(step, bounds.length - 1)];
      const mid = [3, 1, 2, 2, 2][Math.min(step, 4)];
      rows["資料"].forEach((cell, index) => { cell.classList.toggle("is-range", index >= range[0] && index <= range[1]); cell.classList.toggle("is-current", index === mid); });
      marker.textContent = `L=${range[0]}　M=${mid}　R=${range[1]}`;
    } else if (config.mode === "bounds") {
      const lower = lowerStates[Math.min(step, 4)];
      const upper = upperStates[Math.min(step, 4)];
      rows["資料"].forEach((cell, index) => { cell.classList.toggle("is-range", index >= lower && index < upper); cell.classList.toggle("is-current", index === lower || index === upper - 1); });
      marker.textContent = `lower_bound → ${lower}　 upper_bound → ${upper}`;
    } else if (config.mode === "pointers") {
      const [left, right] = pointerStates[Math.min(step, pointerStates.length - 1)];
      rows["資料"].forEach((cell, index) => { cell.classList.toggle("is-reached", index >= left && index <= right); cell.classList.toggle("is-pointer", index === left || index === right); });
      marker.textContent = `left=${left}　right=${right}　總和=${values[left] + values[right]}`;
    } else if (config.mode === "max") {
      const current = Math.min(step, values.length - 1);
      const best = maxStates[Math.min(step, maxStates.length - 1)];
      rows["資料"].forEach((cell, index) => { cell.classList.toggle("is-reached", index <= current); cell.classList.toggle("is-current", index === current); cell.classList.toggle("is-best", index === best); });
      marker.textContent = `目前 index=${current}　max=${values[best]}`;
    } else if (config.mode === "dp1") {
      rows["資料"].forEach((cell, index) => { cell.classList.toggle("is-reached", index <= step); cell.classList.toggle("is-current", index === step); });
      marker.textContent = `dp[${Math.min(step, values.length - 1)}] 已由前面狀態推導`;
    } else if (config.mode === "digit") {
      rows["資料"].forEach((cell, index) => { cell.classList.toggle("is-reached", index <= step); cell.classList.toggle("is-current", index === step); });
      marker.textContent = `位置 ${Math.min(step + 1, values.length)}：tight ${step < 3 ? "true" : "false"}`;
    } else if (config.mode === "match") {
      rows["資料"].forEach((cell, index) => { cell.classList.toggle("is-reached", index <= step); cell.classList.toggle("is-current", index === step); });
      marker.textContent = step < 3 ? `比較文字第 ${step + 1} 格` : "沿用前綴 aba，跳過重複比較";
    } else {
      const current = Math.min(step, values.length - 1);
      rows[Object.keys(rows)[0]].forEach((cell, index) => { cell.classList.toggle("is-reached", index <= current); cell.classList.toggle("is-current", index === current); });
      marker.textContent = `目前位置 index=${current}`;
    }
  };
};

const buildGridScene = (stage, config) => {
  const canvas = topicElement("div", "topic-grid-canvas");
  const grid = topicElement("div", "topic-grid-visual");
  grid.style.gridTemplateColumns = `repeat(${config.cols}, minmax(42px, 1fr))`;
  const cells = (config.values || []).map((value, index) => {
    const cell = topicCell(value, index, "topic-grid-cell");
    grid.append(cell);
    return cell;
  });
  canvas.append(grid);
  const marker = topicElement("p", "topic-scene-label");
  canvas.append(marker);
  stage.append(canvas);
  return (step) => {
    const amount = config.mode === "triangle" ? Math.min(config.values.length, (step + 1) * 2) : config.mode === "candidates" ? Math.min(config.values.length, step + 2) : Math.min(config.values.length, [1, Math.ceil(config.values.length * .25), Math.ceil(config.values.length * .5), Math.ceil(config.values.length * .75), config.values.length][step]);
    cells.forEach((cell, index) => {
      cell.classList.toggle("is-reached", index < amount);
      cell.classList.toggle("is-current", index === Math.min(amount, cells.length - 1));
      if (config.mode === "triangle") cell.classList.toggle("is-range", index % config.cols <= Math.floor(index / config.cols));
      if (config.mode === "candidates" && index >= 4) cell.classList.add("is-best");
    });
    marker.textContent = config.label ? `${config.label}　目前處理 ${Math.min(amount, cells.length)} 格` : `目前填入 ${Math.min(amount, cells.length)} 格`;
  };
};

const buildSortScene = (stage, config) => {
  const canvas = topicElement("div", "topic-bars-canvas");
  const bars = config.states[0].map((value, index) => {
    const bar = topicElement("div", "topic-bar", String(value));
    bar.dataset.index = index;
    canvas.append(bar);
    return bar;
  });
  const label = topicElement("p", "topic-scene-label", config.label || "比較並交換元素");
  canvas.append(label);
  stage.append(canvas);
  return (step) => {
    const values = config.states[Math.min(step, config.states.length - 1)];
    const max = Math.max(...values);
    bars.forEach((bar, index) => {
      bar.textContent = String(values[index]);
      bar.style.setProperty("--bar-height", `${42 + values[index] / max * 105}px`);
      bar.classList.toggle("is-reached", index <= step);
      bar.classList.toggle("is-current", index === Math.min(step, values.length - 1));
      bar.classList.toggle("is-sorted", step === config.states.length - 1 || index < step);
    });
  };
};

const graphPositions = (count) => {
  if (count <= 4) return [[80, 140], [270, 140], [470, 70], [470, 220]].slice(0, count);
  if (count === 5) return [[70, 140], [210, 55], [210, 225], [390, 140], [560, 140]];
  return [[65, 140], [190, 55], [190, 225], [350, 55], [350, 225], [555, 140]].slice(0, count);
};

const buildGraphScene = (stage, config) => {
  const layout = topicElement("div", "topic-graph-layout");
  const svg = topicSvg("svg", { class: "topic-svg", viewBox: "0 0 620 280", role: "img", "aria-label": "逐步變化的圖論動畫" });
  const positions = graphPositions(config.nodes.length);
  const edgeEls = [];
  const edgeLabels = [];
  config.edges.forEach((edge, index) => {
    const [from, to, label] = edge;
    const line = topicSvg("line", { class: "topic-edge", x1: positions[from][0], y1: positions[from][1], x2: positions[to][0], y2: positions[to][1] });
    line.dataset.index = index;
    svg.append(line);
    edgeEls.push(line);
    if (label !== undefined) {
      const text = topicSvg("text", { class: "topic-edge-label", x: (positions[from][0] + positions[to][0]) / 2, y: (positions[from][1] + positions[to][1]) / 2 - 8 });
      text.textContent = label;
      svg.append(text);
      edgeLabels.push(text);
    }
  });
  const nodeEls = config.nodes.map((label, index) => {
    const group = topicSvg("g", { class: "topic-node-group" });
    const circle = topicSvg("circle", { class: "topic-node", cx: positions[index][0], cy: positions[index][1], r: 29 });
    const text = topicSvg("text", { class: "topic-node-label", x: positions[index][0], y: positions[index][1] + 5 });
    text.textContent = label;
    const value = topicSvg("text", { class: "topic-node-value", x: positions[index][0], y: positions[index][1] + 48 });
    group.append(circle, text, value);
    svg.append(group);
    return { group, circle, text, value };
  });
  const side = topicElement("div", "topic-side-panel");
  side.append(topicElement("div", "topic-side-title", config.mode === "distance" || config.mode === "relax" ? "距離表" : config.mode === "mst" ? "已選邊" : config.mode === "flow" ? "殘餘容量" : "目前狀態"));
  const status = topicElement("div", "topic-side-status");
  side.append(status);
  layout.append(svg, side);
  stage.append(layout);
  const states = config.visitedStates || config.groupStates || [];
  return (step) => {
    const activeNodes = states[step] || states[states.length - 1] || config.nodes.map((_, index) => index).slice(0, step + 1);
    const activeEdges = config.edgeStates?.[step] || [];
    nodeEls.forEach((node, index) => {
      node.group.classList.toggle("is-active", activeNodes.includes(index));
      node.group.classList.toggle("is-current", activeNodes.at(-1) === index);
      if (config.nodeValueStates) node.value.textContent = config.nodeValueStates[Math.min(step, config.nodeValueStates.length - 1)][index] || "";
      else if (config.mode === "scc") node.value.textContent = activeNodes.includes(index) ? `C${index < 3 ? 1 : 2}` : "";
      else node.value.textContent = "";
    });
    edgeEls.forEach((edge, index) => { edge.classList.toggle("is-active", activeEdges.includes(index) || (!config.edgeStates && index < step)); });
    if (config.mode === "flow") edgeLabels.forEach((label, index) => { label.textContent = activeEdges.includes(index) ? config.edges[index][2].replace(/^0/, "1") : config.edges[index][2]; });
    const activeLabels = activeNodes.map((index) => config.nodes[index]).join(" → ") || "尚未走訪";
    if (config.mode === "distance" || config.mode === "relax") status.textContent = (config.nodeValueStates?.[Math.min(step, config.nodeValueStates.length - 1)] || []).join("　");
    else if (config.mode === "mst") status.textContent = activeEdges.length ? activeEdges.map((index) => `${config.nodes[config.edges[index][0]]}-${config.nodes[config.edges[index][1]]}`).join("，") : "等待選邊";
    else if (config.mode === "flow") status.textContent = `增廣路徑 ${step + 1}：${activeLabels}`;
    else if (config.mode === "scc") status.textContent = `目前縮點：${activeLabels}`;
    else status.textContent = `目前走訪：${activeLabels}`;
  };
};

const treePositions = (count) => {
  if (count <= 5) return [[320, 38], [170, 125], [470, 125], [90, 220], [250, 220]].slice(0, count);
  return [[320, 38], [170, 125], [470, 125], [90, 220], [250, 220], [390, 220], [550, 220]].slice(0, count);
};

const buildTreeScene = (stage, config) => {
  const layout = topicElement("div", "topic-tree-layout");
  const svg = topicSvg("svg", { class: "topic-svg", viewBox: "0 0 640 270", role: "img", "aria-label": "逐步變化的樹狀結構動畫" });
  const positions = treePositions(config.nodes.length);
  const edgeEls = [];
  config.edges.forEach((edge, index) => {
    const line = topicSvg("line", { class: "topic-edge", x1: positions[edge[0]][0], y1: positions[edge[0]][1], x2: positions[edge[1]][0], y2: positions[edge[1]][1] });
    line.dataset.index = index;
    svg.append(line);
    edgeEls.push(line);
  });
  const nodeEls = config.nodes.map((node, index) => {
    const group = topicSvg("g", { class: "topic-tree-node" });
    const rect = topicSvg("rect", { class: "topic-tree-rect", x: positions[index][0] - 45, y: positions[index][1] - 24, width: 90, height: 48, rx: 9 });
    const label = topicSvg("text", { class: "topic-tree-label", x: positions[index][0], y: positions[index][1] - 4 });
    label.textContent = node.label;
    const value = topicSvg("text", { class: "topic-tree-value", x: positions[index][0], y: positions[index][1] + 15 });
    value.textContent = node.value;
    group.append(rect, label, value);
    svg.append(group);
    return { group, rect, value };
  });
  const side = topicElement("div", "topic-side-panel");
  side.append(topicElement("div", "topic-side-title", config.mode === "heap" ? "堆頂" : config.mode === "lazy" ? "lazy 標記" : "目前狀態"));
  const status = topicElement("div", "topic-side-status");
  side.append(status);
  layout.append(svg, side);
  stage.append(layout);
  return (step) => {
    const activeCount = Math.min(config.nodes.length, Math.max(1, step + 1));
    const active = config.mode === "divide" && step >= 1 ? [0, 1, 2] : config.mode === "lazy" && step >= 2 ? [0, 1, 4] : config.mode === "heap" ? config.nodes.map((_, index) => index).slice(0, activeCount) : config.nodes.map((_, index) => index).slice(0, activeCount);
    nodeEls.forEach((node, index) => {
      node.group.classList.toggle("is-active", active.includes(index));
      node.group.classList.toggle("is-current", index === active.at(-1));
      if (config.mode === "dp" && step >= 3 && index === 0) node.value.textContent = "best=7";
      if (config.mode === "lazy" && index === 0 && step >= 2) node.value.textContent = "lazy=+3";
      if (config.mode === "divide" && step >= 3 && index > 2) node.value.textContent = "選定 k";
    });
    edgeEls.forEach((edge, index) => edge.classList.toggle("is-active", index < Math.max(0, step)));
    if (config.mode === "heap") status.textContent = `top = ${config.nodes[0].label}　目前加入 ${activeCount} 個元素`;
    else if (config.mode === "lazy") status.textContent = step < 2 ? "尚未下推標記" : "更新先留在完整覆蓋的節點";
    else if (config.mode === "divide") status.textContent = step < 2 ? "完整問題" : "切成左右子問題，再合併答案";
    else status.textContent = `已計算 ${active.length} 個節點`;
  };
};

const buildStackScene = (stage, config) => {
  const canvas = topicElement("div", "topic-stack-canvas");
  const title = topicElement("p", "topic-scene-label", config.mode === "containers" ? "三種容器的資料順序" : "呼叫堆疊由上往下變化");
  const lanes = topicElement("div", "topic-stack-lanes");
  canvas.append(lanes, title);
  stage.append(canvas);
  return (step) => {
    lanes.innerHTML = "";
    const state = config.states[Math.min(step, config.states.length - 1)];
    if (config.mode === "containers") {
      state.forEach((line) => {
        const lane = topicElement("div", "topic-stack-lane", line);
        lanes.append(lane);
      });
    } else {
      state.forEach((frame, index) => {
        const frameEl = topicElement("div", `topic-stack-frame ${index === state.length - 1 ? "is-current" : ""}`.trim(), frame);
        frameEl.style.setProperty("--stack-index", index);
        lanes.append(frameEl);
      });
    }
  };
};

const buildHashScene = (stage, config) => {
  const canvas = topicElement("div", "topic-hash-canvas");
  const buckets = Array.from({ length: config.buckets }, (_, index) => {
    const bucket = topicElement("div", "topic-bucket");
    bucket.append(topicElement("span", "topic-bucket-id", `bucket ${index}`));
    bucket.append(topicElement("span", "topic-bucket-value", "—"));
    canvas.append(bucket);
    return bucket;
  });
  canvas.append(topicElement("p", "topic-scene-label", config.label));
  stage.append(canvas);
  return (step) => {
    buckets.forEach((bucket, index) => {
      const value = config.values.filter((_, valueIndex) => valueIndex <= step && valueIndex % config.buckets === index).at(-1) || "—";
      bucket.querySelector(".topic-bucket-value").textContent = value;
      bucket.classList.toggle("is-active", value !== "—");
      bucket.classList.toggle("is-current", valueIndexForHash(config.values, step, index));
    });
  };
};

const valueIndexForHash = (values, step, bucketIndex) => step % 4 === bucketIndex && step < values.length;

const buildBitScene = (stage, config) => {
  const canvas = topicElement("div", "topic-bit-canvas");
  const row = topicElement("div", "topic-row");
  row.append(topicElement("span", "topic-row-label", "index"));
  const cells = config.values.map((value, index) => { const cell = topicCell(`${index + 1}:${value}`, index); row.append(cell); return cell; });
  const ranges = topicElement("div", "topic-bit-ranges");
  for (let length = 1; length <= 4; length *= 2) ranges.append(topicElement("span", "topic-bit-range", `lowbit=${length}`));
  canvas.append(row, ranges, topicElement("p", "topic-scene-label", config.label));
  stage.append(canvas);
  return (step) => {
    const current = Math.min(config.values.length - 1, [2, 2, 3, 5, 7][step]);
    cells.forEach((cell, index) => { cell.classList.toggle("is-reached", index <= current); cell.classList.toggle("is-current", index === current); });
    ranges.querySelectorAll(".topic-bit-range").forEach((range, index) => range.classList.toggle("is-active", index <= step));
  };
};

const buildIntervalScene = (stage, config) => {
  const canvas = topicElement("div", "topic-interval-canvas");
  const intervals = config.intervals.map((interval, index) => {
    const bar = topicElement("div", "topic-interval-bar", `[${interval[0]}, ${interval[1]}]`);
    bar.style.left = `${interval[0] * 9 + 4}%`;
    bar.style.width = `${(interval[1] - interval[0]) * 9 + 11}%`;
    bar.style.top = `${index * 42 + 10}px`;
    canvas.append(bar);
    return bar;
  });
  canvas.style.minHeight = `${config.intervals.length * 42 + 30}px`;
  canvas.append(topicElement("p", "topic-scene-label", config.label));
  stage.append(canvas);
  return (step) => intervals.forEach((bar, index) => { bar.classList.toggle("is-reached", index <= step); bar.classList.toggle("is-current", index === step); });
};

const buildBitmaskScene = (stage, config) => {
  const canvas = topicElement("div", "topic-bitmask-canvas");
  const cells = config.values.map((value, index) => {
    const cell = topicElement("div", "topic-bitmask-cell");
    cell.append(topicElement("strong", "topic-bitmask-value", value), topicElement("span", "topic-bitmask-score", `dp = ${index * 2}`));
    canvas.append(cell);
    return cell;
  });
  canvas.append(topicElement("p", "topic-scene-label", config.label));
  stage.append(canvas);
  return (step) => cells.forEach((cell, index) => { cell.classList.toggle("is-reached", index <= Math.min(step + 1, cells.length - 1)); cell.classList.toggle("is-current", index === Math.min(step + 1, cells.length - 1)); });
};

const buildTopicStage = (stage, config) => {
  stage.className = "rich-stage topic-stage";
  stage.innerHTML = "";
  if (config.type === "flow") return buildFlowScene(stage, config);
  if (config.type === "array") return buildArrayScene(stage, config);
  if (config.type === "grid" || config.type === "matrix") return buildGridScene(stage, config);
  if (config.type === "sort") return buildSortScene(stage, config);
  if (config.type === "graph") return buildGraphScene(stage, config);
  if (config.type === "tree") return buildTreeScene(stage, config);
  if (config.type === "stack") return buildStackScene(stage, config);
  if (config.type === "hash") return buildHashScene(stage, config);
  if (config.type === "bit") return buildBitScene(stage, config);
  if (config.type === "interval") return buildIntervalScene(stage, config);
  if (config.type === "bitmask") return buildBitmaskScene(stage, config);
  return buildFlowScene(stage, { items: ["開始", "處理", "完成"] });
};

(() => {
  const page = document.querySelector(".topic-page");
  const details = getTopicDetails();
  if (!page || !details || page.querySelector("[data-rich-mode=variables]") || page.querySelector("[data-demo=segment-tree]")) return;
  const title = page.querySelector("h1")?.textContent.trim() || "這個知識點";
  const lead = page.querySelector(".lead");
  const cards = [...page.querySelectorAll(".lesson-intro .info-card p")];
  const heading = [...page.querySelectorAll("h2")].find((item) => item.textContent.trim() === "動畫閱讀方式");
  const list = page.querySelector("ol");
  const callout = page.querySelector(".callout");
  if (lead) lead.textContent = `這一頁會用「${title}」的實際流程，先理解它解決什麼問題，再觀察資料如何一步一步改變，最後整理適合使用它的情況。`;
  if (cards[0]) cards[0].textContent = details.intro;
  if (cards[1]) cards[1].textContent = details.use;
  if (heading) heading.textContent = "一步一步理解這個主題";
  if (list) list.innerHTML = details.steps.map((step) => `<li>${step}</li>`).join("");
  if (callout) callout.innerHTML = `<strong>學習重點：</strong>${details.focus}`;
})();

(() => {
  document.querySelectorAll("[data-rich-demo]").forEach((demo) => {
    if (demo.dataset.richMode === "variables") {
      const states = [
        { caption: "先看三個空的儲存格", detail: "程式還沒有宣告資料；接下來會依序建立整數、小數與唯讀常數。", active: [] },
        { caption: "int 宣告 score = 80", detail: "int 表示整數。宣告 score 後，記憶體建立一格 4 bytes 的儲存空間，並寫入 80。", active: ["score"], code: ["score"] },
        { caption: "double 宣告 rate = 0.75", detail: "double 用來保存小數。rate 會建立 8 bytes 的儲存空間，並保存 0.75。", active: ["score", "rate"], code: ["score", "rate"] },
        { caption: "const 鎖定 MAX = 100", detail: "const 讓 MAX 成為唯讀常數；它可以被讀取，但建立後不能再指定新的值。", active: ["score", "rate", "MAX"], locked: ["MAX"], code: ["score", "rate", "MAX"] },
        { caption: "修改可變的 score", detail: "score 是一般變數，可以從 80 更新成 95；亮色變更標記代表這次寫入。", active: ["score", "rate", "MAX"], changed: ["score"], locked: ["MAX"], code: ["score"] },
        { caption: "比較型態、大小與可修改性", detail: "int、double 決定資料如何解讀與通常需要的空間；const 決定資料是否允許被改寫。", active: ["score", "rate", "MAX"], locked: ["MAX"], code: ["score", "rate", "MAX"] }
      ];
      const cards = [...demo.querySelectorAll("[data-variable-card]")];
      const lines = [...demo.querySelectorAll("[data-variable-line]")];
      const caption = demo.querySelector("[data-rich-caption]");
      const detail = demo.querySelector("[data-rich-detail]");
      const progress = demo.querySelector("[data-rich-progress]");
      const codeRender = attachTopicCode(demo, getTopicFile());
      let step = 0;
      const render = () => {
        const state = states[step];
        cards.forEach((card) => {
          const id = card.dataset.variableCard;
          const value = card.querySelector("[data-variable-value]");
          const isActive = state.active?.includes(id);
          card.classList.toggle("is-active", isActive);
          card.classList.toggle("is-changed", state.changed?.includes(id));
          card.classList.toggle("is-locked", state.locked?.includes(id));
          if (value) value.textContent = isActive ? (id === "score" && step >= 4 ? "95" : card.dataset.variableDefault) : "—";
        });
        lines.forEach((line) => line.classList.toggle("is-active", state.code?.includes(line.dataset.variableLine)));
        demo.dataset.variableStep = step;
        caption.textContent = state.caption;
        detail.textContent = state.detail;
        progress.textContent = "步驟 " + (step + 1) + " / " + states.length;
        codeRender(step);
      };
      demo.querySelector("[data-rich-action=prev]")?.addEventListener("click", () => { step = Math.max(0, step - 1); render(); });
      demo.querySelector("[data-rich-action=next]")?.addEventListener("click", () => { step = Math.min(states.length - 1, step + 1); render(); });
      demo.querySelector("[data-rich-action=reset]")?.addEventListener("click", () => { step = 0; render(); });
      render();
      return;
    }
    const animation = topicAnimations[getTopicFile()];
    if (animation) {
      const stage = demo.querySelector(".rich-stage");
      const caption = demo.querySelector("[data-rich-caption]");
      const detail = demo.querySelector("[data-rich-detail]");
      const progress = demo.querySelector("[data-rich-progress]");
      const details = getTopicDetails();
      const total = 4;
      const renderStage = buildTopicStage(stage, animation);
      const codeRender = attachTopicCode(demo, getTopicFile());
      let step = 0;
      const render = () => {
        renderStage(step);
        const message = details?.steps?.[step] || `目前正在執行第 ${step + 1} 個狀態`;
        caption.textContent = message;
        detail.textContent = step === total && details?.focus ? details.focus : `觀察畫面中的資料變化：${message}`;
        progress.textContent = `步驟 ${step + 1} / ${total + 1}`;
        codeRender(step);
      };
      demo.querySelector("[data-rich-action=prev]")?.addEventListener("click", () => { step = Math.max(0, step - 1); render(); });
      demo.querySelector("[data-rich-action=next]")?.addEventListener("click", () => { step = Math.min(total, step + 1); render(); });
      demo.querySelector("[data-rich-action=reset]")?.addEventListener("click", () => { step = 0; render(); });
      render();
      return;
    }
    const items = [...demo.querySelectorAll(".rich-item, .rich-node")];
    const edges = [...demo.querySelectorAll(".rich-edge")];
    const details = getTopicDetails();
    const total = Math.max(1, Number(demo.dataset.richSteps || 5));
    const captions = (demo.dataset.richCaptions || "開始|讀取資料|執行核心步驟|更新狀態|完成").split("|");
    const caption = demo.querySelector("[data-rich-caption]");
    const detail = demo.querySelector("[data-rich-detail]");
    const progress = demo.querySelector("[data-rich-progress]");
    let step = 0;
    const render = () => {
      items.forEach((item, index) => item.classList.toggle("is-active", index < step));
      edges.forEach((edge, index) => edge.classList.toggle("is-active", index < step));
      if (demo.dataset.richMode === "sort" && step > 1) [...demo.querySelectorAll(".rich-bar")].sort((a, b) => Number(a.dataset.value) - Number(b.dataset.value)).forEach((bar, index) => { bar.style.order = index; });
      caption.textContent = details?.steps?.[step] || captions[step] || ("步驟 " + step);
      detail.textContent = details?.steps?.[step] || ("目前正在觀察「" + (demo.dataset.richTitle || "這個知識點") + "」的第 " + (step + 1) + " 個狀態變化。");
      progress.textContent = "步驟 " + (step + 1) + " / " + (total + 1);
    };
    demo.querySelector("[data-rich-action=prev]")?.addEventListener("click", () => { step = Math.max(0, step - 1); render(); });
    demo.querySelector("[data-rich-action=next]")?.addEventListener("click", () => { step = Math.min(total, step + 1); render(); });
    demo.querySelector("[data-rich-action=reset]")?.addEventListener("click", () => { step = 0; render(); });
    render();
  });
})();

(() => {
  const demo = document.querySelector("[data-demo=segment-tree]");
  if (!demo) return;
  const states = [
    { caption: "原始陣列與完整區間", detail: "每個葉節點代表一個元素，根節點代表整個 [0, 7] 區間。", active: ["n0"], cells: [0,1,2,3,4,5,6,7] },
    { caption: "建立葉節點", detail: "先把陣列的 8 個元素放到樹的最底層。", active: ["n7","n8","n9","n10","n11","n12","n13","n14"], cells: [0,1,2,3,4,5,6,7] },
    { caption: "合併相鄰區間", detail: "把 [0,1]、[2,3]、[4,5]、[6,7] 各自合併成父節點。", active: ["n3","n4","n5","n6"], cells: [0,1,2,3,4,5,6,7] },
    { caption: "完成建樹", detail: "再向上合併，根節點保存整段區間的總和。", active: ["n0","n1","n2","n3","n4","n5","n6"], cells: [0,1,2,3,4,5,6,7] },
    { caption: "查詢區間 [2, 5]", detail: "查詢只需要走訪能完整覆蓋 [2,5] 的節點，不必逐一掃描所有元素。", query: ["n4","n5"], cells: [2,3,4,5] },
    { caption: "合併查詢結果", detail: "[2,3] 的總和 12 加上 [4,5] 的總和 20，得到答案 32。", query: ["n4","n5"], cells: [2,3,4,5] },
    { caption: "更新 index 3", detail: "把 a[3] 從 7 改成 10，先更新葉節點，再沿著根路徑往上重算。", updated: ["n10"], cells: [3] },
    { caption: "更新路徑完成", detail: "只有 [2,3]、[0,3] 與 [0,7] 受到影響，其他區間可以保留原值。", updated: ["n0","n1","n4","n10"], cells: [3] }
  ];
  const nodes = [...demo.querySelectorAll("[data-tree-node]")];
  const edges = [...demo.querySelectorAll("[data-tree-edge]")];
  const cells = [...demo.querySelectorAll("[data-segment-cell]")];
  const caption = demo.querySelector("[data-demo-caption]");
  const detail = demo.querySelector("[data-demo-detail]");
  const progress = demo.querySelector("[data-demo-progress]");
  const codeRender = attachTopicCode(demo, getTopicFile());
  let step = 0;
  const render = () => {
    const state = states[step];
    nodes.forEach(node => {
      const id = node.dataset.treeNode;
      node.classList.toggle("is-active", state.active?.includes(id));
      node.classList.toggle("is-query", state.query?.includes(id));
      node.classList.toggle("is-updated", state.updated?.includes(id));
    });
    edges.forEach(edge => edge.classList.toggle("is-active", state.active?.includes(edge.dataset.treeEdge)));
    cells.forEach(cell => {
      const index = Number(cell.dataset.segmentCell);
      cell.classList.toggle("is-active", state.cells?.includes(index) && !state.query && !state.updated);
      cell.classList.toggle("is-query", state.cells?.includes(index) && Boolean(state.query));
      cell.classList.toggle("is-updated", state.cells?.includes(index) && Boolean(state.updated));
    });
    caption.textContent = state.caption;
    detail.textContent = state.detail;
    progress.textContent = "步驟 " + (step + 1) + " / " + states.length;
    codeRender(step);
  };
  demo.querySelector("[data-demo-action=prev]").addEventListener("click", () => { step = Math.max(0, step - 1); render(); });
  demo.querySelector("[data-demo-action=next]").addEventListener("click", () => { step = Math.min(states.length - 1, step + 1); render(); });
  demo.querySelector("[data-demo-action=reset]").addEventListener("click", () => { step = 0; render(); });
  render();
})();

(() => {
  const captions = {
    structure: ["程式原始碼", "載入標頭檔", "進入 main()", "執行指令", "產生輸出"],
    io: ["資料在輸入端", "cin 讀取", "資料放入變數", "程式處理", "cout 輸出"],
    types: ["資料進入記憶體", "辨認 int", "辨認 double", "辨認 char", "保存不同型態"],
    operators: ["兩個數字", "執行除法", "留下商", "取得餘數", "得到結果"],
    condition: ["開始判斷", "檢查條件", "走向 true 分支", "執行分支內容", "結束判斷"],
    loop: ["準備開始", "檢查條件", "執行本輪", "更新計數器", "離開迴圈"],
    nested: ["外層 i = 0", "內層掃描一列", "外層 i = 1", "內層掃描下一列", "完成網格"],
    function: ["呼叫函式", "建立參數", "進入函式本體", "計算結果", "return 回呼叫端"],
    array: ["陣列建立", "索引 0", "索引 1", "索引 2", "完成掃描"],
    matrix: ["定位列與欄", "走到 (0,0)", "走到 (0,1)", "走到 (1,0)", "完成走訪"],
    string: ["字串建立", "讀取第一個字元", "讀取中間字元", "交換字元", "得到新字串"],
    recursion: ["第一次呼叫", "建立下一層", "到達 base case", "開始返回", "回到最外層"]
  };
  document.querySelectorAll(".mini-sim").forEach((sim) => {
    const type = sim.dataset.miniSim;
    const items = [...sim.querySelectorAll(".mini-item")];
    const total = Math.max(1, Number(sim.dataset.steps || 4));
    const caption = sim.querySelector("[data-mini-caption]");
    const progress = sim.querySelector("[data-mini-progress]");
    let step = 0;
    const render = () => {
      items.forEach((item, index) => item.classList.toggle("is-active", index < step));
      if (type === "matrix") items.forEach((item, index) => item.classList.toggle("is-current", index === Math.max(0, step - 1)));
      if (type === "string" && step >= 3) sim.classList.add("is-transformed");
      if (type === "string" && step < 3) sim.classList.remove("is-transformed");
      if (caption) caption.textContent = (captions[type] || [])[step] || ("步驟 " + step);
      if (progress) progress.textContent = "步驟 " + step + " / " + total;
    };
    sim.querySelector("[data-mini-action=prev]")?.addEventListener("click", () => { step = Math.max(0, step - 1); render(); });
    sim.querySelector("[data-mini-action=next]")?.addEventListener("click", () => { step = Math.min(total, step + 1); render(); });
    sim.querySelector("[data-mini-action=reset]")?.addEventListener("click", () => { step = 0; render(); });
    render();
  });
})();

