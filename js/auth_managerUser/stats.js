document.addEventListener('DOMContentLoaded', function () {
    // Function to render statistics and upcoming trips
    function renderStatsAndTrips() {
        // Retrieve data from localStorage
        const tickets = JSON.parse(localStorage.getItem('tickets')) || [];
        const trips = JSON.parse(localStorage.getItem('trips')) || [];

        // Calculate statistics (count only paid tickets)
        let totalTickets = 0;
        let totalRevenue = 0;

        tickets.forEach(ticket => {
            if (ticket.status === 'paid') {
                totalTickets++;
                const price = parseFloat(ticket.price.replace('₫', '').replace(',', ''));
                totalRevenue += price;
            }
        });

        // Format currency for Vietnamese Dong
        const formatCurrency = (amount) => {
            return amount.toLocaleString('vi-VN') + '₫';
        };

        // Update stats-grid
        const statsGrid = document.querySelector('.stats-grid');
        if (statsGrid) {
            statsGrid.innerHTML = `
                <div class="stats-card">
                    <p class="stats-label">Tổng số vé đã bán</p>
                    <p class="stats-value">${totalTickets}</p>
                </div>
                <div class="stats-card">
                    <p class="stats-label">Tổng doanh thu</p>
                    <p class="stats-value">${formatCurrency(totalRevenue)}</p>
                </div>
            `;
        }

        // Render upcoming trips
        const upcomingTripsTableBody = document.querySelector('#upcoming-trips-table-body');
        if (upcomingTripsTableBody) {
            upcomingTripsTableBody.innerHTML = '';
            const upcomingTrips = trips.filter(trip => trip.status === 'upcoming');
            if (upcomingTrips.length === 0) {
                upcomingTripsTableBody.innerHTML = `
                    <tr>
                        <td colspan="5">Không có chuyến xe sắp chạy.</td>
                    </tr>
                `;
            } else {
                upcomingTrips.forEach(trip => {
                    // Count paid tickets for this trip
                    const paidTickets = tickets.filter(
                        ticket => ticket.tripId === trip.tripId && ticket.status === 'paid'
                    ).length;
                    // Calculate empty seats
                    const emptySeats = trip.seats - paidTickets;
                    const row = document.createElement('tr');
                    row.innerHTML = `
                        <td>${trip.tripId}</td>
                        <td>${trip.busCompany}</td>
                        <td>${trip.route}</td>
                        <td>${trip.departureTime}</td>
                        <td>${emptySeats}</td>
                    `;
                    upcomingTripsTableBody.appendChild(row);
                });
            }
        }
    }

    // Initial render
    renderStatsAndTrips();

    // Listen for storage changes to update stats and trips
    window.addEventListener('storage', function (event) {
        if (event.key === 'tickets' || event.key === 'trips') {
            renderStatsAndTrips();
        }
    });

    // Fallback: Re-render after form submissions
    const ticketForm = document.getElementById('add-ticket-form');
    if (ticketForm) {
        ticketForm.addEventListener('submit', function () {
            setTimeout(renderStatsAndTrips, 100); // Delay to ensure localStorage update
        });
    }

    const tripForm = document.getElementById('add-trip-form');
    if (tripForm) {
        tripForm.addEventListener('submit', function () {
            setTimeout(renderStatsAndTrips, 100); // Delay to ensure localStorage update
        });
    }
});