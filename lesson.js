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
      };
      demo.querySelector("[data-rich-action=prev]")?.addEventListener("click", () => { step = Math.max(0, step - 1); render(); });
      demo.querySelector("[data-rich-action=next]")?.addEventListener("click", () => { step = Math.min(states.length - 1, step + 1); render(); });
      demo.querySelector("[data-rich-action=reset]")?.addEventListener("click", () => { step = 0; render(); });
      render();
      return;
    }
    const items = [...demo.querySelectorAll(".rich-item, .rich-node")];
    const edges = [...demo.querySelectorAll(".rich-edge")];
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
      caption.textContent = captions[step] || ("步驟 " + step);
      detail.textContent = "目前正在觀察「" + (demo.dataset.richTitle || "這個知識點") + "」的第 " + (step + 1) + " 個狀態變化。";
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

