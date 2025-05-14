const phoneRegex = /^(0[3|5|7|8|9])+([0-9]{8})$/;
const nameRegex = /^[a-zA-ZÀ-ỹ\s]+$/;

// Khởi tạo từ localStorage
let bookedSeats = JSON.parse(localStorage.getItem('bookedSeats')) || {};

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

    // Tạo danh sách ghế
    const seatSelection = document.querySelector('.seat-selection');
    const tripId = `${trip.busCompany} - ${trip.departureTime} - ${trip.route}`; // Sử dụng tripInfo làm tripId
    if (seatSelection) {
        seatSelection.innerHTML = '';
        for (let i = 1; i <= trip.seats; i++) {
            const seat = `Ghế ${i}`;
            // Kiểm tra ghế đã đặt với tripId
            const isBooked = bookedSeats[tripId]?.includes(seat) || false;
            const seatHtml = `
                <input type="checkbox" id="${seat}" name="seatNumber" value="${seat}" ${isBooked ? 'disabled' : ''}>
                <label for="${seat}">${seat}</label>
            `;
            seatSelection.insertAdjacentHTML('beforeend', seatHtml);
        }
    }

    // Thêm field-message nếu chưa có
    document.querySelectorAll('.form-field').forEach(field => {
        if (!field.querySelector('.field-message')) {
            const message = document.createElement('div');
            message.className = 'field-message';
            field.appendChild(message);
        }
    });
}

function closeBookingForm() {
    const overlay = document.getElementById('bookingFormOverlay');
    if (overlay) {
        overlay.style.display = 'none';
        const form = document.getElementById('bookingForm');
        form.reset();
        document.querySelectorAll('.field-message').forEach(el => {
            el.className = 'field-message';
            el.textContent = '';
        });
    }
}

function validateForm() {
    const form = document.getElementById('bookingForm');
    const fullName = form.fullName.value.trim();
    const phone = form.phone.value.trim();
    const paymentMethod = form.paymentMethod.value;
    const selectedSeats = Array.from(form.querySelectorAll('input[name="seatNumber"]:checked')).map(input => input.value);
    const submitBtn = form.querySelector('.confirm-btn');

    let isValid = true;

    const nameMessage = form.querySelector('input[name="fullName"]').parentElement.querySelector('.field-message');
    if (fullName) {
        if (!nameRegex.test(fullName)) {
            nameMessage.className = 'field-message error';
            nameMessage.textContent = 'Họ và tên chỉ được chứa chữ cái và dấu tiếng Việt';
            isValid = false;
        } else {
            nameMessage.className = 'field-message success';
            nameMessage.textContent = 'Họ và tên hợp lệ';
        }
    } else {
        nameMessage.className = 'field-message';
        nameMessage.textContent = '';
    }

    const phoneMessage = form.querySelector('input[name="phone"]').parentElement.querySelector('.field-message');
    if (phone) {
        if (!phoneRegex.test(phone)) {
            phoneMessage.className = 'field-message error';
            phoneMessage.textContent = 'Số điện thoại không hợp lệ (bắt đầu 03, 05, 07, 08, 09, đủ 10 số)';
            isValid = false;
        } else {
            phoneMessage.className = 'field-message success';
            phoneMessage.textContent = 'Số điện thoại hợp lệ';
        }
    } else {
        phoneMessage.className = 'field-message';
        nameMessage.textContent = '';
    }

    const paymentMessage = form.querySelector('select[name="paymentMethod"]').parentElement.querySelector('.field-message');
    if (paymentMethod) {
        paymentMessage.className = 'field-message success';
        paymentMessage.textContent = 'Phương thức thanh toán hợp lệ';
    } else {
        paymentMessage.className = 'field-message';
        paymentMessage.textContent = '';
    }

    const seatMessage = form.querySelector('.seat-selection').parentElement.querySelector('.field-message');
    if (selectedSeats.length > 0) {
        seatMessage.className = 'field-message success';
        seatMessage.textContent = 'Đã chọn ghế hợp lệ';
    } else {
        seatMessage.className = 'field-message';
        seatMessage.textContent = '';
    }

    submitBtn.disabled = !isValid || !fullName || !phone || !paymentMethod || selectedSeats.length === 0;
    return isValid;
}

