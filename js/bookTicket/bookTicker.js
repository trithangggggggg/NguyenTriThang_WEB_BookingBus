// Các hàm tiện ích
function toggleMenu() {
  let navMenu = document.getElementById('nav-menu');
  navMenu.classList.toggle('active');
}

function hienChiTiet(element) {
  const chiTiet = element.closest('.trip-card').querySelector('.chi-tiet');

  if (chiTiet.style.display === 'none' || chiTiet.style.display === '') {
    chiTiet.style.display = 'block';
    element.textContent = 'Ẩn thông tin chi tiết';

    // Initialize slideshow when showing details
    const slider = chiTiet.querySelector('.slider');
    if (slider) {
      initSlideshow(slider);
    }
  } else {
    chiTiet.style.display = 'none';
    element.textContent = 'Thông tin chi tiết';
  }
}

// Slideshow functionality
function initSlideshow(container) {
  const track = container.querySelector('.track');
  const items = container.querySelectorAll('.item');
  const dots = container.querySelectorAll('.dot');
  const prevBtn = container.querySelector('.nav-btn.left');
  const nextBtn = container.querySelector('.nav-btn.right');

  let currentIndex = 0;

  function updateSlideandDot() {
    const slideWidth = container.clientWidth;
    track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
    dots.forEach((dot, idx) => {
      dot.classList.toggle('selected', idx === currentIndex);
    });
  }

  function handleBtnClick(direc) {
    if (direc === 'next' && currentIndex < items.length - 1) {
      currentIndex++;
    } else if (direc === 'prev' && currentIndex > 0) {
      currentIndex--;
    }
    updateSlideandDot();
  }

  function goTo(idx) {
    currentIndex = idx;
    updateSlideandDot();
  }

  // Responsive: update slide on resize
  window.addEventListener('resize', updateSlideandDot);

  // Initialize
  updateSlideandDot();

  // Add event listeners
  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => goTo(idx));
  });

  nextBtn.addEventListener('click', () => handleBtnClick('next'));
  prevBtn.addEventListener('click', () => handleBtnClick('prev'));
}


function showTab(btn, tabName) {
  let container = btn.closest(".chi-tiet");
  let tabs = container.querySelectorAll(".tab-content");
  tabs.forEach(function (tab) {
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
document.addEventListener("DOMContentLoaded", function () {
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
