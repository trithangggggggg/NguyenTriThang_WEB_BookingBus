let editCustomerIndex = -1;

// Render lại bảng khách hàng
function renderCustomers() {
    let tbody = document.querySelector('#customers-table-body');
    tbody.innerHTML = '';
    customers.forEach((customer, index) => {
        let row = document.createElement('tr');
        row.setAttribute('data-index', index);
        row.innerHTML = `
            <td>${customer.customerId}</td>
            <td>${customer.name}</td>
            <td>${customer.phone}</td>
            <td class="history-column">${customer.bookingHistory}</td>
            <td>${customer.totalSpent}</td>
            <td>${customer.usualPickup}</td>
            <td>${customer.usualDropoff}</td>
            <td class="action-column">
              <button class="edit-button" title="Sửa khách hàng"><i class="fas fa-edit"></i></button>
              <button class="delete-button" title="Xóa khách hàng"><i class="fas fa-trash-alt"></i></button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Xóa thông báo lỗi
function clearCustomerErrorMessages() {
    document.querySelectorAll('#add-customer-form .error-message').forEach(e => e.textContent = '');
}

document.addEventListener('DOMContentLoaded', function () {
    renderCustomers();

    document.querySelector('#customers-table-body').addEventListener('click', function (event) {
        const target = event.target.closest('button');
        if (!target) return;
        const row = target.closest('tr');
        if (!row) return;
        const index = parseInt(row.getAttribute('data-index'));

        if (target.classList.contains('delete-button')) {
            Swal.fire({
                title: 'Xác nhận xóa',
                text: `Bạn có chắc muốn xóa khách hàng ${customers[index].customerId}?`,
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#d33',
                cancelButtonColor: '#3085d6',
                confirmButtonText: 'Xóa',
                cancelButtonText: 'Hủy'
            }).then((result) => {
                if (result.isConfirmed) {
                    customers.splice(index, 1);
                    localStorage.setItem('customers', JSON.stringify(customers));
                    renderCustomers();
                    Swal.fire({
                        icon: 'success',
                        title: 'Đã xóa',
                        text: 'Khách hàng đã được xóa thành công!',
                        timer: 1500,
                        showConfirmButton: false
                    });
                }
            });
        }
    });
});