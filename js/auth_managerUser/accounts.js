

// document.addEventListener('DOMContentLoaded', function () {
//     // DOM elements
//     const accountModal = document.getElementById('account-modal');
//     const accountForm = document.getElementById('account-form');
//     const accountSubmitButton = document.getElementById('account-submit');
//     const accountCancelButton = document.getElementById('account-cancel');
//     const accountModalTitle = document.getElementById('account-modal-title');
//     const accountsTableBody = document.getElementById('accounts-table-body');
  
//     // Check for required elements
//     if (!accountModal || !accountForm || !accountSubmitButton || !accountCancelButton || !accountModalTitle || !accountsTableBody) {
//         console.error('Thiếu một hoặc nhiều phần tử: modal, form, buttons, hoặc accounts-table-body');
//         return;
//     } 
  
//     // Access global accounts
//     let accounts = JSON.parse(localStorage.getItem('accounts')) || [];
  
//     // Debug: Theo dõi thay đổi email-error để phát hiện lỗi "reques"
//     const emailError = document.getElementById('email-error');
//     emailError.addEventListener('DOMSubtreeModified', function () {
//         console.log('email-error changed to:', this.textContent);
//         console.trace();
//     });
  
//     // Hàm renderAccounts
//     function renderAccounts() {
//         console.log('Bắt đầu render danh sách tài khoản:', accounts);
//         try {
//             accountsTableBody.innerHTML = '';
//             accounts.forEach(account => {
//                 let row = document.createElement('tr');
//                 row.innerHTML = `
//                     <td>${account.username}</td>
//                     <td>${account.fullName}</td>
//                     <td>${account.role}</td>
//                     <td>
//                         <span class="status-badge status-${account.status}">
//                             <i class="${account.status === 'enabled' ? 'fas fa-check-circle' : 'fas fa-lock'}"></i>
//                             ${account.status === 'enabled' ? 'Hoạt động' : 'Tạm khóa'}
//                         </span>
//                     </td>
//                     <td>
//                         <button class="password-button" data-email="${account.email}">Đổi mật khẩu</button>
//                     </td>
//                     <td class="action-column">
//                         <button class="delete-button" title="Xóa tài khoản"><i class="fas fa-trash-alt"></i></button>
//                     </td>
//                 `;
//                 accountsTableBody.appendChild(row);
//             });
//             console.log('Đã render bảng tài khoản với', accounts.length, 'tài khoản');
//             attachButtonListeners(); // Gắn lại sự kiện sau khi render
//         } catch (error) {
//             console.error('Lỗi khi render danh sách tài khoản:', error);
//         }
//     }
  
//     // Clear error messages
//     function clearErrorMessages() {
//         ['username', 'fullname', 'role', 'password', 'email', 'status'].forEach(field => {
//             const errorSpan = document.getElementById(`${field}-error`);
//             if (errorSpan) errorSpan.textContent = '';
//         });
//     }
  
//     // Validate form inputs
//     function validateAccountForm() {
//         console.log('Bắt đầu validate form tài khoản');
//         let isValid = true;
//         clearErrorMessages();
  
//         const username = document.getElementById('username')?.value.trim();
//         const fullname = document.getElementById('fullname')?.value.trim();
//         const role = document.getElementById('role')?.value;
//         const password = document.getElementById('password')?.value;
//         const email = document.getElementById('email')?.value.trim();
//         const status = document.getElementById('status')?.value;
  
//         // Username validation
//         if (!username) {
//             console.log('Lỗi: Tên đăng nhập trống');
//             document.getElementById('username-error').textContent = 'Tên đăng nhập là bắt buộc';
//             isValid = false;
//         } else if (username.length < 3 || username.length > 20) {
//             console.log('Lỗi: Độ dài tên đăng nhập không hợp lệ');
//             document.getElementById('username-error').textContent = 'Tên đăng nhập phải từ 3-20 ký tự';
//             isValid = false;
//         } else if (accounts.some(acc => acc.username.toLowerCase() === username.toLowerCase())) {
//             console.log('Lỗi: Tên đăng nhập đã tồn tại');
//             document.getElementById('username-error').textContent = 'Tên đăng nhập đã tồn tại';
//             isValid = false;
//         }
  
