const STORAGE_KEY = 'scheduleMakerEntries';
const DAY_NAMES = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

loadSavedSchedule();
removeExpiredEntries();
window.setInterval(removeExpiredEntries, 60000);

document.getElementById('timetable-form').addEventListener('submit', function (e) {
  e.preventDefault();

  const subject = document.getElementById('subject').value.trim();
  const startTime = document.getElementById('start-time').value;
  const endTime = document.getElementById('end-time').value;
  const selectedDays = getSelectedDays();

  if (!subject || !startTime || !endTime) {
    alert('Please fill in all fields and select at least one day.');
    return;
  }

  if (endTime <= startTime) {
    alert('End time must be after start time.');
    return;
  }

  if (selectedDays.length === 0) {
    alert('Please select at least one day.');
    return;
  }

  addTimetableEntry(subject, startTime, endTime, selectedDays);
  saveSchedule();
  this.reset();
});

function getSelectedDays() {
  const days = document.querySelectorAll('#days input[type="checkbox"]:checked');
  return Array.from(days).map((day) => day.value);
}

function addTimetableEntry(subject, startTime, endTime, days) {
  const timetableBody = document.querySelector('.timetable-body');
  if (!timetableBody) return;

  let rowExists = false;
  let targetRow;

  Array.from(timetableBody.rows).forEach((row) => {
    const rowTime = row.cells[0].textContent;
    if (rowTime === `${startTime} - ${endTime}`) {
      rowExists = true;
      targetRow = row;
    }
  });

  if (rowExists) {
    days.forEach((day) => {
      const dayIndex = getDayIndex(day);
      if (dayIndex > 0) targetRow.cells[dayIndex].textContent = subject;
    });
  } else {
    const newRow = document.createElement('tr');
    for (let i = 0; i < 7; i++) newRow.insertCell();
    newRow.cells[0].textContent = `${startTime} - ${endTime}`;

    days.forEach((day) => {
      const dayIndex = getDayIndex(day);
      if (dayIndex > 0) newRow.cells[dayIndex].textContent = subject;
    });

    insertSortedRow(newRow, startTime, timetableBody);
  }
}

function loadSavedSchedule() {
  let savedEntries;

  try {
    const savedValue = localStorage.getItem(STORAGE_KEY);
    if (savedValue === null) return;

    savedEntries = JSON.parse(savedValue);
    if (
      !Array.isArray(savedEntries) ||
      savedEntries.some(
        (entry) =>
          typeof entry.startTime !== 'string' ||
          typeof entry.endTime !== 'string' ||
          !Array.isArray(entry.subjects) ||
          entry.subjects.length !== DAY_NAMES.length ||
          entry.subjects.some((subject) => typeof subject !== 'string')
      )
    ) {
      throw new Error('Saved schedule data has an invalid format.');
    }
  } catch (error) {
    console.error('Unable to load the saved schedule.', error);
    alert('The saved schedule could not be loaded. Check browser storage and try again.');
    return;
  }

  const timetableBody = document.querySelector('.timetable-body');
  savedEntries.forEach(({ startTime, endTime, subjects }) => {
    const row = document.createElement('tr');
    for (let i = 0; i < 7; i++) row.insertCell();
    row.cells[0].textContent = `${startTime} - ${endTime}`;
    subjects.forEach((subject, index) => {
      row.cells[index + 1].textContent = subject;
    });
    insertSortedRow(row, startTime, timetableBody);
  });
}

function saveSchedule() {
  const timetableBody = document.querySelector('.timetable-body');
  const entries = Array.from(timetableBody.rows, (row) => ({
    startTime: row.cells[0].textContent.split(' - ')[0],
    endTime: row.cells[0].textContent.split(' - ')[1],
    subjects: Array.from(row.cells).slice(1).map((cell) => cell.textContent),
  }));

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch (error) {
    console.error('Unable to save the schedule.', error);
    alert('The schedule could not be saved. Check browser storage and try again.');
  }
}

function removeExpiredEntries() {
  const todayIndex = new Date().getDay() - 1;
  if (todayIndex < 0 || todayIndex >= DAY_NAMES.length) return;

  const currentTime = new Date().toTimeString().slice(0, 5);
  const timetableBody = document.querySelector('.timetable-body');
  let entriesRemoved = false;

  Array.from(timetableBody.rows).forEach((row) => {
    const endTime = row.cells[0].textContent.split(' - ')[1];
    if (endTime <= currentTime && row.cells[todayIndex + 1].textContent) {
      row.cells[todayIndex + 1].textContent = '';
      entriesRemoved = true;
    }

    if (Array.from(row.cells).slice(1).every((cell) => !cell.textContent)) {
      row.remove();
      entriesRemoved = true;
    }
  });

  if (entriesRemoved) saveSchedule();
}

function insertSortedRow(newRow, startTime, timetableBody) {
  const existingRows = Array.from(timetableBody.rows);

  if (existingRows.length === 0) {
    timetableBody.appendChild(newRow);
  } else {
    let inserted = false;
    for (let i = 0; i < existingRows.length; i++) {
      const rowTime = existingRows[i].cells[0].textContent.split(' - ')[0];
      if (compareTimes(startTime, rowTime)) {
        timetableBody.insertBefore(newRow, existingRows[i]);
        inserted = true;
        break;
      }
    }

    if (!inserted) timetableBody.appendChild(newRow);
  }
}

function compareTimes(time1, time2) {
  return time1 < time2;
}

function getDayIndex(day) {
  return DAY_NAMES.indexOf(day) + 1;
}
