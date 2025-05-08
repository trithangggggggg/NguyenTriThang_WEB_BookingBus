function toggleMenu() {
  const navMenu = document.getElementById('nav-menu');
  navMenu.classList.toggle('active');
}

function hienChiTiet(el) {
  let chiTietDiv = el.closest(".contact").nextElementSibling;
  if (chiTietDiv.style.display === "none") {
    chiTietDiv.style.display = "block";
  } else {
    chiTietDiv.style.display = "none";
  }
}

function showTab(btn, tabName) {
  let container = btn.closest(".chi-tiet");
  let tabs = container.querySelectorAll(".tab-content");
  tabs.forEach(function (tab) {
    tab.style.display = "none";
  });
  container.querySelector("." + tabName).style.display = "block";
}




















document.addEventListener("DOMContentLoaded", function () {
  // Khởi tạo date picker cho trường ngày
  flatpickr("#departure-date", {
    locale: "vn",
    dateFormat: "d-m-Y",
    minDate: "today"
  });



  // Đảm bảo kết nối nút tìm kiếm với hàm saveTrip
  document.querySelector(".search-btn").addEventListener("click", saveTrip);

  // Khởi tạo dữ liệu từ localStorage nếu có
  let userTrips = JSON.parse(localStorage.getItem("userTrips")) || [];
  let latestTrip = userTrips[userTrips.length - 1];


  function updateRouteDisplay(tripData) {
    const infoDiv = document.querySelector(".info");
    if (infoDiv && tripData.departure && tripData.destination) {
      infoDiv.innerHTML = `
      <span class="goTo">
        <span>${tripData.departure} </span>
        <span class="to">Đến</span>
        <span> ${tripData.destination}</span>
      </span>
    `;
    }
  }

  if (latestTrip) {
    let departure = document.getElementById("departure");
    let destination = document.getElementById("destination");
    let departureDate = document.getElementById("departure-date");

    // Cài đặt giá trị từ localStorage
    if (latestTrip.departure) {
      for (let i = 0; i < departure.options.length; i++) {
        if (departure.options[i].text === latestTrip.departure) {
          departure.selectedIndex = i;
          break;
        }
      }
    }

    if (latestTrip.destination) {
      for (let i = 0; i < destination.options.length; i++) {
        if (destination.options[i].text === latestTrip.destination) {
          destination.selectedIndex = i;
          break;
        }
      }
    }

    if (latestTrip.departureDate) {
      departureDate.value = latestTrip.departureDate;
    }
    updateRouteDisplay(latestTrip);
  }
});



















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

  return true; // Trả về true nếu tất cả hợp lệ
}

// Hàm lưu chuyến đi
function saveTrip() {
  // Validate trước khi lưu
  if (!validateForm()) {
    return;  // Nếu không hợp lệ thì dừng lại, không lưu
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
  updateRouteDisplay(newTrip);

  userTrips.push(newTrip);
  localStorage.setItem('userTrips', JSON.stringify(userTrips));

  // Hiển thị thông báo thành công trước khi chuyển trang
  Swal.fire({
    icon: 'success',
    title: 'Thành công!',
    text: 'Thông tin chuyến đi đã được lưu.',
    confirmButtonText: 'OK'
  }).then((result) => {
    if (result.isConfirmed) {
      // Đây là nơi bạn có thể thêm mã chuyển hướng đến trang kết quả tìm kiếm
      // window.location.href = "trang-ket-qua.html";
      console.log("Chuyến đi đã được lưu thành công!");
    }
  });

  return true;
}