// Initialize the map
const map = L.map('map').setView([0, 0], 2);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
}).addTo(map);

// Variables to store references to markers and other elements
let currentMarker = null;
let userLocationMarker = null;
let savedMarkers = [];
const savedLocationsStorageKey = 'interactiveGeolocatorSavedLocations';
const markersList = document.getElementById('markers-list');
const latitudeElement = document.getElementById('latitude');
const longitudeElement = document.getElementById('longitude');
const accuracyElement = document.getElementById('accuracy');
const toast = document.getElementById('toast');

// Event listener for map clicks
map.on('click', (e) => {
  const { lat, lng } = e.latlng;
  placeMarker(lat, lng, `Marker ${savedMarkers.length + 1}`);
});

// Locate Me button functionality
document.getElementById('locate-me').addEventListener('click', () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        updateCoordinates(latitude, longitude, accuracy);
        map.flyTo([latitude, longitude], 15);

        // Remove previous user location marker if exists
        if (userLocationMarker) {
          map.removeLayer(userLocationMarker);
        }

        // Add new marker for user's location
        userLocationMarker = L.circleMarker([latitude, longitude], {
          radius: 8,
          fillColor: '#4cc9f0',
          color: '#4361ee',
          weight: 2,
          opacity: 1,
          fillOpacity: 0.7,
        }).addTo(map);
        addSaveButtonToMarker(userLocationMarker, 'Current Location');

        showToast('Location located successfully!');
      },
      (error) => {
        console.error('Error getting location: ', error);
        showToast('Could not get your location. Please ensure location services are enabled.', true);
      },
      { enableHighAccuracy: true },
    );
  } else {
    showToast('Geolocation is not supported by your browser.', true);
  }
});

// Clear markers button functionality
document.getElementById('clear-markers').addEventListener('click', () => {
  if (savedMarkers.length === 0 && !currentMarker && !userLocationMarker) {
    showToast('No markers to clear.', true);
    return;
  }

  // Remove all saved markers from the map
  if (currentMarker) {
    map.removeLayer(currentMarker);
    currentMarker = null;
  }

  if (userLocationMarker) {
    map.removeLayer(userLocationMarker);
    userLocationMarker = null;
  }

  savedMarkers.forEach((marker) => map.removeLayer(marker.marker));
  savedMarkers = [];
  const locationsPersisted = persistSavedLocations();

  // Update the markers list
  updateMarkersList();

  // Reset coordinates display
  updateCoordinates(0, 0, 0);

  if (locationsPersisted) {
    showToast('All markers have been cleared.');
  }
});

// Copy coordinates button functionality
document.getElementById('copy-coords').addEventListener('click', () => {
  const lat = latitudeElement.textContent;
  const lng = longitudeElement.textContent;

  if (lat === '0.0000' && lng === '0.0000') {
    showToast('No coordinates to copy.', true);
    return;
  }

  const coords = `${lat}, ${lng}`;
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard
      .writeText(coords)
      .then(() => showToast('Coordinates copied to clipboard!'))
      .catch((err) => {
        console.error('Failed to copy coordinates: ', err);
        showToast('Failed to copy coordinates.', true);
      });
    return;
  }

  const textArea = document.createElement('textarea');
  textArea.value = coords;
  textArea.style.position = 'fixed';
  textArea.style.opacity = '0';
  document.body.appendChild(textArea);
  textArea.select();
  const copied = document.execCommand('copy');
  document.body.removeChild(textArea);
  showToast(copied ? 'Coordinates copied to clipboard!' : 'Failed to copy coordinates.', !copied);
});

// Search functionality
document.getElementById('search-btn').addEventListener('click', searchLocation);
document.getElementById('search-input').addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    searchLocation();
  }
});

// Export data button functionality
document.getElementById('export-data').addEventListener('click', () => {
  if (savedMarkers.length === 0 && !currentMarker) {
    showToast('No data to export.', true);
    return;
  }

  const csvEscape = (value) => {
    const text = String(value);
    return `"${text.replaceAll('"', '""')}"`;
  };

  let csvContent = 'Name,Latitude,Longitude\n';
  savedMarkers.forEach((marker) => {
    csvContent += `${csvEscape(marker.name)},${marker.lat},${marker.lng}\n`;
  });

  if (savedMarkers.length === 0 && currentMarker) {
    const position = currentMarker.getLatLng();
    csvContent += `${csvEscape('Current Location')},${position.lat},${position.lng}\n`;
  }

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8' });
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', objectUrl);
  link.setAttribute('download', 'locations_data.csv');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(objectUrl), 0);

  showToast('Data exported successfully!');
});

// Function to update coordinates display
function updateCoordinates(lat, lng, accuracy = 0) {
  if (!Number.isFinite(Number(lat)) || !Number.isFinite(Number(lng))) {
    return;
  }

  latitudeElement.textContent = Number(lat).toFixed(4);
  longitudeElement.textContent = Number(lng).toFixed(4);
  accuracyElement.textContent = `${Math.round(Number(accuracy) || 0)} meters`;
}

