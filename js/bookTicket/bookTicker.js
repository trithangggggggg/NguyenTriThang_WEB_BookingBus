// // Các hàm tiện ích
// function toggleMenu() {
//   let navMenu = document.getElementById('nav-menu');
//   navMenu.classList.toggle('active');
// }

// // function hienChiTiet(element) {
// //   const chiTiet = element.closest('.trip-card').querySelector('.chi-tiet');

// //   if (chiTiet.style.display === 'none' || chiTiet.style.display === '') {
// //     chiTiet.style.display = 'block';
// //     element.textContent = 'Ẩn thông tin chi tiết';

// //     // Khởi tạo slideshow khi hiển thị chi tiết
// //     const slider = chiTiet.querySelector('.slider');
// //     if (slider) {
// //       initSlideshow(slider);
// //     }
// //   } else {
// //     chiTiet.style.display = 'none';
// //     element.textContent = 'Thông tin chi tiết';
// //   }
// // }

// // Chức năng slideshow
// function initSlideshow(container) {
//   const track = container.querySelector('.track');
//   const items = container.querySelectorAll('.item');
//   const dots = container.querySelectorAll('.dot');
//   const prevBtn = container.querySelector('.nav-btn.left');
//   const nextBtn = container.querySelector('.nav-btn.right');

//   let currentIndex = 0;

//   function updateSlideandDot() {
//     const slideWidth = container.clientWidth;
//     track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
//     dots.forEach((dot, idx) => {
//       dot.classList.toggle('selected', idx === currentIndex);
//     });
//   }

//   function handleBtnClick(direc) {
//     if (direc === 'next' && currentIndex < items.length - 1) {
//       currentIndex++;
//     } else if (direc === 'prev' && currentIndex > 0) {
//       currentIndex--;
//     }
//     updateSlideandDot();
//   }

//   function goTo(idx) {
//     currentIndex = idx;
//     updateSlideandDot();
//   }

//   // Responsive: cập nhật slide khi thay đổi kích thước màn hình
//   window.addEventListener('resize', updateSlideandDot);

//   // Khởi tạo
//   updateSlideandDot();

//   // Thêm sự kiện
//   dots.forEach((dot, idx) => {
//     dot.addEventListener('click', () => goTo(idx));
//   });

//   nextBtn.addEventListener('click', () => handleBtnClick('next'));
//   prevBtn.addEventListener('click', () => handleBtnClick('prev'));
// }

// function showTab(btn, tabName) {
//   let container = btn.closest(".chi-tiet");
//   let tabs = container.querySelectorAll(".tab-content");
//   tabs.forEach(function (tab) {
//     tab.style.display = "none";
//   });
//   container.querySelector("." + tabName).style.display = "block";
// }

// // Kiểm tra tính hợp lệ
// function validateForm() {
//   let departure = document.getElementById('departure').value;
//   let destination = document.getElementById('destination').value;
//   let departureDate = document.getElementById('departure-date').value;

//   // Danh sách các điều kiện cần kiểm tra
//   let validations = [
//     { condition: departure === "Chọn điểm đi" || departure === "Chọn điểm khởi hành", message: 'Vui lòng chọn điểm khởi hành.' },
//     { condition: destination === "Chọn điểm đến", message: 'Vui lòng chọn điểm đến.' },
//     { condition: departure === destination, message: 'Điểm khởi hành và điểm đến không được trùng nhau.' },
//     { condition: !departureDate, message: 'Vui lòng chọn ngày khởi hành.' }
//   ];

//   // Kiểm tra từng điều kiện
//   for (let validation of validations) {
//     if (validation.condition) {
//       Swal.fire({
//         position: "top-end",
//         icon: "error",
//         title: "Lỗi!",
//         text: validation.message,
//         showConfirmButton: false,
//         timer: 500
//       });
//       return false;
//     }
//   }
//   return true;
// }

// // ================================================================================================

