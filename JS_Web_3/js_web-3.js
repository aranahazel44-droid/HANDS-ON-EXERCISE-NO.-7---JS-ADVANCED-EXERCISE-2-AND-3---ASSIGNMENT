async function loadAPI() {
  const tbody = document.getElementById("apiTableBody");
  tbody.innerHTML = '<tr><td colspan="4">Loading data...</td></tr>';

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos/");
    const data = await response.json();

    tbody.innerHTML = "";

    data.slice(0, 15).forEach((item) => {
      const tr = document.createElement("tr");
      let statusHtml = "";
      if (item.completed) {
        statusHtml = `<span class="status-completed">Completed</span>`;
      } else {
        statusHtml = `<span class="status-not-completed">Not yet Completed</span>`;
      }

      tr.innerHTML = `
                        <td>${item.userId}</td>
                        <td>${item.id}</td>
                        <td>${item.title}</td>
                        <td>${statusHtml}</td>
                    `;
      tbody.appendChild(tr);
    });
  } catch (error) {
    tbody.innerHTML = `<tr><td colspan="4" style="color:red;">Error loading data: ${error.message}</td></tr>`;
  }
}

function clearTable() {
  document.getElementById("apiTableBody").innerHTML = "";
}
