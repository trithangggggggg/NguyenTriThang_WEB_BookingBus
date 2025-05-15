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
                // Check for both date and departureDate properties
                elements[key].value = tripData.departureDate || tripData.date;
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

// Tạo card chuyến xe
function createTripCard(trip) {
    const [departure, destination] = trip.route.split(' - ').map(s => s.trim());
    const [date, time] = trip.departureTime.split(' ');
    const departureDateTime = new Date(`${date}T${time}`);
    departureDateTime.setMinutes(departureDateTime.getMinutes() + 90);
    const arrivalTime = departureDateTime.toTimeString().slice(0, 5);
    const [y, m, d] = date.split('-');
    const formattedDate = `${d}-${m}-${y}`;
    // Chuyển đổi departureTime thành định dạng HH:MM dd/mm/yyyy cho phí hủy
    const departureDateFormatted = `${time} ${d}/${m}/${y}`;    
    
    return `
        <div class="trip-card" data-trip-id="${trip.tripId}">
            <div class="contact">
                <div class="trip-image">
                    <img src="../bookTicket/img/1a11324c56a0d9281300e4854388b068.jpg" alt="Bus Image">
                </div>
                <div class="content-info">
                    <div class="trip-header">
                        <span class="bus-name"><b>${trip.busCompany}</b></span>
                        <span class="rating">★ 4.8</span> •
                        <span class="reviews">21 Đánh giá</span>
                    </div>
                    <p class="bus-type">${trip.busType === 'vip' ? 'Limousine 9 chỗ' : 'Xe thường'}</p>
                    <div class="time-go-to">
                        <div class="time-info">
                            <span class="time">${time}</span>
                            <span class="location">${departure}</span>
                        </div>
                        <div class="duration">
                            <span>1h30'</span>
                            <img src="../bookTicket/img/muiten.png" alt="Arrow" width="43px" height="16px">
                        </div>
                        <div class="time-info">
                            <span class="time">${arrivalTime}</span>
                            <span class="location">${destination}</span>
                        </div>
                    </div>
                    <div class="trip-details">
                        <span>*Thuộc chuyến ${time} ${formattedDate} ${trip.route}</span>
                        <a href="javascript:void(0)" class="details-link" onclick="hienChiTiet(this)">Thông tin chi tiết</a>
                    </div>
                </div>
                <div class="trip-action">
                    <p><span style="opacity: 0.7; font-size: 14px;">Từ </span><span class="price">${trip.price}</span></p>
                    <span class="seats">${trip.seats} Còn trống</span>
                    <button class="bookTicket-select-btn" data-trip-id="${trip.tripId}">Chọn xe</button>
                </div>
            </div>
            <div class="chi-tiet" style="display: none; margin-top: 10px;">
                <div class="tab">
                    <button onclick="showTab(this, 'hinhAnh')">Hình ảnh</button>
                    <button onclick="showTab(this, 'phiHuy')">Phí hủy</button>
                </div>
                <div class="tab-content hinhAnh">
                    <div class="slider">
                        <div class="track">
                            <img src="https://i.pinimg.com/736x/14/90/fb/1490fb38fc6b004b5b0250e1a88a0b98.jpg" alt="Bus Image" class="item">
                            <img src="https://i.pinimg.com/736x/40/42/f8/4042f84f9ec4516b240cbfb64c4c8626.jpg" alt="Bus Image" class="item">
                            <img src="https://i.pinimg.com/736x/e3/f6/1f/e3f61f3681e960c091c284ac94b5483b.jpg" alt="Bus Image" class="item">
                        </div>
                        <div class="dots">
                            <div class="dot"></div>
                            <div class="dot"></div>
                            <div class="dot"></div>
                        </div>
                        <div class="nav-btn left"><</div>
                        <div class="nav-btn right">></div>
                    </div>
                </div>
                <div class="tab-content phiHuy" style="display: none;">
                    <table border="1" style="width: 100%; text-align: center;">
                        <tr>
                            <th>Hủy từ</th>
                            <th>Đến trước</th>
                            <th>Phí hủy</th>
                        </tr>
                        <tr>
                            <td>Sau khi đặt</td>
                            <td>${departureDateFormatted}</td>
                            <td>0%</td>
                        </tr>
                        <tr>
                            <td>${departureDateFormatted}</td>
                            <td>Giờ khởi hành</td>
                            <td>100%</td>
                        </tr>
                    </table>
                </div>
            </div>
        </div>
    `;
}