function handleSubmit(event) {
    event.preventDefault();

    const form = document.getElementById('bookingForm');
    const fullName = form.fullName.value.trim();
    const phone = form.phone.value.trim();
    const paymentMethod = form.paymentMethod.value;
    const selectedSeats = Array.from(form.querySelectorAll('input[name="seatNumber"]:checked')).map(input => input.value);

    let isValid = true;

    const nameMessage = form.querySelector('input[name="fullName"]').parentElement.querySelector('.field-message');
    if (!fullName) {
        nameMessage.className = 'field-message error';
        nameMessage.textContent = 'Vui lòng nhập họ và tên';
        isValid = false;
    } else if (!nameRegex.test(fullName)) {
        nameMessage.className = 'field-message error';
        nameMessage.textContent = 'Họ và tên chỉ được chứa chữ cái và dấu tiếng Việt';
        isValid = false;
    }

    const phoneMessage = form.querySelector('input[name="phone"]').parentElement.querySelector('.field-message');
    if (!phone) {
        phoneMessage.className = 'field-message error';
        phoneMessage.textContent = 'Vui lòng nhập số điện thoại';
        isValid = false;
    } else if (!phoneRegex.test(phone)) {
        phoneMessage.className = 'field-message error';
        phoneMessage.textContent = 'Số điện thoại không hợp lệ (bắt đầu 03, 05, 07, 08, 09, đủ 10 số)';
        isValid = false;
    }

    const paymentMessage = form.querySelector('select[name="paymentMethod"]').parentElement.querySelector('.field-message');
    if (!paymentMethod) {
        paymentMessage.className = 'field-message error';
        paymentMessage.textContent = 'Vui lòng chọn phương thức thanh toán';
        isValid = false;
    }

    const seatMessage = form.querySelector('.seat-selection').parentElement.querySelector('.field-message');
    if (selectedSeats.length === 0) {
        seatMessage.className = 'field-message error';
        seatMessage.textContent = 'Vui lòng chọn ít nhất một ghế';
        isValid = false;
    }

    if (!isValid) return;

    const tripInfo = document.getElementById('tripInfo').textContent;
    const tripId = tripInfo; // Sử dụng tripInfo làm tripId
    const bookingData = {
        fullName,
        phone,
        paymentMethod,
        seats: selectedSeats,
        tripInfo,
        tripId,
        timestamp: new Date().toISOString()
    };

    // Cập nhật ghế đã đặt
    if (!bookedSeats[tripId]) {
        bookedSeats[tripId] = [];
    }
    selectedSeats.forEach(seat => {
        if (!bookedSeats[tripId].includes(seat)) {
            bookedSeats[tripId].push(seat);
        }
    });

    // Lưu vào localStorage
    try {
        localStorage.setItem('bookedSeats', JSON.stringify(bookedSeats));
        let bookings = JSON.parse(localStorage.getItem('bookings')) || [];
        bookings.push(bookingData);
        localStorage.setItem('bookings', JSON.stringify(bookings));

        // Kiểm tra dữ liệu đã lưu
        console.log('Bookings:', JSON.parse(localStorage.getItem('bookings')));
        console.log('Booked Seats:', JSON.parse(localStorage.getItem('bookedSeats')));
    } catch (error) {
        console.error('Lỗi khi lưu vào localStorage:', error);
        Swal.fire({
            icon: 'error',
            title: 'Lỗi!',
            text: 'Không thể lưu thông tin đặt vé. Vui lòng thử lại.'
        });
        return;
    }

    Swal.fire({
        icon: 'success',
        title: 'Thành công!',
        text: 'Đặt vé thành công!'
    });

    closeBookingForm();
}

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('bookingForm');
    const closeBtn = form.querySelector('.close-btn');
    const cancelBtn = form.querySelector('.cancel-btn');

    form.addEventListener('input', validateForm);
    form.addEventListener('change', validateForm);
    form.addEventListener('submit', handleSubmit);
    closeBtn.addEventListener('click', closeBookingForm);
    cancelBtn.addEventListener('click', closeBookingForm);
});