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

// Helper function to get CSS variables
const getCssVar = (name) => getComputedStyle(document.body).getPropertyValue(name).trim();

// Chart initialization
let speedChart = new Chart(ctx, {
  type: 'line',
  data: {
    datasets: [
      {
        label: 'Download (Mbps)',
        data: [],
        borderColor: '#4361ee',
        backgroundColor: 'rgba(67, 97, 238 / 0.1)',
        tension: 0.4,
        fill: true,
      },
      {
        label: 'Upload (Mbps)',
        data: [],
        borderColor: '#4cc9f0',
        backgroundColor: 'rgba(76, 201, 240 / 0.1)',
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
          color: getCssVar('--text-color'),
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
          color: rgba(0, 0, 0, 0.1),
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
  const gridColor = 'rgba(0, 0, 0, 0.1)';

  speedChart.options.plugins.legend.labels.color = textColor;
  speedChart.options.scales.y.ticks.color = textColor;
  speedChart.options.scales.x.ticks.color = textColor;

  speedChart.update();
}

// Theme toggle functionality
themeToggle.addEventListener('click', () => {
  document.body.setAttribute(
    'data-theme',
    document.body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark',
  );

  // Update icon
  const icon = themeToggle.querySelector('i');
  if (document.body.getAttribute('data-theme') === 'dark') {
    icon.classList.remove('fa-moon');
    icon.classList.add('fa-sun');
  } else {
    icon.classList.remove('fa-sun');
    icon.classList.add('fa-moon');
  }

  // Update chart colors
  updateChartColors();
});

// Check connection status
function checkConnection() {
  connectionStatus.textContent = 'Checking connection...';
  statusIndicator.className = 'status-indicator';

  // Simulate connection check
  setTimeout(() => {
    if (Math.random() > 0.3) {
      connectionStatus.classList.add('online');
      statusIndicator.textContent = "You're online. Ready to test";
    } else {
      statusIndicator.classList.add('offline');
      connectionStatus.textContent = "Your're offline. Please check your connection";
    }
  }, 1500);
}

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
  startTestBtn.textContent = '<i class="fas fa-spinner fa-spin"></i> Testing...';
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
    const currentSpeed = Math.floor(downloadProgress / 100) * maxDownload;
    downloadSpeed.textContent = `${currentSpeed} Mbps`;

    if (downloadProgress === 100) {
      clearInterval(downloadInterval);
      simulateUploadTest();
    }
  }, 200);
}

function simulateUploadTest() {
  const maxUpload = Math.floor(parseInt(downloadSpeed.textContent) * 0.3 + Math.random() * 10);

  let uploadProgress = 0;
  const uploadInterval = setInterval(() => {
    uploadProgress += Math.floor(Math.random() * 10) + 5;
    if (uploadProgress >= 100) {
      uploadProgress = 100;
    }

    progressBar.style.width = `${100 + uploadProgress}%`;
    const currentSpeed = Math.floor(uploadProgress / 100) * maxUpload;
    uploadSpeed.textContent = `${currentSpeed} Mbps`;

    if (uploadProgress === 100) {
      clearInterval(uploadInterval);
      completeSpeedTest();
    }
  }, 200);
}
