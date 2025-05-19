document.addEventListener("DOMContentLoaded", function () {
    let users = JSON.parse(localStorage.getItem("users")) || [];
    console.log("Dữ liệu users từ localStorage:", users);

    function renderUsers() {
        const tableBody = document.getElementById("userTableBody");
        if (!tableBody) {
            console.error("Không tìm thấy phần tử với id='userTableBody'");
            return;
        }
        tableBody.innerHTML = "";
        if (users.length === 0) {
            tableBody.innerHTML = '<tr><td colspan="6">Không có người dùng nào</td></tr>';
            return;
        }
        users.forEach((user, index) => {
            console.log("Đang render user:", user);
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${index + 1}</td>
                <td>${user.userId || "N/A"}</td>
                <td>${user.userName || "N/A"}</td>
                <td>${user.email || "N/A"}</td>
                <td>********</td>
                <td class="actions">
                    <button class="edit-button" onclick="openEditModal(${user.userId})"><i class="fas fa-edit"></i></button>
                    <button class="delete-button" onclick="deleteUser(${user.userId})"><i class="fas fa-trash-alt"></i></button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    }

    window.openEditModal = function (userId) {
        console.log("Mở modal cho userId:", userId);
        const user = users.find(u => u.userId === userId);
        const modal = document.getElementById("editModal");
        if (!user) {
            console.error(`Không tìm thấy người dùng với userId: ${userId}`);
            Swal.fire("Lỗi!", "Không tìm thấy người dùng!", "error");
            return;
        }
        if (!modal) {
            console.error("Không tìm thấy modal với id='editModal'");
            Swal.fire("Lỗi!", "Không tìm thấy modal!", "error");
            return;
        }
        const editUserId = document.getElementById("editUserId");
        const editUserName = document.getElementById("editUserName");
        const editEmail = document.getElementById("editEmail");
        const editPassword = document.getElementById("editPassword");

        if (!editUserId || !editUserName || !editEmail || !editPassword) {
            console.error("Không tìm thấy các input trong modal");
            Swal.fire("Lỗi!", "Không thể tải form chỉnh sửa!", "error");
            return;
        }

        editUserId.value = user.userId;
        editUserName.value = user.userName;
        editEmail.value = user.email;
        editPassword.value = "";
        modal.style.display = "flex";
        console.log("Modal đã được mở");
    };

    window.closeModal = function () {
        const modal = document.getElementById("editModal");
        if (modal) {
            modal.style.display = "none";
            console.log("Modal đã được đóng");
        } else {
            console.error("Không tìm thấy modal với id='editModal'");
        }
    };

    window.saveUser = function () {
        console.log("Bắt đầu lưu người dùng");
        const userId = parseInt(document.getElementById("editUserId").value);
        const userName = document.getElementById("editUserName").value.trim();
        const email = document.getElementById("editEmail").value.trim();
        const password = document.getElementById("editPassword").value;

        if (!userName || !email) {
            Swal.fire("Lỗi!", "Vui lòng nhập đầy đủ tên và email!", "error");
            console.error("Tên hoặc email trống");
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            Swal.fire("Lỗi!", "Email không đúng định dạng!", "error");
            console.error("Email không hợp lệ:", email);
            return;
        }

        const emailExists = users.some(u => u.email === email && u.userId !== userId);
        if (emailExists) {
            Swal.fire("Lỗi!", "Email đã tồn tại!", "error");
            console.error("Email đã tồn tại:", email);
            return;
        }

        const userIndex = users.findIndex(u => u.userId === userId);
        if (userIndex === -1) {
            Swal.fire("Lỗi!", "Không tìm thấy người dùng để cập nhật!", "error");
            console.error("Không tìm thấy user với userId:", userId);
            return;
        }

        users[userIndex].userName = userName;
        users[userIndex].email = email;
        if (password) {
            users[userIndex].password = password;
        }
        localStorage.setItem("users", JSON.stringify(users));
        console.log("Đã lưu users vào localStorage:", users);
        renderUsers();
        closeModal();
        Swal.fire("Thành công!", "Cập nhật người dùng thành công!", "success");
    };

    window.deleteUser = function (userId) {
        console.log("Xóa user với userId:", userId);
        Swal.fire({
            title: "Bạn có chắc?",
            text: "Hành động này không thể hoàn tác!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Xóa",
            cancelButtonText: "Hủy"
        }).then((result) => {
            if (result.isConfirmed) {
                users = users.filter(u => u.userId !== userId);
                localStorage.setItem("users", JSON.stringify(users));
                renderUsers();
                Swal.fire("Đã xóa!", "Người dùng đã được xóa.", "success");
                console.log("Đã xóa user, users còn lại:", users);
            }
        });
    };

    renderUsers();
});