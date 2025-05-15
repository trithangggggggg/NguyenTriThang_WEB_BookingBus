// const phoneRegex = /^(0[3|5|7|8|9])+([0-9]{8})$/;
// const nameRegex = /^[a-zA-ZÀ-ỹ\s]+$/;

// // Khởi tạo từ localStorage
// let bookedSeats = JSON.parse(localStorage.getItem('bookedSeats')) || {};

// function showBookingForm(trip) {
//     const overlay = document.getElementById('bookingFormOverlay');
//     if (!overlay) {
//         Swal.fire({
//             icon: 'error',
//             title: 'Lỗi!',
//             text: 'Không tìm thấy form đặt vé.'
//         });
//         return;
//     }

//     overlay.style.display = 'flex';
//     const tripInfo = document.getElementById('tripInfo');
//     if (tripInfo) {
//         tripInfo.textContent = `${trip.busCompany} - ${trip.departureTime} - ${trip.route}`;
//     }

//     // Tạo danh sách ghế
//     const seatSelection = document.querySelector('.seat-selection');
//     const tripId = `${trip.busCompany} - ${trip.departureTime} - ${trip.route}`; // Sử dụng tripInfo làm tripId
//     if (seatSelection) {
//         seatSelection.innerHTML = '';
//         for (let i = 1; i <= trip.seats; i++) {
//             const seat = `Ghế ${i}`;
//             // Kiểm tra ghế đã đặt với tripId
//             const isBooked = bookedSeats[tripId]?.includes(seat) || false;
//             const seatHtml = `
//                 <input type="radio" id="${seat}" name="seatNumber" value="${seat}" ${isBooked ? 'disabled' : ''}>
//                 <label for="${seat}">${seat}</label>
//             `;
//             seatSelection.insertAdjacentHTML('beforeend', seatHtml);
//         }
//     }

//     // Thêm field-message nếu chưa có
//     document.querySelectorAll('.form-field').forEach(field => {
//         if (!field.querySelector('.field-message')) {
//             const message = document.createElement('div');
//             message.className = 'field-message';
//             field.appendChild(message);
//         }
//     });
// }

// function closeBookingForm() {
//     const overlay = document.getElementById('bookingFormOverlay');
//     if (overlay) {
//         overlay.style.display = 'none';
//         const form = document.getElementById('bookingForm');
//         form.reset();
//         document.querySelectorAll('.field-message').forEach(el => {
//             el.className = 'field-message';
//             el.textContent = '';
//         });
//     }
// }

// function validateForm() {
//     const form = document.getElementById('bookingForm');
//     const fullName = form.fullName.value.trim();
//     const phone = form.phone.value.trim();
//     const paymentMethod = form.paymentMethod.value;
//     const selectedSeats = Array.from(form.querySelectorAll('input[name="seatNumber"]:checked')).map(input => input.value);
//     const submitBtn = form.querySelector('.confirm-btn');

//     let isValid = true;

//     const nameMessage = form.querySelector('input[name="fullName"]').parentElement.querySelector('.field-message');
//     if (fullName) {
//         if (!nameRegex.test(fullName)) {
//             nameMessage.className = 'field-message error';
//             nameMessage.textContent = 'Họ và tên chỉ được chứa chữ cái và dấu tiếng Việt';
//             isValid = false;
//         } else {
//             nameMessage.className = 'field-message success';
//             nameMessage.textContent = 'Họ và tên hợp lệ';
//         }
//     } else {
//         nameMessage.className = 'field-message';
//         nameMessage.textContent = '';
//     }

//     const phoneMessage = form.querySelector('input[name="phone"]').parentElement.querySelector('.field-message');
//     if (phone) {
//         if (!phoneRegex.test(phone)) {
//             phoneMessage.className = 'field-message error';
//             phoneMessage.textContent = 'Số điện thoại không hợp lệ (bắt đầu 03, 05, 07, 08, 09, đủ 10 số)';
//             isValid = false;
//         } else {
//             phoneMessage.className = 'field-message success';
//             phoneMessage.textContent = 'Số điện thoại hợp lệ';
//         }
//     } else {
//         phoneMessage.className = 'field-message';
//         nameMessage.textContent = '';
//     }

//     const paymentMessage = form.querySelector('select[name="paymentMethod"]').parentElement.querySelector('.field-message');
//     if (paymentMethod) {
//         paymentMessage.className = 'field-message success';
//         paymentMessage.textContent = 'Phương thức thanh toán hợp lệ';
//     } else {
//         paymentMessage.className = 'field-message';
//         paymentMessage.textContent = '';
//     }

//     const seatMessage = form.querySelector('.seat-selection').parentElement.querySelector('.field-message');
//     if (selectedSeats.length > 0) {
//         seatMessage.className = 'field-message success';
//         seatMessage.textContent = 'Đã chọn ghế hợp lệ';
//     } else {
//         seatMessage.className = 'field-message';
//         seatMessage.textContent = '';
//     }

