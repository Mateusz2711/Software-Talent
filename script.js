document.addEventListener('DOMContentLoaded', function() {
    const selectionMessage = document.getElementById('appointment-selection');
    const timeButtons = document.querySelectorAll('.time-options button');
    let selectedDate = null;

    timeButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            if (!selectedDate) {
                selectionMessage.textContent = 'Kies eerst een datum in de agenda.';
                return;
            }

            timeButtons.forEach(function(timeButton) {
                timeButton.setAttribute('aria-pressed', String(timeButton === button));
                timeButton.style.backgroundColor = timeButton === button ? '#007BFF' : '';
            });
            selectionMessage.textContent =
                'Gekozen afspraak: ' + selectedDate + ' om ' + button.dataset.time + '.';
        });
    });

    // Maakt een kalender aan en stelt de opties in, zoals de weergave, knoppen en klikfunctionaliteit.
    const calendar = new FullCalendar.Calendar(
        document.getElementById('calendar'),
        {
            initialView: 'dayGridMonth',
            headerToolbar:{
              left: 'prev,next today',
              right: 'dayGridMonth,timeGridWeek,timeGridDay',
            },
            buttonText: {
                today: 'Vandaag',
                month: 'Maand',
                week: 'Week',
                day: 'Dag',
            },
            selectable: true,
            validRange: {
                start: '2026-11-01',
                end: '2036-07-01'
            },
            dateClick: function(info) {
                const [year, month, day] = info.dateStr.slice(0, 10).split('-').map(Number);
                selectedDate = new Intl.DateTimeFormat('nl-NL').format(
                    new Date(year, month - 1, day)
                );
                timeButtons.forEach(function(button) {
                    button.setAttribute('aria-pressed', 'false');
                });
                selectionMessage.textContent =
                    'Gekozen datum: ' + selectedDate + '. Kies nu een tijd.';
            }
        }
    );

    calendar.render();

});

