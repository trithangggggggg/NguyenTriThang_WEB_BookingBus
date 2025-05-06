function renderCustomers() {
    let tbody = document.querySelector('#customers-table-body');
    tbody.innerHTML = '';
    customers.forEach(customer => {
        let row = document.createElement('tr');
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

// Gọi render khi tải trang
document.addEventListener('DOMContentLoaded', renderCustomers);