//     submitBtn.disabled = !isValid || !fullName || !phone || !paymentMethod || selectedSeats.length === 0;
//     return isValid;
// }

// function handleSubmit(event) {
//     event.preventDefault();

//     const form = document.getElementById('bookingForm');
//     const fullName = form.fullName.value.trim();
//     const phone = form.phone.value.trim();
//     const paymentMethod = form.paymentMethod.value;
//     const selectedSeats = Array.from(form.querySelectorAll('input[name="seatNumber"]:checked')).map(input => input.value);

//     let isValid = true;

//     const nameMessage = form.querySelector('input[name="fullName"]').parentElement.querySelector('.field-message');
//     if (!fullName) {
//         nameMessage.className = 'field-message error';
//         nameMessage.textContent = 'Vui lòng nhập họ và tên';
//         isValid = false;
//     } else if (!nameRegex.test(fullName)) {
//         nameMessage.className = 'field-message error';
//         nameMessage.textContent = 'Họ và tên chỉ được chứa chữ cái và dấu tiếng Việt';
//         isValid = false;
//     }

//     const phoneMessage = form.querySelector('input[name="phone"]').parentElement.querySelector('.field-message');
//     if (!phone) {
//         phoneMessage.className = 'field-message error';
//         phoneMessage.textContent = 'Vui lòng nhập số điện thoại';
//         isValid = false;
//     } else if (!phoneRegex.test(phone)) {
//         phoneMessage.className = 'field-message error';
//         phoneMessage.textContent = 'Số điện thoại không hợp lệ (bắt đầu 03, 05, 07, 08, 09, đủ 10 số)';
//         isValid = false;
//     }

//     const paymentMessage = form.querySelector('select[name="paymentMethod"]').parentElement.querySelector('.field-message');
//     if (!paymentMethod) {
//         paymentMessage.className = 'field-message error';
//         paymentMessage.textContent = 'Vui lòng chọn phương thức thanh toán';
//         isValid = false;
//     }

//     const seatMessage = form.querySelector('.seat-selection').parentElement.querySelector('.field-message');
//     if (selectedSeats.length === 0) {
//         seatMessage.className = 'field-message error';
//         seatMessage.textContent = 'Vui lòng chọn ít nhất một ghế';
//         isValid = false;
//     }

//     if (!isValid) return;

//     const tripInfo = document.getElementById('tripInfo').textContent;
//     const bookingData = {
//         fullName,
//         phone,
//         paymentMethod,
//         seats: selectedSeats,
//         tripInfo,
//         tripId: tripId,
//         timestamp: new Date().toISOString()
//     };

//     // Cập nhật ghế đã đặt
//     if (!bookedSeats[tripId]) {
//         bookedSeats[tripId] = [];
//     }
//     selectedSeats.forEach(seat => {
//         if (!bookedSeats[tripId].includes(seat)) {
//             bookedSeats[tripId].push(seat);
//         }
//     });

//     // Lưu vào localStorage
//     try {
//         localStorage.setItem('bookedSeats', JSON.stringify(bookedSeats));
//         let bookings = JSON.parse(localStorage.getItem('bookings')) || [];
//         bookings.push(bookingData);
//         localStorage.setItem('bookings', JSON.stringify(bookings));

//         // Kiểm tra dữ liệu đã lưu
//         console.log('Bookings:', JSON.parse(localStorage.getItem('bookings')));
//         console.log('Booked Seats:', JSON.parse(localStorage.getItem('bookedSeats')));
//     } catch (error) {
//         console.error('Lỗi khi lưu vào localStorage:', error);
//         Swal.fire({
//             icon: 'error',
//             title: 'Lỗi!',
//             text: 'Không thể lưu thông tin đặt vé. Vui lòng thử lại.'
//         });
//         return;
//     }

//     Swal.fire({
//         icon: 'success',
//         title: 'Thành công!',
//         text: 'Đặt vé thành công!'
//     });

//     closeBookingForm();
// }

// document.addEventListener('DOMContentLoaded', () => {
//     const form = document.getElementById('bookingForm');
//     const closeBtn = form.querySelector('.close-btn');
//     const cancelBtn = form.querySelector('.cancel-btn');

//     form.addEventListener('input', validateForm);
//     form.addEventListener('change', validateForm);
//     form.addEventListener('submit', handleSubmit);
//     closeBtn.addEventListener('click', closeBookingForm);
//     cancelBtn.addEventListener('click', closeBookingForm);
// });

const phoneRegex = /^(0[3|5|7|8|9])+([0-9]{8})$/;
const nameRegex = /^[a-zA-ZÀ-ỹ\s]+$/;

