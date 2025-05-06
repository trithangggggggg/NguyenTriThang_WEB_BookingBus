// document.addEventListener('DOMContentLoaded', function () {
//     let initialTrips = [
//         {
//             tripId: 'CX001',
//             busCompany: 'Nhà xe Hạnh Phúc',
//             route: 'Hà Nội - Hải Phòng',
//             departureTime: '2024-06-10 08:00',
//             seats: 29,
//             price: '150,000₫',
//             status: 'running'
//         },
//         {
//             tripId: 'CX002',
//             busCompany: 'Nhà xe An Bình',
//             route: 'Hà Nội - Quảng Ninh',
//             departureTime: '2024-06-11 14:30',
//             seats: 16,
//             price: '120,000₫',
//             status: 'upcoming'
//         },
//         {
//             tripId: 'CX003',
//             busCompany: 'Nhà xe Thành Công',
//             route: 'Hà Nội - Thanh Hóa',
//             departureTime: '2024-06-09 10:00',
//             seats: 45,
//             price: '200,000₫',
//             status: 'canceled'
//         }
//     ];

//     let initialBuses = [
//         {
//             busId: '29B-12345',
//             type: '29 chỗ',
//             seats: 29,
//             driver: 'Nguyễn Văn A',
//             status: 'active'
//         },
//         {
//             busId: '16B-54321',
//             type: '16 chỗ',
//             seats: 16,
//             driver: 'Trần Thị B',
//             status: 'maintenance'
//         }
//     ];

//     let initialTickets = [
//         {
//             ticketId: 'V001',
//             tripId: 'CX001',
//             busId: '29B-12345',
//             seatPosition: 12,
//             customerName: 'Lê Văn C',
//             phone: '0987654321',
//             pickup: 'Bến Mỹ Đình',
//             dropoff: 'Bến Hải Phòng',
//             price: '150,000₫',
//             status: 'paid',
//             bookingTime: '2024-06-05 09:30'
//         },
//         {
//             ticketId: 'V002',
//             tripId: 'CX002',
//             busId: '16B-54321',
//             seatPosition: 5,
//             customerName: 'Phạm Thị D',
//             phone: '0912345678',
//             pickup: 'Bến Gia Lâm',
//             dropoff: 'Bến Quảng Ninh',
//             price: '120,000₫',
//             status: 'voided',
//             bookingTime: '2024-06-06 15:00'
//         }
//     ];

//     let initialCustomers = [
//         {
//             customerId: 'KH001',
//             name: 'Nguyễn Văn E',
//             phone: '0988123456',
//             bookingHistory: 'V001 - CX001, V005 - CX002',
//             totalSpent: '270,000₫',
//             usualPickup: 'Bến Mỹ Đình',
//             usualDropoff: 'Bến Hải Phòng'
//         },
//         {
//             customerId: 'KH002',
//             name: 'Trần Thị F',
//             phone: '0912345679',
//             bookingHistory: 'V003 - CX003',
//             totalSpent: '200,000₫',
//             usualPickup: 'Bến Gia Lâm',
//             usualDropoff: 'Bến Quảng Ninh'
//         }
//     ];

//     let initialAccounts = [
//         {
//             username: 'admin01',
//             fullName: 'Nguyễn Trí Thắng',
//             role: 'Admin chính',
//             email: 'thang@gmail.com',
//             password: '010101',
//             status: 'enabled'
//         },
//         {
//             username: 'nvbanve01',
//             fullName: 'Trần Văn B',
//             role: 'Nhân viên bán vé',
//             email: 'locne@gmail.com',
//             password: '020202',
//             status: 'disabled'
//         }
//     ];

//     // Khởi tạo dữ liệu từ localStorage hoặc dữ liệu ban đầu
//     let trips = JSON.parse(localStorage.getItem('trips')) || initialTrips;
//     let buses = JSON.parse(localStorage.getItem('buses')) || initialBuses;
//     let tickets = JSON.parse(localStorage.getItem('tickets')) || initialTickets;
//     let customers = JSON.parse(localStorage.getItem('customers')) || initialCustomers;
//     let accounts = JSON.parse(localStorage.getItem('accounts')) || initialAccounts;

//     // Lưu dữ liệu ban đầu vào localStorage nếu chưa có
//     localStorage.setItem('trips', JSON.stringify(trips));
//     localStorage.setItem('buses', JSON.stringify(buses));
//     localStorage.setItem('tickets', JSON.stringify(tickets));
//     localStorage.setItem('customers', JSON.stringify(customers));
//     localStorage.setItem('accounts', JSON.stringify(accounts));

