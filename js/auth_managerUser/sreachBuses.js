// Phần quản lý xe

/**
 * Lấy danh sách xe từ localStorage
 * @returns {Array} Mảng các xe
 */
function getBuses() {
    const buses = JSON.parse(localStorage.getItem("buses"));
    if (buses === null) {
        return [];
    }
    return buses;
}

/**
 * Render bảng xe dựa trên kết quả tìm kiếm
 * @param {string} searchQuery - Biển số cần tìm kiếm
 */
function renderSearchResults(searchQuery = "") {
    const buses = getBuses();
    const tbody = document.querySelector("#buses-table-body");
    tbody.innerHTML = ""; // Xóa nội Dung bảng trước khi render

    // Nếu không có dữ liệu xe trong localStorage
    if (buses.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" style="text-align: center; color: #f44336;">
                    Không có dữ liệu xe.
                </td>
            </tr>
        `;
        return;
    }

    // Lọc danh sách xe theo biển số
    let filteredBuses;
    if (searchQuery) {
        filteredBuses = buses.filter(function(bus) {
            return bus.busId.toLowerCase().includes(searchQuery.toLowerCase());
        });
    } else {
        filteredBuses = buses;
    }

    // Nếu không tìm thấy xe khớp với từ khóa
    if (filteredBuses.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" style="text-align: center; color: #f44336;">
                    Không tìm thấy xe nào.
                </td>
            </tr>
        `;
        return;
    }

    filteredBuses.forEach(function(bus, index) {
        const row = document.createElement("tr");
        row.setAttribute("data-index", index);

        // Xác định biểu tượng và văn bản trạng thái
        let statusIcon;
        let statusText;
        if (bus.status === "active") {
            statusIcon = "fas fa-check-circle";
            statusText = "Hoạt động";
        } else {
            statusIcon = "fas fa-tools";
            statusText = "Bảo trì";
        }

        // Xác định giá trị busCompany
        let busCompany;
        if (bus.busCompany) {
            busCompany = bus.busCompany;
        } else {
            busCompany = "";
        }

        row.innerHTML = `
            <td>${bus.busId}</td>
            <td>${busCompany}</td>
            <td>${bus.type}</td>
            <td>${bus.seats}</td>
            <td>${bus.driver}</td>
            <td>
                <span class="status-badge status-${bus.status}">
                    <i class="${statusIcon}"></i>
                    ${statusText}
                </span>
            </td>
            <td class="action-column">
                <button class="edit-button" title="Sửa xe"><i class="fas fa-edit"></i></button>
                <button class="delete-button" title="Xóa xe"><i class="fas fa-trash-alt"></i></button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

/**
 * Sự kiện DOMContentLoaded
 */
document.addEventListener("DOMContentLoaded", function() {
    // Hiển thị toàn bộ xe khi tải trang
    renderSearchResults();

    // Lấy các phần tử DOM
    const searchInput = document.getElementById("bus-search-input");
    const searchButton = document.getElementById("bus-search-button");

    // Sự kiện click nút tìm kiếm
    searchButton.onclick = function() {
        const searchQuery = searchInput.value.trim();
        if (!searchQuery) {
            alert("Vui lòng nhập biển số để tìm kiếm!");
            searchInput.focus();
            return;
        }
        renderSearchResults(searchQuery);
    };

    // Tìm kiếm theo thời gian thực khi nhập
    searchInput.addEventListener("input", function() {
        const searchQuery = this.value.trim();
        renderSearchResults(searchQuery);
    });

    // Xử lý nhấn Enter trong ô tìm kiếm
    searchInput.addEventListener("keypress", function(event) {
        if (event.key === "Enter") {
            const searchQuery = this.value.trim();
            if (!searchQuery) {
                alert("Vui lòng nhập biển số để tìm kiếm!");
                this.focus();
                return;
            }
            renderSearchResults(searchQuery);
        }
    });
});