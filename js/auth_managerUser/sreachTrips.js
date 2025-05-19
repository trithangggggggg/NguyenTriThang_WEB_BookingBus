document.addEventListener('DOMContentLoaded', () => {
    // Select DOM elements
    const searchInput = document.getElementById('trip-query-input');
    const searchButton = document.getElementById('trip-search-button');
    const tripsTableBody = document.getElementById('trips-table-body');

    // Load trips from localStorage
    let trips = JSON.parse(localStorage.getItem('trips')) || [];

    // Function to render trips in the table
    function renderTrips(filteredTrips) {
        tripsTableBody.innerHTML = ''; // Clear table body
        filteredTrips.forEach(trip => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${trip.tripId}</td>
                <td>${trip.busCompany}</td>
                <td>${trip.route}</td>
                <td>${trip.departureTime}</td>
                <td>${trip.seats}</td>
                <td>${trip.price}</td>
                <td>${getStatusText(trip.status)}</td>
                <td>
                    <button class="edit-button" data-trip-id="${trip.tripId}"><i class="fas fa-edit"></i></button>
                    <button class="delete-button" data-trip-id="${trip.tripId}"><i class="fas fa-trash-alt"></i></button>
                </td>
            `;
            tripsTableBody.appendChild(row);
        });
    }

    // Function to convert status code to display text
    function getStatusText(status) {
        switch (status) {
            case 'upcoming': return 'Sắp chạy';
            case 'running': return 'Đang chạy';
            case 'canceled': return 'Hủy';
            default: return status;
        }
    }

    // Function to search trips by tripId
    function searchTrips(query) {
        query = query.trim().toUpperCase();
        if (query === '') {
            renderTrips(trips); // Show all trips if query is empty
        } else {
            const filteredTrips = trips.filter(trip => 
                trip.tripId.toUpperCase().includes(query)
            );
            renderTrips(filteredTrips);
        }
    }

    // Event listener for search button click
    searchButton.addEventListener('click', () => {
        const query = searchInput.value;
        searchTrips(query);
    });

    // Event listener for Enter key in search input
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const query = searchInput.value;
            searchTrips(query);
        }
    });

    // Initial render of all trips
    renderTrips(trips);
});