/* =========================
    LOAD / INITIALIZE DATA
========================= */

let tableData = JSON.parse(localStorage.getItem("switch2")) || [];

if (!Array.isArray(tableData) || tableData.length !== 105) {
  tableData = [];

  for (let i = 1; i <= 105; i++) {
    tableData.push({
      id: i,
      statusNomre: "",
      otaqPlint: "",
      atsPlint: "",
      adi: "",
      novu: "",
      beynelxalq: false
    });
  }

  saveData();
}

function saveData() {
  localStorage.setItem("switch2", JSON.stringify(tableData));
}

const tbody = document.getElementById("tbody");


// Dark mod lokal yaddaşdan yüklə
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark");
}



/* =========================
         RENDER TABLE
========================= */

function renderTable() {
  tbody.innerHTML = "";

  tableData.forEach((row, index) => {

    const tr = document.createElement("tr");
    tr.dataset.index = index;

    let statusClass =
      row.statusNomre === "" ? "blink-red" :
      row.statusNomre.startsWith("-") ? "blink-yellow" :
      "blink-green";

    tr.innerHTML = `
      <td class="editable ${statusClass}" data-key="statusNomre">${row.statusNomre}</td>
      <td class="editable" data-key="otaqPlint">${row.otaqPlint}</td>
      <td class="editable" data-key="atsPlint">${row.atsPlint}</td>
      <td class="editable" data-key="adi">${row.adi}</td>
      <td class="editable" data-key="novu">${row.novu}</td>
      <td><input type="checkbox" data-key="beynelxalq" ${row.beynelxalq ? "checked" : ""}></td>
    `;

    tbody.appendChild(tr);
  });
}

renderTable();


/* =========================
      INLINE EDIT (DBLCLICK)
========================= */

/* =========================
      INLINE EDIT (DBLCLICK)
========================= */

tbody.addEventListener("dblclick", function (e) {
  const cell = e.target;

  if (!cell.classList.contains("editable")) return;

  const index = cell.parentElement.dataset.index;
  const key = cell.dataset.key;

  const oldValue = cell.textContent.trim();

  const input = document.createElement("input");
  input.type = "text";
  input.value = oldValue;

  cell.textContent = "";
  cell.appendChild(input);
  input.focus();

  // ENTER ilə təsdiq
  input.addEventListener("keydown", (ev) => {
    if (ev.key === "Enter") {
      input.blur();
    }
  });

  input.addEventListener("blur", () => {
    tableData[index][key] = input.value.trim();
    saveData();
    renderTable();
  });
});


/* =========================
        CHECKBOX LOGIC
========================= */

tbody.addEventListener("change", (e) => {
  if (e.target.type === "checkbox") {

    const index = e.target.closest("tr").dataset.index;
    const key = e.target.dataset.key;

    tableData[index][key] = e.target.checked;
    saveData();
  }
});


/* =========================
          DARK MODE
========================= */

document.getElementById("darkBtn").addEventListener("click", () => {
  document.body.classList.toggle("dark");

  // Yadda saxla
  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});
