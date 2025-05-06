document.addEventListener('DOMContentLoaded', function () {
    // Biến theo dõi trạng thái chỉnh sửa
    let editIndex = -1; // -1: thêm mới, >=0: chỉnh sửa tại chỉ số

    // Hàm render bảng chuyến xe
    function renderTrips() {
        let tbody = document.querySelector('#trips-table-body');
        tbody.innerHTML = '';
        trips.forEach((trip, index) => {
            let row = document.createElement('tr');
            row.innerHTML = `
                <td>${trip.tripId}</td>
                <td>${trip.busCompany}</td>
                <td>${trip.route}</td>
                <td>${trip.departureTime}</td>
                <td>${trip.seats}</td>
                <td>${trip.price}</td>
                <td>
                    <span class="status-badge status-${trip.status}">
                        <i class="${trip.status === 'running' ? 'fas fa-play-circle' : trip.status === 'upcoming' ? 'far fa-clock' : 'fas fa-ban'}"></i>
                        ${trip.status === 'running' ? 'Đang chạy' : trip.status === 'upcoming' ? 'Sắp chạy' : 'Hủy'}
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

    // Menu navigation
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

    // Modal logic
    let addTripButton = document.querySelector('#add-trip-button');
    let modalOverlay = document.querySelector('#add-trip-modal');
    let modalTitle = document.querySelector('#modal-title');
    let submitButton = document.querySelector('#submit-button');
    let closeButton = document.querySelector('#modal-close-button');
    let cancelButton = document.querySelector('#modal-cancel-button');
    let addTripForm = document.querySelector('#add-trip-form');

    function showModal() {
        modalOverlay.style.display = 'flex';
    }

    function hideModal() {
        modalOverlay.style.display = 'none';
        addTripForm.reset();
        clearErrorMessages();
        modalTitle.textContent = 'Thêm chuyến xe mới';
        submitButton.textContent = 'Thêm chuyến';
        editIndex = -1;
    }

    function clearErrorMessages() {
        const errorMessages = document.querySelectorAll('.error-message');
        errorMessages.forEach(error => error.textContent = '');
    }

    function validateForm() {
        let isValid = true;
        clearErrorMessages();

        const fields = [
            { id: 'trip-id', message: 'Vui lòng nhập mã chuyến' },
            { id: 'bus-company', message: 'Vui lòng nhập tên nhà xe' },
            { id: 'route-start', message: 'Vui lòng nhập điểm bắt đầu' },
            { id: 'route-end', message: 'Vui lòng nhập điểm kết thúc' },
            { id: 'departure-time', message: 'Vui lòng chọn ngày giờ khởi hành' },
            { id: 'seats', message: 'Vui lòng nhập số ghế' },
            { id: 'price', message: 'Vui lòng nhập giá vé' },
            { id: 'status', message: 'Vui lòng chọn trạng thái chuyến' }
        ];

        fields.forEach(field => {
            const input = document.querySelector(`#${field.id}`);
            const errorElement = document.querySelector(`#${field.id}-error`);
            if (!input.value.trim()) {
                errorElement.textContent = field.message;
                isValid = false;
            }
        });

        return isValid;
    }

    function editTrip(index) {
        let trip = trips[index];
        editIndex = index;
        modalTitle.textContent = 'Sửa chuyến xe';
        submitButton.textContent = 'Lưu thay đổi';

        // Điền dữ liệu vào form
        document.querySelector('#trip-id').value = trip.tripId;
        document.querySelector('#bus-company').value = trip.busCompany;

        // Tách route thành route-start và route-end
        let [routeStart, routeEnd] = trip.route.split(' - ');
        document.querySelector('#route-start').value = routeStart || '';
        document.querySelector('#route-end').value = routeEnd || '';

        document.querySelector('#departure-time').value = trip.departureTime;
        document.querySelector('#seats').value = trip.seats;
        document.querySelector('#price').value = trip.price.replace('₫', '');
        document.querySelector('#status').value = trip.status;

        showModal();
    }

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
                renderUpcomingTrips();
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

    addTripButton.onclick = function () {
        modalTitle.textContent = 'Thêm chuyến xe mới';
        submitButton.textContent = 'Thêm chuyến';
        editIndex = -1;
        addTripForm.reset();
        clearErrorMessages();
        showModal();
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
            const errorElement = document.querySelector(`#${input.id}-error`);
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

        let routeStart = document.querySelector('#route-start').value;
        let routeEnd = document.querySelector('#route-end').value;
        let newTrip = {
            tripId: document.querySelector('#trip-id').value,
            busCompany: document.querySelector('#bus-company').value,
            route: `${routeStart} - ${routeEnd}`,
            departureTime: document.querySelector('#departure-time').value,
            seats: parseInt(document.querySelector('#seats').value),
            price: document.querySelector('#price').value + '₫',
            status: document.querySelector('#status').value
        };

        if (editIndex === -1) {
            trips.push(newTrip);
        } else {
            trips[editIndex] = newTrip;
        }

        localStorage.setItem('trips', JSON.stringify(trips));
        renderTrips();
        renderUpcomingTrips();
        hideModal();
    };

    // Thêm sự kiện cho nút chỉnh sửa và xóa trong bảng chuyến xe
    document.querySelector('#trips-table-body').addEventListener('click', function (event) {
        const target = event.target.closest('button');
        if (!target) return;
        const row = target.closest('tr');
        const index = Array.from(row.parentElement.children).indexOf(row);

        if (target.classList.contains('edit-button')) {
            editTrip(index);
        } else if (target.classList.contains('delete-button')) {
            deleteTrip(index);
        }
    });

    // Gọi render lần đầu
    renderTrips();
});