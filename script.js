

document.addEventListener('DOMContentLoaded', function () {
    const calendarEl = document.getElementById('calendar');

    // ==========================================
    // ¡PON TUS DATOS DE GOOGLE AQUÍ!
    // Reemplaza los textos entre comillas con tu clave y correo
    // ==========================================
    const MI_API_KEY = 'AIzaSyD40oYbfSMVNhmwsqIs5j7eX6NJ7a3a1IY';
    const MI_ID_CALENDARIO = 'dieddytellezestanon@gmail.com';

    const calendar = new FullCalendar.Calendar(calendarEl, {
        initialView: 'dayGridMonth',
        locale: 'es', // Cambia el idioma a español

        // Conexión oficial con Google Calendar
        googleCalendarApiKey: MI_API_KEY,
        events: MI_ID_CALENDARIO,

        // Interceptamos los eventos de tu Google Calendar
        eventDataTransform: function (evento) {
            return {
                ...evento,
                title: "RESERVADO",
                allDay: true,               // Fuerza a que cubra todo el cuadro
                display: 'background',      // Lo pinta como color de fondo sólido
                classNames: ['dia-ocupado'] // Aplica la clase CSS amarilla que creamos
            };
        }
    });

    calendar.render();
});