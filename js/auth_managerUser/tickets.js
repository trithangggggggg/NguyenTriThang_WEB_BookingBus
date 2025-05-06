function renderTickets() {
    let tbody = document.querySelector('#tickets-table-body');
    tbody.innerHTML = '';
    tickets.forEach(ticket => {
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

// Gọi render khi tải trang
document.addEventListener('DOMContentLoaded', renderTickets);