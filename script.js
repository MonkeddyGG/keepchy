document.addEventListener('DOMContentLoaded', function () {
    generateCalendar();
});

function generateCalendar() {
    const calendar = document.getElementById('calendar');
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    const monthNames = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
        "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];

    const busyDays = [5, 12, 13, 20, 27]; // Fechas de ejemplo ocupadas para el mes actual

    generateMonthCalendar(calendar, currentMonth, currentYear, busyDays, monthNames);

    // Generar un segundo calendario para el mes siguiente (opcional, para profesionalismo)
    const nextMonth = (currentMonth + 1) % 12;
    const nextYear = currentMonth === 11 ? currentYear + 1 : currentYear;
    const nextBusyDays = [3, 10, 17, 24]; // Fechas de ejemplo ocupadas para el mes siguiente
    generateMonthCalendar(calendar, nextMonth, nextYear, nextBusyDays, monthNames);
}

function generateMonthCalendar(container, month, year, busyDays, monthNames) {
    // Cabecera del calendario
    let html = `<div class="calendar-month"><h3>${monthNames[month]} ${year}</h3>`;
    html += '<table><tr><th>Dom</th><th>Lun</th><th>Mar</th><th>Mié</th><th>Jue</th><th>Vie</th><th>Sáb</th></tr><tr>';

    // Días vacíos hasta el primer día del mes
    const firstDay = new Date(year, month, 1).getDay();
    for (let i = 0; i < firstDay; i++) {
        html += '<td></td>';
    }

    // Días del mes
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    for (let i = 1; i <= daysInMonth; i++) {
        const currentDayOfWeek = (firstDay + i - 1) % 7;

        // Estilo para días ocupados y fin de semana
        let cellClass = '';
        if (busyDays.includes(i)) cellClass = 'busy';
        else if (currentDayOfWeek === 0 || currentDayOfWeek === 6) cellClass = 'weekend';

        html += `<td class="${cellClass}">${i}</td>`;

        // Nueva fila al final de la semana
        if (currentDayOfWeek === 6) html += '</tr><tr>';
    }

    html += '</tr></table></div>';
    container.innerHTML += html; // Añadir el calendario al contenedor
}