//         // Fullname validation
//         if (!fullname) {
//             console.log('Lỗi: Họ tên trống');
//             document.getElementById('fullname-error').textContent = 'Họ tên là bắt buộc';
//             isValid = false;
//         } else if (fullname.length < 2 || fullname.length > 50) {
//             console.log('Lỗi: Độ dài họ tên không hợp lệ');
//             document.getElementById('fullname-error').textContent = 'Họ tên phải từ 2-50 ký tự';
//             isValid = false;
//         }
  
//         // Role validation
//         if (!role || !['Admin chính', 'Nhân viên bán vé'].includes(role)) {
//             console.log('Lỗi: Vai trò không hợp lệ');
//             document.getElementById('role-error').textContent = 'Vui lòng chọn vai trò hợp lệ';
//             isValid = false;
//         }
  
//         // Password validation
//         if (!password) {
//             console.log('Lỗi: Mật khẩu trống');
//             document.getElementById('password-error').textContent = 'Mật khẩu là bắt buộc';
//             isValid = false;
//         } else if (password.length < 6 || password.length > 20) {
//             console.log('Lỗi: Độ dài mật khẩu không hợp lệ');
//             document.getElementById('password-error').textContent = 'Mật khẩu phải từ 6-20 ký tự';
//             isValid = false;
//         }
  
//         // Email validation
//         function validateEmail(email) {
//             console.log('Kiểm tra email:', email);
//             const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
//             const isValid = regex.test(email);
//             console.log('Kết quả kiểm tra email:', isValid);
//             return isValid;
//         }
  
//         if (!email) {
//             console.log('Lỗi: Email trống');
//             document.getElementById('email-error').textContent = 'Email là bắt buộc';
//             isValid = false;
//         } else if (!validateEmail(email)) {
//             console.log('Lỗi: Email không hợp lệ');
//             document.getElementById('email-error').textContent = 'Email không hợp lệ';
//             isValid = false;
//         }
  
//         // Status validation
//         if (!status || !['enabled', 'disabled'].includes(status)) {
//             console.log('Lỗi: Trạng thái không hợp lệ');
//             document.getElementById('status-error').textContent = 'Vui lòng chọn trạng thái hợp lệ';
//             isValid = false;
//         }
  
//         console.log('Kết quả validate:', isValid);
//         return isValid;
//     }
  
//     function showAccountModal() {
//         console.log('Hiển thị modal tài khoản');
//         try {
//             accountForm.reset();
//             clearErrorMessages();
//             accountModalTitle.textContent = 'Thêm tài khoản';
//             accountSubmitButton.textContent = 'Thêm';
//             accountModal.style.display = 'flex';
//         } catch (error) {
//             console.error('Lỗi khi hiển thị modal tài khoản:', error);
//         }
//     }
  
//     function hideAccountModal() {
//         console.log('Ẩn modal tài khoản');
//         try {
//             accountModal.style.display = 'none';
//             accountForm.reset();
//             clearErrorMessages();
//         } catch (error) {
//             console.error('Lỗi khi ẩn modal tài khoản:', error);
//         }
//     }
  
//     // Function to delete an account
//     function deleteAccount(username) {
//         console.log(`Bắt đầu xóa tài khoản: ${username}`);
//         try {
//             Swal.fire({
//                 title: 'Xác nhận xóa',
//                 text: `Bạn có chắc muốn xóa tài khoản ${username}?`,
//                 icon: 'warning',
//                 showCancelButton: true,
//                 confirmButtonText: 'Xóa',
//                 cancelButtonText: 'Hủy'
//             }).then((result) => {
//                 if (result.isConfirmed) {
//                     console.log('Xác nhận xóa, trước khi lọc:', accounts);
//                     accounts = accounts.filter(acc => acc.username !== username);
//                     console.log('Sau khi lọc:', accounts);
//                     localStorage.setItem('accounts', JSON.stringify(accounts));
//                     renderAccounts();
//                     Swal.fire({
//                         icon: 'success',
//                         title: 'Thành công',
//                         text: 'Tài khoản đã được xóa!',
//                         timer: 1500,
//                         showConfirmButton: false
//                     });
//                 }
//             });
//         } catch (error) {
//             console.error('Lỗi khi xóa tài khoản:', error);
//             Swal.fire({
//                 icon: 'error',
//                 title: 'Lỗi',
//                 text: 'Không thể xóa tài khoản!',
//             });
//         }
//     }
  
