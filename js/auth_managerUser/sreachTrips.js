/**
 * Lấy danh sách chuyến xe từ localStorage
 * @returns {Array} Mảng các chuyến xe
 */
function getTrips() {
    const trips = JSON.parse(localStorage.getItem("trips"));
    if (trips === null) {
        return [];
    }
    return trips;
}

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
 * Render bảng chuyến xe dựa trên kết quả tìm kiếm
 * @param {string} searchQuery - Mã chuyến cần tìm kiếm
 */
function renderSearchResults(searchQuery = "") {
    const trips = getTrips();
    const buses = getBuses();
    const tbody = document.querySelector("#trips-table-body");

    // Kiểm tra tbody tồn tại
    if (!tbody) {
        console.error("Không tìm thấy phần tử #trips-table-body trong DOM");
        return;
    }

    tbody.innerHTML = ""; // Xóa nội dung bảng trước khi render

    // Nếu không có dữ liệu chuyến xe trong localStorage
    if (trips.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="8" style="text-align: center; color: #f44336;">
                    Không có dữ liệu chuyến xe.
                </td>
            </tr>
        `;
        return;
    }

    // Lọc danh sách chuyến xe theo mã chuyến
    let filteredTrips;
    if (searchQuery) {
        filteredTrips = trips.filter(function(trip) {
            return trip.tripId.toLowerCase().includes(searchQuery.toLowerCase());
        });
    } else {
        filteredTrips = trips;
    }

    // Nếu không tìm thấy chuyến xe khớp với từ khóa
    if (filteredTrips.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="8" style="text-align: center; color: #f44336;">
                    Không tìm thấy chuyến xe nào.
                </td>
            </tr>
        `;
        return;
    }

    filteredTrips.forEach(function(trip, index) {
        // Lấy thông tin xe từ busId
        const bus = buses.find(function(b) {
            return b.busId === trip.busId;
        });
        let busCompany;
        if (bus) {
            busCompany = bus.busCompany;
        } else {
            busCompany = "";
        }

        // Tạo tuyến đường từ routeStart và routeEnd
        let route;
        if (trip.routeStart && trip.routeEnd) {
            route = `${trip.routeStart} - ${trip.routeEnd}`;
        } else {
            route = "Không xác định";
        }

        // Xác định biểu tượng và văn bản trạng thái
        let statusIcon;
        let statusText;
        if (trip.status === "running") {
            statusIcon = "fas fa-play-circle";
            statusText = "Chạy";
        } else if (trip.status === "upcoming") {
            statusIcon = "far fa-clock";
            statusText = "Sắp chạy";
        } else {
            statusIcon = "fas fa-ban";
            statusText = "Hủy";
        }

        let row = document.createElement("tr");
        row.setAttribute("data-index", index);
        row.innerHTML = `
            <td>${trip.tripId}</td>
            <td>${busCompany}</td>
            <td>${route}</td>
            <td>${trip.departureTime}</td>
            <td>${trip.seats}</td>
            <td>${trip.price.toLocaleString("vi-VN")} ₫</td>
            <td>
                <span class="status-badge status-${trip.status}">
                    <i class="${statusIcon}"></i>
                    ${statusText}
                </span>
            </td>
            <td class="action-column">
                <button class="edit-button" title="Sửa chuyến"><i class="fas fa-edit"></i></button>
                <button class="delete-button" title="Xóa chuyến"><i class="fas fa-trash-alt"></i></button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

/**
 * Sự kiện DOMContentLoaded
 */
document.addEventListener("DOMContentLoaded", function() {
    // Kiểm tra dữ liệu localStorage
    console.log("Trips in localStorage:", getTrips());
    console.log("Buses in localStorage:", getBuses());

    // Hiển thị toàn bộ chuyến xe khi tải trang
    renderSearchResults();

    // Lấy các phần tử DOM
    const searchInput = document.getElementById("trip-query-input");
    const searchButton = document.getElementById("trip-search-button");

    // Kiểm tra các phần tử DOM tồn tại
    if (!searchInput) {
        console.error("Không tìm thấy phần tử #trip-query-input trong DOM");
        return;
    }
    if (!searchButton) {
        console.error("Không tìm thấy phần tử #trip-search-button trong DOM");
        return;
    }

    // Đảm bảo ô tìm kiếm không có giá trị ban đầu
    searchInput.value = "";

    // Sự kiện click nút tìm kiếm
    searchButton.onclick = function() {
        const searchQuery = searchInput.value.trim();
        if (!searchQuery) {
            alert("Vui lòng nhập mã chuyến để tìm kiếm!");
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
                alert("Vui lòng nhập mã chuyến để tìm kiếm!");
                searchInput.focus();
                return;
            }
            renderSearchResults(searchQuery);
        }
    });
});