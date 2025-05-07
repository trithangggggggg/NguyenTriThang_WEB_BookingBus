document.addEventListener('DOMContentLoaded', function () {
    // DOM elements
    const accountModal = document.getElementById('account-modal');
    const accountForm = document.getElementById('account-form');
    const accountSubmitButton = document.getElementById('account-submit');
    const accountCancelButton = document.getElementById('account-cancel');
    const accountModalTitle = document.getElementById('account-modal-title');

    // Check for required elements
    if (!accountModal || !accountForm || !accountSubmitButton || !accountCancelButton || !accountModalTitle) {
        console.error('Thiếu một hoặc nhiều phần tử modal tài khoản');
        return;
    }

    // Access global accounts and renderAccounts
    let accounts = window.accounts || JSON.parse(localStorage.getItem('accounts')) || [];
    const renderAccounts = window.renderAccounts || (() => console.error('renderAccounts không được định nghĩa'));

    // Clear error messages
    function clearErrorMessages() {
        ['username', 'fullname', 'role', 'password', 'email', 'status'].forEach(field => {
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
        const role = document.getElementById('role')?.value;
        const password = document.getElementById('password')?.value;
        const email = document.getElementById('email')?.value.trim();
        const status = document.getElementById('status')?.value;

        // Username validation
        if (!username) {
            console.log('Lỗi: Tên đăng nhập trống');
            document.getElementById('username-error').textContent = 'Tên đăng nhập là bắt buộc';
            isValid = false;
        } else if (username.length < 3 || username.length > 20) {
            console.log('Lỗi: Độ dài tên đăng nhập không hợp lệ');
            document.getElementById('username-error').textContent = 'Tên đăng nhập phải từ 3-20 ký tự';
            isValid = false;
        } else if (accounts.some(acc => acc.username.toLowerCase() === username.toLowerCase())) {
            console.log('Lỗi: Tên đăng nhập đã tồn tại');
            document.getElementById('username-error').textContent = 'Tên đăng nhập đã tồn tại';
            isValid = false;
        }

        // Fullname validation
        if (!fullname) {
            console.log('Lỗi: Họ tên trống');
            document.getElementById('fullname-error').textContent = 'Họ tên là bắt buộc';
            isValid = false;
        } else if (fullname.length < 2 || fullname.length > 50) {
            console.log('Lỗi: Độ dài họ tên không hợp lệ');
            document.getElementById('fullname-error').textContent = 'Họ tên phải từ 2-50 ký tự';
            isValid = false;
        }

        // Role validation
        if (!role || !['Admin chính', 'Nhân viên bán vé'].includes(role)) {
            console.log('Lỗi: Vai trò không hợp lệ');
            document.getElementById('role-error').textContent = 'Vui lòng chọn vai trò hợp lệ';
            isValid = false;
        }

        // Password validation
        if (!password) {
            console.log('Lỗi: Mật khẩu trống');
            document.getElementById('password-error').textContent = 'Mật khẩu là bắt buộc';
            isValid = false;
        } else if (password.length < 6 || password.length > 20) {
            console.log('Lỗi: Độ dài mật khẩu không hợp lệ');
            document.getElementById('password-error').textContent = 'Mật khẩu phải từ 6-20 ký tự';
            isValid = false;
        }

        // Email validation
        function validateEmail(email) {
            const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return regex.test(email);
          }
        
        //   if (!emailRegister.value) {
        //     emailRegisterError.textContent = "Vui lòng nhập email";
        //     emailRegisterError.style.display = "block";
        //     isValid = false;
        //   } else if (!validateEmail(emailRegister.value)) {
        //     emailRegisterError.textContent = "Email không đúng định dạng";
        //     emailRegisterError.style.display = "block";
        //     isValid = false;
        //   }
        if (!email) {
            console.log('Lỗi: Email trống');
            document.getElementById('email-error').textContent = 'Email là bắt buộc';
            isValid = false;
        } else if (!validateEmail(email)) {
            console.log('Lỗi: Email không hợp lệ');
            document.getElementById('email-error').textContent = 'Email không hợp lệ';
            isValid = false;
        }

        // Status validation
        if (!status || !['enabled', 'disabled'].includes(status)) {
            console.log('Lỗi: Trạng thái không hợp lệ');
            document.getElementById('status-error').textContent = 'Vui lòng chọn trạng thái hợp lệ';
            isValid = false;
        }

        console.log('Kết quả validate:', isValid);
        return isValid;
    }

    function showAccountModal() {
        console.log('Hiển thị modal tài khoản');
        try {
            accountForm.reset();
            clearErrorMessages();
            accountModalTitle.textContent = 'Thêm tài khoản';
            accountSubmitButton.textContent = 'Thêm';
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
                    window.accounts = accounts;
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

    accountForm.addEventListener('submit', function (e) {
        e.preventDefault();
        console.log('Submit form tài khoản');
        try {
            if (!validateAccountForm()) {
                console.log('Validate thất bại, không submit');
                return;
            }

            const newAccount = {
                username: document.getElementById('username').value.trim(),
                fullName: document.getElementById('fullname').value.trim(),
                role: document.getElementById('role').value,
                password: document.getElementById('password').value,
                email: document.getElementById('email').value.trim(),
                status: document.getElementById('status').value
            };
            console.log('Tài khoản mới:', newAccount);

            accounts.push(newAccount);
            localStorage.setItem('accounts', JSON.stringify(accounts));
            window.accounts = accounts;
            renderAccounts();
            hideAccountModal();

            Swal.fire({
                icon: 'success',
                title: 'Thành công',
                text: 'Tài khoản đã được thêm!',
                timer: 1500,
                showConfirmButton: false
            });
        } catch (error) {
            console.error('Lỗi khi submit form tài khoản:', error);
            Swal.fire({
                icon: 'error',
                title: 'Lỗi',
                text: 'Không thể thêm tài khoản!',
            });
        }
    });

    // Add event listeners for delete buttons
    function attachDeleteButtonListeners() {
        const deleteButtons = document.querySelectorAll('#accounts-table-body .delete-button');
        console.log('Tìm thấy nút xóa:', deleteButtons.length);
        deleteButtons.forEach(button => {
            button.addEventListener('click', function () {
                const row = this.closest('tr');
                const username = row.cells[0].textContent;
                console.log(`Click nút xóa cho tài khoản: ${username}`);
                deleteAccount(username);
            });
        });
    }

    // Initial call to attach delete button listeners
    attachDeleteButtonListeners();

    // Gọi lại sau một khoảng thời gian ngắn để đảm bảo bảng được render
    setTimeout(attachDeleteButtonListeners, 100);

    // Re-attach delete button listeners after rendering accounts
    const originalRenderAccounts = renderAccounts;
    window.renderAccounts = function () {
        console.log('Rendering accounts and attaching delete button listeners');
        originalRenderAccounts();
        attachDeleteButtonListeners();
    };
});