// Function to place a marker on the map
function placeMarker(lat, lng, name = 'Marker') {
  lat = Number(lat);
  lng = Number(lng);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return;

  // Remove previous marker if exists
  if (currentMarker) {
    map.removeLayer(currentMarker);
  }

  // Add new marker
  currentMarker = L.marker([lat, lng], {
    draggable: true,
  })
    .addTo(map);
  addSaveButtonToMarker(currentMarker, name);
  currentMarker.openPopup();
  updateCoordinates(lat, lng);

  // Update coordinates when marker is dragged
  currentMarker.on('dragend', (e) => {
    const { lat, lng } = e.target.getLatLng();
    updateCoordinates(lat, lng);
    updateMarkerPopupContent(currentMarker, name);
  });
}

function addSaveButtonToMarker(marker, name) {
  updateMarkerPopupContent(marker, name);
  marker.on('popupopen', (event) => {
    const saveButton = event.popup.getElement().querySelector('.save-location-btn');
    saveButton.addEventListener('click', () => {
      const { lat, lng } = marker.getLatLng();
      addToSavedLocations(lat, lng, name);
      marker.closePopup();
    });
  });
}

function updateMarkerPopupContent(marker, name) {
  const { lat, lng } = marker.getLatLng();
  const content = `<b>${escapeHtml(name)}</b><br>Latitude: ${lat.toFixed(4)}<br>Longitude: ${lng.toFixed(4)}<br><button type="button" class="save-location-btn">Save location</button>`;
  if (marker.getPopup()) {
    marker.setPopupContent(content);
  } else {
    marker.bindPopup(content);
  }
}

// Function to add location to saved locations
function addToSavedLocations(lat, lng, name) {
  lat = Number(lat);
  lng = Number(lng);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return;
  name = String(name);

  // Check if this location already exists
  const exists = savedMarkers.some((marker) => marker.lat === lat && marker.lng === lng);

  if (exists) {
    showToast('This location is already saved.', true);
    return;
  }

  createSavedLocation(lat, lng, name);
  const locationsPersisted = persistSavedLocations();
  updateMarkersList();
  if (locationsPersisted) {
    showToast(`Location ${name} saved successfully!`);
  }
}

function createSavedLocation(lat, lng, name) {
  const marker = L.marker([lat, lng], {
    icon: L.divIcon({
      className: 'saved-marker',
      html: '<i class="fas fa-map-pin" style="color: #3237c9; font-size: 24px;"></i>',
      iconSize: [24, 24],
      iconAnchor: [12, 24],
    }),
  })
    .addTo(map)
    .bindPopup(`<b>${escapeHtml(name)}</b><br>Lat: ${lat.toFixed(4)}<br>Lng: ${lng.toFixed(4)}`);

  // Add to saved markers array
  savedMarkers.push({
    lat,
    lng,
    name,
    marker,
  });
}

function persistSavedLocations() {
  try {
    localStorage.setItem(
      savedLocationsStorageKey,
      JSON.stringify(savedMarkers.map(({ lat, lng, name }) => ({ lat, lng, name }))),
    );
    return true;
  } catch (error) {
    console.error('Failed to save locations to localStorage:', error);
    showToast('Could not save locations to this browser.', true);
    return false;
  }
}

function loadSavedLocations() {
  let storedLocations;
  try {
    storedLocations = JSON.parse(localStorage.getItem(savedLocationsStorageKey) || '[]');
  } catch (error) {
    console.error('Failed to load locations from localStorage:', error);
    showToast('Could not load saved locations from this browser.', true);
    return;
  }

  if (!Array.isArray(storedLocations)) {
    showToast('Saved locations data is invalid.', true);
    return;
  }

  storedLocations.forEach((location) => {
    const lat = Number(location?.lat);
    const lng = Number(location?.lng);
    if (
      Number.isFinite(lat) &&
      Number.isFinite(lng) &&
      lat >= -90 &&
      lat <= 90 &&
      lng >= -180 &&
      lng <= 180 &&
      typeof location?.name === 'string'
    ) {
      createSavedLocation(lat, lng, location.name);
    }
  });
}

