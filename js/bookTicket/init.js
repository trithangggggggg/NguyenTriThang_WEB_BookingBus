// Khởi tạo khi tải trang
document.addEventListener('DOMContentLoaded', () => {
    // Khởi tạo Flatpickr cho trường ngày khởi hành
    flatpickr('#departure-date', {
        dateFormat: 'd-m-Y',
        locale: 'vn',
        minDate: 'today'
    });

    // Thêm event listener cho nút tìm kiếm
    const searchButton = document.querySelector('.search-btn');
    if (searchButton) {
        searchButton.addEventListener('click', saveTrip);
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
                tripInfo: document.getElementById('tripInfo').textContent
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
            const tripId = e.target.closest('.trip-card').dataset.tripId;
            console.log('Trip ID:', tripId);
            selectTrip(tripId);
        }
    });

    // Khởi tạo dữ liệu mẫu khi trang load
    const searchInfo = JSON.parse(localStorage.getItem('lastSearch')) || {};
    
    // Điền thông tin vào form nếu có
    if (searchInfo.departure) {
        document.getElementById('departure').value = searchInfo.departure;
    }
    if (searchInfo.destination) {
        document.getElementById('destination').value = searchInfo.destination;
    }
    if (searchInfo.departureDate) {
        document.getElementById('departure-date').value = searchInfo.departureDate;
    }

    // Kiểm tra xem có đang ở trang bookTiket.html không
    const currentPageUrl = window.location.pathname;
    const isOnBookTicketPage = currentPageUrl.includes('bookTiket.html');

    // Chỉ tự động tìm kiếm khi KHÔNG ở trang bookTiket.html
    if (searchInfo.departure && searchInfo.destination && searchInfo.departureDate && !isOnBookTicketPage) {
        saveTrip();
    }
});