//     const addButton = document.querySelector('#taikhoan .action-bar .add-button');
//     if (addButton) {
//         addButton.addEventListener('click', function () {
//             console.log('Click nút thêm tài khoản');
//             showAccountModal();
//         });
//     } else {
//         console.error('Không tìm thấy nút .add-button trong #taikhoan .action-bar');
//     }
  
//     accountCancelButton.addEventListener('click', function () {
//         console.log('Click nút hủy modal tài khoản');
//         hideAccountModal();
//     });
  
//     // Add event listeners for delete buttons
//     function attachDeleteButtonListeners() {
//         const deleteButtons = document.querySelectorAll('#accounts-table-body .delete-button');
//         console.log('Tìm thấy nút xóa:', deleteButtons.length);
//         deleteButtons.forEach(button => {
//             button.removeEventListener('click', handleDeleteClick); // Ngăn gắn lại nhiều lần
//             button.addEventListener('click', handleDeleteClick);
//         });
//     }
  
//     function handleDeleteClick() {
//         const row = this.closest('tr');
//         const username = row.cells[0].textContent;
//         console.log(`Click nút xóa cho tài khoản: ${username}`);
//         deleteAccount(username);
//     }
  
//     // Initial render and attach listeners
//     renderAccounts();
//     attachDeleteButtonListeners();
  
//     // Gọi lại sau một khoảng thời gian ngắn để đảm bảo bảng được render
//     setTimeout(attachDeleteButtonListeners, 100);
  
//     // --- Chức năng đổi mật khẩu dựa trên email ---
  
//     let modalMode = 'add'; // 'add' hoặc 'changePassword'
//     let currentEmail = ''; // Lưu email tài khoản khi đổi mật khẩu
  
//     // Cập nhật showAccountModal để hỗ trợ đổi mật khẩu
//     function showAccountModal(mode = 'add', email = '') {
//         console.log('Hiển thị modal tài khoản, mode:', mode, 'email:', email);
//         try {
//             modalMode = mode;
//             currentEmail = email;
//             accountForm.reset();
//             clearErrorMessages();
  
//             if (mode === 'add') {
//                 accountModalTitle.textContent = 'Thêm tài khoản';
//                 accountSubmitButton.textContent = 'Thêm';
//                 // Hiển thị tất cả các trường
//                 ['username', 'fullname', 'role', 'password', 'email', 'status'].forEach(field => {
//                     const input = document.getElementById(field);
//                     if (input) input.parentElement.style.display = 'block';
//                 });
//             } else if (mode === 'changePassword') {
//                 accountModalTitle.textContent = 'Đổi mật khẩu';
//                 accountSubmitButton.textContent = 'Cập nhật';
//                 // Chỉ hiển thị trường mật khẩu
//                 ['username', 'fullname', 'role', 'email', 'status'].forEach(field => {
//                     const input = document.getElementById(field);
//                     if (input) input.parentElement.style.display = 'none';
//                 });
//                 document.getElementById('password').parentElement.style.display = 'block';
//             }
  
//             accountModal.style.display = 'flex';
//         } catch (error) {
//             console.error('Lỗi khi hiển thị modal tài khoản:', error);
//         }
//     }
  
//     // Cập nhật validateAccountForm để hỗ trợ đổi mật khẩu
//     function validateAccountForm() {
//         console.log('Bắt đầu validate form tài khoản, mode:', modalMode);
//         let isValid = true;
//         clearErrorMessages();
  
//         const password = document.getElementById('password')?.value;
  
//         if (modalMode === 'add') {
//             const username = document.getElementById('username')?.value.trim();
//             const fullname = document.getElementById('fullname')?.value.trim();
//             const role = document.getElementById('role')?.value;
//             const email = document.getElementById('email')?.value.trim();
//             const status = document.getElementById('status')?.value;
  
