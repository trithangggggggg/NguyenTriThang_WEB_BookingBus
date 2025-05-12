let editTicketIndex = -1;

// Render bảng vé
function renderTickets() {
    let tbody = document.querySelector('#tickets-table-body');
    tbody.innerHTML = '';
    tickets.forEach((ticket, index) => {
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


// Xóa thông báo lỗi
function clearTicketErrorMessages() {
    document.querySelectorAll('#add-ticket-form .error-message').forEach(e => e.textContent = '');
}

// Hiện modal thêm/sửa vé
function showTicketModal(isEdit = false, ticket = null) {
    document.getElementById('add-ticket-modal').style.display = 'flex';
    document.getElementById('add-ticket-form').reset();
    clearTicketErrorMessages();

    if (isEdit && ticket) {
        document.getElementById('ticket-modal-title').textContent = 'Sửa vé';
        document.getElementById('ticket-submit-button').textContent = 'Lưu thay đổi';

        document.getElementById('ticket-id').value = ticket.ticketId;
        document.getElementById('ticket-trip-id').value = ticket.tripId;
        document.getElementById('ticket-bus-id').value = ticket.busId;
        document.getElementById('ticket-seat').value = ticket.seatPosition;
        document.getElementById('ticket-customer').value = ticket.customerName;
        document.getElementById('ticket-phone').value = ticket.phone;
        document.getElementById('ticket-pickup').value = ticket.pickup;
        document.getElementById('ticket-dropoff').value = ticket.dropoff;
        document.getElementById('ticket-price').value = ticket.price.replace('₫', '');
        document.getElementById('ticket-status').value = ticket.status === 'paid' ? 'booked' : 'canceled';
        document.getElementById('ticket-time').value = ticket.bookingTime ? ticket.bookingTime.replace(' ', 'T') : '';
        document.getElementById('ticket-id').setAttribute('readonly', true);
    } else {
        document.getElementById('ticket-modal-title').textContent = 'Thêm vé mới';
        document.getElementById('ticket-submit-button').textContent = 'Thêm vé';
        document.getElementById('ticket-id').removeAttribute('readonly');
    }
}

// Validate form vé
function validateTicketForm() {
    let isValid = true;
    clearTicketErrorMessages();
    const fields = [
        { id: 'ticket-id', message: 'Vui lòng nhập mã vé' },
        { id: 'ticket-trip-id', message: 'Vui lòng nhập mã chuyến' },
        { id: 'ticket-bus-id', message: 'Vui lòng nhập mã xe' },
        { id: 'ticket-seat', message: 'Vui lòng nhập vị trí ghế' },
        { id: 'ticket-customer', message: 'Vui lòng nhập tên khách hàng' },
        { id: 'ticket-phone', message: 'Vui lòng nhập số điện thoại' },
        { id: 'ticket-pickup', message: 'Vui lòng nhập điểm lên xe' },
        { id: 'ticket-dropoff', message: 'Vui lòng nhập điểm xuống xe' },
        { id: 'ticket-price', message: 'Vui lòng nhập giá vé' },
        { id: 'ticket-status', message: 'Vui lòng chọn trạng thái' },
        { id: 'ticket-time', message: 'Vui lòng nhập thời gian đặt vé' }
    ];
    fields.forEach(field => {
        const input = document.getElementById(field.id);
        const errorElement = document.getElementById(`${field.id}-error`);
        if (!input.value.trim()) {
            errorElement.textContent = field.message;
            isValid = false;
        }
    });
    // Kiểm tra trùng mã vé khi thêm mới
    if (editTicketIndex === -1) {
        const ticketId = document.getElementById('ticket-id').value.trim();
        if (tickets.some(t => t.ticketId === ticketId)) {
            document.getElementById('ticket-id-error').textContent = 'Mã vé đã tồn tại!';
            isValid = false;
        }
    }
    return isValid;
}

// Sự kiện DOMContentLoaded
document.addEventListener('DOMContentLoaded', function () {
    renderTickets();

    // Sự kiện click nút Thêm vé
    document.getElementById('add-ticket-button').onclick = function () {
        editTicketIndex = -1;
        showTicketModal(false);
    };

    // Sự kiện đóng modal
    document.getElementById('ticket-modal-close-button').onclick =
    document.getElementById('ticket-modal-cancel-button').onclick = function () {
        document.getElementById('add-ticket-modal').style.display = 'none';
        clearTicketErrorMessages();
    };

    // Xóa thông báo lỗi khi nhập
    document.querySelectorAll('#add-ticket-form input, #add-ticket-form select').forEach(input => {
        input.addEventListener('input', function () {
            const errorElement = document.getElementById(`${input.id}-error`);
            if (errorElement) errorElement.textContent = '';
        });
    });

    // Xử lý submit form (thêm/sửa)
    document.getElementById('add-ticket-form').onsubmit = function (e) {
        e.preventDefault();
        if (!validateTicketForm()) return;

        const newTicket = {
            ticketId: document.getElementById('ticket-id').value.trim(),
            tripId: document.getElementById('ticket-trip-id').value.trim(),
            busId: document.getElementById('ticket-bus-id').value.trim(),
            seatPosition: document.getElementById('ticket-seat').value.trim(),
            customerName: document.getElementById('ticket-customer').value.trim(),
            phone: document.getElementById('ticket-phone').value.trim(),
            pickup: document.getElementById('ticket-pickup').value.trim(),
            dropoff: document.getElementById('ticket-dropoff').value.trim(),
            price: document.getElementById('ticket-price').value.trim() + '₫',
            status: document.getElementById('ticket-status').value === 'booked' ? 'paid' : 'voided',
            bookingTime: document.getElementById('ticket-time').value.replace('T', ' ')
        };

        if (editTicketIndex === -1) {
            tickets.push(newTicket);
            Swal.fire({ icon: 'success', title: 'Thành công', text: 'Đã thêm vé mới!', timer: 1500, showConfirmButton: false });
        } else {
            tickets[editTicketIndex] = newTicket;
            Swal.fire({ icon: 'success', title: 'Thành công', text: 'Đã cập nhật vé!', timer: 1500, showConfirmButton: false });
        }
        localStorage.setItem('tickets', JSON.stringify(tickets));
        renderTickets();
        document.getElementById('add-ticket-modal').style.display = 'none';
    };

    // Sự kiện click nút sửa/hủy trong bảng
    document.querySelector('#tickets-table-body').addEventListener('click', function (event) {
        const target = event.target.closest('button');
        if (!target) return;
        const row = target.closest('tr');
        if (!row) return;
        const index = Array.from(row.parentElement.children).indexOf(row);

        if (target.classList.contains('edit-button')) {
            editTicketIndex = index;
            showTicketModal(true, tickets[index]);
        } else if (target.classList.contains('cancel-button')) {
            Swal.fire({
                title: 'Xác nhận hủy vé',
                text: `Bạn có chắc muốn hủy vé ${tickets[index].ticketId}?`,
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#d33',
                cancelButtonColor: '#3085d6',
                confirmButtonText: 'Hủy vé',
                cancelButtonText: 'Không'
            }).then((result) => {
                if (result.isConfirmed) {
                    tickets.splice(index, 1);
                    localStorage.setItem('tickets', JSON.stringify(tickets));
                    renderTickets();
                    Swal.fire({
                        icon: 'success',
                        title: 'Đã hủy vé',
                        text: 'Vé đã được hủy thành công!',
                        timer: 1500,
                        showConfirmButton: false
                    });
                }
            });
        }
    });
});