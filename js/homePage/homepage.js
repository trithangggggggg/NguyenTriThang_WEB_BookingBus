function toggleMenu() {
  const menu = document.getElementById('menu');
  const overlay = document.getElementById('overlay');
  menu.classList.toggle('active');
  overlay.classList.toggle('active');
}

$(function () {
  $("#departure-date").datepicker({
      dateFormat: "dd-mm-yy",
      minDate: 0,
      showOtherMonths: true,
      selectOtherMonths: true,
      showAnim: "slideDown",
      changeMonth: true,
      changeYear: true,
      onSelect: function(dateText) {
          // Lưu ngày được chọn vào localStorage
          localStorage.setItem('bookTicketDate', dateText);
          // Lưu vào lastSearch để đồng bộ với trang bookTicket
          const lastSearch = JSON.parse(localStorage.getItem('lastSearch')) || {};
          lastSearch.date = dateText;
          localStorage.setItem('lastSearch', JSON.stringify(lastSearch));
      }
  });

  function resetSearchForm() {
      const departureSelect = document.getElementById('departure');
      const destinationSelect = document.getElementById('destination');
      if (departureSelect) departureSelect.selectedIndex = 0;
      if (destinationSelect) destinationSelect.selectedIndex = 0;
      
      const dateInput = document.getElementById('departure-date');
      if (dateInput) {
          dateInput.value = '';
          $("#departure-date").datepicker('setDate', null);
      }
      
      localStorage.removeItem('bookTicketDate');
      localStorage.removeItem('lastSearch');
  }
  resetSearchForm();

  const savedDate = localStorage.getItem('bookTicketDate');
  if (savedDate) {
      $("#departure-date").datepicker('setDate', savedDate);
  }
});

function scrollSlider(sliderId, direction) {
  const slider = document.getElementById(sliderId);
  const cardWidth = slider.querySelector('.route-card, .bus-card, .promo-banner').offsetWidth;
  const gap = 15;
  const scrollAmount = (cardWidth + gap) * direction;
  slider.scrollBy({ left: scrollAmount, behavior: 'smooth' });
}

// Hàm này sẽ được gọi sau khi đặt vé thành công hoặc khi gọi saveTrip
function saveUserBookingHistory(departure, destination, date, seat, ticketId, price) {
    console.log('=== BẮT ĐẦU LƯU LỊCH SỬ VÉ ===');
    console.log('Dữ liệu đầu vào:', { departure, destination, date, seat, ticketId, price });
    
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser || !currentUser.userId) {
        console.error('Lỗi: Không tìm thấy currentUser hoặc userId');
        return;
    }

    try {
        // Tạo key riêng cho mỗi user
        const userHistoryKey = `bookingHistory_${currentUser.userId}`;
        console.log('Key lưu trữ:', userHistoryKey);
        
        // Lấy lịch sử cũ của user
        let userHistory = [];
        const savedHistory = localStorage.getItem(userHistoryKey);
        console.log('Dữ liệu cũ từ localStorage:', savedHistory);
        
        if (savedHistory) {
            try {
                userHistory = JSON.parse(savedHistory);
                if (!Array.isArray(userHistory)) {
                    console.error('Dữ liệu cũ không phải là mảng, khởi tạo lại mảng mới');
                    userHistory = [];
                }
                console.log('Dữ liệu cũ sau khi parse:', userHistory);
            } catch (e) {
                console.error('Lỗi parse user history:', e);
                userHistory = [];
            }
        }

        // Kiểm tra vé trùng lặp
        const existingTicketIndex = userHistory.findIndex(ticket => 
            ticket.ticketId === ticketId && 
            ticket.seat === seat && 
            ticket.date === date
        );
        console.log('Vị trí vé trùng lặp:', existingTicketIndex);

        if (existingTicketIndex === -1) {
            // Thêm vé mới
            const newTicket = {
                departure,
                destination,
                date,
                seat,
                ticketId,
                price,
                bookingTime: new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' }),
                status: 'Đã xác nhận'
            };
            userHistory.push(newTicket);
            
            // Lưu lại vào localStorage
            const historyToSave = JSON.stringify(userHistory);
            console.log('Dữ liệu mới sẽ lưu:', historyToSave);
            localStorage.setItem(userHistoryKey, historyToSave);
            
            // Kiểm tra lại sau khi lưu
            const verifyData = localStorage.getItem(userHistoryKey);
            console.log('Dữ liệu sau khi lưu:', verifyData);
            
            if (verifyData === historyToSave) {
                console.log('Đã lưu lịch sử đặt vé thành công:', newTicket);
            } else {
                console.error('Lỗi: Dữ liệu không được lưu đúng cách');
            }
        } else {
            console.log('Vé đã tồn tại với ticketId:', ticketId);
        }
    } catch (error) {
        console.error('Lỗi khi lưu bookingHistory:', error);
    }
}