//     // Biến theo dõi trạng thái chỉnh sửa
//     let editIndex = -1; // -1: thêm mới, >=0: chỉnh sửa tại chỉ số

//     // Hàm render bảng
//     function renderTrips() {
//         let tbody = document.querySelector('#trips-table-body');
//         tbody.innerHTML = '';
//         trips.forEach((trip, index) => {
//             let row = document.createElement('tr');
//             row.innerHTML = `
//             <td>${trip.tripId}</td>
//             <td>${trip.busCompany}</td>
//             <td>${trip.route}</td>
//             <td>${trip.departureTime}</td>
//             <td>${trip.seats}</td>
//             <td>${trip.price}</td>
//             <td>
//               <span class="status-badge status-${trip.status}">
//                 <i class="${trip.status === 'running' ? 'fas fa-play-circle' : trip.status === 'upcoming' ? 'far fa-clock' : 'fas fa-ban'}"></i>
//                 ${trip.status === 'running' ? 'Đang chạy' : trip.status === 'upcoming' ? 'Sắp chạy' : 'Hủy'}
//               </span>
//             </td>
//             <td class="action-column">
//               <button class="edit-button" title="Sửa chuyến"><i class="fas fa-edit"></i></button>
//               <button class="delete-button" title="Xóa chuyến"><i class="fas fa-trash-alt"></i></button>
//             </td>
//           `;
//             // Thêm sự kiện cho nút chỉnh sửa
//             row.querySelector('.edit-button').onclick = function () {
//                 editTrip(index);
//             };
//             // Thêm sự kiện cho nút xóa
//             row.querySelector('.delete-button').onclick = function () {
//                 deleteTrip(index);
//             };
//             tbody.appendChild(row);
//         });
//     }

//     function renderBuses() {
//         let tbody = document.querySelector('#buses-table-body');
//         tbody.innerHTML = '';
//         buses.forEach(bus => {
//             let row = document.createElement('tr');
//             row.innerHTML = `
//             <td>${bus.busId}</td>
//             <td>${bus.type}</td>
//             <td>${bus.seats}</td>
//             <td>${bus.driver}</td>
//             <td>
//               <span class="status-badge status-${bus.status}">
//                 <i class="${bus.status === 'active' ? 'fas fa-check-circle' : 'fas fa-tools'}"></i>
//                 ${bus.status === 'active' ? 'Đang hoạt động' : 'Bảo trì'}
//               </span>
//             </td>
//             <td class="action-column">
//               <button class="edit-button" title="Sửa xe"><i class="fas fa-edit"></i></button>
//               <button class="delete-button" title="Xóa xe"><i class="fas fa-trash-alt"></i></button>
//             </td>
//           `;
//             tbody.appendChild(row);
//         });
//     }

//     function renderTickets() {
//         let tbody = document.querySelector('#tickets-table-body');
//         tbody.innerHTML = '';
//         tickets.forEach(ticket => {
//             let row = document.createElement('tr');
//             row.innerHTML = `
//             <td>${ticket.ticketId}</td>
//             <td>${ticket.tripId}</td>
//             <td>${ticket.busId}</td>
//             <td>${ticket.seatPosition}</td>
//             <td>${ticket.customerName}</td>
//             <td>${ticket.phone}</td>
//             <td>${ticket.pickup}</td>
//             <td>${ticket.dropoff}</td>
//             <td>${ticket.price}</td>
//             <td>
//               <span class="status-badge status-${ticket.status}">
//                 <i class="${ticket.status === 'paid' ? 'fas fa-check-circle' : 'fas fa-ban'}"></i>
//                 ${ticket.status === 'paid' ? 'Đã thanh toán' : 'Đã hủy'}
//               </span>
//             </td>
//             <td>${ticket.bookingTime}</td>
//             <td class="action-column">
//               <button class="edit-button" title="Sửa vé"><i class="fas fa-edit"></i></button>
//               <button class="cancel-button" title="Hủy vé"><i class="fas fa-trash-alt"></i></button>
//             </td>
//           `;
//             tbody.appendChild(row);
//         });
//     }

//     function renderCustomers() {
//         let tbody = document.querySelector('#customers-table-body');
//         tbody.innerHTML = '';
//         customers.forEach(customer => {
//             let row = document.createElement('tr');
//             row.innerHTML = `
//             <td>${customer.customerId}</td>
//             <td>${customer.name}</td>
//             <td>${customer.phone}</td>
//             <td class="history-column">${customer.bookingHistory}</td>
//             <td>${customer.totalSpent}</td>
//             <td>${customer.usualPickup}</td>
//             <td>${customer.usualDropoff}</td>
//             <td class="action-column">
//               <button class="edit-button" title="Sửa khách hàng"><i class="fas fa-edit"></i></button>
//               <button class="delete-button" title="Xóa khách hàng"><i class="fas fa-trash-alt"></i></button>
//             </td>
//           `;
//             tbody.appendChild(row);
//         });
//     }

