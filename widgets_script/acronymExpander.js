// Comprehensive Acronym Database
const acronymDatabase = {
  // Technology & Computing
  API: 'Application Programming Interface',
  HTML: 'HyperText Markup Language',
  CSS: 'Cascading Style Sheets',
  JS: 'JavaScript',
  URL: 'Uniform Resource Locator',
  HTTP: 'HyperText Transfer Protocol',
  HTTPS: 'HyperText Transfer Protocol Secure',
  FTP: 'File Transfer Protocol',
  SSH: 'Secure Shell',
  SSL: 'Secure Sockets Layer',
  TLS: 'Transport Layer Security',
  IP: 'Internet Protocol',
  TCP: 'Transmission Control Protocol',
  UDP: 'User Datagram Protocol',
  DNS: 'Domain Name System',
  VPN: 'Virtual Private Network',
  LAN: 'Local Area Network',
  WAN: 'Wide Area Network',
  WiFi: 'Wireless Fidelity',
  RAM: 'Random Access Memory',
  ROM: 'Read Only Memory',
  CPU: 'Central Processing Unit',
  GPU: 'Graphics Processing Unit',
  SSD: 'Solid State Drive',
  HDD: 'Hard Disk Drive',
  USB: 'Universal Serial Bus',
  HDMI: 'High-Definition Multimedia Interface',
  PDF: 'Portable Document Format',
  JPG: 'Joint Photographic Experts Group',
  PNG: 'Portable Network Graphics',
  GIF: 'Graphics Interchange Format',
  MP3: 'MPEG-1 Audio Layer 3',
  MP4: 'MPEG-4 Part 14',
  ZIP: 'Zone Information Protocol',
  CSV: 'Comma-Separated Values',
  SQL: 'Structured Query Language',
  NoSQL: 'Not Only SQL',
  JSON: 'JavaScript Object Notation',
  XML: 'eXtensible Markup Language',
  YAML: "YAML Ain't Markup Language",
  CMS: 'Content Management System',
  CRM: 'Customer Relationship Management',
  ERP: 'Enterprise Resource Planning',
  SaaS: 'Software as a Service',
  PaaS: 'Platform as a Service',
  IaaS: 'Infrastructure as a Service',
  CDN: 'Content Delivery Network',
  UI: 'User Interface',
  UX: 'User Experience',
  API: 'Application Programming Interface',
  SDK: 'Software Development Kit',
  IDE: 'Integrated Development Environment',
  CLI: 'Command Line Interface',
  GUI: 'Graphical User Interface',
  OS: 'Operating System',
  PC: 'Personal Computer',
  MAC: 'Macintosh',
  BIOS: 'Basic Input/Output System',
  POST: 'Power-On Self-Test',

  // Business & Finance
  CEO: 'Chief Executive Officer',
  CFO: 'Chief Financial Officer',
  CTO: 'Chief Technology Officer',
  COO: 'Chief Operating Officer',
  CMO: 'Chief Marketing Officer',
  CIO: 'Chief Information Officer',
  CPA: 'Certified Public Accountant',
  ROI: 'Return On Investment',
  KPI: 'Key Performance Indicator',
  SOP: 'Standard Operating Procedure',
  B2B: 'Business to Business',
  B2C: 'Business to Consumer',
  C2C: 'Consumer to Consumer',
  B2G: 'Business to Government',
  IPO: 'Initial Public Offering',
  LLC: 'Limited Liability Company',
  Inc: 'Incorporated',
  Ltd: 'Limited',
  HR: 'Human Resources',
  PR: 'Public Relations',
  'R&D': 'Research and Development',
  QA: 'Quality Assurance',
  QC: 'Quality Control',
  IT: 'Information Technology',
  CRM: 'Customer Relationship Management',
  ERP: 'Enterprise Resource Planning',
  SCM: 'Supply Chain Management',
  BOM: 'Bill of Materials',
  POS: 'Point of Sale',
  SKU: 'Stock Keeping Unit',
  COGS: 'Cost of Goods Sold',
  EBITDA: 'Earnings Before Interest, Taxes, Depreciation, and Amortization',
  GAAP: 'Generally Accepted Accounting Principles',
  IRS: 'Internal Revenue Service',
  SEC: 'Securities and Exchange Commission',
  GDP: 'Gross Domestic Product',
  GNP: 'Gross National Product',
  CPI: 'Consumer Price Index',
  APR: 'Annual Percentage Rate',
  APY: 'Annual Percentage Yield',
  CD: 'Certificate of Deposit',
  IRA: 'Individual Retirement Account',
  ETF: 'Exchange-Traded Fund',
  IPO: 'Initial Public Offering',

  // Government & Military
  FBI: 'Federal Bureau of Investigation',
  CIA: 'Central Intelligence Agency',
  NSA: 'National Security Agency',
  DOD: 'Department of Defense',
  DOJ: 'Department of Justice',
  DHS: 'Department of Homeland Security',
  NASA: 'National Aeronautics and Space Administration',
  FAA: 'Federal Aviation Administration',
  FDA: 'Food and Drug Administration',
  CDC: 'Centers for Disease Control and Prevention',
  EPA: 'Environmental Protection Agency',
  USPS: 'United States Postal Service',
  IRS: 'Internal Revenue Service',
  SSN: 'Social Security Number',
  PIN: 'Personal Identification Number',
  VIP: 'Very Important Person',
  POTUS: 'President of the United States',
  VP: 'Vice President',
  FLOTUS: 'First Lady of the United States',
  SCOTUS: 'Supreme Court of the United States',
  UN: 'United Nations',
  NATO: 'North Atlantic Treaty Organization',
  EU: 'European Union',
  WHO: 'World Health Organization',
  UNESCO: 'United Nations Educational, Scientific and Cultural Organization',
  UNICEF: "United Nations International Children's Emergency Fund",
  IMF: 'International Monetary Fund',
  WTO: 'World Trade Organization',
  OPEC: 'Organization of the Petroleum Exporting Countries',

  // Education & Academic
  GPA: 'Grade Point Average',
  SAT: 'Scholastic Assessment Test',
  ACT: 'American College Testing',
  GRE: 'Graduate Record Examination',
  GMAT: 'Graduate Management Admission Test',
  LSAT: 'Law School Admission Test',
  MCAT: 'Medical College Admission Test',
  PhD: 'Doctor of Philosophy',
  MD: 'Doctor of Medicine',
  JD: 'Juris Doctor',
  MBA: 'Master of Business Administration',
  MS: 'Master of Science',
  MA: 'Master of Arts',
  BS: 'Bachelor of Science',
  BA: 'Bachelor of Arts',
  AA: 'Associate of Arts',
  AS: 'Associate of Science',
  STEM: 'Science, Technology, Engineering, and Mathematics',
  ELA: 'English Language Arts',
  ESL: 'English as a Second Language',
  ELL: 'English Language Learner',
  IEP: 'Individualized Education Program',
  PTO: 'Parent-Teacher Organization',
  PTA: 'Parent-Teacher Association',

  // Medical & Healthcare
  ER: 'Emergency Room',
  ICU: 'Intensive Care Unit',
  OR: 'Operating Room',
  GP: 'General Practitioner',
  RN: 'Registered Nurse',
  LPN: 'Licensed Practical Nurse',
  CNA: 'Certified Nursing Assistant',
  EMT: 'Emergency Medical Technician',
  MRI: 'Magnetic Resonance Imaging',
  CT: 'Computed Tomography',
  XRAY: 'X-Ray',
  EKG: 'Electrocardiogram',
  EEG: 'Electroencephalogram',
  BMI: 'Body Mass Index',
  BP: 'Blood Pressure',
  HR: 'Heart Rate',
  OTC: 'Over The Counter',
  RX: 'Prescription',
  HIV: 'Human Immunodeficiency Virus',
  AIDS: 'Acquired Immunodeficiency Syndrome',
  COVID: 'Coronavirus Disease',
  CDC: 'Centers for Disease Control and Prevention',
  WHO: 'World Health Organization',
  FDA: 'Food and Drug Administration',
  HIPAA: 'Health Insurance Portability and Accountability Act',

  // Science & Research
  DNA: 'Deoxyribonucleic Acid',
  RNA: 'Ribonucleic Acid',
  ATP: 'Adenosine Triphosphate',
  pH: 'Potential of Hydrogen',
  CO2: 'Carbon Dioxide',
  H2O: 'Water',
  NASA: 'National Aeronautics and Space Administration',
  NOAA: 'National Oceanic and Atmospheric Administration',
  NSF: 'National Science Foundation',
  NIH: 'National Institutes of Health',
  AI: 'Artificial Intelligence',
  ML: 'Machine Learning',
  DL: 'Deep Learning',
  NLP: 'Natural Language Processing',
  CV: 'Computer Vision',
  IoT: 'Internet of Things',
  VR: 'Virtual Reality',
  AR: 'Augmented Reality',
  MR: 'Mixed Reality',

  // General & Everyday
  ASAP: 'As Soon As Possible',
  ETA: 'Estimated Time of Arrival',
  RSVP: "Répondez S'il Vous Plaît",
  FAQ: 'Frequently Asked Questions',
  DIY: 'Do It Yourself',
  TBA: 'To Be Announced',
  TBD: 'To Be Determined',
  FYI: 'For Your Information',
  BRB: 'Be Right Back',
  IMO: 'In My Opinion',
  IMHO: 'In My Humble Opinion',
  LOL: 'Laughing Out Loud',
  OMG: 'Oh My God',
  BTW: 'By The Way',
  IDK: "I Don't Know",
  TLDR: "Too Long; Didn't Read",
  AKA: 'Also Known As',
  ETA: 'Estimated Time of Arrival',
  PS: 'Post Script',
  POV: 'Point of View',
  FOMO: 'Fear Of Missing Out',
  YOLO: 'You Only Live Once',
  FWIW: "For What It's Worth",
  IRL: 'In Real Life',
  DM: 'Direct Message',
  AMA: 'Ask Me Anything',
  TIL: 'Today I Learned',
  ELI5: "Explain Like I'm 5",
  NSFW: 'Not Safe For Work',
  SFW: 'Safe For Work',

  // Automotive & Transportation
  VIN: 'Vehicle Identification Number',
  MPG: 'Miles Per Gallon',
  HP: 'Horsepower',
  RPM: 'Revolutions Per Minute',
  ABS: 'Anti-lock Braking System',
  GPS: 'Global Positioning System',
  EV: 'Electric Vehicle',
  HVAC: 'Heating, Ventilation, and Air Conditioning',
  SUV: 'Sport Utility Vehicle',
  V8: 'V-type 8 Cylinder Engine',
  '4WD': 'Four Wheel Drive',
  AWD: 'All Wheel Drive',
  FWD: 'Front Wheel Drive',
  RWD: 'Rear Wheel Drive',
  DOT: 'Department of Transportation',
  DMV: 'Department of Motor Vehicles',
  VIN: 'Vehicle Identification Number',

  // Legal & Law Enforcement
  DUI: 'Driving Under the Influence',
  DWI: 'Driving While Intoxicated',
  'B&E': 'Breaking and Entering',
  APB: 'All Points Bulletin',
  SWAT: 'Special Weapons and Tactics',
  DEA: 'Drug Enforcement Administration',
  ATF: 'Bureau of Alcohol, Tobacco, Firearms and Explosives',
  ADA: 'Americans with Disabilities Act',
  EEOC: 'Equal Employment Opportunity Commission',
  OSHA: 'Occupational Safety and Health Administration',

  // Sports & Entertainment
  NBA: 'National Basketball Association',
  NFL: 'National Football League',
  MLB: 'Major League Baseball',
  NHL: 'National Hockey League',
  FIFA: 'Fédération Internationale de Football Association',
  UFC: 'Ultimate Fighting Championship',
  ESPN: 'Entertainment and Sports Programming Network',
  MVP: 'Most Valuable Player',
  OT: 'Overtime',
  HR: 'Home Run',
  TD: 'Touchdown',
  FG: 'Field Goal',
  PPG: 'Points Per Game',
  RPG: 'Role-Playing Game',
  FPS: 'First-Person Shooter',
  RTS: 'Real-Time Strategy',
  MMO: 'Massively Multiplayer Online',
  RPG: 'Role-Playing Game',

  // International & Countries
  USA: 'United States of America',
  UK: 'United Kingdom',
  EU: 'European Union',
  UN: 'United Nations',
  USD: 'United States Dollar',
  EUR: 'Euro',
  GBP: 'British Pound Sterling',
  JPY: 'Japanese Yen',
  CAD: 'Canadian Dollar',
  AUD: 'Australian Dollar',
  CHF: 'Swiss Franc',
  CNY: 'Chinese Yuan',

  // Time & Dates
  EST: 'Eastern Standard Time',
  PST: 'Pacific Standard Time',
  CST: 'Central Standard Time',
  MST: 'Mountain Standard Time',
  GMT: 'Greenwich Mean Time',
  UTC: 'Coordinated Universal Time',
  DST: 'Daylight Saving Time',
  AM: 'Ante Meridiem',
  PM: 'Post Meridiem',
  BC: 'Before Christ',
  AD: 'Anno Domini',
  BCE: 'Before Common Era',
  CE: 'Common Era',

  // Measurements & Units
  LB: 'Pound',
  OZ: 'Ounce',
  FT: 'Foot',
  IN: 'Inch',
  YD: 'Yard',
  MI: 'Mile',
  KM: 'Kilometer',
  M: 'Meter',
  CM: 'Centimeter',
  MM: 'Millimeter',
  G: 'Gram',
  KG: 'Kilogram',
  L: 'Liter',
  ML: 'Milliliter',
  F: 'Fahrenheit',
  C: 'Celsius',
  K: 'Kelvin',

  // Military & Defense
  AWOL: 'Absent Without Leave',
  MIA: 'Missing In Action',
  POW: 'Prisoner Of War',
  KIA: 'Killed In Action',
  CO: 'Commanding Officer',
  NCO: 'Non-Commissioned Officer',
  MP: 'Military Police',
  PT: 'Physical Training',
  TDY: 'Temporary Duty',
  PCS: 'Permanent Change of Station',
  DOD: 'Department of Defense',
  USAF: 'United States Air Force',
  USN: 'United States Navy',
  USMC: 'United States Marine Corps',
  USA: 'United States Army',
  USCG: 'United States Coast Guard',

  // Food & Beverage
  GF: 'Gluten Free',
  V: 'Vegetarian',
  VG: 'Vegan',
  K: 'Kosher',
  MSG: 'Monosodium Glutamate',
  GMO: 'Genetically Modified Organism',
  USDA: 'United States Department of Agriculture',
  FDA: 'Food and Drug Administration',
  BPA: 'Bisphenol A',
  BBQ: 'Barbecue',

  // Environmental & Energy
  EPA: 'Environmental Protection Agency',
  LEED: 'Leadership in Energy and Environmental Design',
  HVAC: 'Heating, Ventilation, and Air Conditioning',
  AC: 'Air Conditioning',
  DC: 'Direct Current',
  AC: 'Alternating Current',
  HV: 'High Voltage',
  LV: 'Low Voltage',
  LED: 'Light Emitting Diode',
  CFL: 'Compact Fluorescent Lamp',
  HVAC: 'Heating, Ventilation, and Air Conditioning',

  // Real Estate & Construction
  HOA: 'Homeowners Association',
  MLS: 'Multiple Listing Service',
  PITI: 'Principal, Interest, Taxes, Insurance',
  ARM: 'Adjustable Rate Mortgage',
  FRM: 'Fixed Rate Mortgage',
  REIT: 'Real Estate Investment Trust',
  HVAC: 'Heating, Ventilation, and Air Conditioning',
  GFCI: 'Ground Fault Circuit Interrupter',
  AFCI: 'Arc Fault Circuit Interrupter',

  // Retail & E-commerce
  SKU: 'Stock Keeping Unit',
  UPC: 'Universal Product Code',
  ISBN: 'International Standard Book Number',
  RFID: 'Radio-Frequency Identification',
  POS: 'Point of Sale',
  BOPIS: 'Buy Online, Pick Up In Store',
  ROAS: 'Return On Ad Spend',
  AOV: 'Average Order Value',
  LTV: 'Lifetime Value',
  CAC: 'Customer Acquisition Cost',

  // Social Media & Digital Marketing
  SEO: 'Search Engine Optimization',
  SEM: 'Search Engine Marketing',
  PPC: 'Pay Per Click',
  CPC: 'Cost Per Click',
  CPM: 'Cost Per Mille',
  CTR: 'Click-Through Rate',
  ROI: 'Return On Investment',
  KPI: 'Key Performance Indicator',
  CTA: 'Call To Action',
  UGC: 'User Generated Content',
  CMS: 'Content Management System',
  CRM: 'Customer Relationship Management',
  ESP: 'Email Service Provider',
  SERP: 'Search Engine Results Page',
  SMM: 'Social Media Marketing',
  SMO: 'Social Media Optimization',

  // Aviation & Aerospace
  FAA: 'Federal Aviation Administration',
  TSA: 'Transportation Security Administration',
  ATC: 'Air Traffic Control',
  ETA: 'Estimated Time of Arrival',
  ETD: 'Estimated Time of Departure',
  IATA: 'International Air Transport Association',
  FBO: 'Fixed Base Operator',
  VFR: 'Visual Flight Rules',
  IFR: 'Instrument Flight Rules',
  GPS: 'Global Positioning System',
  VOR: 'VHF Omnidirectional Range',
  ILS: 'Instrument Landing System',
  ATC: 'Air Traffic Control',

  // Shipping & Logistics
  UPS: 'United Parcel Service',
  FedEx: 'Federal Express',
  DHL: 'Dalsey Hillblom Lynn',
  USPS: 'United States Postal Service',
  LTL: 'Less Than Truckload',
  FTL: 'Full Truckload',
  BOL: 'Bill of Lading',
  POD: 'Proof of Delivery',
  ETA: 'Estimated Time of Arrival',
  ETD: 'Estimated Time of Departure',
  FOB: 'Free On Board',
  CIF: 'Cost, Insurance, and Freight',

  // Human Resources
  HR: 'Human Resources',
  PTO: 'Paid Time Off',
  FMLA: 'Family and Medical Leave Act',
  EEOC: 'Equal Employment Opportunity Commission',
  OSHA: 'Occupational Safety and Health Administration',
  W2: 'Wage and Tax Statement',
  W4: "Employee's Withholding Certificate",
  1099: 'Miscellaneous Income',
  COBRA: 'Consolidated Omnibus Budget Reconciliation Act',
  HMO: 'Health Maintenance Organization',
  PPO: 'Preferred Provider Organization',
  HDHP: 'High Deductible Health Plan',
  HSA: 'Health Savings Account',
  FSA: 'Flexible Spending Account',

  // Project Management
  PM: 'Project Manager',
  PMO: 'Project Management Office',
  SOW: 'Statement of Work',
  RFP: 'Request for Proposal',
  RFQ: 'Request for Quote',
  RFI: 'Request for Information',
  KPI: 'Key Performance Indicator',
  SLA: 'Service Level Agreement',
  NDA: 'Non-Disclosure Agreement',
  MSA: 'Master Service Agreement',
  WBS: 'Work Breakdown Structure',
  RACI: 'Responsible, Accountable, Consulted, Informed',
  SMART: 'Specific, Measurable, Achievable, Relevant, Time-bound',
  PDCA: 'Plan, Do, Check, Act',
  AGILE: 'Not an acronym but methodology',
  SCRUM: 'Not an acronym but framework',
  KANBAN: 'Not an acronym but method',

  // Quality & Manufacturing
  QA: 'Quality Assurance',
  QC: 'Quality Control',
  TQM: 'Total Quality Management',
  ISO: 'International Organization for Standardization',
  'Six Sigma': 'Statistical term for quality',
  JIT: 'Just In Time',
  LEAN: 'Elimination of waste',
  OEE: 'Overall Equipment Effectiveness',
  MTBF: 'Mean Time Between Failures',
  MTTR: 'Mean Time To Repair',
  SPC: 'Statistical Process Control',
  FMEA: 'Failure Mode and Effects Analysis',
  CAPA: 'Corrective and Preventive Action',
  COQ: 'Cost of Quality',
  PPAP: 'Production Part Approval Process',

  // Telecommunications
  POTS: 'Plain Old Telephone Service',
  PSTN: 'Public Switched Telephone Network',
  ISDN: 'Integrated Services Digital Network',
  DSL: 'Digital Subscriber Line',
  ISP: 'Internet Service Provider',
  VoIP: 'Voice over Internet Protocol',
  PBX: 'Private Branch Exchange',
  SIP: 'Session Initiation Protocol',
  RTP: 'Real-time Transport Protocol',
  SIM: 'Subscriber Identity Module',
  IMEI: 'International Mobile Equipment Identity',
  GSM: 'Global System for Mobile Communications',
  CDMA: 'Code Division Multiple Access',
  LTE: 'Long-Term Evolution',
  '5G': 'Fifth Generation',
  WiFi: 'Wireless Fidelity',
  WLAN: 'Wireless Local Area Network',
  MAN: 'Metropolitan Area Network',
  WAN: 'Wide Area Network',

  // Additional Common Acronyms
  ADHD: 'Attention Deficit Hyperactivity Disorder',
  PTSD: 'Post-Traumatic Stress Disorder',
  OCD: 'Obsessive-Compulsive Disorder',
  CPR: 'Cardiopulmonary Resuscitation',
  AED: 'Automated External Defibrillator',
  EMT: 'Emergency Medical Technician',
  EMS: 'Emergency Medical Services',
  DNR: 'Do Not Resuscitate',
  POA: 'Power of Attorney',
  IRA: 'Individual Retirement Account',
  CD: 'Certificate of Deposit',
  APR: 'Annual Percentage Rate',
  APY: 'Annual Percentage Yield',
  PIN: 'Personal Identification Number',
  CVV: 'Card Verification Value',
  EMV: 'Europay, Mastercard, Visa',
  ACH: 'Automated Clearing House',
  SWIFT: 'Society for Worldwide Interbank Financial Telecommunication',
  IBAN: 'International Bank Account Number',
  BIC: 'Bank Identifier Code',
  KYC: 'Know Your Customer',
  AML: 'Anti-Money Laundering',
};

