document.addEventListener('DOMContentLoaded', function () {
  // Set current year in footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // Detect and display system specifications
  detectSystemSpecs();

  // Performance test variables
  let performanceTestRunning = false;
  let testStartTime;

  // Recommended specs for different usage scenarios
  const recommendedSpecs = {
    office: {
      name: 'Office Work',
      cpu: 'Dual-core 2.0 GHz+',
      ram: '4 GB+',
      notes: 'Suitable for word processing, spreadsheets, email, and web browsing.',
    },
    design: {
      name: 'Graphic Design',
      cpu: 'Quad-core 3.0 GHz+',
      ram: '16 GB+',
      notes: 'Recommended for Adobe Photoshop, Illustrator, and other design software.',
    },
    development: {
      name: 'Software Development',
      cpu: 'Quad-core 3.0 GHz+',
      ram: '8 GB+ (16 GB recommended)',
      notes: 'For running IDEs, Docker, and multiple development tools simultaneously.',
    },
    gaming: {
      name: 'Gaming',
      cpu: 'Hexa-core 3.5 GHz+',
      ram: '16 GB+',
      notes: 'For modern AAA games at high settings. GPU is also very important',
    },
    'video-editing': {
      name: 'Video Editing',
      cpu: 'Octa-core 3.0 GHz+',
      ram: '32 GB+',
      notes: 'For 4K video editing and rendering in Premiere Pro, After Effects, etc.',
    },
  };

  // Optimization tips
  const optimizationTips = [
    {
      title: 'Close Unused Programs',
      icon: 'fa-window-close',
      content:
        "Running multiple programs simultaneously consumes RAM and CPU resources. Close programs you're not using to free up system resources.",
    },
    {
      title: 'Upgrade Your RAM',
      icon: 'fa-memory',
      content:
        'If your system is slow when multitasking, adding more RAM can significantly improve performance.',
    },
    {
      title: 'Usa an SSD',
      icon: 'fa-hdd',
      content:
        'Replacing a traditional hard drive with an SSD can dramatically improve system responsiveness and boot times.',
    },
    {
      title: 'Update Your Drivers',
      icon: 'fa-sync',
      content:
        'Outdated drivers can cause performance issues. Regularly check for updates for your graphics card and other hardware.',
    },
    {
      title: 'Adjust Visual Effects',
      icon: 'fa-palette',
      content:
        'Reducing visual effects and animations in your operating system can improve performance on older hardware.',
    },
    {
      title: 'Monitor Background Processes',
      icon: 'fa-chart-line',
      content:
        'Some programs run background processes that consume resources. Use Task Manager to identify and manage them.',
    },
  ];

  // Display optimization tips
  displayOptimizationTips();

  // Refresh button event listener
  document.getElementById('refresh-btn').addEventListener('click', function () {
    detectSystemSpecs();
    showModal('Refreshed', 'Your system specifications have been refreshed.');
  });

  // Run performance test button event listener
  document.getElementById('run-test-btn').addEventListener('click', function () {
    if (!performanceTestRunning) {
      runPerformanceTest();
    }
  });

  // Compare button event listener
  document.getElementById('compare-btn').addEventListener('click', function () {
    const selectedUsage = document.getElementById('usage-select').value;
    if (selectedUsage) {
      compareWithRecommended(selectedUsage);
    }
  });

  // Usage select change event listener
  document.getElementById('usage-select').addEventListener('change', function () {
    document.getElementById('compare-btn').disabled = !this.value;
  });

  // Close modal button event listener
  document.getElementById('close-modal').addEventListener('click', closeModal);

  // Detect system specifications
  function detectSystemSpecs() {
    // OS
    const os = navigator.userAgent;
    let osName = 'Unknown OS';

    if (os.includes('Windows')) {
      osName = 'Windows';
      if (os.includes('Windows NT 10')) osName += ' 10/11';
      else if (os.includes('Windows NT 6.3')) osName += ' 8.1';
      else if (os.includes('Windows NT 6.2')) osName += ' 8';
      else if (os.includes('Windows NT 6.1')) osName += ' 7';
    } else if (os.includes('Mac')) {
      osName = 'macOS';
    } else if (os.includes('Linux')) {
      osName = 'Linux';
    } else if (os.includes('Android')) {
      osName = 'Android';
    } else if (os.includes('iOS')) {
      osName = 'iOS';
    }

    document.getElementById('os').textContent = osName;

    // CPU Cores
    const cores = navigator.hardwareConcurrency || 'Unknown';
    document.getElementById('cpu-cores').textContent = cores + (cores === 1 ? ' Core' : ' Cores');

    // CPU Architecture
    let cpuArch = 'Unknown';
    if (
      navigator.userAgent.includes('Win64') ||
      navigator.userAgent.includes('Linux x86_64') ||
      navigator.userAgent.includes('Macintosh; Intel Mac OS X') ||
      navigator.userAgent.includes('WOW64')
    ) {
      cpuArch = '64-bit';
    } else if (navigator.userAgent.includes('Win32') || navigator.userAgent.includes('Linux i686')) {
      cpuArch = '32-bit';
    }
    document.getElementById('cpu-arch').textContent = cpuArch;

    // Memory (approximation - not directly available in browsers)
    // This is just a rough estimate based on device type
    let ramEstimate = 'Unknown';
    if (os.includes('Windows')) {
      ramEstimate = '8GB+ (estimated)';
    } else if (os.includes('Mac')) {
      ramEstimate = '8GB+ (estimated)';
    } else if (os.includes('Linux') || os.includes('Android') || os.includes('iOS')) {
      ramEstimate = '4GB+ (estimated)';
    }
    document.getElementById('ram').textContent = ramEstimate;

    // Screen Resolution
    const width = window.screen.width * window.devicePixelRatio;
    const height = window.screen.height * window.devicePixelRatio;
    document.getElementById('resolution').textContent = `${width} x ${height}`;

    // Browser
    const userAgent = navigator.userAgent;
    let browserName = 'Unknown Browser';

    if (userAgent.includes('Firefox/')) {
      browserName = 'Firefox';
    } else if (userAgent.includes('Edg/')) {
      browserName = 'Microsoft Edge';
    } else if (userAgent.includes('Chrome/')) {
      browserName = 'Google Chrome';
    } else if (userAgent.includes('Safari/')) {
      browserName = 'Safari';
    } else if (userAgent.includes('Opera/') || userAgent.includes('OPR/')) {
      browserName = 'Opera';
    }
    document.getElementById('browser').textContent = browserName;

    // Online Status
    const onlineStatus = navigator.onLine ? 'Online' : 'Offline';
    document.getElementById('online-status').textContent = onlineStatus;
    document.getElementById('online-status').style.color = navigator.onLine
      ? 'var(--success)'
      : 'var(--danger)';

    // Battery status (if supported)
    if ('getBattery' in navigator) {
      navigator.getBattery().then(function (battery) {
        const batteryLevel = Math.round(battery.level * 100);
        let batteryText = `${batteryLevel}%`;

        if (battery.charging) {
          batteryText += ' (Charging)';
        } else if (batteryLevel < 20) {
          batteryText += ' (Low)';
        }

        document.getElementById('battery').textContent = batteryText;

        // Color code based on battery level
        if (batteryLevel > 60) {
          document.getElementById('battery').style.color = 'var(--success)';
        } else if (batteryLevel) {
          document.getElementById('battery').style.color = 'var(--warning)';
        } else {
          document.getElementById('battery').style.color = 'var(--danger)';
        }
      });
    } else {
      document.getElementById('battery').textContent = 'No supported';
    }
  }

  // Run performance test
  function runPerformanceTest() {
    performanceTestRunning = true;
    const runTestBtn = document.getElementById('run-test-btn');
    runTestBtn.textContent = '<div class="spinner"></div> Running Test...';
    runTestBtn.disabled = true;

    testStartTime = performance.now();

    // CPU test - calculate primes
    setTimeout(() => {
      const cpuScore = calculateCPUScore();
      const ramScore = calculateRAMScore();
      const overallScore = Math.round((cpuScore + ramScore) / 2);

      document.getElementById('cpu-score').textContent = cpuScore;
      document.getElementById('ram-score').textContent = ramScore;
      document.getElementById('overall-score').textContent = overallScore;

      // Update performance meter
      const meterFill = document.getElementById('performance-meter');
      const fillPercentage = Math.min(100, Math.max(0, overallScore));
      meterFill.style.width = `${fillPercentage}%`;

      // Reset button
      runTestBtn.innerHTML = '<i class="fas fa-play"></i> Run Performance Test';
      runTestBtn.disabled = false;
      performanceTestRunning = false;

      // Show results modal
      showModal(
        'Performance Test Results'`Your system achieved and overall score of ${overallScore}/100.
        <br><br>
        <strong>CPU Score:</strong> ${cpuScore}/100
        <br>
        <strong>RAM Score:</strong> ${ramScore}/100
        <br><br>
        ${getPerformanceFeedback(overallScore)}`,
      );
    }, 2000);
  }

  // Calculate CPU score (simulated)
  function calculateCPUScore() {
    const cores = parseInt(document.getElementById('cpu-cores').textContent) || 2;
    const testDuration = performance.now() - testStartTime;

    // Simulate CPU intensive task
    let primes = 0;
    const max = 100000;
    for (let i = 1; i <= max; i++) {
      let isPrime = true;
      for (let j = 2; j < i; j++) {
        if (i % j === 0) {
          isPrime = false;
          break;
        }
      }
      if (isPrime) primes++;
    }

    // Score based on cores and test duration
    const baseScore = Math.min(100, cores * 15 + Math.random() * 10);
    const durationFactor = Math.max(0.5, Math.min(1.5, 2000 / testDuration));

    return Math.round(baseScore * durationFactor);
  }

  // Calculate RAM score (simulated
  function calculateRAMScore() {
    const ramText = document.getElementById('ram').textContent;
    let ramGB = 4; // Default estimate

    if (ramText.includes('16GB')) {
      ramGB = 16;
    } else if (ramText.includes('8GB')) {
      ramGB = 8;
    } else if (ramText.includes('4GB')) {
      ramGB = 4;
    } else if (ramText.includes('32GB')) {
      ramGB = 32;
    }

    // Score based on RAM amount
    const baseScore = Math.min(100, ramGB * 6 + Math.random() * 10);
    return Math.round(baseScore);
  }

  // Get performance feedback based on score
  function getPerformanceFeedback(score) {
    if (score >= 80) {
      return 'Excellent! Your system performs very well. It should handle most tasks with ease.';
    } else if (score >= 60) {
      return 'Good performance. Your system handles most tasks efficiently.';
    } else if (score >= 40) {
      return 'Fair performance. Consider upgrading for better experience.';
    } else {
      return 'Poor performance. Your system may struggle with demanding tasks.';
    }
  }

  // Compare with recommended specs
  function compareWithRecommended(usage) {
    const specs = recommendedSpecs[usage];
    const yourCores = parseInt(document.getElementById('cpu-cores').textContent) || 2;
    const yourRamText = document.getElementById('ram').textContent;
    let yourRamGB = 4;

    if (yourRamText.includes('16GB')) {
      yourRamGB = 16;
    } else if (yourRamText.includes('8GB')) {
      yourRamGB = 8;
    } else if (yourRamText.includes('4GB')) {
      yourRamGB = 4;
    } else if (yourRamText.includes('32GB')) {
      yourRamGB = 32;
    }

    // Parse recommended CPU cores (simplified)
    let recommendedCores = 2;
    if (specs.cpu.includes('Dual-core')) recommendedCores = 2;
    else if (specs.cpu.includes('Quad-core')) recommendedCores = 4;
    else if (specs.cpu.includes('Hexa-core')) recommendedCores = 6;
    else if (specs.cpu.includes('Octa-core')) recommendedCores = 8;

    // Parse recommended RAM
    let recommendedRamMin = 4;
    const ramMatch = specs.ram.match(/\d+/);
    if (ramMatch) recommendedRamMin = parseInt(ramMatch[0]);

    // Create comparison HTML
    let html = `
      <h3>${specs.name}</h3>
      <p class="recommended-notes">${specs.notes}</p>
      <div class="comparison-item">
        <div class="comparison-label">CPU Cores</div>
        <div class="comparison-value">
          <span class="your-value">${yourCores} cores</span>
          <span class="recommended-value">Recommended: ${specs.cpu}</span>
          ${getComparisonIcon(yourCores, recommendedCores)}
        </div>
      </div>
      <div class="comparison-item">
        <div class="comparison-label">RAM</div>
        <div class="comparison-value">
          <span class="your-value">${yourRamGB}</span>
          <span class="recommended-value">Recommended: ${specs.ram}</span>
          ${getComparisonIcon(yourRamGB, recommendedRamMin)}
        </div>
      </div>
      <div class="comparison-summary">
        <p>
          <strong>Summary:</strong> ${getComparisonSummary(
            yourCores,
            yourRamGB,
            recommendedCores,
            recommendedRamMin,
            specs.name,
          )}
        </p>
      </div>
    `;

    document.getElementById('comparison-results').innerHTML = html;
  }

  // Get comparison icon based on your value vs recommended
  function getComparisonIcon(yourValue, recommendedValue) {
    if (yourValue >= recommendedValue) {
      return '<i class="fas fa-check-circle status-icon status-good"></i>';
    } else if (yourValue >= recommendedValue * 0.7) {
      return '<i class="fas fa-exclamation-circle status -warning"></i>';
    } else {
      return '<i class="fas fa-times-circle status-icon status-bad"></i>';
    }
  }
});
