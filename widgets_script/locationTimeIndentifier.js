const locationSelect = document.getElementById('location');
const timeDisplay = document.getElementById('timeDisplay');

let clockTimer;

function updateTime() {
  if (!locationSelect || !timeDisplay) {
    return;
  }

  const timezone = locationSelect.value;

  if (!timezone) {
    timeDisplay.textContent = 'Select a location to see the time.';
    return;
  }

  try {
    const city = locationSelect.options[locationSelect.selectedIndex].text;
    const formattedTime = new Intl.DateTimeFormat(undefined, {
      timeZone: timezone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date());

    timeDisplay.textContent = `Current time in ${city}: ${formattedTime}`;
  } catch (error) {
    console.error('Unable to display time:', error);
    timeDisplay.textContent = 'Unable to display time for this location.';
  }
}

if (locationSelect && timeDisplay) {
  locationSelect.addEventListener('change', () => {
    window.clearInterval(clockTimer);

    if (!locationSelect.value) {
      updateTime();
      return;
    }

    updateTime();
    clockTimer = window.setInterval(updateTime, 1000);
  });

  updateTime();
}
