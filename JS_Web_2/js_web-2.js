let records = [];
let editIndex = -1;
window.onload = () => {
  const saved = localStorage.getItem("myRecords");
  if (saved) {
    records = JSON.parse(saved);
    renderTable();
  }
};

function renderTable() {
  const tbody = document.getElementById("tableBody");
  tbody.innerHTML = "";

  records.forEach((record, index) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
                    <td>${record.firstName}</td>
                    <td>${record.middleName}</td>
                    <td>${record.lastName}</td>
                    <td>${record.age}</td>
                    <td>
                        <button onclick="deleteRecord(${index})">Delete</button>
                        <button onclick="editRecord(${index})">Edit</button>
                    </td>
                `;
    tbody.appendChild(tr);
  });
}

function insertRecord() {
  const fName = document.getElementById("fName").value.trim();
  const mName = document.getElementById("mName").value.trim();
  const lName = document.getElementById("lName").value.trim();
  const age = document.getElementById("age").value.trim();

  if (!fName || !lName || !age) {
    alert("Please fill in First Name, Last Name, and Age.");
    return;
  }

  const newRecord = {
    firstName: fName,
    middleName: mName,
    lastName: lName,
    age: parseInt(age),
  };

  if (editIndex > -1) {
    records[editIndex] = newRecord;
    editIndex = -1;
    document.getElementById("insertBtn").innerText = "Insert";
  } else {
    records.push(newRecord);
  }

  renderTable();
}

function clearForm() {
  document.getElementById("fName").value = "";
  document.getElementById("mName").value = "";
  document.getElementById("lName").value = "";
  document.getElementById("age").value = "";
  editIndex = -1;
  document.getElementById("insertBtn").innerText = "Insert";
}

function deleteRecord(index) {
  records.splice(index, 1);
  renderTable();
}

function editRecord(index) {
  const record = records[index];
  document.getElementById("fName").value = record.firstName;
  document.getElementById("mName").value = record.middleName;
  document.getElementById("lName").value = record.lastName;
  document.getElementById("age").value = record.age;

  editIndex = index;
  document.getElementById("insertBtn").innerText = "Update";
}

function clearRecords() {
  records = [];
  renderTable();
}

function saveToLocalStorage() {
  localStorage.setItem("myRecords", JSON.stringify(records));
  alert("Records successfully saved to Local Storage!");
}

function sortRecords() {
  const col = document.getElementById("sortCol").value;
  const order = document.getElementById("sortOrder").value;

  if (!col || !order) return;

  records.sort((a, b) => {
    let valA = a[col];
    let valB = b[col];

    if (typeof valA === "string") valA = valA.toLowerCase();
    if (typeof valB === "string") valB = valB.toLowerCase();

    if (valA < valB) return order === "asc" ? -1 : 1;
    if (valA > valB) return order === "asc" ? 1 : -1;
    return 0;
  });

  renderTable();
}
