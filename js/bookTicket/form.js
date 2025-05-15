const phoneRegex = /^(0[3|5|7|8|9])+([0-9]{8})$/;
const nameRegex = /^[a-zA-ZÀ-ỹ\s]+$/;

document.addEventListener('DOMContentLoaded', function () {
    const bookingFormOverlay = document.getElementById('bookingFormOverlay');
    const bookingForm = document.getElementById('bookingForm');
    const cancelBtn = bookingForm.querySelector('.cancel-btn');
    const closeBtn = bookingForm.querySelector('.close-btn');
    let selectedTrip = null;
    let selectedSeats = [];

    // Thêm field-message cho các trường
    ['fullName', 'phone', 'paymentMethod', '.seat-selection'].forEach(selector => {
        const field = selector === '.seat-selection' 
            ? bookingForm.querySelector(selector).parentElement 
            : bookingForm.querySelector(`#${selector}`).parentElement;
        if (field && !field.querySelector('.field-message')) {
            const message = document.createElement('div');
            message.className = 'field-message';
            field.appendChild(message);
        }
    });

    // Hiển thị form đặt vé
    window.showBookingForm = function (trip) {
        console.log('showBookingForm called with:', trip);
        if (!trip || !trip.departureTime || !trip.route || !trip.busId || !trip.tripId) {
            console.error('Invalid trip data:', trip);
            Swal.fire({
                icon: 'error',
                title: 'Lỗi!',
                text: 'Dữ liệu chuyến xe không hợp lệ.'
            });
            return;
        }

        selectedTrip = trip;
        selectedSeats = [];

        // Kiểm tra nếu chuyến xe hết ghế
        if (trip.seats <= 0) {
            Swal.fire({
                icon: 'error',
                title: 'Hết ghế!',
                text: 'Chuyến xe này đã hết ghế. Vui lòng chọn chuyến khác.'
            });
            return;
        }

        bookingFormOverlay.style.display = 'flex';

        // Hiển thị thông tin chuyến xe
        const tripInfo = document.getElementById('tripInfo');
        if (tripInfo) {
            tripInfo.textContent = `${trip.busCompany || 'N/A'} - ${trip.departureTime || 'N/A'} - ${trip.route || 'N/A'}`;
        }

        // Tạo giao diện chọn ghế
        renderSeatSelection(trip);
        validateForm();
    };

   function renderSeatSelection(trip) {
    const seatSelection = bookingForm.querySelector('.seat-selection');
    seatSelection.innerHTML = '';
    const buses = JSON.parse(localStorage.getItem('buses')) || [];
    const bus = buses.find(b => b.busId === trip.busId);
    const totalSeats = bus ? bus.seats : 29;
    const bookedSeats = getBookedSeats(trip.tripId);

    const seatsPerRow = 4; // 2+2 với lối đi
    const rows = Math.ceil(totalSeats / seatsPerRow);
    let seatHTML = '<div class="seat-grid">';

    for (let row = 1; row <= rows; row++) {
        seatHTML += `<div class="seat-row"><span class="row-label">${row}</span>`;
        for (let i = 1; i <= seatsPerRow; i++) {
            const seatNum = (row - 1) * seatsPerRow + i;
            if (seatNum > totalSeats) break;
            const isBooked = bookedSeats.includes(seatNum);
            seatHTML += `
                <label class="seat-label">
                    <input type="checkbox" class="seat-checkbox" data-seat="${seatNum}" ${isBooked ? 'disabled' : ''}>
                    <span class="seat">${seatNum}</span>
                </label>
            `;
            if (i === 2) seatHTML += '<div class="aisle"></div>'; // Thêm lối đi sau ghế thứ 2
        }
        seatHTML += '</div>';
    }
    seatHTML += '</div>';
    seatSelection.innerHTML = seatHTML;

    // Thêm sự kiện chọn ghế
    seatSelection.querySelectorAll('.seat-checkbox:not(:disabled)').forEach(checkbox => {
        checkbox.addEventListener('change', function () {
            const seatNumber = parseInt(this.dataset.seat);
            if (this.checked) {
                selectedSeats.push(seatNumber);
            } else {
                selectedSeats = selectedSeats.filter(seat => seat !== seatNumber);
            }
            validateForm();
        });
    });
}
    // Lấy danh sách ghế đã đặt
    function getBookedSeats(tripId) {
        const tickets = JSON.parse(localStorage.getItem('tickets')) || [];
        return tickets
            .filter(ticket => ticket.tripId === tripId && ticket.status !== 'voided')
            .map(ticket => ticket.seatPosition);
    }

    // Đóng form
    function closeForm() {
        bookingFormOverlay.style.display = 'none';
        bookingForm.reset();
        selectedTrip = null;
        selectedSeats = [];
        bookingForm.querySelector('.seat-selection').innerHTML = '';
        bookingForm.querySelector('.confirm-btn').disabled = true;
        document.querySelectorAll('.field-message').forEach(el => {
            el.className = 'field-message';
            el.textContent = '';
        });
    }

    // Kiểm tra tính hợp lệ của form
    function validateForm() {
        const fullName = document.getElementById('fullName').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const paymentMethod = document.getElementById('paymentMethod').value;
        const confirmBtn = bookingForm.querySelector('.confirm-btn');

        let isValid = true;

        // Validate họ tên
        const nameField = bookingForm.querySelector('#fullName').parentElement;
        const nameMessage = nameField.querySelector('.field-message');
        if (!fullName) {
            nameMessage.className = 'field-message error';
            nameMessage.textContent = 'Vui lòng nhập họ và tên';
            isValid = false;
        } else if (!nameRegex.test(fullName)) {
            nameMessage.className = 'field-message error';
            nameMessage.textContent = 'Họ và tên chỉ được chứa chữ cái và dấu tiếng Việt';
            isValid = false;
        } else {
            nameMessage.className = 'field-message success';
            nameMessage.textContent = 'Họ và tên hợp lệ';
        }

        // Validate số điện thoại
        const phoneField = bookingForm.querySelector('#phone').parentElement;
        const phoneMessage = phoneField.querySelector('.field-message');
        if (!phone) {
            phoneMessage.className = 'field-message error';
            phoneMessage.textContent = 'Vui lòng nhập số điện thoại';
            isValid = false;
        } else if (!phoneRegex.test(phone)) {
            phoneMessage.className = 'field-message error';
            phoneMessage.textContent = 'Số điện thoại không hợp lệ (bắt đầu 03, 05, 07, 08, 09, đủ 10 số)';
            isValid = false;
        } else {
            phoneMessage.className = 'field-message success';
            phoneMessage.textContent = 'Số điện thoại hợp lệ';
        }

        // Validate phương thức thanh toán
        const paymentField = bookingForm.querySelector('#paymentMethod').parentElement;
        const paymentMessage = paymentField.querySelector('.field-message');
        if (!paymentMethod) {
            paymentMessage.className = 'field-message error';
            paymentMessage.textContent = 'Vui lòng chọn phương thức thanh toán';
            isValid = false;
        } else {
            paymentMessage.className = 'field-message success';
            paymentMessage.textContent = 'Phương thức thanh toán hợp lệ';
        }

        // Validate ghế
        const seatField = bookingForm.querySelector('.seat-selection').parentElement;
        const seatMessage = seatField.querySelector('.field-message');
        if (selectedSeats.length === 0) {
            seatMessage.className = 'field-message error';
            seatMessage.textContent = 'Vui lòng chọn ít nhất một ghế';
            isValid = false;
        } else {
            seatMessage.className = 'field-message success';
            seatMessage.textContent = `Đã chọn ${selectedSeats.length} ghế: ${selectedSeats.join(', ')}`;
        }

        confirmBtn.disabled = !isValid;
        return isValid;
    }

    // Xử lý submit form
    bookingForm.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!validateForm()) {
            Swal.fire({
                icon: 'error',
                title: 'Lỗi!',
                text: 'Vui lòng điền đầy đủ và đúng thông tin.'
            });
            return;
        }

        const fullName = document.getElementById('fullName').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const paymentMethod = document.getElementById('paymentMethod').value;

        // Tạo mã khách hàng
        const customerId = 'KH' + Date.now().toString().slice(-6);
        let tickets = JSON.parse(localStorage.getItem('tickets')) || [];
        let ticketIds = [];

        // Tạo vé cho từng ghế
        selectedSeats.forEach(seat => {
            const ticketId = 'V' + (Date.now() + seat).toString().slice(-6);
            ticketIds.push(ticketId);
            const newTicket = {
                ticketId,
                tripId: selectedTrip.tripId,
                busId: selectedTrip.busId,
                seatPosition: seat,
                customerName: fullName,
                customerId,
                phone,
                pickup: selectedTrip.route.split(' - ')[0],
                dropoff: selectedTrip.route.split(' - ')[1],
                price: selectedTrip.price,
                status: paymentMethod === 'cash' ? 'pending' : 'paid',
                bookingTime: new Date().toISOString().slice(0, 16).replace('T', ' ')
            };
            tickets.push(newTicket);
        });

        // Lưu vé
        localStorage.setItem('tickets', JSON.stringify(tickets));

        // Cập nhật số ghế trong trips
        let trips = JSON.parse(localStorage.getItem('trips')) || [];
        const tripIndex = trips.findIndex(t => t.tripId === selectedTrip.tripId);
        if (tripIndex !== -1) {
            trips[tripIndex].seats -= selectedSeats.length;
            localStorage.setItem('trips', JSON.stringify(trips));
        }

        // Lưu thông tin khách hàng vào customers
        let customers = JSON.parse(localStorage.getItem('customers')) || [];
        const existingCustomer = customers.find(c => c.phone === phone);
        const totalPrice = (parseInt(selectedTrip.price.replace(/[^0-9]/g, '')) * selectedSeats.length).toString() + '₫';
        if (existingCustomer) {
            existingCustomer.bookingHistory += `, ${ticketIds.join(', ')} - ${selectedTrip.tripId}`;
            existingCustomer.totalSpent = (
                parseInt(existingCustomer.totalSpent.replace(/[^0-9]/g, '')) + 
                parseInt(selectedTrip.price.replace(/[^0-9]/g, '')) * selectedSeats.length
            ).toString() + '₫';
        } else {
            customers.push({
                customerId,
                name: fullName,
                phone,
                bookingHistory: `${ticketIds.join(', ')} - ${selectedTrip.tripId}`,
                totalSpent: totalPrice,
                usualPickup: selectedTrip.route.split(' - ')[0],
                usualDropoff: selectedTrip.route.split(' - ')[1]
            });
        }
        localStorage.setItem('customers', JSON.stringify(customers));

        // Hiển thị thông báo thành công
        Swal.fire({
            icon: 'success',
            title: 'Đặt vé thành công!',
            text: `Mã vé: ${ticketIds.join(', ')}. Vui lòng lưu mã vé để kiểm tra.`,
            showConfirmButton: true
        }).then(() => {
            closeForm();
            if (typeof filterTrips === 'function') {
                filterTrips();
            }
        });
    });

    // Sự kiện đóng form
    cancelBtn.addEventListener('click', closeForm);
    closeBtn.addEventListener('click', closeForm);

    // Kiểm tra form khi có thay đổi
    ['fullName', 'phone', 'paymentMethod'].forEach(id => {
        const input = document.getElementById(id);
        if (input) {
            input.addEventListener('input', validateForm);
            input.addEventListener('change', validateForm);
        }
    });
});