//     function renderAccounts() {
//         let tbody = document.querySelector('#accounts-table-body');
//         tbody.innerHTML = '';
//         accounts.forEach(account => {
//             let row = document.createElement('tr');
//             row.innerHTML = `
//             <td>${account.username}</td>
//             <td>${account.fullName}</td>
//             <td>${account.role}</td>
//             <td>
//               <span class="status-badge status-${account.status}">
//                 <i class="${account.status === 'enabled' ? 'fas fa-check-circle' : 'fas fa-lock'}"></i>
//                 ${account.status === 'enabled' ? 'Hoạt động' : 'Tạm khóa'}
//               </span>
//             </td>
//             <td>
//               <button class="password-button">Đổi mật khẩu</button>
//               <button class="permission-button">Phân quyền</button>
//             </td>
//             <td class="action-column">
//               <button class="delete-button" title="Xóa tài khoản"><i class="fas fa-trash-alt"></i></button>
//             </td>
//           `;
//             tbody.appendChild(row);
//         });
//     }

//     function renderUpcomingTrips() {
//         let tbody = document.querySelector('#upcoming-trips-table-body');
//         tbody.innerHTML = '';
//         let upcoming = trips.filter(trip => trip.status === 'upcoming');
//         upcoming.forEach(trip => {
//             let row = document.createElement('tr');
//             row.innerHTML = `
//             <td>${trip.tripId}</td>
//             <td>${trip.busCompany}</td>
//             <td>${trip.route}</td>
//             <td>${trip.departureTime}</td>
//             <td>${trip.seats}</td>
//           `;
//             tbody.appendChild(row);
//         });
//     }

//     // Gọi render lần đầu
//     renderTrips();
//     renderBuses();
//     renderTickets();
//     renderCustomers();
//     renderAccounts();
//     renderUpcomingTrips();

//     // Menu navigation
//     let menuItems = document.querySelectorAll('.menu-item');
//     let pageTitle = document.querySelector('.admin-page-title');
//     let sections = document.querySelectorAll('.content-section');

//     function hideAllSections() {
//         for (let i = 0; i < sections.length; i++) {
//             sections[i].style.display = 'none';
//         }
//     }

//     function showSection(sectionId) {
//         hideAllSections();
//         let section = document.getElementById(sectionId);
//         if (section) {
//             section.style.display = 'block';
//         }
//     }

//     function updatePageTitle(menu) {
//         let menuText = menu.querySelector('span').innerText;
//         pageTitle.innerText = menuText;
//     }

//     for (let i = 0; i < menuItems.length; i++) {
//         menuItems[i].onclick = function (event) {
//             event.preventDefault();
//             let sectionId = this.getAttribute('href').substring(1);
//             showSection(sectionId);
//             updatePageTitle(this);
//         };
//     }

//     showSection('chuyenxe');
//     let defaultMenu = document.querySelector('.menu-item[href="#chuyenxe"]');
//     if (defaultMenu) {
//         updatePageTitle(defaultMenu);
//     }

//     // Modal logic
//     let addTripButton = document.querySelector('#add-trip-button');
//     let modalOverlay = document.querySelector('#add-trip-modal');
//     let modalTitle = document.querySelector('#modal-title');
//     let submitButton = document.querySelector('#submit-button');
//     let closeButton = document.querySelector('#modal-close-button');
//     let cancelButton = document.querySelector('#modal-cancel-button');
//     let addTripForm = document.querySelector('#add-trip-form');

//     function showModal() {
//         modalOverlay.style.display = 'flex';
//     }

//     function hideModal() {
//         modalOverlay.style.display = 'none';
//         addTripForm.reset();
//         clearErrorMessages();
//         modalTitle.textContent = 'Thêm chuyến xe mới';
//         submitButton.textContent = 'Thêm chuyến';
//         editIndex = -1;
//     }

//     function clearErrorMessages() {
//         const errorMessages = document.querySelectorAll('.error-message');
//         errorMessages.forEach(error => error.textContent = '');
//     }

//     function validateForm() {
//         let isValid = true;
//         clearErrorMessages();

