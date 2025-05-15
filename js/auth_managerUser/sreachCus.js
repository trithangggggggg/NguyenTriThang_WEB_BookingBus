// Quản lý tìm kiếm khách hàng

// Lấy dữ liệu khách hàng từ localStorage
function getCustomers() {
    return JSON.parse(localStorage.getItem('customers')) || [];
}

// Render bảng khách hàng dựa trên kết quả tìm kiếm
function renderCustomerSearch(searchQuery = '') {
    const customers = getCustomers();
    const tbody = document.querySelector('#customers-table-body');
    if (!tbody) return; // Kiểm tra tồn tại tbody

    tbody.innerHTML = '';

    // Lọc khách hàng theo số điện thoại
    const filteredCustomers = searchQuery
        ? customers.filter(customer => customer.phone.includes(searchQuery.trim()))
        : customers;

    // Hiển thị thông báo nếu không tìm thấy
    if (filteredCustomers.length === 0 && searchQuery) {
        const row = document.createElement('tr');
        row.innerHTML = '<td colspan="8" style="text-align: center; padding: 20px;">Không tìm thấy khách hàng nào!</td>';
        tbody.appendChild(row);
        return;
    }

    // Render danh sách khách hàng
    filteredCustomers.forEach((customer) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${customer.customerId || '-'}</td>
            <td>${customer.name || '-'}</td>
            <td>${customer.phone || '-'}</td>
            <td class="history-column">${customer.bookingHistory || '-'}</td>
            <td>${customer.totalSpent || '0₫'}</td>
            <td>${customer.usualPickup || '-'}</td>
            <td>${customer.usualDropoff || '-'}</td>
            <td class="action-column">
                <button class="edit-button" title="Sửa khách hàng"><i class="fas fa-edit"></i></button>
                <button class="delete-button" title="Xóa khách hàng"><i class="fas fa-trash-alt"></i></button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Khởi tạo sự kiện khi DOM được tải
document.addEventListener('DOMContentLoaded', function () {
    // Hiển thị toàn bộ khách hàng khi tải trang
    renderCustomerSearch();

    // Sự kiện click nút tìm kiếm
    const searchButton = document.getElementById('search-customer-button');
    if (searchButton) {
        searchButton.onclick = function () {
            const searchQuery = document.getElementById('search-customer-phone')?.value.trim() || '';
            renderCustomerSearch(searchQuery);
        };
    }

    // Tìm kiếm theo thời gian thực khi nhập
    const searchInput = document.getElementById('search-customer-phone');
    if (searchInput) {
        searchInput.addEventListener('input', function () {
            const searchQuery = this.value.trim();
            renderCustomerSearch(searchQuery);
        });
    }
});