// Thêm hàm để kiểm tra và khôi phục dữ liệu
function checkAndRestoreBookingHistory() {
    console.log('=== KIỂM TRA VÀ KHÔI PHỤC DỮ LIỆU ===');
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser || !currentUser.userId) {
        console.error('Không tìm thấy thông tin người dùng');
        return;
    }

    const userHistoryKey = `bookingHistory_${currentUser.userId}`;
    const savedHistory = localStorage.getItem(userHistoryKey);
    
    if (!savedHistory) {
        console.log('Không tìm thấy dữ liệu lịch sử, thử khôi phục từ tickets');
        
        // Lấy danh sách vé từ localStorage
        const tickets = JSON.parse(localStorage.getItem('tickets')) || [];
        const userTickets = tickets.filter(ticket => 
            ticket.customerId && 
            ticket.customerId.startsWith('KH') && 
            ticket.status === 'paid'
        );

        if (userTickets.length > 0) {
            console.log('Tìm thấy vé của người dùng:', userTickets);
            
            // Chuyển đổi dữ liệu vé thành lịch sử
            const bookingHistory = userTickets.map(ticket => ({
                departure: ticket.pickup || 'N/A',
                destination: ticket.dropoff || 'N/A',
                date: ticket.bookingTime || 'N/A',
                seat: ticket.seatPosition || 'N/A',
                ticketId: ticket.ticketId || 'N/A',
                price: ticket.price || 'N/A',
                bookingTime: ticket.bookingTime || 'N/A',
                status: 'Đã xác nhận'
            }));

            // Lưu vào localStorage
            localStorage.setItem(userHistoryKey, JSON.stringify(bookingHistory));
            console.log('Đã khôi phục lịch sử đặt vé:', bookingHistory);
        } else {
            console.log('Không tìm thấy vé nào để khôi phục');
        }
    } else {
        console.log('Dữ liệu lịch sử đã tồn tại:', savedHistory);
    }
}

// Hàm lấy lịch sử vé của user hiện tại
function getCurrentUserBookingHistory() {
    console.log('=== LẤY LỊCH SỬ VÉ ===');
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    console.log('Thông tin người dùng:', currentUser);
    
    if (!currentUser || !currentUser.userId) {
        console.log('Không tìm thấy currentUser hoặc userId');
        return [];
    }

    try {
        const userHistoryKey = `bookingHistory_${currentUser.userId}`;
        console.log('Key lấy dữ liệu:', userHistoryKey);
        
        const savedHistory = localStorage.getItem(userHistoryKey);
        console.log('Dữ liệu từ localStorage:', savedHistory);
        
        let userHistory = [];
        if (savedHistory) {
            try {
                userHistory = JSON.parse(savedHistory);
                if (!Array.isArray(userHistory)) {
                    console.error('Dữ liệu không phải là mảng, khởi tạo lại mảng mới');
                    userHistory = [];
                }
                console.log('Dữ liệu sau khi parse:', userHistory);
            } catch (e) {
                console.error('Lỗi parse user history:', e);
                userHistory = [];
            }
        }
        
        // Kiểm tra và sửa dữ liệu nếu cần
        userHistory = userHistory.map(ticket => {
            // Đảm bảo tất cả các trường cần thiết đều tồn tại
            return {
                departure: ticket.departure || 'N/A',
                destination: ticket.destination || 'N/A',
                date: ticket.date || 'N/A',
                seat: ticket.seat || 'N/A',
                ticketId: ticket.ticketId || 'N/A',
                price: ticket.price || 'N/A',
                bookingTime: ticket.bookingTime || 'N/A',
                status: ticket.status || 'Đã xác nhận'
            };
        });
        
        console.log('Lịch sử đặt vé của người dùng sau khi xử lý:', userHistory);
        return userHistory;
    } catch (error) {
        console.error('Lỗi khi lấy bookingHistory:', error);
        return [];
    }
}