function loadStoredArray(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function loadStoredObject(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  } catch {
    return {};
  }
}

function saveStoredValue(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Failed to save ${key}:`, error);
  }
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Custom acronyms storage
let customAcronyms = loadStoredObject('customAcronyms');

// History storage
let expansionHistory = loadStoredArray('expansionHistory');

// DOM Elements
const acronymInput = document.getElementById('acronym-input');
const textInput = document.getElementById('text-input');
const expandBtn = document.getElementById('expand-btn');
const expandTextBtn = document.getElementById('expand-text-btn');
const clearBtn = document.getElementById('clear-btn');
const speakBtn = document.getElementById('speak-btn');
const copyBtn = document.getElementById('copy-btn');
const resultsSection = document.getElementById('results-section');
const resultsContainer = document.getElementById('results-container');
const historyContainer = document.getElementById('history-container');
const historySection = document.getElementById('history-section');
const loading = document.getElementById('loading');
const notification = document.getElementById('notification');
const notificationIcon = document.getElementById('notification-icon');
const notificationText = document.getElementById('notification-text');
const tabs = document.querySelectorAll('.tab');
const tabContents = document.querySelectorAll('.tab-content');
const customAcronymInput = document.getElementById('custom-acronym');
const customExpansionInput = document.getElementById('custom-expansion');
const addCustomBtn = document.getElementById('add-custom-btn');
const customList = document.getElementById('custom-list');

// Initialize the app
function init() {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Load History
  renderHistory();

  // Load custom acronyms
  renderCustomAcronyms();

  // Set up event listeners
  setupEventListeners();
}

// Set up event listeners
function setupEventListeners() {
  expandBtn.addEventListener('click', expandSingleAcronym);
  expandTextBtn.addEventListener('click', expandTextAcronyms);
  clearBtn.addEventListener('click', clearInputs);
  speakBtn.addEventListener('click', speakResults);
  copyBtn.addEventListener('click', copyResults);

  // Tab switching
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const tabId = tab.getAttribute('data-tab');
      switchTabs(tabId);
    });
  });

  // Custom acronyms
  addCustomBtn.addEventListener('click', addCustomAcronym);

  // Enter key support
  acronymInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      expandSingleAcronym();
    }
  });

  customAcronymInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addCustomAcronym();
  });

  customExpansionInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addCustomAcronym();
  });
}

// Expand a single acronym
function expandSingleAcronym() {
  const acronym = acronymInput.value.trim().toUpperCase();

  if (!acronym) {
    showNotification('Please enter an acronym to expand', 'error');
    return;
  }

  // Show loading
  loading.classList.add('active');

  // Simulate API call delay
  setTimeout(() => {
    const expansion = expandAcronym(acronym);
    loading.classList.remove('active');

    if (expansion) {
      // Add to history
      addToHistory(acronym, expansion);

      // Display result
      displayResults([{ acronym, expansion, confidence: calculateConfidence(acronym, expansion) }]);

      // Show notification
      showNotification(`Expanded '${acronym}' successfully`);
    } else {
      // Display not found
      displayResults([{ acronym, expansion: 'Not found in database', confidence: 'low' }]);
      showNotification(`Acronym '${acronym}' not found`, 'error');
    }
  }, 800);
}

// Expand acronyms in text
function expandTextAcronyms() {
  const text = textInput.value.trim();

  if (!text) {
    showNotification('Please enter text containing acronyms', 'error');
    return;
  }

  // Show loading
  loading.classList.add('active');

  // Simulate processing delay
  setTimeout(() => {
    // Match known acronyms in their stored casing, plus unknown uppercase tokens.
    const knownAcronyms = [...new Set([...Object.keys(acronymDatabase), ...Object.keys(customAcronyms)])]
      .sort((a, b) => b.length - a.length)
      .map(escapeRegExp);
    const acronymPattern = [...knownAcronyms, '[A-Z][A-Z0-9]+'].join('|');
    const acronymRegex = new RegExp(`(^|[^A-Za-z0-9])(${acronymPattern})(?=$|[^A-Za-z0-9])`, 'g');
    const matches = [...text.matchAll(acronymRegex)].map((match) => match[2]);

    // Remove duplicates
    const uniqueAcronyms = [...new Set(matches)];

    // Expand each acronym
    const result = uniqueAcronyms.map((acronym) => {
      const expansion = expandAcronym(acronym);
      return {
        acronym,
        expansion: expansion || 'Not found in database',
        confidence: expansion ? calculateConfidence(acronym, expansion) : 'low',
      };
    });

    // Filter out acronyms that weren't found if there are many results
    const filteredResults = result.length > 10 ? result.filter((r) => r.confidence !== 'low') : result;

    if (filteredResults.length > 0) {
      // Add to history
      filteredResults.forEach((result) => {
        if (result.confidence !== 'low') {
          addToHistory(result.acronym, result.expansion);
        }
      });

      // Display results
      displayResults(filteredResults);

      // Show notification
      showNotification(
        `Found and expanded ${filteredResults.length} acronym${filteredResults.length !== 1 ? 's' : ''}`,
      );
    } else {
      displayResults([]);
      showNotification('No known acronyms found in the text', 'error');
    }

    // Hide loading
    loading.classList.remove('active');
  }, 1000);
}

// Expand a single acronym using database and custom definitions
function expandAcronym(acronym) {
  // Check custom acronyms first
  if (Object.prototype.hasOwnProperty.call(customAcronyms, acronym)) {
    return customAcronyms[acronym];
  }

  // Check main database
  if (Object.prototype.hasOwnProperty.call(acronymDatabase, acronym)) {
    return acronymDatabase[acronym];
  }

  return null;
}

// Calculate confidence level for an expansion
function calculateConfidence(acronym, expansion) {
  // Simple confidence calculation based on acronym length and expansion match
  if (expansion === 'Not found in database') return 'low';

  const acronymLength = acronym.length;
  const expansionWordCount = expansion.split(' ').length;

  // If acronym length matches the number of words in expansion, high confidence
  if (acronymLength === expansionWordCount) return 'high';

  // If close but not exact, medium confidence
  if (Math.abs(acronymLength - expansionWordCount) <= 1) return 'medium';

  // Otherwise low confidence
  return 'low';
}

// Display results in the UI
function displayResults(results) {
  resultsContainer.innerHTML = '';

  if (results.length === 0) {
    resultsContainer.innerHTML = `
      <div class="empty-state">
        <div class="icon">🔍</div>
        <h3>No acronyms found</h3>
        <p>Try entering different text or check the acronym database.</p>
      </div>
    `;
  } else {
    results.forEach((result) => {
      const resultElement = document.createElement('div');
      resultElement.className = 'result-item';
      resultElement.innerHTML = `
        <div class="acronym">${escapeHtml(result.acronym)}</div>
        <div class="expansion">${escapeHtml(result.expansion)}</div>
        <div class="confidence ${result.confidence}">
          ${
            result.confidence === 'high'
              ? '✅ High Confidence'
              : result.confidence === 'medium'
                ? '⚠️ Medium Confidence'
                : '❓ Low Confidence'
          }
        </div>
      `;
      resultsContainer.appendChild(resultElement);
    });
  }

  resultsSection.classList.add('active');
  resultsSection.scrollIntoView({ behavior: 'smooth' });
}

// Add an expansion to history
function addToHistory(acronym, expansion) {
  // Check if already in history
  const existingIndex = expansionHistory.findIndex(
    (item) => item.acronym === acronym && item.expansion === expansion,
  );

  // If exists, remove it (we'll add it again at the top)
  if (existingIndex !== -1) {
    expansionHistory.splice(existingIndex, 1);
  }

  // Add to beginning of history
  expansionHistory.unshift({ acronym, expansion, timestamp: new Date().toISOString() });

  // Keep only last 50 items
  if (expansionHistory.length > 50) {
    expansionHistory = expansionHistory.slice(0, 50);
  }

  // Save to localStorage
  saveStoredValue('expansionHistory', expansionHistory);

  // Update history display if on history tab
  if (document.getElementById('history-tab').classList.contains('active')) {
    renderHistory();
  }
}

// Render history in the UI
function renderHistory() {
  historyContainer.innerHTML = '';

  if (expansionHistory.length === 0) {
    historyContainer.innerHTML = `
      <div class="empty-state">
        <div class="icon">🕒</div>
        <h3>No history yet</h3>
        <p>Your acronym expansions will appear here.</p>
      </div>
    `;
  } else {
    expansionHistory.forEach((item, index) => {
      const historyElement = document.createElement('div');
      historyElement.className = 'history-item';
      historyElement.innerHTML = `
        <div class="history-acronym">${escapeHtml(item.acronym)}</div>
        <div class="history-expansion">${escapeHtml(item.expansion)}</div>
        <div class="history-actions">
          <button type="button" class="btn-secondary use-again-btn" title="Use again" data-index="${index}">
            <span class="icon">↩️</span>
          </button>
          <button type="button" class="btn-danger remove-history-btn" title="Remove from history" data-index="${index}">
            <span class="icon">🗑️</span>
          </button>
        </div>
      `;
      historyContainer.appendChild(historyElement);
    });

    // Add event listeners to history buttons
    document.querySelectorAll('.use-again-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const index = e.target.closest('.use-again-btn').getAttribute('data-index');
        useHistoryItem(index);
      });
    });

    document.querySelectorAll('.remove-history-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const index = e.target.closest('.remove-history-btn').getAttribute('data-index');
        removeHistoryItem(index);
      });
    });
  }

  historySection.classList.add('active');
}

// Use a history item again
function useHistoryItem(index) {
  const item = expansionHistory[index];
  if (!item) return;
  acronymInput.value = item.acronym;
  expandSingleAcronym();
  switchTabs('expand');
}

// Remove a history item
function removeHistoryItem(index) {
  expansionHistory.splice(index, 1);
  saveStoredValue('expansionHistory', expansionHistory);
  renderHistory();
  showNotification('Removed from history!');
}

// Add a custom acronym definition
function addCustomAcronym() {
  const acronym = customAcronymInput.value.trim().toUpperCase();
  const expansion = customExpansionInput.value.trim();

  if (!acronym || !expansion) {
    showNotification('Please enter both acronym and expansion', 'error');
    return;
  }

  // Add to custom acronyms
  if (acronym === '__PROTO__' || acronym === 'PROTOTYPE' || acronym === 'CONSTRUCTOR') {
    showNotification('That acronym cannot be used as a custom definition', 'error');
    return;
  }
  customAcronyms[acronym] = expansion;

  // Save to localStorage
  saveStoredValue('customAcronyms', customAcronyms);

  // Clear inputs
  customAcronymInput.value = '';
  customExpansionInput.value = '';

  // Update UI
  renderCustomAcronyms();

  // Show notification
  showNotification(`Added custom definition for "${acronym}"`);
}

// Render custom acronyms in the UI
function renderCustomAcronyms() {
  customList.innerHTML = '';

  if (Object.keys(customAcronyms).length === 0) {
    customList.innerHTML = `
      <div class="empty-state">
        <div class="icon">📝</div>
        <h3>No custom definitions</h3>
        <p>Add your own acronym definitions to use in expansions.</p>
      </div>
    `;
  } else {
    Object.keys(customAcronyms).forEach((acronym) => {
      const customElement = document.createElement('div');
      customElement.className = 'history-item';
      customElement.innerHTML = `
        <div class="custom-acronym">${escapeHtml(acronym)}</div>
        <div class="custom-expansion">${escapeHtml(customAcronyms[acronym])}</div>
        <div class="history-actions">
          <button type="button" class="btn-danger remove-custom-btn" data-acronym="${escapeHtml(acronym)}">
            <span class="icon">🗑️</span> Remove
          </button>
        </div>
      `;
      customList.appendChild(customElement);
    });

    // Add event listeners to remove buttons
    document.querySelectorAll('.remove-custom-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const acronym = e.target.closest('.remove-custom-btn').getAttribute('data-acronym');
        removeCustomAcronym(acronym);
      });
    });
  }
}

// Remove a custom acronym
function removeCustomAcronym(acronym) {
  delete customAcronyms[acronym];
  saveStoredValue('customAcronyms', customAcronyms);
  renderCustomAcronyms();
  showNotification(`Removed custom definition for "${acronym}"`);
}

// Clear inputs
function clearInputs() {
  acronymInput.value = '';
  textInput.value = '';
  resultsSection.classList.remove('active');
  showNotification('Inputs cleared.');
}

// Speak results using text-to-speech
function speakResults() {
  const results = document.querySelectorAll('.result-item');

  if (results.length === 0) {
    showNotification('No results to speak', 'error');
    return;
  }

  let speechText = '';
  results.forEach((result) => {
    const acronym = result.querySelector('.acronym').textContent;
    const expansion = result.querySelector('.expansion').textContent;
    speechText += `${acronym} stands for ${expansion}. `;
  });

  if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
    showNotification('Text-to-speech is not supported by this browser', 'error');
    return;
  }

  const utterance = new SpeechSynthesisUtterance(speechText);
  window.speechSynthesis.speak(utterance);
  showNotification('Speaking results...');
}

// Copy results to clipboard
function copyResults() {
  const results = document.querySelectorAll('.result-item');

  if (results.length === 0) {
    showNotification('No results to copy', 'error');
    return;
  }

  let copyText = '';
  results.forEach((result) => {
    const acronym = result.querySelector('.acronym').textContent;
    const expansion = result.querySelector('.expansion').textContent;
    copyText += `${acronym}: ${expansion}\n`;
  });

  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    navigator.clipboard
      .writeText(copyText)
      .then(() => {
        showNotification('Results copied to clipboard!');
      })
      .catch((err) => {
        showNotification('Failed to copy results', 'error');
        console.error('Copy failed: ', err);
      });
  } else {
    showNotification('Clipboard access is not supported by this browser', 'error');
  }
}

// Switch between tabs
function switchTabs(tabId) {
  // Update active tab
  tabs.forEach((tab) => {
    if (tab.getAttribute('data-tab') === tabId) {
      tab.classList.add('active');
    } else {
      tab.classList.remove('active');
    }
  });

  tabContents.forEach((content) => {
    content.classList.toggle('active', content.id === `${tabId}-tab`);
  });

  // Special handling for history tab
  if (tabId === 'history') {
    renderHistory();
  } else if (tabId === 'custom') {
    renderCustomAcronyms();
  }
}

// Show notification
function showNotification(message, type = 'success') {
  notificationText.textContent = message;
  notification.className = 'notification';
  notification.classList.add(type);

  // Set appropriate icon based on type
  if (type === 'success') {
    notificationIcon.textContent = '✅';
  } else if (type === 'error') {
    notificationIcon.textContent = '❌';
  }

  notification.classList.add('show');

  setTimeout(() => {
    notification.classList.remove('show');
  }, 3000);
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);
