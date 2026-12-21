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