// // Quản lý thông tin chuyến đi
// function updateRouteDisplay(tripData) {
//   let infoDiv = document.querySelector(".info");
//   if (infoDiv && tripData.departure && tripData.destination) {
//     infoDiv.innerHTML = `
//       <span class="goTo">
//         <span>${tripData.departure} </span>
//         <span class="to">Đến</span>
//         <span> ${tripData.destination}</span>
//       </span>
//     `;
//   }
// }

// function updateSelectValues(tripData) {
//   if (!tripData) return;

//   let elements = {
//     departure: document.getElementById('departure'),
//     destination: document.getElementById('destination'),
//     date: document.getElementById('departure-date')
//   };

//   for (let key in elements) {
//     if (tripData[key]) {
//       if (key === 'date') {
//         elements[key].value = tripData.departureDate;
//       } else {
//         let options = elements[key].options;
//         for (let i = 0; i < options.length; i++) {
//           if (options[i].text === tripData[key]) {
//             elements[key].selectedIndex = i;
//             break;
//           }
//         }
//       }
//     }
//   }
// }

// function saveTrip() {
//   if (!validateForm()) return;

//   let elements = {
//     departure: document.getElementById('departure'),
//     destination: document.getElementById('destination'),
//     date: document.getElementById('departure-date')
//   };

//   let newTrip = {
//     departure: elements.departure.options[elements.departure.selectedIndex].text,
//     destination: elements.destination.options[elements.destination.selectedIndex].text,
//     departureDate: elements.date.value
//   };

//   let userTrips = JSON.parse(localStorage.getItem('userTrips')) || [];
//   userTrips.push(newTrip);
//   localStorage.setItem('userTrips', JSON.stringify(userTrips));

//   updateRouteDisplay(newTrip);
//   Swal.fire({
//     position: "top-end",
//     icon: "success",
//     title: "Thành công!",
//     showConfirmButton: false,
//     timer: 500
//   });
// }

// // Khởi tạo khi trang load xong
// document.addEventListener("DOMContentLoaded", function () {
//   flatpickr("#departure-date", {
//     locale: "vn",
//     dateFormat: "d-m-Y",
//     minDate: "today"
//   });

//   let userTrips = JSON.parse(localStorage.getItem("userTrips")) || [];
//   let latestTrip = userTrips[userTrips.length - 1];

//   if (latestTrip) {
//     updateRouteDisplay(latestTrip);
//     updateSelectValues(latestTrip);
//   }

//   document.querySelector(".search-btn").addEventListener("click", saveTrip);
// });

// // Xử lý form đặt vé
// function showBookingForm() {
//     const overlay = document.querySelector('.booking-overlay');
//     if (overlay) {
//         overlay.style.display = 'flex';
        
//         // Khởi tạo flatpickr cho trường ngày đi
//         const today = new Date();
//         today.setHours(0, 0, 0, 0);

//         flatpickr("#ngay-di", {
//             locale: "vn",
//             dateFormat: "d-m-Y",
//             minDate: today,
//             disableMobile: "true",
//             onChange: function(selectedDates, dateStr) {
//                 const selectedDate = selectedDates[0];
//                 if (selectedDate < today) {
//                     Swal.fire({
//                         position: "top-end",
//                         icon: "error",
//                         title: "Lỗi!",
//                         text: "Không thể chọn ngày trong quá khứ!",
//                         showConfirmButton: false,
//                         timer: 500
//                     });
//                     document.getElementById('ngay-di').value = '';
//                 }
//             }
//         });
//     }
// }

// function closeBookingForm() {
//     const overlay = document.querySelector('.booking-overlay');
//     if (overlay) {
//         overlay.style.display = 'none';
//         // Đặt lại form khi đóng
//         const form = document.querySelector('.booking-form');
//         if (form) {
//             form.reset();
//         }
//     }
// }

// // Thêm sự kiện click cho nút "Chọn xe"
// document.addEventListener('DOMContentLoaded', function() {
//     // const selectButtons = document.querySelectorAll('.select-btn');
//     // selectButtons.forEach(button => {
//     //     button.addEventListener('click', function() {
//     //         showBookingForm();
//     //     });
//     // });

