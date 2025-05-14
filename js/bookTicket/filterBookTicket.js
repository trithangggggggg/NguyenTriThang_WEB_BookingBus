// Chuyển đổi định dạng ngày từ dd-mm-yyyy sang yyyy-mm-dd
function convertDateToYMD(dateStr) {
    if (!dateStr) return '';
    const [d, m, y] = dateStr.split('-');
    return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`;
}

// Xử lý tìm kiếm chuyến xe
function saveTrip() {
    const departure = document.getElementById('departure').value;
    const destination = document.getElementById('destination').value;
    const date = document.getElementById('departure-date').value.trim();

    // Kiểm tra thông tin đầu vào
    if (!departure || !destination || !date) {
        Swal.fire({
            icon: 'error',
            title: 'Lỗi!',
            text: 'Vui lòng điền đầy đủ thông tin tìm kiếm!'
        });
        return;
    }

    // Lưu thông tin tìm kiếm vào localStorage
    const searchInfo = {
        departure: departure,
        destination: destination,
        date: date
    };
    localStorage.setItem('lastSearch', JSON.stringify(searchInfo));

    // Lọc chuyến xe phù hợp
    const searchDate = convertDateToYMD(date);
    const tripsData = JSON.parse(localStorage.getItem('trips')) || [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const filteredTrips = tripsData.filter(trip => {
        if (!trip.route || !trip.departureTime) return false;

        const [tripDeparture, tripDestination] = trip.route.split(' - ').map(s => s.trim().toLowerCase());
        const [datePart] = trip.departureTime.split(' ');
        const tripDateObj = new Date(datePart);

        return tripDateObj >= today && 
               tripDeparture === departure.trim().toLowerCase() &&
               tripDestination === destination.trim().toLowerCase() &&
               datePart === searchDate &&
               trip.seats > 0;
    });

    // Hiển thị kết quả
    if (filteredTrips.length === 0) {
        displayNoResults();
        return;
    }

    displayTrips(filteredTrips);
    saveSearchHistory(departure, destination, date);
}

// Hiển thị danh sách chuyến xe
function displayTrips(trips) {
    const tripsContainer = document.querySelector('.trips-container');
    if (!tripsContainer) return;

    tripsContainer.innerHTML = trips.map(trip => createTripCard(trip)).join('');
}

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
            <div class="chi-tiet" style="display: none;">
                <div class="tab">
                    <button onclick="showTab(this, 'hinhAnh')" class="active">Hình ảnh</button>
                    <button onclick="showTab(this, 'phiHuy')">Phí hủy</button>
                </div>
                <div class="tab-content hinhAnh" style="display: block;">
                    <div class="slider">
                        <div class="track">
                            <img src="https://i.pinimg.com/736x/14/90/fb/1490fb38fc6b004b5b0250e1a88a0b98.jpg" alt="Bus Image" class="item">
                            <img src="https://i.pinimg.com/736x/40/42/f8/4042f84f9ec4516b240cbfb64c4c8626.jpg" alt="Bus Image" class="item">
                            <img src="https://i.pinimg.com/736x/e3/f6/1f/e3f61f3681e960c091c284ac94b5483b.jpg" alt="Bus Image" class="item">
                        </div>
                        <div class="dots">
                            <div class="dot selected"></div>
                            <div class="dot"></div>
                            <div class="dot"></div>
                        </div>
                        <button class="nav-btn left"><</button>
                        <button class="nav-btn right">></button>
                    </div>
                </div>
                <div class="tab-content phiHuy" style="display: none;">
                    <table>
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
                    <br>
                    <hr>
                    <br>
                    <b>Chú ý:</b>
                     <p>Phí hủy sẽ được tính trên giá gốc, không giảm trừ khuyến mãi <br>
                     hoặc giảm giá; đồng thời không vướt quá số tiền quý khách đã <br>
                     thanh toán.</p>
                </div>
            </div>
        </div>
    `;
}


// Hiển thị thông báo không tìm thấy kết quả
function displayNoResults() {
    const tripsContainer = document.querySelector('.trips-container');
    if (!tripsContainer) return;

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

// Lưu lịch sử tìm kiếm
function saveSearchHistory(departure, destination, date) {
    let userTrips = JSON.parse(localStorage.getItem('userTrips')) || [];
    userTrips.push({ departure, destination, departureDate: date });
    localStorage.setItem('userTrips', JSON.stringify(userTrips));
    updateRouteDisplay({ departure, destination });
}

// Cập nhật hiển thị tuyến đường
function updateRouteDisplay({ departure, destination }) {
    const routeDisplay = document.querySelector('.softOfRoute span');
    if (routeDisplay) {
        routeDisplay.textContent = `Tuyến đường: ${departure} - ${destination}`;
    }
}

// Xử lý khi người dùng chọn xe
function selectTrip(tripId) {
    const allTrips = JSON.parse(localStorage.getItem('trips')) || [];
    const trip = allTrips.find(t => t.tripId === tripId);
    
    if (trip) {
        showBookingForm(trip);
    } else {
        Swal.fire({
            icon: 'error',
            title: 'Lỗi!',
            text: 'Không tìm thấy thông tin chuyến xe.'
        });
    }
}

// Hiển thị form đặt vé
function showBookingForm(trip) {
    const overlay = document.getElementById('bookingFormOverlay');
    if (!overlay) {
        Swal.fire({
            icon: 'error',
            title: 'Lỗi!',
            text: 'Không tìm thấy form đặt vé.'
        });
        return;
    }

    overlay.style.display = 'flex';
    const tripInfo = document.getElementById('tripInfo');
    if (tripInfo) {
        tripInfo.textContent = `${trip.busCompany} - ${trip.departureTime} - ${trip.route}`;
    }

    const seatSelect = document.getElementById('seatNumber');
    if (seatSelect) {
        seatSelect.innerHTML = '<option value="">Chọn số ghế</option>';
        for (let i = 1; i <= trip.seats; i++) {
            seatSelect.innerHTML += `<option value="Ghế ${i}">Ghế ${i}</option>`;
        }
    }
}

// Đóng form đặt vé
function closeBookingForm() {
    const overlay = document.getElementById('bookingFormOverlay');
    if (overlay) {
        overlay.style.display = 'none';
    }
}

// Thêm sự kiện click cho nút chọn xe
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('bookTicket-select-btn')) {
        const tripId = e.target.dataset.tripId;
        selectTrip(tripId);
    }
});


