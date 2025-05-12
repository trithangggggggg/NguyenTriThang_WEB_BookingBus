import { saveTrip, displayTrips, selectTrip, showBookingForm, closeBookingForm } from './filterBookTicket.js';

// Khởi tạo khi tải trang
document.addEventListener('DOMContentLoaded', () => {
    // Thêm event listener cho nút tìm kiếm
    const searchButton = document.querySelector('.search-btn');
    if (searchButton) {
        searchButton.addEventListener('click', saveTrip);
    }

    // Khởi tạo Flatpickr
    flatpickr('#departure-date', {
        dateFormat: 'd-m-Y',
        locale: 'vn',
        minDate: 'today'
    });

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

    // Thêm event listener cho nút đóng form
    const closeButton = document.querySelector('.close-btn');
    if (closeButton) {
        closeButton.addEventListener('click', closeBookingForm);
    }

    // Thêm event listener cho nút hủy
    const cancelButton = document.querySelector('.cancel-btn');
    if (cancelButton) {
        cancelButton.addEventListener('click', closeBookingForm);
    }

    // Thêm event listener cho các nút chọn xe
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('select-btn')) {
            const tripId = e.target.closest('.trip-card').dataset.tripId;
            selectTrip(tripId);
        }
    });
}); 