// Gắn sự kiện cho nút lịch sử
function attachHistoryButtonEvents() {
    console.log('=== GẮN SỰ KIỆN CHO NÚT LỊCH SỬ ===');
    const historyButtons = document.querySelectorAll('[data-action="show-history"]');
    console.log('Số lượng nút lịch sử tìm thấy:', historyButtons.length);
    historyButtons.forEach((button, index) => {
        console.log('Đang gắn sự kiện cho nút thứ', index + 1);
        button.addEventListener('click', function(e) {
            console.log('Nút lịch sử được click!');
            e.preventDefault();
            showBookingHistory();
        });
    });
}

// Gọi hàm kiểm tra khi trang load
document.addEventListener('DOMContentLoaded', function() {
    console.log('=== TRANG ĐÃ LOAD XONG ===');
    attachHistoryButtonEvents();
    checkAndRestoreBookingHistory();
});

// Gọi hàm kiểm tra sau khi đăng nhập
window.addEventListener('userLoggedIn', function() {
    console.log('=== NGƯỜI DÙNG ĐÃ ĐĂNG NHẬP ===');
    attachHistoryButtonEvents();
    checkAndRestoreBookingHistory();
});

// Hàm hiển thị lịch sử vé
function showBookingHistory() {
    console.log('=== HIỂN THỊ LỊCH SỬ VÉ ===');
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    console.log('Thông tin người dùng hiện tại:', currentUser);

    if (!currentUser || !currentUser.userId) {
        if (typeof Swal !== 'undefined') {
            Swal.fire({
                icon: 'warning',
                title: 'Cần đăng nhập',
                text: 'Bạn cần đăng nhập để xem lịch sử đặt vé!'
            });
        } else {
            alert('Bạn cần đăng nhập để xem lịch sử đặt vé!');
        }
        return;
    }

    // Lấy lịch sử vé
    const userHistory = getCurrentUserBookingHistory();
    console.log('Lịch sử vé sau khi lấy:', userHistory);

    if (!userHistory || userHistory.length === 0) {
        if (typeof Swal !== 'undefined') {
            Swal.fire({
                icon: 'info',
                title: 'Chưa có lịch sử',
                text: 'Bạn chưa có lịch sử đặt vé nào!'
            });
        } else {
            alert('Bạn chưa có lịch sử đặt vé nào!');
        }
        return;
    }

    // Sắp xếp theo thời gian đặt vé (mới nhất trước)
    userHistory.sort((a, b) => {
        try {
            const dateA = new Date(a.bookingTime.split(' ')[1].split('/').reverse().join('-') + ' ' + a.bookingTime.split(' ')[0]);
            const dateB = new Date(b.bookingTime.split(' ')[1].split('/').reverse().join('-') + ' ' + b.bookingTime.split(' ')[0]);
            return dateB - dateA;
        } catch (e) {
            console.error('Lỗi khi sắp xếp thời gian:', e);
            return 0;
        }
    });

    // Tạo HTML cho bảng
    let html = '<div class="history-container">';
    html += '<div class="history-header">';
    html += '<h3>Lịch sử đặt vé</h3>';
    html += '<button class="clear-history-btn" onclick="clearBookingHistory()">Xóa lịch sử</button>';
    html += '</div>';
    html += '<table class="history-table">';
    html += '<thead><tr><th>Điểm đi</th><th>Điểm đến</th><th>Ngày đi</th><th>Số ghế</th><th>Mã vé</th><th>Giá vé</th><th>Thời gian đặt</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>';
    html += '<tbody>';
    
    userHistory.forEach((ticket) => {
        // Format giá vé
        const formattedPrice = typeof ticket.price === 'string' ? ticket.price : `${ticket.price}₫`;
        
        html += `<tr>
            <td>${ticket.departure || 'N/A'}</td>
            <td>${ticket.destination || 'N/A'}</td>
            <td>${ticket.date || 'N/A'}</td>
            <td>${ticket.seat || 'N/A'}</td>
            <td>${ticket.ticketId || 'N/A'}</td>
            <td>${formattedPrice}</td>
            <td>${ticket.bookingTime || 'N/A'}</td>
            <td><span class="status-badge ${ticket.status === 'Đã xác nhận' ? 'confirmed' : 'pending'}">${ticket.status || 'Đã xác nhận'}</span></td>
            <td>
                <button class="remove-ticket-btn" onclick="removeTicketFromHistory('${ticket.ticketId}')">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>`;
    });
    
    html += '</tbody></table></div>';

    // Thêm CSS
    const style = document.createElement('style');
    style.textContent = `
        .history-container {
            padding: 20px;
            max-height: 70vh;
            overflow-y: auto;
            background: #fff;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .history-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
        }
        .clear-history-btn {
            padding: 8px 16px;
            background-color: #dc3545;
            color: white;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            font-size: 14px;
        }
        .clear-history-btn:hover {
            background-color: #c82333;
        }
        .history-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 10px;
            font-size: 14px;
        }
        .history-table th, .history-table td {
            border: 1px solid #ddd;
            padding: 12px 8px;
            text-align: left;
        }
        .history-table th {
            background-color: #f5f5f5;
            font-weight: bold;
            color: #333;
        }
        .history-table tr:nth-child(even) {
            background-color: #f9f9f9;
        }
        .history-table tr:hover {
            background-color: #f0f0f0;
        }
        .status-badge {
            padding: 4px 8px;
            border-radius: 4px;
            font-size: 12px;
            font-weight: 500;
        }
        .status-badge.confirmed {
            background-color: #e6f4ea;
            color: #1e7e34;
        }
        .status-badge.pending {
            background-color: #fff3cd;
            color: #856404;
        }
        .history-container h3 {
            margin: 0;
            color: #333;
            font-size: 18px;
        }
        .remove-ticket-btn {
            padding: 4px 8px;
            background-color: #dc3545;
            color: white;
            border: none;
            border-radius: 4px;
            cursor: pointer;
        }
        .remove-ticket-btn:hover {
            background-color: #c82333;
        }
    `;
    document.head.appendChild(style);

    if (typeof Swal !== 'undefined') {
        Swal.fire({
            title: 'Lịch sử đặt vé',
            html: html,
            icon: 'info',
            width: '1000px',
            customClass: {
                container: 'history-modal'
            },
            showCloseButton: true,
            showConfirmButton: false,
            didOpen: () => {
                // Thêm sự kiện cho nút xóa
                document.querySelectorAll('.remove-ticket-btn').forEach(btn => {
                    btn.addEventListener('click', function() {
                        const ticketId = this.getAttribute('onclick').match(/'([^']+)'/)[1];
                        Swal.fire({
                            title: 'Xác nhận xóa',
                            text: 'Bạn có chắc chắn muốn xóa vé này khỏi lịch sử?',
                            icon: 'warning',
                            showCancelButton: true,
                            confirmButtonText: 'Xóa',
                            cancelButtonText: 'Hủy'
                        }).then((result) => {
                            if (result.isConfirmed) {
                                removeTicketFromHistory(ticketId);
                                showBookingHistory(); // Cập nhật lại bảng
                            }
                        });
                    });
                });
            }
        });
    } else {
        alert(html.replace(/<[^>]+>/g, ''));
    }
}

