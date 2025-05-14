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
    }
    // Hiển thị tuyến đường ở phần dưới form (giữ lại các nút sắp xếp nếu có)
    let softDiv = document.querySelector('.softOfRoute');
    if (softDiv) {
        let sortButtons = softDiv.querySelector('.timeAndPrice'); // Lấy các nút sắp xếp nếu có
        let sortHTML = sortButtons ? sortButtons.outerHTML : '';
        softDiv.innerHTML = `<span>Tuyến đường: ${tripData.departure || ''} - ${tripData.destination || ''}</span>${sortHTML}`;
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

// Tạo card chuyến xe
function createTripCard(trip) {
    const [departure, destination] = trip.route.split(' - ').map(s => s.trim());
    const [date, time] = trip.departureTime.split(' ');
    const departureDateTime = new Date(`${date}T${time}`);
    departureDateTime.setMinutes(departureDateTime.getMinutes() + 90);
    const arrivalTime = departureDateTime.toTimeString().slice(0, 5);
    const [y, m, d] = date.split('-');
    const formattedDate = `${d}-${m}-${y}`;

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
                            <td>06:45 25/11/2024</td>
                            <td>0%</td>
                        </tr>
                        <tr>
                            <td>06:45 25/11/2024</td>
                            <td>Giờ khởi hành</td>
                            <td>100%</td>
                        </tr>
                    </table>
                </div>
            </div>
        </div>
    `;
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
    ['departure', 'destination', 'departure-date'].forEach(function(id) {
        let el = document.getElementById(id);
        if (el) {
            el.addEventListener('change', function() {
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

                // Cập nhật userTrips (nếu muốn lưu lịch sử)
                let userTrips = JSON.parse(localStorage.getItem('userTrips')) || [];
                userTrips.push(newTrip);
                localStorage.setItem('userTrips', JSON.stringify(userTrips));

                // Render lại info và softOfRoute
                renderRouteInfo(newTrip);
            });
        }
    });
});