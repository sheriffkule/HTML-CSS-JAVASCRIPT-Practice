// DOM Elements
const themeToggle = document.getElementById('themeToggle');
const startTestBtn = document.getElementById('startTestBtn');
const shareResultsBtn = document.getElementById('shareResultsBtn');
const saveResultsBtn = document.getElementById('saveResultsBtn');
const progressBar = document.getElementById('progressBar');
const downloadSpeed = document.getElementById('downloadSpeed');
const uploadSpeed = document.getElementById('uploadSpeed');
const pingValue = document.getElementById('pingValue');
const jitterValue = document.getElementById('jitterValue');
const maxSpeedLabel = document.getElementById('maxSpeedLabel');
const historyList = document.getElementById('historyList');
const ipAddress = document.getElementById('ipAddress');
const ispInfo = document.getElementById('ispInfo');
const locationInfo = document.getElementById('locationInfo');
const serverInfo = document.getElementById('serverInfo');
const statusIndicator = document.getElementById('statusIndicator');
const connectionStatus = document.getElementById('connectionStatus');

const themeStorageKey = 'internetSpeedTesterTheme';
const historyStorageKey = 'internetSpeedTesterHistory';
const savedTheme = localStorage.getItem(themeStorageKey);
if (savedTheme === 'light' || savedTheme === 'dark') {
  document.body.dataset.theme = savedTheme;
}

function loadTestHistory() {
  const savedHistory = localStorage.getItem(historyStorageKey);
  if (!savedHistory) return [];

  try {
    const history = JSON.parse(savedHistory);
    if (!Array.isArray(history)) {
      throw new TypeError('Saved speed test history must be an array');
    }

    return history
      .filter(
        (test) =>
          test &&
          typeof test.timestamp === 'string' &&
          !Number.isNaN(Date.parse(test.timestamp)) &&
          Number.isFinite(test.download) &&
          Number.isFinite(test.upload) &&
          Number.isFinite(test.ping) &&
          Number.isFinite(test.jitter),
      )
      .slice(0, 10);
  } catch (error) {
    console.error('Error loading speed test history:', error);
    return [];
  }
}

let testHistory = loadTestHistory();

// Helper function to get CSS variables
const getCssVar = (name) => getComputedStyle(document.body).getPropertyValue(name).trim();

// Chart initialization
const ctx = document.getElementById('speedChart').getContext('2d');
let speedChart = new Chart(ctx, {
  type: 'line',
  data: {
    labels: [],
    datasets: [
      {
        label: 'Download (Mbps)',
        data: [],
        borderColor: '#4361ee',
        backgroundColor: 'rgba(67, 97, 238, 0.1)',
        tension: 0.4,
        fill: true,
      },
      {
        label: 'Upload (Mbps)',
        data: [],
        borderColor: '#4cc9f0',
        backgroundColor: 'rgba(76, 201, 240, 0.1)',
        tension: 0.4,
        fill: true,
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: getCssVar('--text'),
        },
      },
    },
    scales: {
      x: {
        grid: {
          color: 'rgba(0, 0, 0, 0.1)',
        },
        ticks: {
          color: getCssVar('--text'),
        },
      },
      y: {
        grid: {
          color: 'rgba(0, 0, 0, 0.1)',
        },
        ticks: {
          color: getCssVar('--text'),
        },
      },
    },
  },
});

// Update chart colors when theme changes
function updateChartColors() {
  const textColor = getCssVar('--text');

  speedChart.options.plugins.legend.labels.color = textColor;
  speedChart.options.scales.y.ticks.color = textColor;
  speedChart.options.scales.x.ticks.color = textColor;
  speedChart.options.scales.y.grid.color =
    document.body.dataset.theme === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)';
  speedChart.options.scales.x.grid.color =
    document.body.dataset.theme === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)';

  speedChart.update();
}

function updateThemeIcon() {
  const icon = themeToggle.querySelector('i');
  if (!icon) return;

  icon.classList.toggle('fa-sun', document.body.dataset.theme === 'dark');
  icon.classList.toggle('fa-moon', document.body.dataset.theme !== 'dark');
}

updateThemeIcon();
updateChartColors();

