//Tìm kiếm quản lý vé xe


// Lấy dữ liệu từ localStorage
function getTickets() {
    return JSON.parse(localStorage.getItem('tickets')) || [];
}

// Render bảng vé dựa trên kết quả tìm kiếm
function renderSearchResults(searchQuery = '') {
    const tickets = getTickets();
    const tbody = document.querySelector('#tickets-table-body');
    tbody.innerHTML = '';

    const filteredTickets = searchQuery
        ? tickets.filter(ticket => ticket.phone.includes(searchQuery))
        : tickets;

    filteredTickets.forEach((ticket, index) => {
        let row = document.createElement('tr');
        row.innerHTML = `
            <td>${ticket.ticketId}</td>
            <td>${ticket.tripId}</td>
            <td>${ticket.busId}</td>
            <td>${ticket.seatPosition}</td>
            <td>${ticket.customerName}</td>
            <td>${ticket.phone}</td>
            <td>${ticket.pickup}</td>
            <td>${ticket.dropoff}</td>
            <td>${ticket.price}</td>
            <td>
              <span class="status-badge status-${ticket.status}">
                <i class="${ticket.status === 'paid' ? 'fas fa-check-circle' : 'fas fa-ban'}"></i>
                ${ticket.status === 'paid' ? 'Đã thanh toán' : 'Đã hủy'}
              </span>
            </td>
            <td>${ticket.bookingTime}</td>
            <td class="action-column">
              <button class="edit-button" title="Sửa vé"><i class="fas fa-edit"></i></button>
              <button class="cancel-button" title="Hủy vé"><i class="fas fa-trash-alt"></i></button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Sự kiện DOMContentLoaded
document.addEventListener('DOMContentLoaded', function () {
    // Hiển thị toàn bộ vé khi tải trang
    renderSearchResults();

    // Sự kiện click nút tìm kiếm
    document.getElementById('search-ticket-button').onclick = function () {
        const searchQuery = document.getElementById('search-phone').value.trim();
        renderSearchResults(searchQuery);
    };

    // Tìm kiếm theo thời gian thực khi nhập
    document.getElementById('search-phone').addEventListener('input', function () {
        const searchQuery = this.value.trim();
        renderSearchResults(searchQuery);
    });
});