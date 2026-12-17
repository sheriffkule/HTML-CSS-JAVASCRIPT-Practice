// Initialize the map
const map = L.map('map').setView([0, 0], 2);

L.titleLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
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