// Thêm hàm xóa lịch sử vé
function clearBookingHistory() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser || !currentUser.userId) {
        console.error('Không tìm thấy thông tin người dùng');
        return;
    }

    const userHistoryKey = `bookingHistory_${currentUser.userId}`;
    localStorage.removeItem(userHistoryKey);
    console.log('Đã xóa lịch sử đặt vé');
}

// Thêm hàm xóa một vé cụ thể
function removeTicketFromHistory(ticketId) {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser || !currentUser.userId) {
        console.error('Không tìm thấy thông tin người dùng');
        return;
    }

    const userHistoryKey = `bookingHistory_${currentUser.userId}`;
    const userHistory = getCurrentUserBookingHistory();
    
    if (!userHistory || userHistory.length === 0) {
        console.log('Không có lịch sử vé để xóa');
        return;
    }

    const updatedHistory = userHistory.filter(ticket => ticket.ticketId !== ticketId);
    localStorage.setItem(userHistoryKey, JSON.stringify(updatedHistory));
    console.log('Đã xóa vé khỏi lịch sử:', ticketId);
}

// Gán các hàm vào window
window.saveUserBookingHistory = saveUserBookingHistory;
window.showBookingHistory = showBookingHistory;
window.clearBookingHistory = clearBookingHistory;
window.removeTicketFromHistory = removeTicketFromHistory;
window.checkAndRestoreBookingHistory = checkAndRestoreBookingHistory;