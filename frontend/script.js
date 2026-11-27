const API_URL = 'http://127.0.0.1:5000/api/members';

let teamMembers = [];


// FETCH TEAM MEMBERS
async function fetchMembers() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error('Failed to fetch team members');
        }

        teamMembers = await response.json();

        displayMembers(teamMembers);
        updateStatistics();

    } catch (error) {
        console.error('Error:', error);

        document.getElementById('team-list').innerHTML =
            '<p>Unable to load team members. Please check the server.</p>';
    }
}


// DISPLAY TEAM MEMBERS
function displayMembers(members) {

    const teamList = document.getElementById('team-list');

    if (members.length === 0) {
        teamList.innerHTML = '<p>No team members found.</p>';
        return;
    }

    teamList.innerHTML = members.map(member => {

        const isAvailable = Boolean(member.available);

        return `
            <div class="member-card">

                <div class="member-info">

                    <div class="member-avatar">
                        <img src="${member.image_url}" alt="${member.name}">
                    </div>

                    <div>
                        <h3>${member.name}</h3>
                        <p>${member.role}</p>
                    </div>

                </div>

                <div class="member-footer">

                    <span class="status ${isAvailable ? 'available' : 'busy'}">
                        ${isAvailable ? '● AVAILABLE' : '● BUSY'}
                    </span>

                    <label class="toggle">

                        <input
                            type="checkbox"
                            ${isAvailable ? 'checked' : ''}
                            onchange="toggleAvailability(${member.id}, this.checked)"
                        >

                        <span class="slider"></span>

                    </label>

                </div>

            </div>
        `;

    }).join('');
}


// UPDATE DASHBOARD STATISTICS
function updateStatistics() {

    const total = teamMembers.length;

    const available = teamMembers.filter(
        member => Boolean(member.available)
    ).length;

    const busy = total - available;

    document.getElementById('total-members').textContent = total;

    document.getElementById('available-count').textContent = available;

    document.getElementById('busy-count').textContent = busy;
}


// TOGGLE AVAILABILITY
async function toggleAvailability(memberId, status) {

    try {

        const response = await fetch(`${API_URL}/${memberId}`, {

            method: 'PUT',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({
                available: status
            })

        });

        if (!response.ok) {
            throw new Error('Failed to update availability');
        }

        // Update local data
        const member = teamMembers.find(
            member => member.id === memberId
        );

        if (member) {
            member.available = status ? 1 : 0;
        }

        // Refresh dashboard
        applyFilters();
        updateStatistics();

    } catch (error) {

        console.error('Error updating availability:', error);

        alert('Could not update availability. Please try again.');

        fetchMembers();
    }
}


// SEARCH AND FILTER
function applyFilters() {

    const searchValue = document.getElementById('search-input')
        .value.toLowerCase();

    const filterValue = document.getElementById('filter-status').value;

    let filteredMembers = teamMembers.filter(member => {

        const matchesSearch =
            member.name.toLowerCase().includes(searchValue) ||
            member.role.toLowerCase().includes(searchValue);

        const isAvailable = Boolean(member.available);

        const matchesFilter =
            filterValue === 'all' ||
            (filterValue === 'available' && isAvailable) ||
            (filterValue === 'busy' && !isAvailable);

        return matchesSearch && matchesFilter;

    });

    displayMembers(filteredMembers);
}


// EVENT LISTENERS
document.getElementById('search-input')
    .addEventListener('input', applyFilters);

document.getElementById('filter-status')
    .addEventListener('change', applyFilters);


// LOAD DATA WHEN PAGE OPENS
fetchMembers();