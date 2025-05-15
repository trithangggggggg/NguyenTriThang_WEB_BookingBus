// bookTicker.js

// Các hàm tiện ích
function toggleMenu() {
    let navMenu = document.getElementById('nav-menu');
    navMenu.classList.toggle('active');
}

// Hiển thị chi tiết chuyến xe
function hienChiTiet(element) {
    const chiTiet = element.closest('.trip-card').querySelector('.chi-tiet');

    if (chiTiet.style.display === 'none' || chiTiet.style.display === '') {
        chiTiet.style.display = 'block';
        element.textContent = 'Ẩn thông tin chi tiết';

        // Khởi tạo slideshow khi hiển thị chi tiết
        const slider = chiTiet.querySelector('.slider');
        if (slider) {
            initSlideshow(slider);
        }
    } else {
        chiTiet.style.display = 'none';
        element.textContent = 'Thông tin chi tiết';
    }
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

// Chuyển đổi tab
function showTab(btn, tabName) {
    let container = btn.closest(".chi-tiet");
    let tabs = container.querySelectorAll(".tab-content");
    tabs.forEach(function (tab) {
        tab.style.display = "none";
    });
    container.querySelector("." + tabName).style.display = "block";
}

// Hàm hiển thị thông tin tuyến đường ở cả phần trên (info) và dưới (softOfRoute)
function renderRouteInfo(tripData) {
    console.log('renderRouteInfo called with:', tripData);
    // Hiển thị tuyến đường ở phần trên form
    let infoDiv = document.querySelector('.info');
    if (infoDiv) {
        infoDiv.innerHTML = `
            <span class="goTo">
                <span>${tripData.departure || ''}</span>
                <span class="to">Đến</span>
                <span>${tripData.destination || ''}</span>
            </span>
        `;
    } else {
        console.error('.info element not found');
    }
    // Hiển thị tuyến đường ở phần dưới form (giữ lại các nút sắp xếp nếu có)
    let softDiv = document.querySelector('.softOfRoute');
    if (softDiv) {
        let sortButtons = softDiv.querySelector('.timeAndPrice'); // Lấy các nút sắp xếp nếu có
        let sortHTML = sortButtons ? sortButtons.outerHTML : '';
        softDiv.innerHTML = `<span>Tuyến đường: ${tripData.departure || ''} - ${tripData.destination || ''}</span>${sortHTML}`;
    } else {
        console.error('.softOfRoute element not found');
    }
}

function updateSelectValues(tripData) {
    console.log('updateSelectValues called with:', tripData);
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

// Kiểm tra tính hợp lệ của form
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

// Xử lý khi người dùng chọn xe
function selectTrip(tripId) {
    console.log(`selectTrip called with tripId: ${tripId}`);
    const allTrips = JSON.parse(localStorage.getItem('trips')) || [];
    const trip = allTrips.find(t => t.tripId === tripId);

    if (trip) {
        console.log('Trip found:', trip);
        showBookingForm(trip);
    } else {
        console.error(`Trip not found for tripId: ${tripId}`);
        Swal.fire({
            icon: 'error',
            title: 'Lỗi!',
            text: 'Không tìm thấy thông tin chuyến xe.'
        });
    }
}

// Hiển thị form đặt vé
function showBookingForm(trip) {
    console.log('showBookingForm called with trip:', trip);
    const overlay = document.getElementById('bookingFormOverlay');
    if (!overlay) {
        console.error('bookingFormOverlay not found');
        Swal.fire({
            icon: 'error',
            title: 'Lỗi!',
            text: 'Không tìm thấy form đặt vé.'
        });
        return;
    }

    console.log('Setting overlay display to flex');
    overlay.style.display = 'flex';
    const tripInfo = document.getElementById('tripInfo');
    if (tripInfo) {
        console.log('Populating tripInfo');
        tripInfo.textContent = `${trip.busCompany} - ${trip.departureTime} - ${trip.route}`;
    } else {
        console.error('tripInfo element not found');
    }

    const seatSelect = document.getElementById('seatNumber');
    if (seatSelect) {
        console.log(`Populating seatSelect with ${trip.seats} seats`);
        seatSelect.innerHTML = '<option value="">Chọn số ghế</option>';
        for (let i = 1; i <= trip.seats; i++) {
            seatSelect.innerHTML += `<option value="Ghế ${i}">Ghế ${i}</option>`;
        }
    } else {
        console.error('seatNumber element not found');
    }
}

// Đóng form đặt vé
function closeBookingForm() {
    console.log('closeBookingForm called');
    const overlay = document.getElementById('bookingFormOverlay');
    if (overlay) {
        console.log('Setting overlay display to none');
        overlay.style.display = 'none';
    } else {
        console.error('bookingFormOverlay not found');
    }
}

// Lưu lịch sử tìm kiếm
function saveSearchHistory(departure, destination, date) {
    console.log('saveSearchHistory called:', { departure, destination, date });
    let userTrips = JSON.parse(localStorage.getItem('userTrips')) || [];
    userTrips.push({ departure, destination, departureDate: date });
    localStorage.setItem('userTrips', JSON.stringify(userTrips));
    renderRouteInfo({ departure, destination });
}

// Khởi tạo khi trang load xong
document.addEventListener("DOMContentLoaded", function () {
    console.log('== DOMContentLoaded fired ==');
    try {
        flatpickr("#departure-date", {
            locale: "vn",
            dateFormat: "d-m-Y",
            minDate: "today"
        });
        console.log('flatpickr initialized');
    } catch (e) {
        console.error('flatpickr error:', e);
    }

    let lastSearch = JSON.parse(localStorage.getItem("lastSearch"));
    let userTrips = JSON.parse(localStorage.getItem("userTrips")) || [];
    let latestTrip = userTrips[userTrips.length - 1];
    let tripData = lastSearch || latestTrip;

    if (tripData && tripData.departure && tripData.destination) {
        renderRouteInfo(tripData);
        updateSelectValues(tripData);
    }

    try {
        document.querySelector(".search-btn").addEventListener("click", saveTrip);
        console.log('search-btn event attached');
    } catch (e) {
        console.error('search-btn event error:', e);
    }

    // Lắng nghe thay đổi trên các trường form để cập nhật tuyến đường ngay lập tức
    ['departure', 'destination', 'departure-date'].forEach(function (id) {
        let el = document.getElementById(id);
        if (el) {
            el.addEventListener('change', function () {
                // Lấy giá trị mới
                let departure = document.getElementById('departure').options[document.getElementById('departure').selectedIndex].text.trim();
                let destination = document.getElementById('destination').options[document.getElementById('destination').selectedIndex].text.trim();
                let departureDate = document.getElementById('departure-date').value.trim();

                // Tạo object chuyến đi mới
                let newTrip = {
                    departure: departure,
                    destination: destination,
                    departureDate: departureDate
                };

                // Lưu vào lastSearch
                localStorage.setItem('lastSearch', JSON.stringify(newTrip));

                // Cập nhật userTrips
                saveSearchHistory(departure, destination, departureDate);
            });
        }
    });
});