// Function to update the markers list in the sidebar
function updateMarkersList() {
  markersList.innerHTML = '';

  if (savedMarkers.length === 0) {
    markersList.innerHTML = '<li class="empty-message">No saved locations yet.</li>';
    return;
  }

  savedMarkers.forEach((marker, index) => {
    const listItem = document.createElement('li');
    listItem.className = 'marker-item';
    const markerInfo = document.createElement('div');
    markerInfo.className = 'marker-info';
    const markerName = document.createElement('div');
    markerName.className = 'marker-name';
    markerName.textContent = marker.name;
    const markerCoords = document.createElement('div');
    markerCoords.className = 'marker-coords';
    markerCoords.textContent = `${marker.lat.toFixed(4)}, ${marker.lng.toFixed(4)}`;
    markerInfo.append(markerName, markerCoords);

    const markerActions = document.createElement('div');
    markerActions.className = 'marker-actions';
    const zoomButton = document.createElement('button');
    zoomButton.className = 'marker-btn zoom';
    zoomButton.dataset.index = String(index);
    zoomButton.title = 'Zoom to location';
    zoomButton.innerHTML = '<i class="fas fa-search-plus"></i>';
    const editButton = document.createElement('button');
    editButton.type = 'button';
    editButton.className = 'marker-btn edit';
    editButton.title = 'Edit location name';
    editButton.setAttribute('aria-label', `Edit ${marker.name}`);
    editButton.innerHTML = '<i class="fas fa-pen"></i>';
    editButton.addEventListener('click', () => {
      const nameInput = document.createElement('input');
      nameInput.type = 'text';
      nameInput.className = 'marker-name';
      nameInput.value = marker.name;
      nameInput.setAttribute('aria-label', `Location name: ${marker.name}`);
      markerName.replaceWith(nameInput);

      const saveButton = document.createElement('button');
      saveButton.type = 'button';
      saveButton.className = 'marker-btn save';
      saveButton.title = 'Save location name';
      saveButton.setAttribute('aria-label', 'Save location name');
      saveButton.innerHTML = '<i class="fas fa-check"></i>';
      editButton.replaceWith(saveButton);

      const saveName = () => {
        const newName = nameInput.value.trim();
        if (!newName) {
          showToast('Location name cannot be empty.', true);
          nameInput.focus();
          return;
        }

        if (newName === marker.name) {
          updateMarkersList();
          return;
        }

        const previousName = marker.name;
        marker.name = newName;
        if (!persistSavedLocations()) {
          marker.name = previousName;
          return;
        }

        marker.marker.setPopupContent(
          `<b>${escapeHtml(newName)}</b><br>Lat: ${marker.lat.toFixed(4)}<br>Lng: ${marker.lng.toFixed(4)}`,
        );
        updateMarkersList();
        showToast(`Location renamed to ${newName}.`);
      };

      saveButton.addEventListener('click', saveName);
      nameInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
          event.preventDefault();
          saveButton.click();
        } else if (event.key === 'Escape') {
          updateMarkersList();
        }
      });
      nameInput.focus();
      nameInput.select();
    });
    const deleteButton = document.createElement('button');
    deleteButton.className = 'marker-btn delete';
    deleteButton.dataset.index = String(index);
    deleteButton.title = 'Delete location';
    deleteButton.innerHTML = '<i class="fas fa-trash"></i>';
    markerActions.append(zoomButton, editButton, deleteButton);
    listItem.append(markerInfo, markerActions);

    markersList.appendChild(listItem);
  });

  // Add event listeners to action buttons
  document.querySelectorAll('.marker-btn.zoom').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const index = Number(e.currentTarget.dataset.index);
      if (!Number.isInteger(index) || !savedMarkers[index]) return;
      const marker = savedMarkers[index];
      updateCoordinates(marker.lat, marker.lng);
      map.flyTo([marker.lat, marker.lng], 15);
      marker.marker.openPopup();
      showToast(`Zooming to ${marker.name}`);
    });
  });

  document.querySelectorAll('.marker-btn.delete').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const index = Number(e.currentTarget.dataset.index);
      if (!Number.isInteger(index) || !savedMarkers[index]) return;
      const marker = savedMarkers[index];
      map.removeLayer(marker.marker);
      savedMarkers.splice(index, 1);
      const locationsPersisted = persistSavedLocations();
      updateMarkersList();
      if (locationsPersisted) {
        showToast(`"${marker.name}" has been removed.`);
      }
    });
  });
}

// Function to search for a location
function searchLocation() {
  const query = document.getElementById('search-input').value.trim();

  if (!query) {
    showToast('Please enter a location to search.', true);
    return;
  }

  // Use Nominatim to search for the location
  fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}`)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Search request failed with status ${response.status}`);
      }
      return response.json();
    })
    .then((data) => {
      if (data.length > 0) {
        const { lat, lon, display_name } = data[0];
        const latitude = Number(lat);
        const longitude = Number(lon);

        if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
          showToast('The search returned invalid coordinates.', true);
          return;
        }

        map.flyTo([latitude, longitude], 12);
        updateCoordinates(latitude, longitude);

        // Add a marker at the searched location
        if (currentMarker) {
          map.removeLayer(currentMarker);
        }

        currentMarker = L.marker([latitude, longitude]).addTo(map);
        addSaveButtonToMarker(currentMarker, display_name);
        currentMarker.openPopup();

        document.getElementById('search-input').value = '';

        showToast(`Searched location: ${display_name}`);
      } else {
        showToast('Location not found. Please try another search term.', true);
      }
    })
    .catch((error) => {
      console.error('Error searching location: ', error);
      showToast('An error occurred while searching for the location.', true);
    });
}

// Function to show toast notifications
function showToast(message, isError = false) {
  toast.textContent = message;
  toast.style.backgroundColor = isError ? 'var(--danger-color)' : 'var(--dark-color)';
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

loadSavedLocations();
updateMarkersList();
