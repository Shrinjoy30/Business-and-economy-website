// SearchTable.js
let csvData = [];  // Will hold all rows (array of objects)

// Load the CSV once when the page loads
fetch("data.csv")
  .then(r => {
    if (!r.ok) throw new Error("CSV file not found");
    return r.text();
  })
  .then(text => {
    const parsed = Papa.parse(text, {
      header: true,          // first row = column names
      dynamicTyping: true,   // numbers stay numbers
      skipEmptyLines: true
    });
    csvData = parsed.data;
    renderTable(csvData);          // show everything on first load
    updateCounter(csvData.length);
  })
  .catch(err => {
    document.getElementById("results").innerHTML =
      `<div class="no-results">Error loading data.csv<br>${err.message}</div>`;
  });

// Render any array of rows as a nice table
function renderTable(rows) {
  if (rows.length === 0) {
    document.getElementById("results").innerHTML = '<div class="no-results">No records found</div>';
    return;
  }

  const container = document.getElementById("results");
  let html = '<table><thead><tr>';
  const headers = Object.keys(rows[0]);

  headers.forEach(h => html += `<th>${h.replace(/_/g, " ")}</th>`);
  html += '</tr></thead><tbody>';

  rows.forEach(row => {
    html += '<tr>';
    headers.forEach(h => {
      const val = row[h] === null || row[h] === undefined ? '' : row[h];
      html += `<td>${val}</td>`;
    });
    html += '</tr>';
  });

  html += '</tbody></table>';
  container.innerHTML = html;
}

// Update the counter above the table
function updateCounter(count) {
  const el = document.getElementById("recordCount");
  if (el) el.textContent = `${count} record${count !== 1 ? 's' : ''} found`;
}

// This function is called from the search input (live search)
function liveSearch() {
  const term = document.getElementById("searchInput").value.trim().toLowerCase();
  if (!term) {
    renderTable(csvData);
    updateCounter(csvData.length);
    return;
  }

  const filtered = csvData.filter(row =>
    Object.values(row).some(cell =>
      cell !== null && cell.toString().toLowerCase().includes(term)
    )
  );

  renderTable(filtered);
  updateCounter(filtered.length);
}