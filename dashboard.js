document.addEventListener('DOMContentLoaded', () => {

    // --- 1. DATA (Simulated Backend Data) ---
    const recentOrders = [
        { id: 'DW-1001', client: 'Alpha Corp', service: 'Digital Retouching', status: 'In Progress', date: '2025-11-20' },
        { id: 'DW-1002', client: 'Bespoke Foods', service: 'Packaging Design', status: 'Completed', date: '2025-11-18' },
        { id: 'DW-1003', client: 'City Realty', service: 'Web & UI/UX Design', status: 'Pending', date: '2025-11-15' },
        { id: 'DW-1004', client: 'Global Finance', service: 'Brand Identity', status: 'In Progress', date: '2025-11-12' },
        { id: 'DW-1005', client: 'Event Pro', service: 'Large Format & POS', status: 'Completed', date: '2025-11-08' },
    ];

    // --- 2. Dynamic Table Injection ---
    const tableBody = document.querySelector('#recent-table tbody');

    if (tableBody) {
        // --- BACKEND INTEGRATION POINT: /api/dashboard/orders (GET) ---
        // Replace this with fetch('/api/dashboard/orders')
        recentOrders.forEach(order => {
            const row = tableBody.insertRow();
            
            // Map status to CSS class
            let statusClass = '';
            if (order.status === 'Completed') statusClass = 'status-completed';
            else if (order.status === 'In Progress') statusClass = 'status-in-progress';
            else statusClass = 'status-pending';

            row.innerHTML = `
                <td>${order.id}</td>
                <td>${order.client}</td>
                <td>${order.service}</td>
                <td class="${statusClass}">${order.status}</td>
                <td>${order.date}</td>
                <td><button class="action-btn" data-order-id="${order.id}">View Details</button></td>
            `;
        });
    }

    // --- 3. Logout Functionality ---
    const logoutBtn = document.getElementById('logout-btn');

    const handleLogout = () => {
        // --- BACKEND INTEGRATION POINT: /api/logout ---
        // Replace this with fetch('/api/logout') to clear session/token
        alert('Logging out... Session terminated.');
        window.location.href = 'index.html'; // Redirect to the main page
    };

    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }
});