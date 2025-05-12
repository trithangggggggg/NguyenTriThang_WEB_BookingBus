function toggleMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('active');
}
// Lấy dữ liệu vé từ localStorage, nếu không có thì khởi tạo mảng rỗng
let tickets = JSON.parse(localStorage.getItem('tickets')) || [];

// Hàm hiển thị thông báo (showSnackbar) - Giữ nguyên logic
function showSnackbar(message, ticket = null, type = "success") {
  // Xóa snackbar cũ nếu có
  const oldSnackbar = document.querySelector(".snackbar");
  if (oldSnackbar) oldSnackbar.remove();

  // Tạo snackbar mới
  const snackbar = document.createElement("div");
  snackbar.className = `snackbar ${type}`;
  
  // Nếu không có ticket, hiển thị thông báo đơn giản
  if (!ticket) {
    snackbar.innerHTML = `
      <div class="snackbar-content">
        <span>${message}</span>
        <button class="snackbar-close">×</button>
      </div>
    `;
  } else {
    // Nếu có ticket, hiển thị form chi tiết
    snackbar.innerHTML = `
      <div class="snackbar-content">
        <h3>Thông tin vé</h3>
        <div class="ticket-details">
          <div><strong>Mã vé:</strong> ${ticket.ticketId}</div>
          <div><strong>Mã chuyến:</strong> ${ticket.tripId}</div>
          <div><strong>Mã xe / Biển số:</strong> ${ticket.busId}</div>
          <div><strong>Vị trí ghế:</strong> ${ticket.seatPosition}</div>
          <div><strong>Tên khách hàng:</strong> ${ticket.customerName}</div>
          <div><strong>Số điện thoại:</strong> ${ticket.phone}</div>
          <div><strong>Điểm lên xe:</strong> ${ticket.pickup}</div>
          <div><strong>Điểm xuống xe:</strong> ${ticket.dropoff}</div>
          <div><strong>Giá vé:</strong> ${ticket.price}</div>
          <div><strong>Trạng thái vé:</strong> ${ticket.status === "paid" ? "Đã thanh toán" : "Đã hủy"}</div>
          <div><strong>Thời gian đặt vé:</strong> ${ticket.bookingTime}</div>
        </div>
        <button class="snackbar-close">×</button>
      </div>
    `;
  }

  document.body.appendChild(snackbar);
  setTimeout(() => snackbar.classList.add("show"), 100);

  // Thêm sự kiện cho nút đóng
  snackbar.querySelector(".snackbar-close").addEventListener("click", () => {
    snackbar.classList.remove("show");
    setTimeout(() => snackbar.remove(), 500);
  });
}

// Hàm kiểm tra vé
function checkTicket() {
  const ticketId = document.querySelector(".input-field[aria-label='Ticket Code']").value.trim();
  const phone = document.querySelector(".input-field[aria-label='Phone Number']").value.trim();

  // Kiểm tra rỗng
  if (!ticketId || !phone) {
    showSnackbar("Vui lòng nhập đầy đủ mã vé và số điện thoại!", null, "error");
    return;
  }

  // Tìm vé trong mảng từ localStorage
  const ticket = tickets.find(t => t.ticketId === ticketId && t.phone === phone);
  if (ticket) {
    showSnackbar("Tìm thấy vé!", ticket, "success");
  } else {
    showSnackbar("Không tìm thấy vé với thông tin này!", null, "error");
  }
}

// Sự kiện DOMContentLoaded
document.addEventListener("DOMContentLoaded", () => {
  // Gắn sự kiện cho nút Kiểm tra
  document.querySelector(".check-button").addEventListener("click", checkTicket);
});