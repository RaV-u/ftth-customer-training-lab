(() => {
  "use strict";

  const records = window.FtthRequestCases.map((row, index) => {
    const [page, question, title, tool, request, record, correct, distractor, other, review, topic] = row;
    const options = [correct, distractor, other];
    const offset = index % options.length;
    return { id: index + 1, page, question, title, tool, request, record, correct, topic, options: options.slice(offset).concat(options.slice(0, offset)), review };
  });

  const categories = [
    [111, "التحقق وتعديل البيانات"],
    [115, "التعاقد والتركيب"],
    [118, "الشحن والتجديد والباقات"],
    [123, "الصوت والفحص الفيزيائي"],
    [127, "التصفح والسرعة والجلسات"],
    [130, "التعويض والزيارات والخدمات الإضافية"]
  ];

  const element = id => document.getElementById(id);
  const list = element("request-list");
  const detail = element("request-detail");
  const group = element("request-group");
  const search = element("filter");
  const storageKey = "ftth-guide-request-progress-v1";
  let progress = {};
  let active;

  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved && typeof saved === "object") progress = saved;
  } catch {}

  const idFor = record => "call-" + record.id;
  const stateFor = record => progress[idFor(record)] || {};
  const category = record => record.topic || categories.find(([end]) => Number(record.page) <= end)[1];
  const source = record => "دليل الشيفت، ص " + record.page + " · " + record.question;
  const solutions = record => record.options.map((option, index) =>
    `<label><input type="radio" name="decision" value="${index}" required> ${Esc(option)}</label>`
  ).join("");

  function save(record, state) {
    progress[idFor(record)] = state;
    try { localStorage.setItem(storageKey, JSON.stringify(progress)); } catch {}
  }

  function renderList() {
    const query = search.value.trim().toLocaleLowerCase();
    element("request-score").textContent = records.filter(record => stateFor(record).complete).length + " / " + records.length + " مكتملة";
    const visible = records.filter(record =>
      (!group.value || category(record) === group.value) &&
      [record.title, record.request, record.record, record.tool, record.question].join(" ").toLocaleLowerCase().includes(query)
    );
    list.innerHTML = visible.map(record => {
      const state = stateFor(record);
      const action = state.complete ? "راجع النتيجة" : state.checked ? "كمّل التمرين" : "ابدأ التمرين";
      return `<article>
        <small>${Esc(source(record))}</small>
        <h3>${Esc(record.title)}</h3>
        <p>${Esc(record.request)}</p>
        <button type="button" data-practice="${record.id}">${action}</button>
      </article>`;
    }).join("") || "<p>مفيش تمرين مطابق للبحث.</p>";
  }

  function renderDetail() {
    const state = stateFor(active);
    const proof = `<p class="request-source">${Esc(source(active))} <button type="button" data-reference>افتح صفحة المرجع</button></p>`;
    let task = '<button type="button" class="primary" data-record>افتح السجل التدريبي</button>';
    if (state.checked) {
      const action = state.complete
        ? `<div class="message" role="status"><b>${Esc(active.correct)}</b><p>${Esc(active.review)}</p></div><button type="button" data-reset>أعد التمرين</button>`
        : `<form id="request-decision"><fieldset><legend>اختار الإجراء بناءً على السجل</legend>${solutions(active)}</fieldset>
           <button class="primary" type="submit">اعتمد القرار</button><p id="request-feedback" class="err" role="status"></p></form>`;
      task = `<p class="request-record"><b>نتيجة الفحص</b><br>${Esc(active.record)}</p>${action}`;
    }
    detail.innerHTML = `<div class="flex"><h3 tabindex="-1">${Esc(active.title)}</h3><button type="button" data-close-request>ارجع للقائمة</button></div>
      <p>${Esc(active.request)}</p>${task}
      <button type="button" data-practice-tool>افتح الأداة الحرة</button>${proof}`;
    detail.hidden = false;
  }

  group.replaceChildren(new Option("كل المواضيع", ""), ...categories.map(([, label]) => new Option(label, label)));
  group.addEventListener("change", renderList);
  search.addEventListener("input", renderList);
  window.addEventListener("ftth-requests-opened", renderList);

  list.addEventListener("click", event => {
    const button = event.target.closest("[data-practice]");
    if (!button) return;
    active = records.find(record => record.id === Number(button.dataset.practice));
    renderDetail();
    detail.querySelector("h3").focus();
  });

  detail.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;
    const state = stateFor(active);
    if (button.hasAttribute("data-record")) {
      save(active, { ...state, checked: true });
      renderDetail();
      renderList();
      detail.querySelector("input").focus();
    } else if (button.hasAttribute("data-reset")) {
      save(active, { checked: false, complete: false });
      renderList();
      renderDetail();
      detail.querySelector("[data-record]").focus();
    } else if (button.hasAttribute("data-close-request")) {
      detail.hidden = true;
      list.querySelector(`[data-practice="${active.id}"]`)?.focus();
    } else if (button.hasAttribute("data-practice-tool")) {
      desk(active.tool);
    } else if (button.hasAttribute("data-reference")) {
      show("guide");
      const picker = element("pdf-source");
      picker.closest("details").open = true;
      element("pdf-page").value = active.page;
      if (picker.files.length) element("open-pdf").click();
      else picker.focus();
    }
  });

  detail.addEventListener("submit", event => {
    if (event.target.id !== "request-decision") return;
    event.preventDefault();
    const index = new FormData(event.target).get("decision");
    if (index === null || active.options[Number(index)] !== active.correct) {
      element("request-feedback").textContent = "القرار ده مش متوافق مع نتيجة الفحص. راجع بيانات السجل وجرّب تاني.";
      return;
    }
    save(active, { checked: true, complete: true });
    renderList();
    renderDetail();
    detail.querySelector("[data-reset]").focus();
  });

  renderList();
})();
