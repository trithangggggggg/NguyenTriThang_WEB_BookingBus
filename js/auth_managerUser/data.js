// Dữ liệu ban đầu
const initialTrips = [
    {
        tripId: 'CX001',
        busId: '29B-12345',
        busCompany: 'Nhà xe Hạnh Phúc',
        route: 'Hà Nội - Hải Phòng',
        departureTime: '2025-05-10 08:00',
        seats: 29,
        price: '150,000₫',
        status: 'running'
    },
    {
        tripId: 'CX002',
        busId: '29B-54321',
        busCompany: 'Nhà xe Tế Tiêu',
        route: 'Hà Nội - Hải Phòng',
        departureTime: '2025-05-20 14:30',
        seats: 16,
        price: '120,000₫',
        status: 'upcoming'
    },
];

const initialBuses = [
    {
        busId: '29B-12345',
        busCompany: 'Nhà xe Hạnh Phúc',
        type: '29 chỗ',
        seats: 29,
        driver: 'Nguyễn Văn Ánh',
        status: 'active'
    },
    {
        busId: '29B-54321',
        busCompany: 'Nhà xe Tế Tiêu',
        type: '16 chỗ',
        seats: 16,
        driver: 'Phạm Quốc Lộc',
        status: 'maintenance'
    }
];

const initialTickets = [
    {
        ticketId: 'V001',
        tripId: 'CX001',
        busId: '29B-12345',
        seatPosition: 12,
        customerName: 'Lê Văn C',
        customerId: 'KH001',
        phone: '0987654321',
        pickup: 'Bến Mỹ Đình',
        dropoff: 'Bến Hải Phòng',
        price: '150,000₫',
        status: 'paid',
        bookingTime: '2024-06-05 09:30'
    },
    {
        ticketId: 'V002',
        tripId: 'CX002',
        busId: '29B-54321',
        seatPosition: 5,
        customerName: 'Phạm Thị D',
        customerId: 'KH002',
        phone: '0912345678',
        pickup: 'Bến Gia Lâm',
        dropoff: 'Bến Quảng Ninh',
        price: '120,000₫',
        status: 'voided',
        bookingTime: '2024-06-06 15:00'
    }
];

const initialCustomers = [
    {
        customerId: 'KH001',
        name: 'Nguyễn Văn E',
        phone: '0988123456',
        bookingHistory: 'V001 - CX001, V005 - CX002',
        totalSpent: '270,000₫',
        usualPickup: 'Bến Mỹ Đình',
        usualDropoff: 'Bến Hải Phòng'
    },
    {
        customerId: 'KH002',
        name: 'Trần Thị F',
        phone: '0912345679',
        bookingHistory: 'V003 - CX003',
        totalSpent: '200,000₫',
        usualPickup: 'Bến Gia Lâm',
        usualDropoff: 'Bến Quảng Ninh'
    }
];

const initialUsers = [
    {
        email: "user@gmail.com",
        password: "010101",
        userId: 1746694387912,
        userName: "User",
    }
];

const initialAccounts = [
    {
        username: 'admin01',
        fullName: 'Nguyễn Trí Thắng',
        role: 'Admin chính',
        email: 'thang@gmail.com',
        password: '010101',
        status: 'enabled'
    },
];


// Khởi tạo dữ liệu từ localStorage hoặc dữ liệu ban đầu
let trips = JSON.parse(localStorage.getItem('trips')) || initialTrips;
let buses = JSON.parse(localStorage.getItem('buses')) || initialBuses;
let tickets = JSON.parse(localStorage.getItem('tickets')) || initialTickets;
let customers = JSON.parse(localStorage.getItem('customers')) || initialCustomers;
let accounts = JSON.parse(localStorage.getItem('accounts')) || initialAccounts;
let users = JSON.parse(localStorage.getItem('users')) || initialUsers;

// Lưu dữ liệu ban đầu vào localStorage nếu chưa có
localStorage.setItem('trips', JSON.stringify(trips));
localStorage.setItem('buses', JSON.stringify(buses));
localStorage.setItem('tickets', JSON.stringify(tickets));
localStorage.setItem('customers', JSON.stringify(customers));
localStorage.setItem('accounts', JSON.stringify(accounts));
localStorage.setItem('users', JSON.stringify(users));