// Theme toggle functionality
themeToggle.addEventListener('click', () => {
  const theme = document.body.dataset.theme === 'dark' ? 'light' : 'dark';
  document.body.dataset.theme = theme;
  localStorage.setItem(themeStorageKey, theme);

  updateThemeIcon();
  // Update chart colors
  updateChartColors();
});

// Check connection status
function checkConnection() {
  connectionStatus.textContent = 'Checking connection...';
  statusIndicator.className = 'status-indicator';

  setTimeout(() => {
    if (navigator.onLine) {
      statusIndicator.classList.remove('offline');
      connectionStatus.textContent = "You're online. Ready to test";
      connectionStatus.classList.add('online');
      connectionStatus.classList.remove('offline');
    } else {
      statusIndicator.classList.add('offline');
      connectionStatus.textContent = "You're offline. Please check your connection";
      connectionStatus.classList.add('offline');
      connectionStatus.classList.remove('online');
    }
  }, 1500);
}

window.addEventListener('online', checkConnection);
window.addEventListener('offline', checkConnection);

// Fetch IP and location information
async function fetchNetworkInfo() {
  try {
    // Simulate response
    const mockData = {
      ip: '192.168.' + Math.floor(Math.random() * 255) + '.' + Math.floor(Math.random() * 255),
      isp: ['Comcast', 'Verizon', 'AT&T', 'Spectrum', 'Google Fiber'][Math.floor(Math.random() * 5)],
      city: ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix'][Math.floor(Math.random() * 5)],
      region: ['NY', 'CA', 'IL', 'TX', 'AZ'][Math.floor(Math.random() * 5)],
      country: 'US',
    };

    ipAddress.textContent = mockData.ip;
    ispInfo.textContent = mockData.isp;
    locationInfo.textContent = `${mockData.city}, ${mockData.region}, ${mockData.country}`;
    serverInfo.textContent = `${mockData.isp} - ${mockData.city}`;
  } catch (error) {
    console.error('Error fetching network info:', error);
    ipAddress.textContent = 'Unable to fetch IP';
    ispInfo.textContent = 'Unable to fetch ISP';
    locationInfo.textContent = 'Unable to fetch location';
  }
}

// Speed test simulation
async function runSpeedTest() {
  startTestBtn.disabled = true;
  startTestBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Testing...';
  startTestBtn.classList.add('testing');

  // Reset values
  downloadSpeed.textContent = '---';
  uploadSpeed.textContent = '---';
  pingValue.textContent = '---';
  jitterValue.textContent = '---';
  progressBar.style.width = '0%';

  // Simulate ping test
  const ping = Math.floor(Math.random() * 50) + 5;
  const jitter = Math.floor(Math.random() * 10) + 1;

  await new Promise((resolve) => setTimeout(resolve, 1000));
  pingValue.textContent = ping;
  jitterValue.textContent = jitter;

  // Simulate download test
  const maxDownload = Math.floor(Math.random() * 300) + 50;
  maxSpeedLabel.textContent = `Max Download: ${maxDownload} Mbps`;

  let downloadProgress = 0;
  const downloadInterval = setInterval(() => {
    downloadProgress += Math.floor(Math.random() * 10) + 5;
    if (downloadProgress >= 100) {
      downloadProgress = 100;
    }
    progressBar.style.width = `${downloadProgress}%`;
    const currentSpeed = Math.floor((downloadProgress / 100) * maxDownload);
    downloadSpeed.textContent = `${currentSpeed} Mbps`;

    if (downloadProgress === 100) {
      clearInterval(downloadInterval);
      simulateUploadTest();
    }
  }, 200);
}

function simulateUploadTest() {
  const maxUpload = Math.floor(parseInt(downloadSpeed.textContent) * 0.3 + Math.random() * 10);
  maxSpeedLabel.textContent = `Max Upload: ${maxUpload} Mbps`;

  let uploadProgress = 0;
  const uploadInterval = setInterval(() => {
    uploadProgress += Math.floor(Math.random() * 10) + 5;
    if (uploadProgress >= 100) {
      uploadProgress = 100;
    }

    progressBar.style.width = `${uploadProgress}%`;
    const currentSpeed = Math.floor((uploadProgress / 100) * maxUpload);
    uploadSpeed.textContent = `${currentSpeed} Mbps`;

    if (uploadProgress === 100) {
      clearInterval(uploadInterval);
      completeSpeedTest();
    }
  }, 200);
}

