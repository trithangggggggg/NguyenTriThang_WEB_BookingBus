function renderBuses() {
    let tbody = document.querySelector('#buses-table-body');
    tbody.innerHTML = '';
    buses.forEach(bus => {
        let row = document.createElement('tr');
        row.innerHTML = `
            <td>${bus.busId}</td>
            <td>${bus.type}</td>
            <td>${bus.seats}</td>
            <td>${bus.driver}</td>
            <td>
              <span class="status-badge status-${bus.status}">
                <i class="${bus.status === 'active' ? 'fas fa-check-circle' : 'fas fa-tools'}"></i>
                ${bus.status === 'active' ? 'Đang hoạt động' : 'Bảo trì'}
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

// Gọi render khi tải trang
document.addEventListener('DOMContentLoaded', renderBuses);