//             // Username validation
//             if (!username) {
//                 console.log('Lỗi: Tên đăng nhập trống');
//                 document.getElementById('username-error').textContent = 'Tên đăng nhập là bắt buộc';
//                 isValid = false;
//             } else if (username.length < 3 || username.length > 20) {
//                 console.log('Lỗi: Độ dài tên đăng nhập không hợp lệ');
//                 document.getElementById('username-error').textContent = 'Tên đăng nhập phải từ 3-20 ký tự';
//                 isValid = false;
//             } else if (accounts.some(acc => acc.username.toLowerCase() === username.toLowerCase())) {
//                 console.log('Lỗi: Tên đăng nhập đã tồn tại');
//                 document.getElementById('username-error').textContent = 'Tên đăng nhập đã tồn tại';
//                 isValid = false;
//             }
  
//             // Fullname validation
//             if (!fullname) {
//                 console.log('Lỗi: Họ tên trống');
//                 document.getElementById('fullname-error').textContent = 'Họ tên là bắt buộc';
//                 isValid = false;
//             } else if (fullname.length < 2 || fullname.length > 50) {
//                 console.log('Lỗi: Độ dài họ tên không hợp lệ');
//                 document.getElementById('fullname-error').textContent = 'Họ tên phải từ 2-50 ký tự';
//                 isValid = false;
//             }
  
//             // Role validation
//             if (!role || !['Admin chính', 'Nhân viên bán vé'].includes(role)) {
//                 console.log('Lỗi: Vai trò không hợp lệ');
//                 document.getElementById('role-error').textContent = 'Vui lòng chọn vai trò hợp lệ';
//                 isValid = false;
//             }
  
//             // Password validation
//             if (!password) {
//                 console.log('Lỗi: Mật khẩu trống');
//                 document.getElementById('password-error').textContent = 'Mật khẩu là bắt buộc';
//                 isValid = false;
//             } else if (password.length < 6 || password.length > 20) {
//                 console.log('Lỗi: Độ dài mật khẩu không hợp lệ');
//                 document.getElementById('password-error').textContent = 'Mật khẩu phải từ 6-20 ký tự';
//                 isValid = false;
//             }
  
//             // Email validation
//             function validateEmail(email) {
//                 console.log('Kiểm tra email:', email);
//                 const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
//                 const isValid = regex.test(email);
//                 console.log('Kết quả kiểm tra email:', isValid);
//                 return isValid;
//             }
  
//             if (!email) {
//                 console.log('Lỗi: Email trống');
//                 document.getElementById('email-error').textContent = 'Email là bắt buộc';
//                 isValid = false;
//             } else if (!validateEmail(email)) {
//                 console.log('Lỗi: Email không hợp lệ');
//                 document.getElementById('email-error').textContent = 'Email không hợp lệ';
//                 isValid = false;
//             }
  
//             // Status validation
//             if (!status || !['enabled', 'disabled'].includes(status)) {
//                 console.log('Lỗi: Trạng thái không hợp lệ');
//                 document.getElementById('status-error').textContent = 'Vui lòng chọn trạng thái hợp lệ';
//                 isValid = false;
//             }
//         } else if (modalMode === 'changePassword') {
//             if (!password) {
//                 console.log('Lỗi: Mật khẩu trống');
//                 document.getElementById('password-error').textContent = 'Mật khẩu là bắt buộc';
//                 isValid = false;
//             } else if (password.length < 6 || password.length > 20) {
//                 console.log('Lỗi: Độ dài mật khẩu không hợp lệ');
//                 document.getElementById('password-error').textContent = 'Mật khẩu phải từ 6-20 ký tự';
//                 isValid = false;
//             }
//         }
  
//         console.log('Kết quả validate:', isValid);
//         return isValid;
//     }
  
