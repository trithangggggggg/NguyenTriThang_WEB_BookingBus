// filterBookTicket.js

// Chuyển đổi định dạng ngày từ dd-mm-yyyy sang yyyy-mm-dd
function convertDateToYMD(dateStr) {
    if (!dateStr) return '';
    const [d, m, y] = dateStr.split('-');
    return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`;
}

// Lưu lịch sử tìm kiếm
function saveSearchHistory(departure, destination, date) {
    console.log('saveSearchHistory called:', { departure, destination, date });
    let userTrips = JSON.parse(localStorage.getItem('userTrips')) || [];
    userTrips.push({ departure, destination, date });
    localStorage.setItem('userTrips', JSON.stringify(userTrips));
}

// Xử lý tìm kiếm chuyến xe
function saveTrip() {
    console.log('saveTrip called');
    const departureSelect = document.getElementById('departure');
    const destinationSelect = document.getElementById('destination');
    const dateInput = document.getElementById('departure-date');

    // Kiểm tra phần tử tồn tại
    if (!departureSelect || !destinationSelect || !dateInput) {
        console.error('Một hoặc nhiều phần tử form không tồn tại');
        Swal.fire({
            icon: 'error',
            title: 'Lỗi!',
            text: 'Không tìm thấy các trường nhập liệu. Vui lòng kiểm tra HTML.'
        });
        return;
    }

    const departure = departureSelect.options[departureSelect.selectedIndex]?.text.trim();
    const destination = destinationSelect.options[destinationSelect.selectedIndex]?.text.trim();
    const date = dateInput.value.trim();

    console.log('Input data:', { departure, destination, date });

    // Kiểm tra thông tin đầu vào
    if (!departure || departure === 'Chọn điểm khởi hành' || departure === 'Chọn điểm đi') {
        Swal.fire({
            icon: 'error',
            title: 'Lỗi!',
            text: 'Vui lòng chọn điểm khởi hành!'
        });
        return;
    }
    if (!destination || destination === 'Chọn điểm đến') {
        Swal.fire({
            icon: 'error',
            title: 'Lỗi!',
            text: 'Vui lòng chọn điểm đến!'
        });
        return;
    }
    if (departure === destination) {
        Swal.fire({
            icon: 'error',
            title: 'Lỗi!',
            text: 'Điểm khởi hành và điểm đến không được trùng nhau!'
        });
        return;
    }
    if (!date) {
        Swal.fire({
            icon: 'error',
            title: 'Lỗi!',
            text: 'Vui lòng chọn ngày khởi hành!'
        });
        return;
    }
    if (!date.match(/^\d{2}-\d{2}-\d{4}$/)) {
        Swal.fire({
            icon: 'error',
            title: 'Lỗi!',
            text: 'Định dạng ngày không hợp lệ! Vui lòng chọn ngày theo định dạng dd-mm-yyyy.'
        });
        return;
    }

    // Lưu thông tin tìm kiếm
    const searchInfo = {
        departure,
        destination,
        date
    };
    localStorage.setItem('lastSearch', JSON.stringify(searchInfo));

    // Lưu lịch sử tìm kiếm
    saveSearchHistory(departure, destination, date);

    // Reset sliders và bộ lọc
    initSlider('time', { min: 0, max: 1439 }, updateTimeLabel, filterTrips);
    initSlider('price', { min: 0, max: 2000000 }, updatePriceLabel, filterTrips);
    const checkboxes = document.querySelectorAll('.sidebar input[type="checkbox"]');
    checkboxes.forEach(checkbox => checkbox.checked = false);
    const searchInput = document.querySelector('.search-car');
    if (searchInput) searchInput.value = '';

    // Lọc chuyến xe
    filterTrips();

    // Chuyển hướng sang bookTiket.html
    try {
        console.log('Attempting to redirect to ../bookTicket/bookTiket.html');
        window.location.href = '../bookTicket/bookTiket.html';
    } catch (error) {
        console.error('Redirect failed:', error);
        Swal.fire({
            icon: 'error',
            title: 'Lỗi!',
            text: 'Không thể chuyển hướng. Vui lòng thử lại.'
        });
    }
}

// Initialize sliders and sidebar features when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    function initializeSliders() {
        const timeContainer = document.querySelector('.slider-container:not(.price-slider)');
        const priceContainer = document.querySelector('.slider-container.price-slider');

        if (!timeContainer || !priceContainer) {
            console.log('Waiting for slider containers to load...');
            setTimeout(initializeSliders, 100); // Retry after 100ms
            return;
        }

        // Initialize time slider (00:00 to 23:59, in minutes)
        initSlider('time', { min: 0, max: 1439 }, updateTimeLabel, filterTrips);
        // Initialize price slider (0 to 2,000,000 VND)
        initSlider('price', { min: 0, max: 2000000 }, updatePriceLabel, filterTrips);

        // Initialize other sidebar features (e.g., reset button, checkboxes)
        initSidebarFeatures();

        // Attach search button event
        const searchButton = document.querySelector(".search-btn");
        if (searchButton) {
            // Xóa sự kiện cũ để tránh trùng lặp
            searchButton.removeEventListener('click', saveTrip);
            searchButton.addEventListener('click', saveTrip);
            console.log('search-btn event attached');
        } else {
            console.error('search-btn not found');
        }
    }

    initializeSliders();

    // Add delegated event listener for "Chọn xe" buttons
    document.addEventListener('click', function (e) {
        if (e.target.classList.contains('bookTicket-select-btn')) {
            const tripId = e.target.dataset.tripId;
            console.log(`Select button clicked for tripId: ${tripId}`);
            if (typeof selectTrip === 'function') {
                selectTrip(tripId);
            } else {
                console.error('selectTrip function is not defined');
            }
        }
    });
});

// Initialize a slider (for time or price)
function initSlider(type, range, updateLabel, onChange) {
    const selector = type === 'time' ? '.slider-container:not(.price-slider)' : '.slider-container.price-slider';
    const container = document.querySelector(selector);
    if (!container) {
        console.error(`Slider container for ${type} not found. Selector used: ${selector}`);
        console.log('Available slider containers:', Array.from(document.querySelectorAll('.slider-container')).map(el => el.className));
        return;
    }

    const leftThumb = container.querySelector('.slider-thumb.left');
    const rightThumb = container.querySelector('.slider-thumb.right');
    const rangeElement = container.querySelector('.slider-range');
    const leftLabel = container.querySelector('.label.left-label');
    const rightLabel = container.querySelector('.label.right-label');

    if (!leftThumb || !rightThumb || !rangeElement || !leftLabel || !rightLabel) {
        console.error(`Slider elements missing for ${type} slider in container:`, container);
        return;
    }

    console.log(`Found thumbs for ${type} slider: leftThumb=${leftThumb.className}, rightThumb=${rightThumb.className}`);

    let currentLeft = range.min;
    let currentRight = range.max;

    // Convert pixel position to value
    function getValueFromPosition(pos, containerWidth) {
        const ratio = Math.max(0, Math.min(pos / containerWidth, 1));
        return Math.round(range.min + ratio * (range.max - range.min));
    }

    // Convert value to pixel position
    function getPositionFromValue(value, containerWidth) {
        const ratio = (value - range.min) / (range.max - range.min);
        return ratio * containerWidth;
    }

    // Update slider range visuals
    function updateRange() {
        const containerWidth = container.offsetWidth - 16; // Subtract thumb width
        const leftPos = getPositionFromValue(currentLeft, containerWidth);
        const rightPos = getPositionFromValue(currentRight, containerWidth);

        rangeElement.style.left = `${leftPos + 8}px`; // Offset by half thumb width
        rangeElement.style.width = `${rightPos - leftPos}px`;

        // Update thumb positions
        leftThumb.style.left = `${leftPos}px`;
        rightThumb.style.left = `${rightPos}px`;
        leftThumb.style.transform = 'translateY(-50%)';
        rightThumb.style.transform = 'translateY(-50%)';

        updateLabel(currentLeft, currentRight, leftLabel, rightLabel);
        onChange();
    }

    // Handle thumb drag
    function startDrag(e, thumb, isLeft) {
        e.preventDefault();
        console.log(`Dragging ${isLeft ? 'left' : 'right'} thumb for ${type} slider`);

        const containerRect = container.getBoundingClientRect();
        const containerWidth = containerRect.width - 16;

        function onMove(e) {
            const clientX = e.type === 'touchmove' ? e.touches[0].clientX : e.clientX;
            const newPos = clientX - containerRect.left;

            const newValue = getValueFromPosition(newPos, containerWidth);

            if (isLeft) {
                currentLeft = Math.min(newValue, currentRight - 1);
            } else {
                currentRight = Math.max(newValue, currentLeft + 1);
            }

            updateRange();
        }

        function onUp() {
            console.log(`Stopped dragging ${isLeft ? 'left' : 'right'} thumb for ${type} slider`);
            document.removeEventListener('mousemove', onMove);
            document.removeEventListener('mouseup', onUp);
            document.removeEventListener('touchmove', onMove);
            document.removeEventListener('touchend', onUp);
        }

        document.addEventListener('mousemove', onMove);
        document.addEventListener('mouseup', onUp);
        document.addEventListener('touchmove', onMove, { passive: false });
        document.addEventListener('touchend', onUp);
    }

    // Attach event listeners
    function bindEvents() {
        leftThumb.addEventListener('mousedown', (e) => startDrag(e, leftThumb, true));
        rightThumb.addEventListener('mousedown', (e) => startDrag(e, rightThumb, false));
        leftThumb.addEventListener('touchstart', (e) => startDrag(e, leftThumb, true), { passive: false });
        rightThumb.addEventListener('touchstart', (e) => startDrag(e, rightThumb, false), { passive: false });
        console.log(`Event listeners bound for ${type} slider: leftThumb mousedown/touchstart, rightThumb mousedown/touchstart`);
    }

    bindEvents();

    // Fallback: Re-attach events after a delay for price slider
    if (type === 'price') {
        setTimeout(bindEvents, 500); // Retry after 500ms
    }

    // Handle window resize
    window.addEventListener('resize', updateRange);

    // Initial update
    updateRange();
}

// Update time labels (convert minutes to HH:MM)
function updateTimeLabel(min, max, leftLabel, rightLabel) {
    const formatTime = (minutes) => {
        const hours = Math.floor(minutes / 60).toString().padStart(2, '0');
        const mins = (minutes % 60).toString().padStart(2, '0');
        return `${hours}:${mins}`;
    };
    leftLabel.textContent = formatTime(min);
    rightLabel.textContent = formatTime(max);
}

// Update price labels (format with VND)
function updatePriceLabel(min, max, leftLabel, rightLabel) {
    const formatPrice = (value) => {
        const formatted = value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
        return `${formatted}₫`;
    };
    leftLabel.textContent = formatPrice(min);
    rightLabel.textContent = formatPrice(max);
}

// Filter trips based on time, price, and search criteria
function filterTrips() {
    const timeContainer = document.querySelector('.slider-container:not(.price-slider)');
    const priceContainer = document.querySelector('.slider-container.price-slider');
    if (!timeContainer || !priceContainer) {
        console.error('Không tìm thấy container thanh trượt');
        return;
    }

    const timeLeftLabel = timeContainer.querySelector('.label.left-label').textContent;
    const timeRightLabel = timeContainer.querySelector('.label.right-label').textContent;
    const priceLeftLabel = priceContainer.querySelector('.label.left-label').textContent;
    const priceRightLabel = priceContainer.querySelector('.label.right-label').textContent;

    const timeToMinutes = (timeStr) => {
        const [hours, minutes] = timeStr.split(':').map(Number);
        return hours * 60 + minutes;
    };

    const minTime = timeToMinutes(timeLeftLabel);
    const maxTime = timeToMinutes(timeRightLabel);
    const minPrice = parseInt(priceLeftLabel.replace(/[^0-9]/g, ''));
    const maxPrice = parseInt(priceRightLabel.replace(/[^0-9]/g, ''));

    const tripsData = JSON.parse(localStorage.getItem('trips')) || [];
    const searchInfo = JSON.parse(localStorage.getItem('lastSearch')) || {};
    const searchDate = searchInfo.date ? convertDateToYMD(searchInfo.date) : '';
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    console.log('searchInfo:', searchInfo);
    console.log('searchDate:', searchDate);

    const filteredTrips = tripsData.filter(trip => {
        if (!trip.route || !trip.departureTime || !trip.price) return false;

        // Kiểm tra định dạng departureTime
        if (!/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/.test(trip.departureTime)) {
            console.warn('Định dạng departureTime không hợp lệ cho chuyến:', trip);
            return false;
        }

        const [tripDeparture, tripDestination] = trip.route.split(' - ').map(s => s.trim().toLowerCase());
        const [datePart, time] = trip.departureTime.split(' ');
        const tripDateObj = new Date(datePart);
        if (isNaN(tripDateObj)) {
            console.warn('Ngày không hợp lệ cho chuyến:', trip);
            return false;
        }

        const tripTime = timeToMinutes(time);
        const tripPrice = parseInt(trip.price.replace(/[^0-9]/g, ''));

        const matchesSearch = (!searchInfo.departure || tripDeparture === searchInfo.departure.toLowerCase()) &&
            (!searchInfo.destination || tripDestination === searchInfo.destination.toLowerCase()) &&
            (searchDate ? datePart === searchDate : datePart === today.toISOString().split('T')[0]) &&
            tripDateObj >= today &&
            trip.seats > 0;

        return matchesSearch &&
            tripTime >= minTime &&
            tripTime <= maxTime &&
            tripPrice >= minPrice &&
            tripPrice <= maxPrice;
    });

    const tripsContainer = document.querySelector('.trips-container');
    if (!tripsContainer) {
        console.error('Không tìm thấy container chuyến xe');
        return;
    }

    if (filteredTrips.length === 0) {
        displayNoResults();
    } else {
        displayTrips(filteredTrips);
    }
}

// Initialize other sidebar features (e.g., reset button, checkboxes)
function initSidebarFeatures() {
    // Reset button
    const resetButton = document.querySelector('.delete-selected');
    if (resetButton) {
        resetButton.addEventListener('click', () => {
            initSlider('time', { min: 0, max: 1439 }, updateTimeLabel, filterTrips);
            initSlider('price', { min: 0, max: 2000000 }, updatePriceLabel, filterTrips);
            // Clear checkboxes
            const checkboxes = document.querySelectorAll('.sidebar input[type="checkbox"]');
            checkboxes.forEach(checkbox => checkbox.checked = false);
            // Clear search input
            const searchInput = document.querySelector('.search-car');
            if (searchInput) searchInput.value = '';
            filterTrips();
        });
    }

    // Checkbox filtering (e.g., "Xe VIP Limousine", "Chuyến giảm giá")
    const checkboxes = document.querySelectorAll('.sidebar input[type="checkbox"]');
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', filterTrips);
    });

    // Bus company search
    const searchInput = document.querySelector('.search-car');
    if (searchInput) {
        searchInput.addEventListener('input', filterTrips);
    }
}

// Hiển thị danh sách chuyến xe
function displayTrips(trips) {
    const tripsContainer = document.querySelector('.trips-container');
    if (!tripsContainer) {
        console.error('Không tìm thấy container chuyến xe');
        return;
    }

    tripsContainer.innerHTML = trips.map(trip => createTripCard(trip)).join('');
}

// Hiển thị thông báo không tìm thấy kết quả
// function displayNoResults() {
//     const tripsContainer = document.querySelector('.trips-container');
//     if (!tripsContainer) return;

//     tripsContainer.innerHTML = `
//         <div class="no-results">
//             <i class="fa-solid fa-bus-simple"></i>
//             <p>Không tìm thấy chuyến xe phù hợp</p>
//             <p>Vui lòng thử lại với:</p>
//             <ul>
//                 <li>Ngày khởi hành khác</li>
//                 <li>Tuyến đường khác</li>
//                 <li>Hoặc liên hệ hotline để được hỗ trợ</li>
//             </ul>
//         </div>
//     `;
// }
function displayNoResults() {
    const tripsContainer = document.querySelector('.trips-container');
    if (!tripsContainer) return;

    tripsContainer.innerHTML = `
        <div class="no-results">
            <div class="no-results__icon">
                <i class="fa-solid fa-bus-simple"></i>
            </div>
            <h3 class="no-results__title">Không tìm thấy chuyến xe phù hợp</h3>
            <p class="no-results__message">Hãy thử lại với các tùy chọn khác hoặc liên hệ để được hỗ trợ.</p>
            <ul class="no-results__suggestions">
                <li><i class="fa-solid fa-calendar-alt"></i> Thay đổi ngày khởi hành</li>
                <li><i class="fa-solid fa-map-marker-alt"></i> Chọn tuyến đường khác</li>
                <li><i class="fa-solid fa-phone"></i> Liên hệ hotline: <a href="../contruction/contruction.html">1900 1234</a></li>
            </ul>
            <button class="no-results__retry-btn">Thử lại</button>
        </div>
    `;

    // Thêm sự kiện cho nút "Thử lại"
    const retryButton = document.querySelector('.no-results__retry-btn');
    if (retryButton) {
        retryButton.addEventListener('click', () => {
            // Reset form tìm kiếm
            const departureSelect = document.getElementById('departure');
            const destinationSelect = document.getElementById('destination');
            const dateInput = document.getElementById('departure-date');
            if (departureSelect) departureSelect.value = '';
            if (destinationSelect) destinationSelect.value = '';
            if (dateInput) dateInput.value = '';
            // Xóa lastSearch
            localStorage.removeItem('lastSearch');
            // Gọi lại filterTrips để làm mới danh sách
            if (typeof filterTrips === 'function') {
                filterTrips();
            }
        });
    }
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
                    hoặc giảm giá; đồng thời không vượt quá số tiền quý khách đã <br>
                    thanh toán.</p>
                </div>
            </div>
        </div>
    `;
}
console.log("dang bi bug");
console.log("dang bi bug");
console.log("dang bi bug");
