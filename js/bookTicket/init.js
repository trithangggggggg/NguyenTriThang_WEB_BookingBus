// init.js

document.addEventListener('DOMContentLoaded', () => {

    // Thêm event listener cho nút tìm kiếm (để người dùng chủ động tìm kiếm)
    const searchButton = document.querySelector('.search-btn');
    if (searchButton) {
        searchButton.addEventListener('click', () => {
            // Gọi saveTrip từ filterBookTicket.js, nhưng thêm kiểm tra
            if (typeof saveTrip === 'function') {
                saveTrip();
            } else {
                console.error('saveTrip function is not defined');
            }
        });
    }

    // Thêm event listener cho form đặt vé
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(bookingForm);
            const bookingInfo = {
                fullName: formData.get('fullName'),
                phone: formData.get('phone'),
                email: formData.get('email'),
                idCard: formData.get('idCard'),
                seatNumber: formData.get('seatNumber'),
                paymentMethod: formData.get('paymentMethod'),
                tripInfo: document.getElementById('tripInfo')?.textContent || ''
            };

            Swal.fire({
                icon: 'success',
                title: 'Đặt vé thành công!',
                text: 'Thông tin đặt vé đã được ghi nhận.',
            }).then(() => {
                closeBookingForm();
            });

            console.log('Booking Info:', bookingInfo);
        });
    }

    // Thêm event listener cho nút đóng và hủy
    const closeButton = document.querySelector('.close-btn');
    if (closeButton) {
        closeButton.addEventListener('click', closeBookingForm);
    }

    const cancelButton = document.querySelector('.cancel-btn');
    if (cancelButton) {
        cancelButton.addEventListener('click', closeBookingForm);
    }

    // Thêm event listener cho các nút chọn xe
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('bookTicket-select-btn')) {
            console.log('BookTicket select button clicked!');
            const tripId = e.target.closest('.trip-card')?.dataset.tripId;
            console.log('Trip ID:', tripId);
            if (tripId && typeof selectTrip === 'function') {
                selectTrip(tripId);
            } else {
                console.error('selectTrip function is not defined or tripId is missing');
            }
        }
    });

    // Điền thông tin vào form nếu có lastSearch
    const searchInfo = JSON.parse(localStorage.getItem('lastSearch')) || {};
    const savedDate = localStorage.getItem('bookTicketDate');

    if (searchInfo.departure) {
        const departureSelect = document.getElementById('departure');
        if (departureSelect) {
            departureSelect.value = searchInfo.departure;
        }
    }
    if (searchInfo.destination) {
        const destinationSelect = document.getElementById('destination');
        if (destinationSelect) {
            destinationSelect.value = searchInfo.destination;
        }
    }
    if (savedDate) {
        const dateInput = document.getElementById('departure-date');
        if (dateInput) {
            dateInput.value = savedDate;
            // Cập nhật lại searchInfo với ngày mới
            searchInfo.date = savedDate;
            localStorage.setItem('lastSearch', JSON.stringify(searchInfo));
        }
    }

    // Không tự động gọi saveTrip() để tránh vòng lặp reload
    // Thay vào đó, có thể gọi filterTrips() để hiển thị danh sách chuyến xe nếu cần
    if (searchInfo.departure && searchInfo.destination && (searchInfo.date || savedDate) && typeof filterTrips === 'function') {
        filterTrips();
    }
});
document.addEventListener('DOMContentLoaded', function() {
    const dateInput = document.getElementById('departure-date');
    // Khi load lại trang, tự động điền lại giá trị ngày nếu có
    const savedDate = localStorage.getItem('bookTicketDate');
    if (dateInput && savedDate) {
        dateInput.value = savedDate;
    }
    // Khi người dùng thay đổi ngày, lưu vào localStorage
    if (dateInput) {
        dateInput.addEventListener('change', function() {
            localStorage.setItem('bookTicketDate', dateInput.value);
        });
    }
});