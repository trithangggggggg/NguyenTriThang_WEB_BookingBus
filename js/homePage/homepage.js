document.addEventListener("DOMContentLoaded", function () {
  const loginBtn = document.getElementById("login-btn");
  const currentUserSpan = document.getElementById("currentUser");
  const userContainer = currentUserSpan.parentElement; // Phần tử cha chứa tên người dùng và dropdown
  const userIcon = document.getElementById("user-icon");
  const dropdownMenu = document.getElementById("dropdown-menu");
  const logoutBtn = document.getElementById("logout-btn");

  // Kiểm tra trạng thái đăng nhập
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  if (currentUser) {
    // Nếu đã đăng nhập, ẩn nút đăng nhập và hiển thị tên người dùng + dropdown
    loginBtn.style.display = "none";
    userContainer.style.display = "inline"; // Hiển thị phần tử chứa tên người dùng và dropdown
    currentUserSpan.textContent = currentUser.userName;
  } else {
    // Nếu chưa đăng nhập, hiển thị nút đăng nhập và ẩn tên người dùng + dropdown
    loginBtn.style.display = "inline-block";
    userContainer.style.display = "none";
  }

  // Toggle dropdown menu khi nhấn vào biểu tượng người dùng
  userIcon.addEventListener("click", function () {
    dropdownMenu.classList.toggle("active");
  });

  // Đóng menu khi nhấn ra ngoài
  document.addEventListener("click", function (event) {
    if (!userIcon.contains(event.target) && !dropdownMenu.contains(event.target)) {
      dropdownMenu.classList.remove("active");
    }
  });

  // Xử lý đăng xuất
  logoutBtn.addEventListener("click", function (e) {
    e.preventDefault();
    // Xóa thông tin người dùng khỏi localStorage
    localStorage.removeItem("currentUser");
    // Chuyển hướng về trang homepage
    window.location.href = "../homaPage/homepage.html";
  });
});

// Hàm đăng nhập
function loginAccount() {
  // Chuyển hướng đến trang đăng nhập
  window.location.href = "../auth_login/login.html";
}

// Hàm hiển thị thông tin cá nhân
function intruction() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  if (currentUser) {
    const userInfo = `
      Tên: ${currentUser.userName}<br>
      Email: ${currentUser.email}<br>
      ID: ${currentUser.userId}<br>
      Password: ${currentUser.password}
    `;
    Swal.fire({
      title: "Thông tin tài khoản",
      html: userInfo,
      icon: "info",
      confirmButtonText: "Đóng"
    });
  } else {
    Swal.fire({
      title: "Lỗi",
      text: "Không tìm thấy thông tin người dùng. Vui lòng đăng nhập lại.",
      icon: "error",
      confirmButtonText: "Đóng"
    });
  }
}
// Hàm đăng nhập
function loginAccount() {
  // Chuyển hướng đến trang đăng nhập
  window.location.href = "../auth_login/login.html";
}

function loginAccount() {
  window.location.href = '../auth_managerUser/loginUser.html';
  
}


function toggleMenu() {
  const menu = document.getElementById('menu');
  const overlay = document.getElementById('overlay');
  menu.classList.toggle('active');
  overlay.classList.toggle('active');
}

$(function () {
  $("#departure-date").datepicker({
      dateFormat: "dd-mm-yy",
      minDate: 0,
      showOtherMonths: true,
      selectOtherMonths: true,
      showAnim: "slideDown",
      changeMonth: true,
      changeYear: true
  });
});

function scrollSlider(sliderId, direction) {
  const slider = document.getElementById(sliderId);
  const cardWidth = slider.querySelector('.route-card, .bus-card, .promo-banner').offsetWidth;
  const gap = 15;
  const scrollAmount = (cardWidth + gap) * direction;
  slider.scrollBy({ left: scrollAmount, behavior: 'smooth' });
}

//==========Tìm chuyến xe===========================//

// Hàm validate
function validateForm() {
  let departureSelect = document.getElementById('departure');
  let destinationSelect = document.getElementById('destination');
  let dateInput = document.getElementById('departure-date');

  let departure = departureSelect.value;
  let destination = destinationSelect.value;
  let departureDate = dateInput.value;

  // Kiểm tra điểm khởi hành
  if (departure === "Chọn điểm đi" || departure === "Chọn điểm khởi hành") {
      Swal.fire({
          icon: 'error',
          title: 'Lỗi!',
          text: 'Vui lòng chọn điểm khởi hành.',
          confirmButtonText: 'OK'
      });
      return false;
  }

  // Kiểm tra điểm đến
  if (destination === "Chọn điểm đến") {
      Swal.fire({
          icon: 'error',
          title: 'Lỗi!',
          text: 'Vui lòng chọn điểm đến.',
          confirmButtonText: 'OK'
      });
      return false;
  }

  // Kiểm tra điểm khởi hành và điểm đến trùng nhau
  if (departure === destination) {
      Swal.fire({
          icon: 'error',
          title: 'Lỗi!',
          text: 'Điểm khởi hành và điểm đến không được trùng nhau.',
          confirmButtonText: 'OK'
      });
      return false;
  }

  // Kiểm tra ngày khởi hành
  if (!departureDate) {
      Swal.fire({
          icon: 'error',
          title: 'Lỗi!',
          text: 'Vui lòng chọn ngày khởi hành.',
          confirmButtonText: 'OK'
      });
      return false;
  }

  return true;// hợp lệ 
}




// Hàm lưu chuyến đi
function saveTrip() {
  // Validate
  if (!validateForm()) {
    return;  // ko lưu nếu không hợp lệ
  }

  let departureSelect = document.getElementById('departure');
  let destinationSelect = document.getElementById('destination');
  let dateInput = document.getElementById('departure-date');

  let departure = departureSelect.options[departureSelect.selectedIndex].text;
  let destination = destinationSelect.options[destinationSelect.selectedIndex].text;
  let departureDate = dateInput.value;

  // Lưu vào localStorage
  let userTrips = JSON.parse(localStorage.getItem('userTrips')) || [];
  let newTrip = {
    departure: departure,
    destination: destination,
    departureDate: departureDate
  };

  userTrips.push(newTrip);
  localStorage.setItem('userTrips', JSON.stringify(userTrips));

  // Hiển thị thông báo thành công trước khi chuyển trang
  Swal.fire({
    position: "top-end",
    icon: "success",
    title: "Thành công!",
    showConfirmButton: false,
    timer: 500
  }).then(() => {
    // Chuyển trang sau khi thông báo đóng
    window.location.href = "../bookTicket/bookTiket.html";
  });
  

}