//         const fields = [
//             { id: 'trip-id', message: 'Vui lòng nhập mã chuyến' },
//             { id: 'bus-company', message: 'Vui lòng nhập tên nhà xe' },
//             { id: 'route-start', message: 'Vui lòng nhập điểm bắt đầu' },
//             { id: 'route-end', message: 'Vui lòng nhập điểm kết thúc' },
//             { id: 'departure-time', message: 'Vui lòng chọn ngày giờ khởi hành' },
//             { id: 'seats', message: 'Vui lòng nhập số ghế' },
//             { id: 'price', message: 'Vui lòng nhập giá vé' },
//             { id: 'status', message: 'Vui lòng chọn trạng thái chuyến' }
//         ];

//         fields.forEach(field => {
//             const input = document.querySelector(`#${field.id}`);
//             const errorElement = document.querySelector(`#${field.id}-error`);
//             if (!input.value.trim()) {
//                 errorElement.textContent = field.message;
//                 isValid = false;
//             }
//         });

//         return isValid;
//     }

//     function editTrip(index) {
//         let trip = trips[index];
//         editIndex = index;
//         modalTitle.textContent = 'Sửa chuyến xe';
//         submitButton.textContent = 'Lưu thay đổi';

//         // Điền dữ liệu vào form
//         document.querySelector('#trip-id').value = trip.tripId;
//         document.querySelector('#bus-company').value = trip.busCompany;

//         // Tách route thành route-start và route-end
//         let [routeStart, routeEnd] = trip.route.split(' - ');
//         document.querySelector('#route-start').value = routeStart || '';
//         document.querySelector('#route-end').value = routeEnd || '';

//         document.querySelector('#departure-time').value = trip.departureTime;
//         document.querySelector('#seats').value = trip.seats;
//         document.querySelector('#price').value = trip.price.replace('₫', '');
//         document.querySelector('#status').value = trip.status;

//         showModal();
//     }

//     function deleteTrip(index) {
//         Swal.fire({
//             title: 'Xác nhận xóa',
//             text: `Bạn có chắc muốn xóa chuyến ${trips[index].tripId}?`,
//             icon: 'warning',
//             showCancelButton: true,
//             confirmButtonColor: '#d33',
//             cancelButtonColor: '#3085d6',
//             confirmButtonText: 'Xóa',
//             cancelButtonText: 'Hủy'
//         }).then((result) => {
//             if (result.isConfirmed) {
//                 trips.splice(index, 1);
//                 localStorage.setItem('trips', JSON.stringify(trips));
//                 renderTrips();
//                 renderUpcomingTrips();
//                 Swal.fire({
//                     icon: 'success',
//                     title: 'Thành công',
//                     text: 'Chuyến xe đã được xóa!',
//                     timer: 1500,
//                     showConfirmButton: false
//                 });
//             }
//         });
//     }

//     addTripButton.onclick = function () {
//         modalTitle.textContent = 'Thêm chuyến xe mới';
//         submitButton.textContent = 'Thêm chuyến';
//         editIndex = -1;
//         addTripForm.reset();
//         clearErrorMessages();
//         showModal();
//     };

//     closeButton.onclick = function () {
//         hideModal();
//     };

//     cancelButton.onclick = function () {
//         hideModal();
//     };

//     // Xóa thông báo lỗi khi người dùng nhập dữ liệu
//     const inputs = document.querySelectorAll('#add-trip-form input, #add-trip-form select');
//     inputs.forEach(input => {
//         input.addEventListener('input', function () {
//             const errorElement = document.querySelector(`#${input.id}-error`);
//             if (errorElement) {
//                 errorElement.textContent = '';
//             }
//         });
//     });

//     addTripForm.onsubmit = function (event) {
//         event.preventDefault();

//         if (!validateForm()) {
//             return;
//         }

//         let routeStart = document.querySelector('#route-start').value;
//         let routeEnd = document.querySelector('#route-end').value;
//         let newTrip = {
//             tripId: document.querySelector('#trip-id').value,
//             busCompany: document.querySelector('#bus-company').value,
//             route: `${routeStart} - ${routeEnd}`,
//             departureTime: document.querySelector('#departure-time').value,
//             seats: parseInt(document.querySelector('#seats').value),
//             price: document.querySelector('#price').value + '₫',
//             status: document.querySelector('#status').value
//         };

//         if (editIndex === -1) {
//             trips.push(newTrip);
//         } else {
//             trips[editIndex] = newTrip;
//         }

//         localStorage.setItem('trips', JSON.stringify(trips));
//         renderTrips();
//         renderUpcomingTrips();
//         hideModal();
//     };
// });