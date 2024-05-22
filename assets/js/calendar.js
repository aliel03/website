document.addEventListener('DOMContentLoaded', function() {
    const calendarTable = document.getElementById('calendar-table');
    const calendarTitle = document.getElementById('calendar-title');
    let today = new Date();
    let currentMonth = today.getMonth();
    let currentYear = today.getFullYear();

    const events = [
        { date: new Date(2024, 5, 1), title: 'Space Exploration Seminar' },
        { date: new Date(2024, 6, 15), title: 'Satellite Launch Workshop' },
        { date: new Date(2024, 7, 20), title: 'Interstellar Research Conference' }
    ];

    function generateCalendar(month, year) {
        const firstDay = new Date(year, month).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        let date = 1;

        const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
        calendarTitle.innerText = `${months[month]} ${year}`;
        let table = `<thead>
                        <tr>
                            <th>S</th>
                            <th>M</th>
                            <th>T</th>
                            <th>W</th>
                            <th>T</th>
                            <th>F</th>
                            <th>S</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>`;

        for (let i = 0; i < firstDay; i++) {
            table += "<td></td>";
        }

        for (let i = firstDay; i < 7; i++) {
            const event = events.find(e => e.date.getDate() === date && e.date.getMonth() === month && e.date.getFullYear() === year);
            if (date === today.getDate() && year === today.getFullYear() && month === today.getMonth()) {
                table += `<td class="today">${date}</td>`;
            } else if (event) {
                table += `<td class="event">${date}</td>`;
            } else {
                table += `<td>${date}</td>`;
            }
            date++;
        }
        table += "</tr>";

        while (date <= daysInMonth) {
            table += "<tr>";
            for (let i = 0; i < 7 && date <= daysInMonth; i++) {
                const event = events.find(e => e.date.getDate() === date && e.date.getMonth() === month && e.date.getFullYear() === year);
                if (date === today.getDate() && year === today.getFullYear() && month === today.getMonth()) {
                    table += `<td class="today">${date}</td>`;
                } else if (event) {
                    table += `<td class="event">${date}</td>`;
                } else {
                    table += `<td>${date}</td>`;
                }
                date++;
            }
            table += "</tr>";
        }
        table += "</tbody>";
        calendarTable.innerHTML = table;
    }

    function showNextMonth() {
        currentYear = (currentMonth === 11) ? currentYear + 1 : currentYear;
        currentMonth = (currentMonth + 1) % 12;
        generateCalendar(currentMonth, currentYear);
    }

    function showPrevMonth() {
        currentYear = (currentMonth === 0) ? currentYear - 1 : currentYear;
        currentMonth = (currentMonth === 0) ? 11 : currentMonth - 1;
        generateCalendar(currentMonth, currentYear);
    }

    document.getElementById('nextMonth').addEventListener('click', showNextMonth);
    document.getElementById('prevMonth').addEventListener('click', showPrevMonth);

    generateCalendar(currentMonth, currentYear);
});