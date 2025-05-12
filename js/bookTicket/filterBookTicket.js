

// const initialTrips = JSON.parse(localStorage.getItem('trips')) || [];

// Hàm xử lý khi người dùng tìm kiếm chuyến xe
function saveTrip() {
    const departureSelect = document.getElementById('departure');
    const destinationSelect = document.getElementById('destination');
    const date = document.getElementById('departure-date').value.trim();

    const departure = departureSelect.value;
    const destination = destinationSelect.value;


    if (!departure || !destination || !date) {
        Swal.fire({
            icon: 'error',
            title: 'Lỗi!',
            text: 'Vui lòng điền đầy đủ thông tin tìm kiếm!'
        });
        return;
    }

    // Chuyển đổi ngày từ DD-MM-YYYY sang YYYY-MM-DD
    function convertDateToYMD(dateStr) {
        if (!dateStr) return '';
        const [d, m, y] = dateStr.split('-');
        return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`;
    }
    const searchDate = convertDateToYMD(date);

    // Lấy dữ liệu chuyến xe từ localStorage
    const tripsData = JSON.parse(localStorage.getItem('trips')) || [];

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Lọc chuyến xe theo điều kiện
    console.log('--- Bắt đầu lọc chuyến xe ---');
    console.log('Giá trị nhập:', { departure, destination, date });
    const filteredTrips = tripsData.filter(trip => {
        if (!trip.route || !trip.departureTime) return false;
        const [tripDeparture, tripDestination] = trip.route.split(' - ').map(s => s.trim().toLowerCase());
        const [y, m, d] = trip.departureTime.split(' ')[0].split('-');
        const tripDate = `${d}-${m}-${y}`;
        const tripDateObj = new Date(`${y}-${m}-${d}`);
        if (tripDateObj < today) return false; // Chuyến xe quá khứ

        const matchDeparture = tripDeparture === departure.trim().toLowerCase();
        const matchDestination = tripDestination === destination.trim().toLowerCase();
        const matchDate = tripDate === date;
        const matchSeats = trip.seats > 0;
        console.log({
            'route': trip.route,
            'tripDeparture': tripDeparture,
            'tripDestination': tripDestination,
            'tripDate': tripDate,
            'inputDeparture': departure.trim().toLowerCase(),
            'inputDestination': destination.trim().toLowerCase(),
            'inputDate': date,
            'matchDeparture': matchDeparture,
            'matchDestination': matchDestination,
            'matchDate': matchDate,
            'matchSeats': matchSeats
        });
        return (
            matchDeparture &&
            matchDestination &&
            matchDate &&
            matchSeats
        );
    });
    console.log('Kết quả filteredTrips:', filteredTrips);

    if (filteredTrips.length === 0) {
        Swal.fire({
            icon: 'info',
            title: 'Không tìm thấy chuyến xe',
            text: 'Không có chuyến xe nào phù hợp với tiêu chí tìm kiếm của bạn. Vui lòng thử lại với ngày khác hoặc tuyến đường khác.'
        });
        const tripsContainer = document.querySelector('.trips-container');
        if (tripsContainer) {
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
        return;
    }

    // Hiển thị kết quả
    displayTrips(filteredTrips);

    // Lưu thông tin tìm kiếm
    let userTrips = JSON.parse(localStorage.getItem('userTrips')) || [];
    userTrips.push({
        departure: departure,
        destination: destination,
        departureDate: date
    });
    localStorage.setItem('userTrips', JSON.stringify(userTrips));

    // Cập nhật hiển thị tuyến đường
    updateRouteDisplay({
        departure: departure,
        destination: destination
    });
}

// Hàm hiển thị tất cả chuyến xe
 function displayTrips(trips) {
    const tripsContainer = document.querySelector('.trips-container');
    if (!tripsContainer) {
        console.error('Không tìm thấy .trips-container');
        Swal.fire({
            icon: 'error',
            title: 'Lỗi!',
            text: 'Không thể hiển thị kết quả tìm kiếm. Vui lòng thử lại sau.'
        });
        return;
    }

    console.log('Hiển thị kết quả tìm kiếm:', trips);

    if (!trips || trips.length === 0) {
        tripsContainer.innerHTML = '<p>Không tìm thấy chuyến xe phù hợp.</p>';
        return;
    }

    // Xóa kết quả cũ
    tripsContainer.innerHTML = '';

    // Hiển thị kết quả mới
    trips.forEach(trip => {
        const tripCard = createTripCard(trip);
        tripsContainer.insertAdjacentHTML('beforeend', tripCard);
    });
}

// Hàm tạo HTML cho một chuyến xe
 function createTripCard(trip) {
    const [departure, destination] = trip.route.split(' - ').map(s => s.trim());
    const [date, time] = trip.departureTime.split(' ');
    // Giả sử thời gian đến là 1h30 sau thời gian đi
    const departureDateTime = new Date(`${date}T${time}`);
    departureDateTime.setMinutes(departureDateTime.getMinutes() + 90); // +1h30
    const arrivalTime = departureDateTime.toTimeString().slice(0, 5);

    // Chuyển đổi định dạng ngày từ YYYY-MM-DD sang DD-MM-YYYY cho hiển thị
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
                    <button class="select-btn" data-trip-id="${trip.tripId}">Chọn xe</button>
                </div>
            </div>
        </div>
    `;
}

// Hàm xử lý khi chọn chuyến xe
 function selectTrip(tripId) {
    const allTrips = JSON.parse(localStorage.getItem('trips')) || [];
    const trip = allTrips.find(t => t.tripId === tripId);
    if (trip) {
        showBookingForm(trip);
    }
}

// Hàm hiển thị form đặt vé
 function showBookingForm(trip) {
    const overlay = document.getElementById('bookingFormOverlay');
    overlay.style.display = 'flex';

    // Cập nhật thông tin chuyến xe
    document.getElementById('tripInfo').textContent = 
        `${trip.busCompany} - ${trip.departureTime} - ${trip.route}`;

    // Điền danh sách ghế
    const seatSelect = document.getElementById('seatNumber');
    seatSelect.innerHTML = '<option value="">Chọn số ghế</option>';
    
    // Giả sử trip.seats là số lượng ghế trống, tạo danh sách ghế
    for (let i = 1; i <= trip.seats; i++) {
        const option = document.createElement('option');
        option.value = `Ghế ${i}`;
        option.textContent = `Ghế ${i}`;
        seatSelect.appendChild(option);
    }
}

// Hàm đóng form đặt vé
 function closeBookingForm() {
    const overlay = document.getElementById('bookingFormOverlay');
    overlay.style.display = 'none';
}

// Hàm cập nhật hiển thị tuyến đường
function updateRouteDisplay({ departure, destination }) {
    const routeDisplay = document.querySelector('.softOfRoute span');
    if (routeDisplay) {
        routeDisplay.textContent = `Tuyến đường: ${departure} - ${destination}`;
    }
}

// Hàm hiển thị chi tiết chuyến xe
window.hienChiTiet = function(element) {
    const tripCard = element.closest('.trip-card');
    const tripId = tripCard.dataset.tripId;
    const allTrips = JSON.parse(localStorage.getItem('trips')) || [];
    const trip = allTrips.find(t => t.tripId === tripId);

    if (trip) {
        Swal.fire({
            icon: 'info',
            title: 'Thông tin chi tiết chuyến xe',
            html: `
                <p><b>Nhà xe:</b> ${trip.busCompany}</p>
                <p><b>Tuyến:</b> ${trip.route}</p>
                <p><b>Thời gian khởi hành:</b> ${trip.departureTime}</p>
                <p><b>Giá vé:</b> ${trip.price}</p>
                <p><b>Số ghế trống:</b> ${trip.seats}</p>
                <p><b>Biển số xe:</b> ${trip.busId}</p>
                <p><b>Loại xe:</b> ${trip.busType === 'vip' ? 'Limousine 9 chỗ' : 'Xe thường'}</p>
            `
        });
    }
};
