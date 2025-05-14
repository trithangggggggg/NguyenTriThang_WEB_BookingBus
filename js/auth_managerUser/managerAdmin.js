document.addEventListener('DOMContentLoaded', function () {
    // DOM elements
    const logoutButton = document.querySelector('.logout-account-button');
    const currentAdminDisplay = document.getElementById('currentAdmin');
    const userRoleDisplay = document.querySelector('.user-role');

    // Check for required elements
    if (!logoutButton || !currentAdminDisplay || !userRoleDisplay) {
        console.error('Thiếu một hoặc nhiều phần tử: logout button, currentAdmin, hoặc user-role');
        return;
    }

    // Function to update user info display
    function updateUserInfo() {
        console.log('Bắt đầu cập nhật thông tin người dùng');
        try {
            const accounts = JSON.parse(localStorage.getItem('accounts')) || [];
            const currentAdminUsername = localStorage.getItem('currentAdmin');
    
            console.log('Current Admin Username:', currentAdminUsername);
            console.log('Accounts Array:', accounts);
    
            if (!currentAdminUsername) {
                console.warn('Không tìm thấy currentAdmin trong localStorage. Vui lòng đăng nhập lại.');
                currentAdminDisplay.textContent = 'Chưa đăng nhập';
                userRoleDisplay.textContent = 'N/A';
                Swal.fire({
                    icon: 'warning',
                    title: 'Chưa đăng nhập',
                    text: 'Vui lòng đăng nhập để xem thông tin tài khoản.',
                    timer: 2000,
                    showConfirmButton: false
                });
                return;
            }
    
            if (!Array.isArray(accounts) || accounts.length === 0) {
                console.warn('Mảng accounts rỗng hoặc không hợp lệ');
                currentAdminDisplay.textContent = 'Chưa đăng nhập';
                userRoleDisplay.textContent = 'N/A';
                Swal.fire({
                    icon: 'error',
                    title: 'Lỗi dữ liệu',
                    text: 'Không tìm thấy danh sách tài khoản.',
                    timer: 2000,
                    showConfirmButton: false
                });
                return;
            }
    
            const currentAdmin = accounts.find(acc => acc.username === currentAdminUsername);
    
            if (currentAdmin) {
                currentAdminDisplay.textContent = currentAdmin.fullName || 'Không xác định';
                userRoleDisplay.textContent = currentAdmin.role || 'Không xác định';
                console.log('Hiển thị thông tin admin:', {
                    fullName: currentAdmin.fullName,
                    role: currentAdmin.role
                });
            } else {
                console.warn(`Không tìm thấy tài khoản với username: ${currentAdminUsername}`);
                currentAdminDisplay.textContent = 'Chưa đăng nhập';
                userRoleDisplay.textContent = 'N/A';
                Swal.fire({
                    icon: 'error',
                    title: 'Lỗi',
                    text: `Không tìm thấy tài khoản: ${currentAdminUsername}`,
                    timer: 2000,
                    showConfirmButton: false
                });
            }
        } catch (error) {
            console.error('Lỗi khi cập nhật thông tin người dùng:', error);
            currentAdminDisplay.textContent = 'Lỗi';
            userRoleDisplay.textContent = 'Lỗi';
            Swal.fire({
                icon: 'error',
                title: 'Lỗi hệ thống',
                text: 'Không thể tải thông tin người dùng.',
                timer: 2000,
                showConfirmButton: false
            });
        }
    }
    // Logout function
    function handleLogout() {
        console.log('Bắt đầu đăng xuất');
        try {
            Swal.fire({
                title: 'Xác nhận đăng xuất',
                text: 'Bạn có chắc muốn đăng xuất?',
                icon: 'question',
                showCancelButton: true,
                confirmButtonText: 'Đăng xuất',
                cancelButtonText: 'Hủy'
            }).then((result) => {
                if (result.isConfirmed) {
                    // Clear current admin session
                    localStorage.removeItem('currentAdmin');
                    console.log('Đã xóa thông tin admin hiện tại');

                    // Update UI
                    updateUserInfo();

                    // Show success message
                    Swal.fire({
                        icon: 'success',
                        title: 'Thành công',
                        text: 'Bạn đã đăng xuất!',
                        timer: 1500,
                        showConfirmButton: false
                    }).then(() => {
                        // Redirect to login page
                        console.log('Chuyển hướng đến trang đăng nhập');
                        window.location.href = '../auth_managerUser/loginUser.html';
                    });
                }
            });
        } catch (error) {
            console.error('Lỗi khi đăng xuất:', error);
            Swal.fire({
                icon: 'error',
                title: 'Lỗi',
                text: 'Không thể đăng xuất!',
            });
        }
    }

    // Attach event listener to logout button
    logoutButton.addEventListener('click', function () {
        console.log('Click nút đăng xuất');
        handleLogout();
    });

    // Initial update of user info
    updateUserInfo();
});