//     // Thêm sự kiện click cho nút đóng và nút hủy
//     const closeButton = document.querySelector('.booking-close-button');
//     const cancelButton = document.querySelector('.booking-cancel-button');
    
//     if (closeButton) {
//         closeButton.addEventListener('click', closeBookingForm);
//     }
    
//     if (cancelButton) {
//         cancelButton.addEventListener('click', closeBookingForm);
//     }

//     // Thêm sự kiện click vào overlay để đóng form
//     const overlay = document.querySelector('.booking-overlay');
//     if (overlay) {
//         overlay.addEventListener('click', function(e) {
//             if (e.target === overlay) {
//                 closeBookingForm();
//             }
//         });
//     }

//     // Xử lý submit form
//     const bookingForm = document.querySelector('.booking-form');
//     if (bookingForm) {
//         bookingForm.addEventListener('submit', function(e) {
//             e.preventDefault();
            
//             // Lấy thông tin từ form
//             const formData = {
//                 hoTen: document.getElementById('ho-ten').value,
//                 soDienThoai: document.getElementById('so-dien-thoai').value,
//                 email: document.getElementById('email').value,
//                 maChuyen: document.getElementById('ma-chuyen').value,
//                 soGhe: document.getElementById('so-ghe').value,
//                 ngayDi: document.getElementById('ngay-di').value
//             };

//             // Kiểm tra ngày đi
//             const today = new Date();
//             today.setHours(0, 0, 0, 0);
//             const selectedDate = new Date(formData.ngayDi.split('-').reverse().join('-'));
            
//             if (selectedDate < today) {
//                 Swal.fire({
//                     position: "top-end",
//                     icon: "error",
//                     title: "Lỗi!",
//                     text: "Không thể chọn ngày trong quá khứ!",
//                     showConfirmButton: false,
//                     timer: 500
//                 });
//                 return;
//             }

//             // Kiểm tra dữ liệu
//             if (!formData.hoTen || !formData.soDienThoai || !formData.email || 
//                 !formData.maChuyen || !formData.soGhe || !formData.ngayDi) {
//                 Swal.fire({
//                     position: "top-end",
//                     icon: "error",
//                     title: "Lỗi!",
//                     text: "Vui lòng điền đầy đủ thông tin!",
//                     showConfirmButton: false,
//                     timer: 500
//                 });
//                 return;
//             }

//             // Hiển thị thông báo thành công
//             Swal.fire({
//                 position: "top-end",
//                 icon: "success",
//                 title: "Thành công!",
//                 showConfirmButton: false,
//                 timer: 500
//             }).then(() => {
//                 closeBookingForm();
//                 // Đặt lại form
//                 bookingForm.reset();
//             });
//         });
//     }
// });

// Các hàm tiện ích
function toggleMenu() {
  let navMenu = document.getElementById('nav-menu');
  navMenu.classList.toggle('active');
}

// Chức năng slideshow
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

  window.addEventListener('resize', updateSlideandDot);
  updateSlideandDot();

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

// Kiểm tra tính hợp lệ
function validateForm() {
  let departure = document.getElementById('departure').value;
  let destination = document.getElementById('destination').value;
  let departureDate = document.getElementById('departure-date').value;

  let validations = [
      { condition: departure === "Chọn điểm đi" || departure === "Chọn điểm khởi hành", message: 'Vui lòng chọn điểm khởi hành.' },
      { condition: destination === "Chọn điểm đến", message: 'Vui lòng chọn điểm đến.' },
      { condition: departure === destination, message: 'Điểm khởi hành và điểm đến không được trùng nhau.' },
      { condition: !departureDate, message: 'Vui lòng chọn ngày khởi hành.' }
  ];

  for (let validation of validations) {
      if (validation.condition) {
          Swal.fire({
              position: "top-end",
              icon: "error",
              title: "Lỗi!",
              text: validation.message,
              showConfirmButton: false,
              timer: 500
          });
          return false;
      }
  }
  return true;
}