// Xử lý tìm kiếm chuyến xe trên trang bookTiket.html
function saveTrip() {
    console.log('saveTrip called in bookTicker.js');
    const departureSelect = document.getElementById('departure');
    const destinationSelect = document.getElementById('destination');
    const date = document.getElementById('departure-date').value.trim();

    // Kiểm tra phần tử tồn tại
    if (!departureSelect || !destinationSelect || !document.getElementById('departure-date')) {
        console.error('Một hoặc nhiều phần tử form không tồn tại');
        Swal.fire({
            icon: 'error',
            title: 'Lỗi!',
            text: 'Không tìm thấy các trường nhập liệu. Vui lòng kiểm tra HTML.'
        });
        return;
    }

    // Lấy text của option được chọn
    const departure = departureSelect.options[departureSelect.selectedIndex]?.text;
    const destination = destinationSelect.options[destinationSelect.selectedIndex]?.text;

    console.log('Input data:', { departure, destination, date });

    // Kiểm tra thông tin đầu vào
    if (!validateForm()) {
        return;
    }

    // Tạo object chuyến đi mới
    const searchInfo = {
        departure: departure,
        destination: destination,
        departureDate: date
    };

    // Lưu vào localStorage
    localStorage.setItem('lastSearch', JSON.stringify(searchInfo));
    
    // Cập nhật userTrips
    saveSearchHistory(departure, destination, date);
    
    // Tìm kiếm và hiển thị kết quả
    searchAndDisplayTrips(searchInfo);
    
    return false; // Ngăn form submit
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
        
        // Tìm kiếm và hiển thị các chuyến xe phù hợp
        searchAndDisplayTrips(tripData);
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
                
                // Tìm kiếm và hiển thị các chuyến xe phù hợp nếu đủ thông tin
                if (departure && destination && departureDate && 
                    departure !== "Chọn điểm đi" && departure !== "Chọn điểm khởi hành" && 
                    destination !== "Chọn điểm đến") {
                    searchAndDisplayTrips(newTrip);
                }
            });
        }
    });
});

// Hàm tìm kiếm và hiển thị các chuyến xe phù hợp
function searchAndDisplayTrips(searchInfo) {
    console.log('Searching for trips with criteria:', searchInfo);
    
    // Lấy danh sách chuyến xe từ localStorage
    const allTrips = JSON.parse(localStorage.getItem('trips')) || [];
    console.log('All available trips:', allTrips);
    
    if (allTrips.length === 0) {
        console.log('No trips data found in localStorage');
        displayNoResults();
        return;
    }
    
    // Convert ngày tìm kiếm từ dd-mm-yyyy sang yyyy-mm-dd để so sánh
    const searchDate = convertDateFormat(searchInfo.departureDate);
    console.log('Search date (converted):', searchDate);
    
    // Lọc các chuyến xe phù hợp với tiêu chí tìm kiếm
    const filteredTrips = allTrips.filter(trip => {
        const tripRoute = trip.route.toLowerCase();
        const departure = searchInfo.departure.toLowerCase();
        const destination = searchInfo.destination.toLowerCase();
        const tripDate = trip.departureTime.split(' ')[0]; // Lấy phần ngày từ departureTime
        
        console.log(`Comparing trip ${trip.tripId}: 
            Route: ${tripRoute} vs ${departure} - ${destination}
            Date: ${tripDate} vs ${searchDate}`);
        
        return tripRoute.includes(departure) && 
               tripRoute.includes(destination) && 
               tripDate === searchDate;
    });
    
    console.log('Filtered trips:', filteredTrips);
    
    // Hiển thị kết quả
    if (filteredTrips.length > 0) {
        displayTrips(filteredTrips);
    } else {
        displayNoResults();
    }
}

// Hàm chuyển đổi định dạng ngày từ dd-mm-yyyy sang yyyy-mm-dd
function convertDateFormat(dateStr) {
    if (!dateStr) return '';
    const parts = dateStr.split('-');
    if (parts.length !== 3) return '';
    return `${parts[2]}-${parts[1].padStart(2, '0')}-${parts[0].padStart(2, '0')}`;
}

// Hiển thị danh sách chuyến xe
function displayTrips(trips) {
    const tripsContainer = document.querySelector('.trips-container');
    if (!tripsContainer) {
        console.error('trips-container element not found');
        return;
    }

    console.log('Displaying trips:', trips);
    tripsContainer.innerHTML = trips.map(trip => createTripCard(trip)).join('');
}

// Hiển thị thông báo không tìm thấy kết quả
function displayNoResults() {
    const tripsContainer = document.querySelector('.trips-container');
    if (!tripsContainer) {
        console.error('trips-container element not found');
        return;
    }

    console.log('No matching trips found');
    tripsContainer.innerHTML = `
        <div class="no-results">
            <i class="fa-solid fa-bus-simple"></i>
            <p>Không tìm thấy chuyến xe phù hợp</p>
            <p>Vui lòng thử lại với:</p>
            <ul>
                <li>Ngày khởi hành khác</li>
                <li>Tuyến đường khác</li>
                <li>Hoặc liên hệ hotline để được hỗ trợ</li>
            </ul>
        </div>
    `;
}