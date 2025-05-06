function renderAccounts() {
    let tbody = document.querySelector('#accounts-table-body');
    tbody.innerHTML = '';
    accounts.forEach(account => {
        let row = document.createElement('tr');
        row.innerHTML = `
            <td>${account.username}</td>
            <td>${account.fullName}</td>
            <td>${account.role}</td>
            <td>
              <span class="status-badge status-${account.status}">
                <i class="${account.status === 'enabled' ? 'fas fa-check-circle' : 'fas fa-lock'}"></i>
                ${account.status === 'enabled' ? 'Hoạt động' : 'Tạm khóa'}
              </span>
            </td>
            <td>
              <button class="password-button">Đổi mật khẩu</button>
              <button class="permission-button">Phân quyền</button>
            </td>
            <td class="action-column">
              <button class="delete-button" title="Xóa tài khoản"><i class="fas fa-trash-alt"></i></button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Gọi render khi tải trang
document.addEventListener('DOMContentLoaded', renderAccounts);