function completeSpeedTest() {
  startTestBtn.innerHTML = '<i class="fas fa-play"></i> Test Again';
  startTestBtn.disabled = false;
  startTestBtn.classList.remove('testing');
  shareResultsBtn.disabled = false;
  saveResultsBtn.disabled = false;

  // Save to history
  saveTestToHistory();
}

function saveTestToHistory() {
  testHistory.unshift({
    timestamp: new Date().toISOString(),
    download: parseInt(downloadSpeed.textContent, 10),
    upload: parseInt(uploadSpeed.textContent, 10),
    ping: parseInt(pingValue.textContent, 10),
    jitter: parseInt(jitterValue.textContent, 10),
  });
  testHistory = testHistory.slice(0, 10);

  try {
    localStorage.setItem(historyStorageKey, JSON.stringify(testHistory));
  } catch (error) {
    console.error('Error saving speed test history:', error);
  }

  renderTestHistory();
}

function renderTestHistory() {
  const chartHistory = [...testHistory].reverse();
  speedChart.data.labels = chartHistory.map((test) => new Date(test.timestamp).toLocaleString());
  speedChart.data.datasets[0].data = chartHistory.map((test) => test.download);
  speedChart.data.datasets[1].data = chartHistory.map((test) => test.upload);
  speedChart.update();

  historyList.replaceChildren();
  if (testHistory.length === 0) {
    const emptyMessage = document.createElement('p');
    emptyMessage.textContent = 'No test history yet. Run a test to see results here.';
    emptyMessage.style.cssText = 'text-align: center; padding: 20px; opacity: 0.8';
    historyList.append(emptyMessage);
    return;
  }

  for (const test of testHistory) {
    const historyItem = document.createElement('div');
    historyItem.className = 'history-item';

    const date = document.createElement('div');
    date.className = 'history-date';
    date.textContent = new Date(test.timestamp).toLocaleString();

    const speeds = document.createElement('div');
    speeds.className = 'history-speed';
    speeds.innerHTML = `
      <span class="speed-value"><i class="fas fa-download" style="color: #4361ee;"></i> ${test.download} Mbps</span>
      <span class="speed-value"><i class="fas fa-upload" style="color: #4cc9f0;"></i> ${test.upload} Mbps</span>
    `;

    historyItem.append(date, speeds);
    historyList.append(historyItem);
  }
}

// Event listeners
startTestBtn.addEventListener('click', runSpeedTest);
shareResultsBtn.addEventListener('click', () => {
  const text = `My internet speed test results:
Download: ${downloadSpeed.textContent}
Upload: ${uploadSpeed.textContent}
Ping: ${pingValue.textContent} ms
Jitter: ${jitterValue.textContent} ms

Tested on ${new Date().toLocaleString()}`;

  if (navigator.share) {
    navigator.share({
      title: 'My Internet Speed Test Results',
      text: text,
    }).catch((error) => {
      if (error.name !== 'AbortError') {
        prompt('Copy this text:', text);
      }
    });
  } else {
    prompt('Copy this text:', text);
  }
});

saveResultsBtn.addEventListener('click', () => {
  const data = {
    timestamp: new Date().toISOString(),
    download: downloadSpeed.textContent,
    upload: uploadSpeed.textContent,
    ping: pingValue.textContent,
    jitter: jitterValue.textContent,
    ip: ipAddress.textContent,
    isp: ispInfo.textContent,
    location: locationInfo.textContent,
  };

  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `speed-test-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 0);
});

// Initialize
renderTestHistory();
checkConnection();
fetchNetworkInfo();

  // Update year in footer
  function updateYear() {
    const currentYear = new Date().getFullYear();
    const yearElement = document.getElementById('year');

    if (!yearElement) {
      console.error('Year element not found');
      return;
    }
    yearElement.setAttribute('datetime', currentYear.toString());
    yearElement.textContent = currentYear.toString();
  }
  updateYear();