document.addEventListener('DOMContentLoaded', function () {
    const bookingFormOverlay = document.getElementById('bookingFormOverlay');
    const bookingForm = document.getElementById('bookingForm');
    const cancelBtn = bookingForm.querySelector('.cancel-btn');
    const closeBtn = bookingForm.querySelector('.close-btn');
    let selectedTrip = null;
    let selectedSeat = null;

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
        selectedSeat = null;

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

        // Hiển thị thông tin chuyến xe theo cách đơn giản
        const tripInfo = document.getElementById('tripInfo');
        if (tripInfo) {
            tripInfo.textContent = `${trip.busCompany || 'N/A'} - ${trip.departureTime || 'N/A'} - ${trip.route || 'N/A'}`;
        }

        // Tạo giao diện chọn ghế
        renderSeatSelection(trip);
        validateForm();
    };

    // Tạo giao diện chọn ghế
    function renderSeatSelection(trip) {
        const seatSelection = bookingForm.querySelector('.seat-selection');
        seatSelection.innerHTML = '';
        const buses = JSON.parse(localStorage.getItem('buses')) || [];
        const bus = buses.find(b => b.busId === trip.busId);
        const totalSeats = bus ? bus.seats : 29;
        const bookedSeats = getBookedSeats(trip.tripId);
        let seatHTML = '<div class="seat-grid">';
        
        for (let i = 1; i <= totalSeats; i++) {
            const isBooked = bookedSeats.includes(i);
            seatHTML += `
                <button class="seat ${isBooked ? 'booked' : ''}" 
                        data-seat="${i}" 
                        ${isBooked ? 'disabled' : ''}>
                    ${i}
                </button>
            `;
        }
        seatHTML += '</div>';
        seatSelection.innerHTML = seatHTML;

        // Thêm sự kiện chọn ghế
        seatSelection.querySelectorAll('.seat:not(.booked)').forEach(seat => {
            seat.addEventListener('click', function () {
                seatSelection.querySelectorAll('.seat').forEach(s => s.classList.remove('selected'));
                this.classList.add('selected');
                selectedSeat = parseInt(this.dataset.seat);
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
        selectedSeat = null;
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
        if (!selectedSeat) {
            seatMessage.className = 'field-message error';
            seatMessage.textContent = 'Vui lòng chọn một ghế';
            isValid = false;
        } else {
            seatMessage.className = 'field-message success';
            seatMessage.textContent = 'Đã chọn ghế hợp lệ';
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

        // Tạo mã vé và khách hàng
        const ticketId = 'V' + Date.now().toString().slice(-6);
        const customerId = 'KH' + Date.now().toString().slice(-6);

        // Lưu vé vào tickets
        const newTicket = {
            ticketId,
            tripId: selectedTrip.tripId,
            busId: selectedTrip.busId,
            seatPosition: selectedSeat,
            customerName: fullName,
            customerId,
            phone,
            pickup: selectedTrip.route.split(' - ')[0],
            dropoff: selectedTrip.route.split(' - ')[1],
            price: selectedTrip.price,
            status: paymentMethod === 'cash' ? 'pending' : 'paid',
            status: 'paid',
            bookingTime: new Date().toISOString().slice(0, 16).replace('T', ' ')
        };

        let tickets = JSON.parse(localStorage.getItem('tickets')) || [];
        tickets.push(newTicket);
        localStorage.setItem('tickets', JSON.stringify(tickets));

        // Cập nhật số ghế trong trips
        let trips = JSON.parse(localStorage.getItem('trips')) || [];
        const tripIndex = trips.findIndex(t => t.tripId === selectedTrip.tripId);
        if (tripIndex !== -1) {
            trips[tripIndex].seats -= 1;
            localStorage.setItem('trips', JSON.stringify(trips));
        }

        // Lưu thông tin khách hàng vào customers
        let customers = JSON.parse(localStorage.getItem('customers')) || [];
        const existingCustomer = customers.find(c => c.phone === phone);
        if (existingCustomer) {
            existingCustomer.bookingHistory += `, ${ticketId} - ${selectedTrip.tripId}`;
            existingCustomer.totalSpent = (
                parseInt(existingCustomer.totalSpent.replace(/[^0-9]/g, '')) + 
                parseInt(selectedTrip.price.replace(/[^0-9]/g, ''))
            ).toString() + '₫';
        } else {
            customers.push({
                customerId,
                name: fullName,
                phone,
                bookingHistory: `${ticketId} - ${selectedTrip.tripId}`,
                totalSpent: selectedTrip.price,
                usualPickup: newTicket.pickup,
                usualDropoff: newTicket.dropoff
            });
        }
        localStorage.setItem('customers', JSON.stringify(customers));

        // Hiển thị thông báo thành công
        Swal.fire({
            icon: 'success',
            title: 'Đặt vé thành công!',
            text: `Mã vé: ${ticketId}. Vui lòng lưu mã vé để kiểm tra.`,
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