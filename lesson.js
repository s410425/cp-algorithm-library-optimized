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

