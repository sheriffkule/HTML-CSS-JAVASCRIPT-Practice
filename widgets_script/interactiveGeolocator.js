// Initialize the map
const map = L.map('map').setView([0, 0], 2);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy: <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
}).addTo(map);

// Variables to store references to markers and other elements
let currentMarker = null;
let userLocationMarker = null;
let savedMarkers = [];
const markersList = document.getElementById('markers-list');
const latitudeElement = document.getElementById('latitude');
const longitudeElement = document.getElementById('longitude');
const accuracyElement = document.getElementById('accuracy');
const toast = document.getElementById('toast');

// Event listener for map clicks
map.on('click', (e) => {
  const { lat, lng } = e.latlng;
  placeMarker(lat, lng);
  addToSavedLocations(let, lng, `Marker ${savedMarkers.length + 1}`);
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
        })
          .addTo(map)
          .bindPopup('Your current Location');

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
  if (savedMarkers.length === 0 && !currentMarker) {
    showToast('No markers to clear.', true);
    return;
  }

  // Remove all saved markers from the map
  if (currentMarker) {
    map.removeLayer(currentMarker);
    currentMarker = null;
  }

  savedMarkers.forEach((marker) => map.removeLayer(marker.marker));
  savedMarkers = [];

  // Update the markers list
  updateMarkersList();

  // Reset coordinates display
  updateCoordinates(0, 0, 0);

  showToast('All markers have been cleared.');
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
  navigator.clipboard
    .writeText(coords)
    .then(() => showToast('Coordinates copied to clipboard!'))
    .catch((err) => {
      console.error('Failed to copy coordinates: ', err);
      showToast('Failed to copy coordinates.', true);
    });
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

  let csvContent = 'data:text/csv;charset=utf-8,Name,Latitude,Longitude\n';
  savedMarkers.forEach((marker) => {
    csvContent += `${marker.name},${marker.lat},${marker.lng}\n`;
  });

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', 'locations_data.csv');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  showToast('Data exported successfully!');
});

// Function to update coordinates display
function updateCoordinates(lat, lng, accuracy = 0) {
  latitudeElement.textContent = lat.toFixed(4);
  longitudeElement.textContent = lng.toFixed(4);
  accuracyElement.textContent = `${Math.round(accuracy)} meters`;
}

// Function to place a marker on the map
function placeMarker(lat, lng) {
  // Remove previous marker if exists
  if (currentMarker) {
    map.removeLayer(currentMarker);
  }

  // Add new marker
  currentMarker = L.marker([lat, lng], {
    draggable: true,
  })
    .addTo(map)
    .bindPopup(`<b>Coordinates:</b><br>Lat: ${lat.toFixed(4)}<br>Lng: ${lng.toFixed(4)}`)
    .openPopup();

  // Update coordinates when marker is dragged
  currentMarker.on('dragend', (e) => {
    const { lat, lng } = e.target.getLatLng();
    updateCoordinates(lat, lng);
  });
}

// Function to add location to saved locations
function addToSavedLocations(lat, lng, name) {
  // Check if this location already exists
  const exists = savedMarkers.some((marker) => marker.lat === lat && marker.lng === lng);

  if (exists) {
    showToast('This location is already saved.', true);
    return;
  }

  // Create a new marker with a different style
  const marker = L.marker([lat, lng], {
    icon: L.divIcon({
      className: 'saved-marker',
      html: '<i class="fas fa-map-pin" style="color: #3237c9; font-size: 24px;"></i>',
      iconSize: [24, 24],
      iconAnchor: [12, 24],
    }),
  })
    .addTo(map)
    .bindPopup(`<b>${name}</b><br>Lat: ${lat.toFixed(4)}<br>Lng: ${lng.toFixed(4)}`);

  // Add to saved markers array
  savedMarkers.push({
    lat,
    lng,
    name,
    marker,
  });

  // Update the markers list
  updateMarkersList();

  // Show toast notification
  showToast(`Location ${name} saved successfully!`);
}

// Function to update the markers list in the sidebar
function updateMarkersList() {
  markersList.innerHTML = '';

  if (savedMarkers.length === 0) {
    markersList.innerHTML = '<p class="empty-message">No saved locations yet.</p>';
    return;
  }

  savedMarkers.forEach((marker, index) => {
    const listItem = document.createElement('li');
    listItem.className = 'marker-item';
    listItem.innerHTML = html`
      <div class="marker-info">
        <div class="marker-name">${marker.name}</div>
        <div class="marker-coords">${marker.lat.toFixed(4)}, ${marker.lng.toFixed(4)}</div>
      </div>
      <div class="marker-actions">
        <button class="marker-btn zoom" data-index="${index}" title="Zoom to location">
          <i class="fas fa-search-plus"></i>
        </button>
        <button class="marker-btn delete" data-index="${index}" title="Delete location">
          <i class="fas fa-trash"></i>
        </button>
      </div>
    `;

    markersList.appendChild(listItem);
  });

  // Add event listeners to action buttons
  document.querySelectorAll('.marker-btn.zoom').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const index = e.currentTarget.getAttribute('data-index');
      const marker = savedMarkers[index];
      map.flyTo([marker.lat, marker.lng], 15);
      marker.marker.openPopup();
      showToast(`Zooming to ${marker.name}`);
    });
  });

  document.querySelectorAll('.marker-btn.delete').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const index = e.currentTarget.getAttribute('data-index');
      const marker = savedMarkers[index];
      map.removeLayer(marker.marker);
      savedMarkers.splice(index, 1);
      updateMarkersList();
      showToast(`"${marker.name}" has been removed.`);
    });
  });
}
