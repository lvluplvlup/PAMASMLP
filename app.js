let accounts = [];
let currentPage = 1;
const rowsPerPage = 50;

async function loadData() {
    const response = await fetch("f5m_100k_accounts.json");
    accounts = await response.json();

    document.getElementById("totalCount").innerText = accounts.length;
    displayPage(1);
}

function displayPage(page) {
    currentPage = page;
    const start = (page - 1) * rowsPerPage;
    const end = start + rowsPerPage;

    const pageData = accounts.slice(start, end);
    const table = document.getElementById("tableBody");
    table.innerHTML = "";

    pageData.forEach(acc => {
        table.innerHTML += `
            <tr>
                <td>${acc.uid}</td>
                <td>${acc.name}</td>
                <td>${acc.thread_id}</td>
                <td>${acc.region}</td>
                <td>${acc.password}</td>
            </tr>
        `;
    });

    document.getElementById("pageInfo").innerText =
        `صفحة ${currentPage} من ${Math.ceil(accounts.length / rowsPerPage)}`;
}

function nextPage() {
    if (currentPage < Math.ceil(accounts.length / rowsPerPage)) {
        displayPage(currentPage + 1);
    }
}

function prevPage() {
    if (currentPage > 1) {
        displayPage(currentPage - 1);
    }
}

function searchData() {
    const value = document.getElementById("searchInput").value.toLowerCase();

    const filtered = accounts.filter(acc =>
        acc.name.toLowerCase().includes(value) ||
        acc.uid.toString().includes(value)
    );

    accounts = filtered;
    displayPage(1);
}

loadData();