//     // Hàm đổi mật khẩu dựa trên email
//     function changePassword(email, newPassword) {
//         console.log(`Đổi mật khẩu cho tài khoản với email: ${email}`);
//         try {
//             accounts = accounts.map(acc => {
//                 if (acc.email.toLowerCase() === email.toLowerCase()) {
//                     return { ...acc, password: newPassword };
//                 }
//                 return acc;
//             });
//             localStorage.setItem('accounts', JSON.stringify(accounts));
//             renderAccounts();
//             hideAccountModal();
//             Swal.fire({
//                 icon: 'success',
//                 title: 'Thành công',
//                 text: 'Mật khẩu đã được cập nhật!',
//                 timer: 1500,
//                 showConfirmButton: false
//             });
//         } catch (error) {
//             console.error('Lỗi khi đổi mật khẩu:', error);
//             Swal.fire({
//                 icon: 'error',
//                 title: 'Lỗi',
//                 text: 'Không thể đổi mật khẩu!',
//             });
//         }
//     }
  
//     // Cập nhật submit form để hỗ trợ đổi mật khẩu
//     accountForm.addEventListener('submit', function (e) {
//         e.preventDefault();
//         console.log('Submit form tài khoản, mode:', modalMode);
//         try {
//             if (!validateAccountForm()) {
//                 console.log('Validate thất bại, không submit');
//                 return;
//             }
  
//             if (modalMode === 'add') {
//                 const newAccount = {
//                     username: document.getElementById('username').value.trim(),
//                     fullName: document.getElementById('fullname').value.trim(),
//                     role: document.getElementById('role').value,
//                     password: document.getElementById('password').value,
//                     email: document.getElementById('email').value.trim(),
//                     status: document.getElementById('status').value
//                 };
//                 console.log('Tài khoản mới:', newAccount);
//                 accounts.push(newAccount);
//                 localStorage.setItem('accounts', JSON.stringify(accounts));
//                 console.log('Accounts sau khi thêm:', accounts);
//                 renderAccounts();
//                 hideAccountModal();
//                 Swal.fire({
//                     icon: 'success',
//                     title: 'Thành công',
//                     text: 'Tài khoản đã được thêm!',
//                     timer: 1500,
//                     showConfirmButton: false
//                 });
//             } else if (modalMode === 'changePassword') {
//                 const newPassword = document.getElementById('password').value;
//                 changePassword(currentEmail, newPassword);
//             }
//         } catch (error) {
//             console.error('Lỗi khi submit form tài khoản:', error);
//             Swal.fire({
//                 icon: 'error',
//                 title: 'Lỗi',
//                 text: 'Không thể xử lý hành động!',
//             });
//         }
//     });
  
//     // Thêm sự kiện cho nút đổi mật khẩu
//     function attachPasswordButtonListeners() {
//         const passwordButtons = document.querySelectorAll('#accounts-table-body .password-button');
//         console.log('Tìm thấy nút đổi mật khẩu:', passwordButtons.length);
//         passwordButtons.forEach(button => {
//             button.removeEventListener('click', handlePasswordClick); // Ngăn gắn lại nhiều lần
//             button.addEventListener('click', handlePasswordClick);
//         });
//     }
  
//     function handlePasswordClick() {
//         const email = this.getAttribute('data-email');
//         console.log(`Click nút đổi mật khẩu cho tài khoản với email: ${email}`);
//         showAccountModal('changePassword', email);
//     }
  
//     // Cập nhật hàm gắn sự kiện để bao gồm cả nút đổi mật khẩu
//     function attachButtonListeners() {
//         attachDeleteButtonListeners();
//         attachPasswordButtonListeners();
//     }
  
