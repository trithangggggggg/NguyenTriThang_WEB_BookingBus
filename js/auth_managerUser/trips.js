

document.addEventListener('DOMContentLoaded', function () {
    let editIndex = -1; // -1: thêm mới, >=0: chỉnh sửa tại chỉ số
    let trips = JSON.parse(localStorage.getItem('trips')) || []; // Tải danh sách chuyến xe từ localStorage

    /**
     * Lấy danh sách chuyến xe từ localStorage
     * @returns {Array} Mảng các chuyến xe
     */
    function getTrips() {
        const trips = JSON.parse(localStorage.getItem('trips'));
        if (trips === null) {
            return [];
        }
        return trips;
    }

    /**
     * Hiển thị bảng chuyến xe dựa trên kết quả tìm kiếm
     * @param {string} searchQuery - Mã chuyến cần tìm kiếm
     */
    function renderTrips(searchQuery = '') {
        const trips = getTrips();
        const tbody = document.querySelector('#trips-table-body');
        tbody.innerHTML = ''; // Xóa nội dung bảng trước khi hiển thị

        // Nếu không có dữ liệu chuyến xe trong localStorage
        if (trips.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="8" style="text-align: center; color: #f44336;">
                        Không có dữ liệu chuyến xe.
                    </td>
                </tr>
            `;
            return;
        }

        // Lọc danh sách chuyến xe theo mã chuyến
        let filteredTrips;
        if (searchQuery) {
            filteredTrips = trips.filter(function(trip) {
                return trip.tripId.toLowerCase().includes(searchQuery.toLowerCase());
            });
        } else {
            filteredTrips = trips;
        }

        // Nếu không tìm thấy chuyến xe khớp với từ khóa
        if (filteredTrips.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="8" style="text-align: center; color: #f44336;">
                        Không tìm thấy chuyến xe nào.
                    </td>
                </tr>
            `;
            return;
        }

        filteredTrips.forEach(function(trip, index) {
            // Lấy thông tin xe từ busId
            const bus = buses.find(b => b.busId === trip.busId);
            let busCompany = bus ? bus.busCompany : '';
            const row = document.createElement('tr');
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
                        ${trip.status === 'running' ? 'Đang chạy' : trip.status === 'upcoming' ? 'Sắp chạy' : 'Đã hủy'}
                    </span>
                </td>
                <td class="action-column">
                    <button class="edit-button" title="Sửa chuyến xe"><i class="fas fa-edit"></i></button>
                    <button class="delete-button" title="Xóa chuyến xe"><i class="fas fa-trash-alt"></i></button>
                </td>
            `;
            tbody.appendChild(row);
        });
    }

    // Hàm chuyển đổi mã trạng thái thành văn bản hiển thị
    function getStatusText(status) {
        switch (status) {
            case 'upcoming': return 'Sắp chạy';
            case 'running': return 'Đang chạy';
            case 'canceled': return 'Đã hủy';
            default: return status;
        }
    }

    // Chọn các phần tử DOM cho chức năng tìm kiếm
    const searchInput = document.getElementById('trip-query-input');
    const searchButton = document.getElementById('trip-search-button');

    // Hiển thị toàn bộ chuyến xe khi tải trang
    renderTrips();

    // Sự kiện click nút tìm kiếm
    if (searchButton) {
        searchButton.addEventListener('click', function() {
            const searchQuery = searchInput.value.trim();
            if (!searchQuery) {
                alert('Vui lòng nhập mã chuyến để tìm kiếm!');
                searchInput.focus();
                return;
            }
            renderTrips(searchQuery);
        });
    }

    // Tìm kiếm theo thời gian thực khi nhập
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchQuery = this.value.trim();
            renderTrips(searchQuery);
        });

        // Xử lý nhấn Enter trong ô tìm kiếm
        searchInput.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                const searchQuery = this.value.trim();
                if (!searchQuery) {
                    alert('Vui lòng nhập mã chuyến để tìm kiếm!');
                    this.focus();
                    return;
                }
                renderTrips(searchQuery);
            }
        });
    }

    let menuItems = document.querySelectorAll('.menu-item');
    let pageTitle = document.querySelector('.admin-page-title');
    let sections = document.querySelectorAll('.content-section');

    // Ẩn tất cả các section
    function hideAllSections() {
        for (let i = 0; i < sections.length; i++) {
            sections[i].style.display = 'none';
        }
    }

    // Hiển thị section theo ID
    function showSection(sectionId) {
        hideAllSections();
        let section = document.getElementById(sectionId);
        if (section) {
            section.style.display = 'block';
        }
    }

    // Cập nhật tiêu đề trang
    function updatePageTitle(menu) {
        let menuText = menu.querySelector('span').innerText;
        pageTitle.innerText = menuText;
    }

    // Thêm sự kiện click cho các mục menu
    for (let i = 0; i < menuItems.length; i++) {
        menuItems[i].onclick = function (event) {
            event.preventDefault();
            let sectionId = this.getAttribute('href').substring(1);
            showSection(sectionId);
            updatePageTitle(this);
        };
    }

    // Hiển thị section mặc định
    showSection('chuyenxe');
    let defaultMenu = document.querySelector('.menu-item[href="#chuyenxe"]');
    if (defaultMenu) {
        updatePageTitle(defaultMenu);
    }

    // Hiển thị danh sách xe trong select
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

    // Tự động điền số ghế khi chọn xe
    document.getElementById('trip-bus-id').addEventListener('change', function () {
        const selectedBus = buses.find(bus => bus.busId === this.value);
        document.getElementById('trip-seats').value = selectedBus ? selectedBus.seats : '';
    });

    // Logic cho modal
    let addTripButton = document.getElementById('trip-add-trip-button');
    let modalOverlay = document.getElementById('add-trip-modal');
    let modalTitle = document.getElementById('modal-title');
    let submitButton = document.getElementById('trip-submit-button');
    let closeButton = document.getElementById('trip-modal-close-button');
    let cancelButton = document.getElementById('trip-modal-cancel-button');
    let addTripForm = document.getElementById('add-trip-form');

    // Hiển thị modal
    function showModal(selectedBusId = '') {
        modalOverlay.style.display = 'flex';
        renderBusOptions(selectedBusId);
    }

    // Ẩn modal
    function hideModal() {
        modalOverlay.style.display = 'none';
        addTripForm.reset();
        clearErrorMessages();
        modalTitle.textContent = 'Thêm chuyến xe mới';
        submitButton.textContent = 'Thêm chuyến';
        editIndex = -1;
        document.getElementById('trip-seats').value = '';
    }

    // Xóa thông báo lỗi
    function clearErrorMessages() {
        const errorMessages = document.querySelectorAll('.trip-error-message');
        errorMessages.forEach(error => error.textContent = '');
    }

    // Kiểm tra form và mã chuyến không trùng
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

        // Kiểm tra định dạng ngày giờ YYYY-MM-DD HH:mm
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

        // Kiểm tra mã chuyến không trùng khi thêm mới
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

    // Sự kiện khi nhấn nút thêm chuyến xe
    addTripButton.onclick = function () {
        modalTitle.textContent = 'Thêm chuyến xe mới';
        submitButton.textContent = 'Thêm chuyến';
        editIndex = -1;
        addTripForm.reset();
        clearErrorMessages();
        showModal();
        document.getElementById('trip-seats').value = '';
    };

    // Đóng modal khi nhấn nút đóng
    closeButton.onclick = function () {
        hideModal();
    };

    // Đóng modal khi nhấn nút hủy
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

    // Xử lý gửi form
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
            console.log('Nút sửa được nhấn');
            editTrip(index);
        } else if (target.classList.contains('delete-button')) {
            console.log('Nút xóa được nhấn');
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
    window.addEventListener('busesUpdated', function () {
        buses = JSON.parse(localStorage.getItem('buses')) || [];
        if (modalOverlay.style.display === 'flex') {
            const currentBusId = document.getElementById('trip-bus-id').value;
            renderBusOptions(currentBusId);
        }
        renderTrips(); // Refresh table to update busCompany
    });
});