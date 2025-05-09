// Các hàm tiện ích
function toggleMenu() {
  let navMenu = document.getElementById('nav-menu');
  navMenu.classList.toggle('active');
}

function showTab(btn, tabName) {
  let container = btn.closest(".chi-tiet");
  let tabs = container.querySelectorAll(".tab-content");
  tabs.forEach(function(tab) {
    tab.style.display = "none";
  });
  container.querySelector("." + tabName).style.display = "block";
}

// validate
function validateForm() {
  let departure = document.getElementById('departure').value;
  let destination = document.getElementById('destination').value;
  let departureDate = document.getElementById('departure-date').value;

  // Danh sách các điều kiện cần kiểm tra
  let validations = [
    { condition: departure === "Chọn điểm đi" || departure === "Chọn điểm khởi hành", message: 'Vui lòng chọn điểm khởi hành.' },
    { condition: destination === "Chọn điểm đến", message: 'Vui lòng chọn điểm đến.' },
    { condition: departure === destination, message: 'Điểm khởi hành và điểm đến không được trùng nhau.' },
    { condition: !departureDate, message: 'Vui lòng chọn ngày khởi hành.' }
  ];

  // Kiểm tra từng điều kiện
  for (let validation of validations) {
    if (validation.condition) {
      Swal.fire({
        icon: 'error',
        title: 'Lỗi!',
        text: validation.message,
        confirmButtonText: 'OK'
      });
      return false;
    }
  }
  return true;
}

// ================================================================================================

// Quản lý thông tin chuyến đi
function updateRouteDisplay(tripData) {
  let infoDiv = document.querySelector(".info");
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

function updateSelectValues(tripData) {
  if (!tripData) return;

  let elements = {
    departure: document.getElementById('departure'),
    destination: document.getElementById('destination'),
    date: document.getElementById('departure-date')
  };

  for (let key in elements) {
    if (tripData[key]) {
      if (key === 'date') {
        elements[key].value = tripData.departureDate;
      } else {
        let options = elements[key].options;
        for (let i = 0; i < options.length; i++) {
          if (options[i].text === tripData[key]) {
            elements[key].selectedIndex = i;
            break;
          }
        }
      }
    }
  }
}

function saveTrip() {
  if (!validateForm()) return;

  let elements = {
    departure: document.getElementById('departure'),
    destination: document.getElementById('destination'),
    date: document.getElementById('departure-date')
  };

  let newTrip = {
    departure: elements.departure.options[elements.departure.selectedIndex].text,
    destination: elements.destination.options[elements.destination.selectedIndex].text,
    departureDate: elements.date.value
  };

  let userTrips = JSON.parse(localStorage.getItem('userTrips')) || [];
  userTrips.push(newTrip);
  localStorage.setItem('userTrips', JSON.stringify(userTrips));

  updateRouteDisplay(newTrip);
  Swal.fire({
    position: "center",
    icon: "success",
    title: "Thành công!",
    showConfirmButton: false,
    timer: 500
  });
  
}

// Khởi tạo khi trang load xong
document.addEventListener("DOMContentLoaded", function() {
  flatpickr("#departure-date", {
    locale: "vn",
    dateFormat: "d-m-Y",
    minDate: "today"
  });

  let userTrips = JSON.parse(localStorage.getItem("userTrips")) || [];
  let latestTrip = userTrips[userTrips.length - 1];

  if (latestTrip) {
    updateRouteDisplay(latestTrip);
    updateSelectValues(latestTrip);
  }

  document.querySelector(".search-btn").addEventListener("click", saveTrip);
});