//     // Gắn lại sự kiện sau khi render
//     renderAccounts();
//     attachButtonListeners();
//     setTimeout(attachButtonListeners, 100);
//   });
document.addEventListener('DOMContentLoaded', function () {
    // DOM elements
    const accountModal = document.getElementById('account-modal');
    const accountForm = document.getElementById('account-form');
    const accountSubmitButton = document.getElementById('account-submit');
    const accountCancelButton = document.getElementById('account-cancel');
    const accountModalTitle = document.getElementById('account-modal-title');
    const accountsTableBody = document.getElementById('accounts-table-body');

    // Check for required elements
    if (!accountModal || !accountForm || !accountSubmitButton || !accountCancelButton || !accountModalTitle || !accountsTableBody) {
        console.error('Thiếu một hoặc nhiều phần tử: modal, form, buttons, hoặc accounts-table-body');
        return;
    }

    // Access global accounts
    let accounts = JSON.parse(localStorage.getItem('accounts')) || [];

    // Hàm renderAccounts
    function renderAccounts() {
        console.log('Bắt đầu render danh sách tài khoản:', accounts);
        try {
            accountsTableBody.innerHTML = '';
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
                        <button class="password-button" data-email="${account.email}">Đổi mật khẩu</button>
                    </td>
                    <td class="action-column">
                        <button class="delete-button" title="Xóa tài khoản"><i class="fas fa-trash-alt"></i></button>
                    </td>
                `;
                accountsTableBody.appendChild(row);
            });
            console.log('Đã render bảng tài khoản với', accounts.length, 'tài khoản');
            attachButtonListeners();
        } catch (error) {
            console.error('Lỗi khi render danh sách tài khoản:', error);
        }
    }

    // Clear error messages
    function clearErrorMessages() {
        ['account-username', 'account-fullname', 'account-role', 'acccount-password', 'account-email', 'account-status'].forEach(field => {
            const errorSpan = document.getElementById(`${field}-error`);
            if (errorSpan) errorSpan.textContent = '';
        });
    }

    // Validate form inputs
    function validateAccountForm() {
        console.log('Bắt đầu validate form tài khoản');
        let isValid = true;
        clearErrorMessages();

        const username = document.getElementById('username')?.value.trim();
        const fullname = document.getElementById('fullname')?.value.trim();
        const role = document.getElementById('account-role')?.value;
        const password = document.getElementById('password')?.value;
        const email = document.getElementById('email')?.value.trim();
        const status = document.getElementById('account-status')?.value;

        if (modalMode === 'add') {
            // Username validation
            if (!username) {
                console.log('Lỗi: Tên đăng nhập trống');
                document.getElementById('account-username-error').textContent = 'Tên đăng nhập là bắt buộc';
                isValid = false;
            } else if (username.length < 3 || username.length > 20) {
                console.log('Lỗi: Độ dài tên đăng nhập không hợp lệ');
                document.getElementById('account-username-error').textContent = 'Tên đăng nhập phải từ 3-20 ký tự';
                isValid = false;
            } else if (accounts.some(acc => acc.username.toLowerCase() === username.toLowerCase())) {
                console.log('Lỗi: Tên đăng nhập đã tồn tại');
                document.getElementById('account-username-error').textContent = 'Tên đăng nhập đã tồn tại';
                isValid = false;
            }

            // Fullname validation
            if (!fullname) {
                console.log('Lỗi: Họ tên trống');
                document.getElementById('account-fullname-error').textContent = 'Họ tên là bắt buộc';
                isValid = false;
            } else if (fullname.length < 2 || fullname.length > 50) {
                console.log('Lỗi: Độ dài họ tên không hợp lệ');
                document.getElementById('account-fullname-error').textContent = 'Họ tên phải từ 2-50 ký tự';
                isValid = false;
            }

            // Role validation
            if (!role || !['Admin chính', 'Nhân viên bán vé'].includes(role)) {
                console.log('Lỗi: Vai trò không hợp lệ');
                document.getElementById('account-role-error').textContent = 'Vui lòng chọn vai trò hợp lệ';
                isValid = false;
            }

            // Email validation
            function validateEmail(email) {
                console.log('Kiểm tra email:', email);
                const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
                const isValid = regex.test(email);
                console.log('Kết quả kiểm tra email:', isValid);
                return isValid;
            }

            if (!email) {
                console.log('Lỗi: Email trống');
                document.getElementById('account-email-error').textContent = 'Email là bắt buộc';
                isValid = false;
            } else if (!validateEmail(email)) {
                console.log('Lỗi: Email không hợp lệ');
                document.getElementById('account-email-error').textContent = 'Email không hợp lệ';
                isValid = false;
            }

            // Status validation
            if (!status || !['enabled', 'disabled'].includes(status)) {
                console.log('Lỗi: Trạng thái không hợp lệ');
                document.getElementById('account-status-error').textContent = 'Vui lòng chọn trạng thái hợp lệ';
                isValid = false;
            }
        }

        // Password validation
        if (!password) {
            console.log('Lỗi: Mật khẩu trống');
            document.getElementById('acccount-password-error').textContent = 'Mật khẩu là bắt buộc';
            isValid = false;
        } else if (password.length < 6 || password.length > 20) {
            console.log('Lỗi: Độ dài mật khẩu không hợp lệ');
            document.getElementById('acccount-password-error').textContent = 'Mật khẩu phải từ 6-20 ký tự';
            isValid = false;
        }

        console.log('Kết quả validate:', isValid);
        return isValid;
    }

    let modalMode = 'add'; // 'add' hoặc 'changePassword'
    let currentEmail = ''; // Lưu email tài khoản khi đổi mật khẩu

    // Cập nhật showAccountModal để hỗ trợ đổi mật khẩu
    function showAccountModal(mode = 'add', email = '') {
        console.log('Hiển thị modal tài khoản, mode:', mode, 'email:', email);
        try {
            modalMode = mode;
            currentEmail = email;
            accountForm.reset();
            clearErrorMessages();

            if (mode === 'add') {
                accountModalTitle.textContent = 'Thêm tài khoản';
                accountSubmitButton.textContent = 'Thêm';
                // Hiển thị tất cả các trường
                ['username', 'fullname', 'account-role', 'password', 'email', 'account-status'].forEach(field => {
                    const input = document.getElementById(field);
                    if (input) input.parentElement.style.display = 'block';
                });
            } else if (mode === 'changePassword') {
                accountModalTitle.textContent = 'Đổi mật khẩu';
                accountSubmitButton.textContent = 'Cập nhật';
                // Chỉ hiển thị trường mật khẩu
                ['username', 'fullname', 'account-role', 'email', 'account-status'].forEach(field => {
                    const input = document.getElementById(field);
                    if (input) input.parentElement.style.display = 'none';
                });
                document.getElementById('password').parentElement.style.display = 'block';
            }

            accountModal.style.display = 'flex';
        } catch (error) {
            console.error('Lỗi khi hiển thị modal tài khoản:', error);
        }
    }

    function hideAccountModal() {
        console.log('Ẩn modal tài khoản');
        try {
            accountModal.style.display = 'none';
            accountForm.reset();
            clearErrorMessages();
        } catch (error) {
            console.error('Lỗi khi ẩn modal tài khoản:', error);
        }
    }

    // Function to delete an account
    function deleteAccount(username) {
        console.log(`Bắt đầu xóa tài khoản: ${username}`);
        try {
            Swal.fire({
                title: 'Xác nhận xóa',
                text: `Bạn có chắc muốn xóa tài khoản ${username}?`,
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Xóa',
                cancelButtonText: 'Hủy'
            }).then((result) => {
                if (result.isConfirmed) {
                    console.log('Xác nhận xóa, trước khi lọc:', accounts);
                    accounts = accounts.filter(acc => acc.username !== username);
                    console.log('Sau khi lọc:', accounts);
                    localStorage.setItem('accounts', JSON.stringify(accounts));
                    renderAccounts();
                    Swal.fire({
                        icon: 'success',
                        title: 'Thành công',
                        text: 'Tài khoản đã được xóa!',
                        timer: 1500,
                        showConfirmButton: false
                    });
                }
            });
        } catch (error) {
            console.error('Lỗi khi xóa tài khoản:', error);
            Swal.fire({
                icon: 'error',
                title: 'Lỗi',
                text: 'Không thể xóa tài khoản!',
            });
        }
    }

    // Hàm đổi mật khẩu dựa trên email
    function changePassword(email, newPassword) {
        console.log(`Đổi mật khẩu cho tài khoản với email: ${email}`);
        try {
            accounts = accounts.map(acc => {
                if (acc.email.toLowerCase() === email.toLowerCase()) {
                    return { ...acc, password: newPassword };
                }
                return acc;
            });
            localStorage.setItem('accounts', JSON.stringify(accounts));
            renderAccounts();
            hideAccountModal();
            Swal.fire({
                icon: 'success',
                title: 'Thành công',
                text: 'Mật khẩu đã được cập nhật!',
                timer: 1500,
                showConfirmButton: false
            });
        } catch (error) {
            console.error('Lỗi khi đổi mật khẩu:', error);
            Swal.fire({
                icon: 'error',
                title: 'Lỗi',
                text: 'Không thể đổi mật khẩu!',
            });
        }
    }

    const addButton = document.querySelector('#taikhoan .action-bar .add-button');
    if (addButton) {
        addButton.addEventListener('click', function () {
            console.log('Click nút thêm tài khoản');
            showAccountModal();
        });
    } else {
        console.error('Không tìm thấy nút .add-button trong #taikhoan .action-bar');
    }

    accountCancelButton.addEventListener('click', function () {
        console.log('Click nút hủy modal tài khoản');
        hideAccountModal();
    });

    // Cập nhật submit form để hỗ trợ đổi mật khẩu
    accountForm.addEventListener('submit', function (e) {
        e.preventDefault();
        console.log('Submit form tài khoản, mode:', modalMode);
        try {
            if (!validateAccountForm()) {
                console.log('Validate thất bại, không submit');
                return;
            }

            if (modalMode === 'add') {
                const newAccount = {
                    username: document.getElementById('username').value.trim(),
                    fullName: document.getElementById('fullname').value.trim(),
                    role: document.getElementById('account-role').value,
                    password: document.getElementById('password').value,
                    email: document.getElementById('email').value.trim(),
                    status: document.getElementById('account-status').value
                };
                console.log('Tài khoản mới:', newAccount);
                accounts.push(newAccount);
                localStorage.setItem('accounts', JSON.stringify(accounts));
                console.log('Accounts sau khi thêm:', accounts);
                renderAccounts();
                hideAccountModal();
                Swal.fire({
                    icon: 'success',
                    title: 'Thành công',
                    text: 'Tài khoản đã được thêm!',
                    timer: 1500,
                    showConfirmButton: false
                });
            } else if (modalMode === 'changePassword') {
                const newPassword = document.getElementById('password').value;
                changePassword(currentEmail, newPassword);
            }
        } catch (error) {
            console.error('Lỗi khi submit form tài khoản:', error);
            Swal.fire({
                icon: 'error',
                title: 'Lỗi',
                text: 'Không thể xử lý hành động!',
            });
        }
    });

    // Thêm sự kiện cho nút đổi mật khẩu
    function attachPasswordButtonListeners() {
        const passwordButtons = document.querySelectorAll('#accounts-table-body .password-button');
        console.log('Tìm thấy nút đổi mật khẩu:', passwordButtons.length);
        passwordButtons.forEach(button => {
            button.removeEventListener('click', handlePasswordClick);
            button.addEventListener('click', handlePasswordClick);
        });
    }

    function handlePasswordClick() {
        const email = this.getAttribute('data-email');
        console.log(`Click nút đổi mật khẩu cho tài khoản với email: ${email}`);
        showAccountModal('changePassword', email);
    }

    // Add event listeners for delete buttons
    function attachDeleteButtonListeners() {
        const deleteButtons = document.querySelectorAll('#accounts-table-body .delete-button');
        console.log('Tìm thấy nút xóa:', deleteButtons.length);
        deleteButtons.forEach(button => {
            button.removeEventListener('click', handleDeleteClick);
            button.addEventListener('click', handleDeleteClick);
        });
    }

    function handleDeleteClick() {
        const row = this.closest('tr');
        const username = row.cells[0].textContent;
        console.log(`Click nút xóa cho tài khoản: ${username}`);
        deleteAccount(username);
    }

    // Cập nhật hàm gắn sự kiện để bao gồm cả nút đổi mật khẩu
    function attachButtonListeners() {
        attachDeleteButtonListeners();
        attachPasswordButtonListeners();
    }

    // Initial render and attach listeners
    renderAccounts();
    attachButtonListeners();
    setTimeout(attachButtonListeners, 100);
});