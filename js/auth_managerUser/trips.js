document.addEventListener('DOMContentLoaded', function () {
    let editIndex = -1; // -1: thêm mới, >=0: chỉnh sửa tại chỉ số

    // Hàm render bảng chuyến xe
    function renderTrips() {
        let tbody = document.querySelector('#trips-table-body');
        tbody.innerHTML = '';
        trips.forEach((trip, index) => {
            // Lấy thông tin xe từ busId
            const bus = buses.find(b => b.busId === trip.busId);
            let busCompany = bus ? bus.busCompany : '';
            let row = document.createElement('tr');
            row.setAttribute('data-index', index);
            row.innerHTML = `
                <td>${trip.tripId}</td>
                <td>${busCompany}</td>
                <td>${trip.route}</td>
                <td>${trip.departureTime}</td>
                <td>${trip.seats}</td>
                <td>${trip.price}</td>
                <td>
                    <span class="status-badge status-${trip.status}">
                        <i class="${trip.status === 'running' ? 'fas fa-play-circle' : trip.status === 'upcoming' ? 'far fa-clock' : 'fas fa-ban'}"></i>
                        ${trip.status === 'running' ? 'Chạy' : trip.status === 'upcoming' ? 'Sắp chạy' : 'Hủy'}
                    </span>
                </td>
                <td class="action-column">
                    <button class="edit-button" title="Sửa chuyến"><i class="fas fa-edit"></i></button>
                    <button class="delete-button" title="Xóa chuyến"><i class="fas fa-trash-alt"></i></button>
                </td>
            `;
            tbody.appendChild(row);
        });
    }

    let menuItems = document.querySelectorAll('.menu-item');
    let pageTitle = document.querySelector('.admin-page-title');
    let sections = document.querySelectorAll('.content-section');

    function hideAllSections() {
        for (let i = 0; i < sections.length; i++) {
            sections[i].style.display = 'none';
        }
    }

    function showSection(sectionId) {
        hideAllSections();
        let section = document.getElementById(sectionId);
        if (section) {
            section.style.display = 'block';
        }
    }

    function updatePageTitle(menu) {
        let menuText = menu.querySelector('span').innerText;
        pageTitle.innerText = menuText;
    }

    for (let i = 0; i < menuItems.length; i++) {
        menuItems[i].onclick = function (event) {
            event.preventDefault();
            let sectionId = this.getAttribute('href').substring(1);
            showSection(sectionId);
            updatePageTitle(this);
        };
    }

    showSection('chuyenxe');
    let defaultMenu = document.querySelector('.menu-item[href="#chuyenxe"]');
    if (defaultMenu) {
        updatePageTitle(defaultMenu);
    }


    // Render option xe cho select
    function renderBusOptions(selectedBusId = '') {
        const select = document.getElementById('trip-bus-id');
        select.innerHTML = '<option value="">-- Chọn xe --</option>';
        buses.forEach(bus => {
            const option = document.createElement('option');
            option.value = bus.busId;
            option.textContent = `${bus.busId} - ${bus.busCompany}`;
            if (bus.busId === selectedBusId) option.selected = true;
            select.appendChild(option);
        });
    }

    // Khi chọn xe, tự động điền số ghế
    document.getElementById('trip-bus-id').addEventListener('change', function () {
        const selectedBus = buses.find(bus => bus.busId === this.value);
        document.getElementById('trip-seats').value = selectedBus ? selectedBus.seats : '';
    });

    // Modal logic
    let addTripButton = document.getElementById('trip-add-trip-button');
    let modalOverlay = document.getElementById('add-trip-modal');
    let modalTitle = document.getElementById('modal-title');
    let submitButton = document.getElementById('trip-submit-button');
    let closeButton = document.getElementById('trip-modal-close-button');
    let cancelButton = document.getElementById('trip-modal-cancel-button');
    let addTripForm = document.getElementById('add-trip-form');

    function showModal(selectedBusId = '') {
        modalOverlay.style.display = 'flex';
        renderBusOptions(selectedBusId);
    }

    function hideModal() {
        modalOverlay.style.display = 'none';
        addTripForm.reset();
        clearErrorMessages();
        modalTitle.textContent = 'Thêm chuyến xe mới';
        submitButton.textContent = 'Thêm chuyến';
        editIndex = -1;
        document.getElementById('trip-seats').value = '';
    }

    function clearErrorMessages() {
        const errorMessages = document.querySelectorAll('.trip-error-message');
        errorMessages.forEach(error => error.textContent = '');
    }

    // Validate form và mã chuyến không trùng
    function validateForm() {
        let isValid = true;
        clearErrorMessages();

        const fields = [
            { id: 'trip-id', message: 'Vui lòng nhập mã chuyến' },
            { id: 'trip-bus-id', message: 'Vui lòng chọn xe' },
            { id: 'trip-route-start', message: 'Vui lòng nhập điểm bắt đầu' },
            { id: 'trip-route-end', message: 'Vui lòng nhập điểm kết thúc' },
            { id: 'trip-departure-time', message: 'Vui lòng nhập ngày giờ khởi hành theo định dạng YYYY-MM-DD HH:mm' },
            { id: 'trip-seats', message: 'Vui lòng chọn xe để lấy số ghế' },
            { id: 'trip-price', message: 'Vui lòng nhập giá vé' },
            { id: 'trip-status', message: 'Vui lòng chọn trạng thái chuyến' }
        ];

        fields.forEach(field => {
            const input = document.getElementById(field.id);
            const errorElement = document.getElementById(`${field.id}-error`);
            if (!input.value.trim()) {
                if (errorElement) errorElement.textContent = field.message;
                isValid = false;
            }
        });

        // Validate định dạng ngày giờ YYYY-MM-DD HH:mm
        const departureTimeInput = document.getElementById('trip-departure-time');
        const departureTimeError = document.getElementById('trip-departure-time-error');
        const departureTimeValue = departureTimeInput.value.trim();
        if (departureTimeValue) {
            const dateTimeRegex = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/;
            if (!dateTimeRegex.test(departureTimeValue)) {
                departureTimeError.textContent = 'Định dạng ngày giờ không hợp lệ. Vui lòng nhập theo YYYY-MM-DD HH:mm';
                isValid = false;
            } else {
                // Kiểm tra tính hợp lệ của ngày giờ
                const [datePart, timePart] = departureTimeValue.split(' ');
                const [year, month, day] = datePart.split('-').map(Number);
                const [hours, minutes] = timePart.split(':').map(Number);
                const date = new Date(year, month - 1, day, hours, minutes);
                if (date.toString() === 'Invalid Date' ||
                    date.getFullYear() !== year ||
                    date.getMonth() !== month - 1 ||
                    date.getDate() !== day ||
                    date.getHours() !== hours ||
                    date.getMinutes() !== minutes) {
                    departureTimeError.textContent = 'Ngày giờ không hợp lệ';
                    isValid = false;
                }
            }
        }

        // Validate mã chuyến không trùng khi thêm mới
        const tripIdInput = document.getElementById('trip-id');
        const tripIdError = document.getElementById('trip-id-error');
        const tripIdValue = tripIdInput.value.trim();

        if (editIndex === -1 && tripIdValue) {
            const isDuplicate = trips.some(trip => trip.tripId.toLowerCase() === tripIdValue.toLowerCase());
            if (isDuplicate) {
                tripIdError.textContent = 'Mã chuyến đã tồn tại, vui lòng nhập mã khác!';
                isValid = false;
            }
        }

        return isValid;
    }

    addTripButton.onclick = function () {
        modalTitle.textContent = 'Thêm chuyến xe mới';
        submitButton.textContent = 'Thêm chuyến';
        editIndex = -1;
        addTripForm.reset();
        clearErrorMessages();
        showModal();
        document.getElementById('trip-seats').value = '';
    };

    closeButton.onclick = function () {
        hideModal();
    };

    cancelButton.onclick = function () {
        hideModal();
    };

    // Xóa thông báo lỗi khi người dùng nhập dữ liệu
    const inputs = document.querySelectorAll('#add-trip-form input, #add-trip-form select');
    inputs.forEach(input => {
        input.addEventListener('input', function () {
            const errorElement = document.getElementById(`${input.id}-error`);
            if (errorElement) {
                errorElement.textContent = '';
            }
        });
    });

    addTripForm.onsubmit = function (event) {
        event.preventDefault();

        if (!validateForm()) {
            return;
        }

        let routeStart = document.getElementById('trip-route-start').value;
        let routeEnd = document.getElementById('trip-route-end').value;
        let busId = document.getElementById('trip-bus-id').value;
        let bus = buses.find(b => b.busId === busId);

        let newTrip = {
            tripId: document.getElementById('trip-id').value,
            busId: busId,
            busCompany: bus ? bus.busCompany : '',
            route: `${routeStart} - ${routeEnd}`,
            departureTime: document.getElementById('trip-departure-time').value,
            seats: bus ? bus.seats : 0,
            price: document.getElementById('trip-price').value + '₫',
            status: document.getElementById('trip-status').value
        };

        if (editIndex === -1) {
            trips.push(newTrip);
        } else {
            trips[editIndex] = newTrip;
        }

        localStorage.setItem('trips', JSON.stringify(trips));
        renderTrips();
        hideModal();
    };

    // Sự kiện click cho nút sửa/xóa
    document.querySelector('#trips-table-body').addEventListener('click', function (event) {
        const target = event.target.closest('button');
        if (!target) return;
        const row = target.closest('tr');
        if (!row) return;
        const index = parseInt(row.getAttribute('data-index'));

        if (target.classList.contains('edit-button')) {
            editTrip(index);
        } else if (target.classList.contains('delete-button')) {
            deleteTrip(index);
        }
    });

    // Hàm sửa chuyến xe
    function editTrip(index) {
        let trip = trips[index];
        editIndex = index;
        modalTitle.textContent = 'Sửa chuyến xe';
        submitButton.textContent = 'Lưu thay đổi';

        // Điền dữ liệu vào form
        document.getElementById('trip-id').value = trip.tripId;
        renderBusOptions(trip.busId);
        document.getElementById('trip-seats').value = trip.seats;

        let [routeStart, routeEnd] = trip.route.split(' - ');
        document.getElementById('trip-route-start').value = routeStart || '';
        document.getElementById('trip-route-end').value = routeEnd || '';

        document.getElementById('trip-departure-time').value = trip.departureTime;
        document.getElementById('trip-price').value = trip.price.replace('₫', '');
        document.getElementById('trip-status').value = trip.status;

        showModal(trip.busId);
    }

    // Hàm xóa chuyến xe
    function deleteTrip(index) {
        Swal.fire({
            title: 'Xác nhận xóa',
            text: `Bạn có chắc muốn xóa chuyến ${trips[index].tripId}?`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Xóa',
            cancelButtonText: 'Hủy'
        }).then((result) => {
            if (result.isConfirmed) {
                trips.splice(index, 1);
                localStorage.setItem('trips', JSON.stringify(trips));
                renderTrips();
                Swal.fire({
                    icon: 'success',
                    title: 'Thành công',
                    text: 'Chuyến xe đã được xóa!',
                    timer: 1500,
                    showConfirmButton: false
                });
            }
        });
    }

    // Gọi render lần đầu
    renderTrips();
});