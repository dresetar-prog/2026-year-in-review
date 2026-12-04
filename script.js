/* ============================================================================
   VERIFIED PASSPORT ON-DEMAND DATA (CLEANED: EXCLUDES INTERNAL/TEST ACCOUNTS)
   ============================================================================ */

const PULSE_DATA = {
  '2026': {
    title: '2026 Passport On-Demand Activity Pulse',
    monthlyLabels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    monthlyJoins:  [9, 62, 203, 1147, 610, 125, 122, 33, 568, 452, 90, 13],
    monthlyLogins: [5, 22, 75,  635,  479, 188, 57,  211, 529, 530, 222, 24],
    dailyLabels: [
      'Jan 15', 'Feb 12 (Zebra)', 'Mar 19', 'Apr 09', 'Apr 12', 'Apr 14 (Peak)',
      'May 14', 'May 30', 'Jun 15', 'Jul 16 (Zebra)', 'Sep 05', 'Sep 14 (Surge)', 'Oct 15', 'Nov 20'
    ],
    dailyJoins:  [2, 14, 43, 58, 100, 572, 86, 88, 18, 24, 67, 136, 41, 12],
    dailyLogins: [1, 8,  15, 29, 34,  40,  31, 38, 22, 19, 28, 35,  33, 25],
    milestones: [
      {
        id: 'y26-mar',
        label: 'Mar 19: Spring Wave (43)',
        monthIndex: 2,
        dailyIndex: 2,
        title: 'Spring Grant Outreach Wave (Mar 19, 2026)',
        detail: '203 founders joined in March as spring grant applications and diagnostics opened.'
      },
      {
        id: 'y26-apr14',
        label: 'Apr 14: Peak Surge (572)',
        monthIndex: 3,
        dailyIndex: 5,
        title: 'Single-Day Record: 572 New Founders (Apr 14, 2026)',
        detail: '1,147 founders joined in April alongside Spring FastPath launch and partner batch onboarding.'
      },
      {
        id: 'y26-may',
        label: 'May 14–30: Sustained Wave (610)',
        monthIndex: 4,
        dailyIndex: 7,
        title: 'May Momentum: 610 New Founders',
        detail: 'Back-to-back onboarding spikes on May 14 (86 joins) and May 30 (88 joins).'
      },
      {
        id: 'y26-sep14',
        label: 'Sep 14: Fall Surge (136)',
        monthIndex: 8,
        dailyIndex: 11,
        title: 'Fall Cohort and Alumni Surge (Sep 14, 2026)',
        detail: '568 new founders joined in September ahead of Fall FastPath (Sep 28).'
      },
      {
        id: 'y26-oct',
        label: 'Oct: Peak Active Logins (530)',
        monthIndex: 9,
        dailyIndex: 12,
        title: 'Autumn Curriculum Peak (Oct 2026)',
        detail: '452 new joins and 530 active users progressing through self-paced modules.'
      }
    ]
  },
  '2025': {
    title: '2025 Passport On-Demand Activity Pulse (Baseline)',
    monthlyLabels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    monthlyJoins:  [26, 13, 107, 373, 142, 357, 4, 19, 100, 150, 24, 3],
    monthlyLogins: [9,  12, 30,  245, 101, 81,  19, 8,  40,  114, 21, 4],
    dailyLabels: [
      'Jan 02', 'Mar 15', 'Apr 09', 'Apr 14', 'Apr 15 (Spring)',
      'May 02', 'May 20', 'Jun 11', 'Jun 12 (Peak)', 'Sep 15', 'Oct 07 (Fall)', 'Nov 21'
    ],
    dailyJoins:  [10, 19, 20, 63, 158, 26, 38, 82, 250, 22, 54, 21],
    dailyLogins: [4,  9,  14, 41, 96,  18, 24, 21, 48,  12, 39, 14],
    milestones: [
      {
        id: 'y25-apr15',
        label: 'Apr 15: Spring Spike (158)',
        monthIndex: 3,
        dailyIndex: 4,
        title: '2025 Spring Onboarding Wave (Apr 15, 2025)',
        detail: '373 founders joined in April 2025, anchored by 158 joins on April 15.'
      },
      {
        id: 'y25-jun12',
        label: 'Jun 12: 2025 Peak (250)',
        monthIndex: 5,
        dailyIndex: 8,
        title: '2025 Single-Day Peak: 250 Founders (Jun 12, 2025)',
        detail: '357 total joins in June 2025 during mid-year program expansion.'
      },
      {
        id: 'y25-oct07',
        label: 'Oct 07: Fall Wave (54)',
        monthIndex: 9,
        dailyIndex: 10,
        title: '2025 Fall Cohort Onboarding (Oct 7, 2025)',
        detail: '150 new founders joined in October 2025 (surpassed 3x in Oct 2026 with 452 joins).'
      }
    ]
  }
};

/* ============================================================================
   BUILT-IN US CITY / STATE COORDINATES (WORKS 100% OFFLINE ON GITHUB PAGES)
   ============================================================================ */
const US_CITY_COORDS = {
  'san diego,ca': [32.7157, -117.1611],
  'los angeles,ca': [34.0522, -118.2437],
  'san francisco,ca': [37.7749, -122.4194],
  'irvine,ca': [33.6846, -117.8265],
  'chicago,il': [41.8781, -87.6298],
  'naperville,il': [41.7508, -88.1535],
  'calumet park,il': [41.6625, -87.6584],
  'dallas,tx': [32.7767, -96.7970],
  'plano,tx': [33.0198, -96.6989],
  'houston,tx': [29.7604, -95.3698],
  'austin,tx': [30.2672, -97.7431],
  'fort worth,tx': [32.7555, -97.3308],
  'new york,ny': [40.7128, -74.0060],
  'buffalo,ny': [42.8864, -78.8784],
  'vestal,ny': [42.0851, -76.0541],
  'union,nj': [40.6976, -74.2632],
  'newark,nj': [40.7357, -74.1724],
  'philadelphia,pa': [39.9526, -75.1652],
  'atlanta,ga': [33.7490, -84.3880],
  'belmont,ma': [42.3959, -71.1786],
  'boston,ma': [42.3601, -71.0589],
  'fayetteville,nc': [35.0527, -78.8784],
  'charlotte,nc': [35.2271, -80.8431],
  'odenton,md': [39.0840, -76.7002],
  'baltimore,md': [39.2904, -76.6122],
  'st. louis,mo': [38.6270, -90.1994],
  'sheridan,wy': [44.7972, -106.9562],
  'miami,fl': [25.7617, -80.1918],
  'seattle,wa': [47.6062, -122.3321],
  'denver,co': [39.7392, -104.9903],
  'phoenix,az': [33.4484, -112.0740]
};

const US_STATE_CENTERS = {
  'AL': [32.8067, -86.7911], 'AK': [61.3707, -152.4044], 'AZ': [33.7298, -111.4312],
  'AR': [34.9697, -92.3731], 'CA': [36.1162, -119.6816], 'CO': [39.0598, -105.3111],
  'CT': [41.5978, -72.7554], 'DE': [39.3185, -75.5071], 'FL': [27.7663, -81.6868],
  'GA': [33.0406, -83.6431], 'HI': [21.0943, -157.4983], 'ID': [44.2405, -114.4788],
  'IL': [40.3495, -88.9861], 'IN': [39.8494, -86.2583], 'IA': [42.0115, -93.2105],
  'KS': [38.5266, -96.7265], 'KY': [37.6681, -84.6701], 'LA': [31.1695, -91.8678],
  'ME': [44.6939, -69.3819], 'MD': [39.0639, -76.8021], 'MA': [42.2302, -71.5301],
  'MI': [43.3266, -84.5361], 'MN': [45.6945, -93.9002], 'MS': [32.7416, -89.6787],
  'MO': [38.4561, -92.2884], 'MT': [46.9219, -110.4544], 'NE': [41.1254, -98.2681],
  'NV': [38.3135, -117.0554], 'NH': [43.4525, -71.5639], 'NJ': [40.2989, -74.5210],
  'NM': [34.8405, -106.2485], 'NY': [42.1657, -74.9481], 'NC': [35.6301, -79.8064],
  'ND': [47.5289, -99.7840], 'OH': [40.3888, -82.7649], 'OK': [35.5653, -96.9289],
  'OR': [44.5720, -122.0709], 'PA': [40.5908, -77.2098], 'RI': [41.6809, -71.5118],
  'SC': [33.8569, -80.9450], 'SD': [44.2998, -99.4388], 'TN': [35.7478, -86.6923],
  'TX': [31.0545, -97.5635], 'UT': [40.1500, -111.8624], 'VT': [44.0459, -72.7107],
  'VA': [37.7693, -78.1700], 'WA': [47.4009, -121.4905], 'WV': [38.4912, -80.9545],
  'WI': [44.2685, -89.6165], 'WY': [42.7559, -107.3025], 'DC': [38.9072, -77.0369]
};

document.addEventListener('DOMContentLoaded', () => {
  /* ==========================================================================
     A. ZOOM PRESENTATION ARROW KEY AND SLIDE NAVIGATION
     ========================================================================== */
  const slides = Array.from(document.querySelectorAll('.slide'));
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const indicator = document.getElementById('slideIndicator');
  let currentIndex = 0;

  function updateIndicator() {
    indicator.textContent = `Section ${currentIndex + 1} of ${slides.length}`;
  }

  function goToSlide(index) {
    if (index < 0) index = 0;
    if (index >= slides.length) index = slides.length - 1;
    currentIndex = index;
    slides[currentIndex].scrollIntoView({ behavior: 'smooth' });
    updateIndicator();
  }

  prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
  nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));

  window.addEventListener('keydown', (e) => {
    const tag = document.activeElement ? document.activeElement.tagName : '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;

    if (e.key === 'ArrowDown' || e.key === 'PageDown') {
      e.preventDefault();
      e.stopPropagation();
      if (document.activeElement) document.activeElement.blur();
      goToSlide(currentIndex + 1);
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
      e.preventDefault();
      e.stopPropagation();
      if (document.activeElement) document.activeElement.blur();
      goToSlide(currentIndex - 1);
    }
  }, true);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        currentIndex = slides.indexOf(entry.target);
        updateIndicator();
      }
    });
  }, { threshold: 0.4 });

  slides.forEach((slide) => observer.observe(slide));
  updateIndicator();

  /* ==========================================================================
     B. SECTION 8: 2025 VS 2026 ACTIVITY PULSE CHART (CHART.JS)
     ========================================================================== */
  let pulseYear = '2026';
  let pulseView = 'monthly';
  let activeMilestoneId = null;
  let pulseChart = null;

  const calloutEl = document.getElementById('milestoneCallout');
  const pillsContainer = document.getElementById('milestonePills');
  const pulseSectionTitle = document.getElementById('pulseSectionTitle');

  function highlightMilestone(m) {
    activeMilestoneId = m.id;
    calloutEl.textContent = `${m.title}: ${m.detail}`;
    document.querySelectorAll('.m-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mid === m.id);
    });
    if (pulseChart) pulseChart.update();
  }

  function rebuildMilestonePills() {
    const dataset = PULSE_DATA[pulseYear];
    pillsContainer.innerHTML = '';
    calloutEl.textContent = 'Click any gold milestone dot or pill below to inspect onboarding spikes';
    dataset.milestones.forEach((m) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'm-pill';
      btn.dataset.mid = m.id;
      btn.textContent = m.label;
      btn.addEventListener('click', () => highlightMilestone(m));
      pillsContainer.appendChild(btn);
    });
  }

  function renderPulseChart() {
    const ctx = document.getElementById('activityPulseChart');
    if (!ctx || typeof Chart === 'undefined') return;

    const dataset = PULSE_DATA[pulseYear];
    if (pulseSectionTitle) pulseSectionTitle.textContent = dataset.title;

    const isMonthly = pulseView === 'monthly';
    const labels = isMonthly ? dataset.monthlyLabels : dataset.dailyLabels;
    const joins  = isMonthly ? dataset.monthlyJoins  : dataset.dailyJoins;
    const logins = isMonthly ? dataset.monthlyLogins : dataset.dailyLogins;

    const pointRadii = labels.map((_, idx) => {
      const hit = dataset.milestones.find(m => (isMonthly ? m.monthIndex : m.dailyIndex) === idx);
      if (!hit) return 3.5;
      return hit.id === activeMilestoneId ? 10 : 7.5;
    });

    const pointColors = labels.map((_, idx) => {
      const hit = dataset.milestones.find(m => (isMonthly ? m.monthIndex : m.dailyIndex) === idx);
      return hit ? '#F5A623' : '#082B64';
    });

    if (pulseChart) pulseChart.destroy();

    pulseChart = new Chart(ctx, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: 'New Founders Joined',
            data: joins,
            borderColor: '#082B64',
            backgroundColor: 'rgba(8, 43, 100, 0.09)',
            borderWidth: 3,
            fill: true,
            tension: 0.35,
            pointRadius: pointRadii,
            pointHoverRadius: 10,
            pointBackgroundColor: pointColors,
            pointBorderColor: '#FFFFFF',
            pointBorderWidth: 2
          },
          {
            label: 'Active Users (Most Recent Login)',
            data: logins,
            borderColor: '#00A896',
            backgroundColor: 'rgba(0, 168, 150, 0.12)',
            borderWidth: 2.5,
            fill: false,
            tension: 0.35,
            pointRadius: 4,
            pointBackgroundColor: '#00A896'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        onClick: (_, elements) => {
          if (!elements || !elements.length) return;
          const idx = elements[0].index;
          const hit = dataset.milestones.find(m => (isMonthly ? m.monthIndex : m.dailyIndex) === idx);
          if (hit) highlightMilestone(hit);
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#082B64',
            titleFont: { family: 'Poppins', weight: '700' },
            bodyFont: { family: 'Montserrat' },
            padding: 12,
            cornerRadius: 8
          }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { font: { family: 'Poppins', weight: '600', size: 11 }, color: '#4A5872' }
          },
          y: {
            beginAtZero: true,
            max: isMonthly ? 1200 : 600,
            grid: { color: '#E6ECF5' },
            ticks: {
              stepSize: isMonthly ? 200 : 100,
              font: { family: 'Montserrat', weight: '600', size: 11 },
              color: '#4A5872'
            }
          }
        }
      }
    });
  }

  document.querySelectorAll('[data-pulse-year]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-pulse-year]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      pulseYear = btn.dataset.pulseYear;
      activeMilestoneId = null;
      rebuildMilestonePills();
      renderPulseChart();
    });
  });

  document.querySelectorAll('[data-pulse-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-pulse-view]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      pulseView = btn.dataset.pulseView;
      renderPulseChart();
    });
  });

  rebuildMilestonePills();
  renderPulseChart();

  /* ==========================================================================
     C. SHARED PARTICIPANT CSV LOADER (POWERS SECTION 9 DIRECTORY & SECTION 10 MAP)
     ========================================================================== */
  let allParticipants = [];
  let mapDisplayMode = 'pins';
  let currentProgramFilter = 'ALL';
  let dirProgramFilter = 'ALL';
  let dirStatusFilter = 'ALL';
  let dirSearchQuery = '';
  let leafletMap = null;
  let markersLayer = null;

  // Helper to support both spaced Excel headers and underscored CSV headers seamlessly
  function getField(row, keys) {
    for (const k of keys) {
      if (row[k] !== undefined && row[k] !== null && String(row[k]).trim() !== '') {
        return String(row[k]).trim();
      }
    }
    return '';
  }

  function normalizeParticipant(raw) {
    return {
      Company:         getField(raw, ['Company']),
      Name:            getField(raw, ['Name', 'Full_Name', 'Full Name']),
      Email:           getField(raw, ['Email']),
      Program:         getField(raw, ['Program']),
      Coach:           getField(raw, ['Coach']),
      Cohort:          getField(raw, ['Cohort']),
      Current_Status:  getField(raw, ['Current_Status', 'Current Status', 'Status']),
      Qtr_Started:     getField(raw, ['Qtr_Started', 'Qtr Started']),
      Start_Date:      getField(raw, ['Start_Date', 'Activated (Start) Date', 'Activated Date', 'Start Date']),
      Completed_Date:  getField(raw, ['Completed_Date', 'Completed Date', 'Completion Date']),
      Dropped_Date:    getField(raw, ['Dropped_Date', 'Dropped Date']),
      Grant_Received:  getField(raw, ['Grant_Received', 'Grant Received']),
      Events_Attended: getField(raw, ['Events_Attended', 'Events Attended']),
      City:            getField(raw, ['City']),
      State:           getField(raw, ['State']),
      Revenue:         getField(raw, ['Revenue']),
      Logo_File:       getField(raw, ['Logo_File', 'Logo File']),
      Notes:           getField(raw, ['Notes']),
      Latitude:        getField(raw, ['Latitude']),
      Longitude:       getField(raw, ['Longitude'])
    };
  }

  const fallbackCsvData = [
    {
      Company: '[INSERT COMPANY 1]',
      Name: '[INSERT NAME]',
      Program: 'FastPath',
      Coach: '[INSERT COACH]',
      Cohort: 'Fall 2026',
      Current_Status: 'Completed',
      Qtr_Started: 'Q3 2026',
      Start_Date: '2026-09-28',
      Completed_Date: '2026-11-20',
      Dropped_Date: '',
      Grant_Received: '[INSERT GRANT OR NONE]',
      Events_Attended: 'FastPath Pitch',
      City: 'San Diego',
      State: 'CA',
      Revenue: '[INSERT REVENUE]',
      Logo_File: 'company-1.png'
    },
    {
      Company: '[INSERT COMPANY 2]',
      Name: '[INSERT NAME]',
      Program: 'Zebra Leadership',
      Coach: '[INSERT COACH]',
      Cohort: 'Fall 2026',
      Current_Status: 'Completed',
      Qtr_Started: 'Q3 2026',
      Start_Date: '2026-07-16',
      Completed_Date: '2026-10-08',
      Dropped_Date: '',
      Grant_Received: '[INSERT GRANT OR NONE]',
      Events_Attended: 'CAE',
      City: 'Chicago',
      State: 'IL',
      Revenue: '[INSERT REVENUE]',
      Logo_File: 'company-2.png'
    },
    {
      Company: '[INSERT COMPANY 3]',
      Name: '[INSERT NAME]',
      Program: 'MYBOSS',
      Coach: '[INSERT COACH]',
      Cohort: 'Spring 2026',
      Current_Status: 'Active',
      Qtr_Started: 'Q2 2026',
      Start_Date: '2026-05-04',
      Completed_Date: '',
      Dropped_Date: '',
      Grant_Received: '[INSERT GRANT OR NONE]',
      Events_Attended: 'RISE',
      City: 'Dallas',
      State: 'TX',
      Revenue: '[INSERT REVENUE]',
      Logo_File: 'company-3.png'
    },
    {
      Company: '[INSERT COMPANY 4]',
      Name: '[INSERT NAME]',
      Program: 'Passport Premium',
      Coach: '[INSERT COACH]',
      Cohort: 'Q3 Track',
      Current_Status: 'Completed',
      Qtr_Started: 'Q3 2026',
      Start_Date: '2026-07-01',
      Completed_Date: '2026-09-30',
      Dropped_Date: '',
      Grant_Received: '[INSERT GRANT OR NONE]',
      Events_Attended: '[INSERT EVENTS]',
      City: 'New York',
      State: 'NY',
      Revenue: '[INSERT REVENUE]',
      Logo_File: 'company-4.png'
    },
    {
      Company: '[INSERT COMPANY 5]',
      Name: '[INSERT NAME]',
      Program: 'CORE',
      Coach: '[INSERT COACH]',
      Cohort: 'Cohort 1',
      Current_Status: 'Dropped',
      Qtr_Started: 'Q1 2026',
      Start_Date: '2026-02-10',
      Completed_Date: '',
      Dropped_Date: '2026-03-18',
      Grant_Received: '[INSERT GRANT OR NONE]',
      Events_Attended: '[INSERT EVENTS]',
      City: 'San Diego',
      State: 'CA',
      Revenue: '[INSERT REVENUE]',
      Logo_File: 'company-5.png'
    }
  ];

  function renderDirectory() {
    const grid = document.getElementById('directoryGrid');
    const note = document.getElementById('directoryCountNote');
    if (!grid) return;

    const filtered = allParticipants.filter(row => {
      const progMatch = dirProgramFilter === 'ALL' || row.Program.toLowerCase() === dirProgramFilter.toLowerCase();
      if (!progMatch) return false;

      const statusMatch = dirStatusFilter === 'ALL' || row.Current_Status.toLowerCase() === dirStatusFilter.toLowerCase();
      if (!statusMatch) return false;

      if (!dirSearchQuery) return true;
      const hay = `${row.Company} ${row.Name} ${row.Program} ${row.Coach} ${row.Cohort} ${row.Current_Status} ${row.Qtr_Started} ${row.Events_Attended} ${row.Grant_Received} ${row.City} ${row.State}`.toLowerCase();
      return hay.includes(dirSearchQuery);
    });

    grid.innerHTML = filtered.map(row => {
      const logoSrc = row.Logo_File ? (row.Logo_File.startsWith('http') ? row.Logo_File : `assets/logos/${row.Logo_File}`) : '';
      const logoHtml = logoSrc
        ? `<img src="${logoSrc}" alt="${row.Company || 'Company'} Logo" onerror="this.style.display='none'; this.parentElement.textContent='LOGO SLOT';" />`
        : `LOGO SLOT`;

      const statusLower = row.Current_Status.toLowerCase();
      const statusClass = statusLower.includes('comp') ? 'status-completed' : (statusLower.includes('drop') ? 'status-dropped' : 'status-active');

      const cohortLine = [row.Cohort, row.Qtr_Started, row.Coach ? `Coach: ${row.Coach}` : ''].filter(Boolean).join(' • ');

      return `
        <article class="dir-card">
          <div class="dir-card-top">
            <div class="dir-logo-box">${logoHtml}</div>
            <div class="dir-badges-row">
              ${row.Current_Status ? `<span class="dir-status-badge ${statusClass}">${row.Current_Status}</span>` : ''}
              <span class="dir-prog-badge">${row.Program || '[INSERT PROGRAM]'}</span>
            </div>
          </div>
          <div>
            <div class="dir-company">${row.Company || '[INSERT COMPANY]'}</div>
            <div class="dir-founder">${row.Name || '[INSERT NAME]'} &bull; ${row.City || '[City]'}, ${row.State || '[ST]'}</div>
            ${cohortLine ? `<div class="dir-subline">${cohortLine}</div>` : ''}
          </div>
          <div class="dir-meta-grid">
            <div class="dir-meta-item">
              <span>Activated (Start)</span>
              <strong>${row.Start_Date || '[INSERT DATE]'}</strong>
            </div>
            ${row.Completed_Date ? `
              <div class="dir-meta-item completed-item">
                <span>Completed Date</span>
                <strong>${row.Completed_Date}</strong>
              </div>
            ` : (row.Dropped_Date ? `
              <div class="dir-meta-item dropped-item">
                <span>Dropped Date</span>
                <strong>${row.Dropped_Date}</strong>
              </div>
            ` : `
              <div class="dir-meta-item">
                <span>Completion Date</span>
                <strong>In Progress</strong>
              </div>
            `)}
            <div class="dir-meta-item">
              <span>Annual Revenue</span>
              <strong>${row.Revenue || '[INSERT REVENUE]'}</strong>
            </div>
            <div class="dir-meta-item">
              <span>Grant Received</span>
              <strong>${row.Grant_Received || 'None'}</strong>
            </div>
          </div>
          ${row.Events_Attended ? `
            <div class="dir-tags">
              <span class="dir-tag">Events: ${row.Events_Attended}</span>
            </div>
          ` : ''}
        </article>
      `;
    }).join('');

    if (note) {
      note.textContent = `Showing ${filtered.length} of ${allParticipants.length} companies from data/participants.csv`;
    }
  }

  function resolveCoordinates(row) {
    if (row.Latitude && row.Longitude && !isNaN(parseFloat(row.Latitude)) && !isNaN(parseFloat(row.Longitude))) {
      return [parseFloat(row.Latitude), parseFloat(row.Longitude)];
    }
    const city = (row.City || '').trim().toLowerCase();
    const state = (row.State || '').trim().toUpperCase();
    const key = `${city},${state.toLowerCase()}`;
    if (US_CITY_COORDS[key]) {
      const jitterLat = ((row.Company || '').length % 7 - 3) * 0.012;
      const jitterLng = ((row.Program || '').length % 7 - 3) * 0.012;
      return [US_CITY_COORDS[key][0] + jitterLat, US_CITY_COORDS[key][1] + jitterLng];
    }
    if (US_STATE_CENTERS[state]) {
      return US_STATE_CENTERS[state];
    }
    return null;
  }

  function initMap() {
    const mapEl = document.getElementById('participantMap');
    if (!mapEl || typeof L === 'undefined') return;

    leafletMap = L.map('participantMap', {
      center: [38.5, -96.5],
      zoom: 4,
      scrollWheelZoom: false,
      keyboard: false
    });

    L.tileLayer('https://basemaps.cartocdn.com/rastertiles/light_all/{z}/{x}/{y}{r}.png?key=cb1_5l1r_1_27484fab9b753960e1ec02ce', {
      attribution: '&copy; OpenStreetMap &copy; CARTO',
      maxZoom: 18
    }).addTo(leafletMap);

    loadParticipantCsv();
  }

  function renderMapMarkers() {
    if (!leafletMap) return;
    if (markersLayer) leafletMap.removeLayer(markersLayer);

    const filtered = allParticipants.filter(row => {
      if (currentProgramFilter === 'ALL') return true;
      return row.Program.toLowerCase() === currentProgramFilter.toLowerCase();
    });

    const pinIcon = L.divIcon({
      className: 'ffcdc-pin',
      iconSize: [14, 14],
      iconAnchor: [7, 7]
    });

    if (mapDisplayMode === 'cluster' && typeof L.markerClusterGroup === 'function') {
      markersLayer = L.markerClusterGroup({
        maxClusterRadius: 45,
        iconCreateFunction: (cluster) => {
          return L.divIcon({
            html: `<span>${cluster.getChildCount()}</span>`,
            className: 'ffcdc-cluster',
            iconSize: [36, 36]
          });
        }
      });
    } else {
      markersLayer = L.layerGroup();
    }

    let plottedCount = 0;
    filtered.forEach(row => {
      const coords = resolveCoordinates(row);
      if (!coords) return;
      plottedCount++;

      const marker = L.marker(coords, { icon: pinIcon });
      marker.bindPopup(`
        <div style="font-family: 'Montserrat', sans-serif; min-width: 190px;">
          <strong style="font-family: 'Poppins', sans-serif; color: #082B64; font-size: 13px; display: block;">${row.Company || 'Founder Company'}</strong>
          <span style="color: #10182F; font-size: 12px; font-weight: 600;">${row.Name || ''}</span><br/>
          <span style="color: #4A5872; font-size: 11.5px;">${row.City || ''}, ${row.State || ''}</span><br/>
          <span style="display: inline-block; margin-top: 5px; background: #F5A623; color: #082B64; font-family: 'Poppins', sans-serif; font-weight: 700; font-size: 10.5px; padding: 2px 8px; border-radius: 999px;">${row.Program || 'Program'}</span>
          ${row.Current_Status ? `<span style="display: inline-block; margin-top: 5px; margin-left: 4px; background: #E6ECF5; color: #082B64; font-family: 'Poppins', sans-serif; font-weight: 700; font-size: 10.5px; padding: 2px 8px; border-radius: 999px;">${row.Current_Status}</span>` : ''}
        </div>
      `);
      markersLayer.addLayer(marker);
    });

    markersLayer.addTo(leafletMap);
    document.getElementById('mapCountBadge').textContent = `${plottedCount} ${plottedCount === 1 ? 'Company' : 'Companies'} Mapped`;
  }

  function loadParticipantCsv() {
    const statusNote = document.getElementById('mapStatusNote');
    if (typeof Papa === 'undefined') {
      allParticipants = fallbackCsvData.map(normalizeParticipant);
      statusNote.textContent = 'Showing sample locations';
      renderDirectory();
      renderMapMarkers();
      return;
    }

    Papa.parse('data/participants.csv', {
      download: true,
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        if (results.data && results.data.length > 0) {
          allParticipants = results.data.map(normalizeParticipant);
          statusNote.textContent = 'Synced with data/participants.csv';
        } else {
          allParticipants = fallbackCsvData.map(normalizeParticipant);
          statusNote.textContent = 'Showing sample locations';
        }
        renderDirectory();
        renderMapMarkers();
      },
      error: () => {
        allParticipants = fallbackCsvData.map(normalizeParticipant);
        statusNote.textContent = 'Showing built-in sample preview (upload to GitHub Pages to read CSV)';
        renderDirectory();
        renderMapMarkers();
      }
    });
  }

  const dirSearchEl = document.getElementById('directorySearch');
  if (dirSearchEl) {
    dirSearchEl.addEventListener('input', (e) => {
      dirSearchQuery = e.target.value.toLowerCase().trim();
      renderDirectory();
    });
  }

  const dirProgramEl = document.getElementById('directoryProgramFilter');
  if (dirProgramEl) {
    dirProgramEl.addEventListener('change', (e) => {
      dirProgramFilter = e.target.value;
      renderDirectory();
    });
  }

  const dirStatusEl = document.getElementById('directoryStatusFilter');
  if (dirStatusEl) {
    dirStatusEl.addEventListener('change', (e) => {
      dirStatusFilter = e.target.value;
      renderDirectory();
    });
  }

  const programSelect = document.getElementById('programFilter');
  if (programSelect) {
    programSelect.addEventListener('change', (e) => {
      currentProgramFilter = e.target.value;
      renderMapMarkers();
    });
  }

  document.querySelectorAll('[data-map-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-map-mode]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      mapDisplayMode = btn.dataset.mapMode;
      renderMapMarkers();
    });
  });

  initMap();

  /* ==========================================================================
     D. SECTION 11: 2026 DELIVERED VS 2027 EXPECTED CALENDAR TOGGLE
     ========================================================================== */
  const toggleBtns = document.querySelectorAll('.toggle-btn[data-year]');
  const cal2026 = document.getElementById('cal-2026');
  const cal2027 = document.getElementById('cal-2027');
  const calendarTitle = document.getElementById('calendarTitle');

  toggleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      toggleBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const year = btn.getAttribute('data-year');
      if (year === '2026') {
        cal2026.classList.remove('hidden');
        cal2027.classList.add('hidden');
        calendarTitle.textContent = '2026 Program Calendar';
      } else {
        cal2026.classList.add('hidden');
        cal2027.classList.remove('hidden');
        calendarTitle.textContent = '2027 Expected Program Calendar';
      }
    });
  });
});

/* ============================================================================
   E. SECTION 5: INTERACTIVE DELIVERY AND VENDOR INVESTMENT EXPLORER
   ============================================================================ */
const COST_LEDGER = [
  // Facilitators & Coaches (2026 Approved Invoices = $123,818.50)
  { item: 'Jenny DuFresne (10 Invoices)', category: 'Facilitators', entity: 'Combined', amount: 32924.00, note: 'Cohort facilitation and coaching' },
  { item: 'Kim Davis King (19 Invoices)', category: 'Facilitators', entity: 'Combined', amount: 27955.00, note: 'Lead facilitation and coaching' },
  { item: 'Mark Kleinschmidt (15 Invoices)', category: 'Facilitators', entity: 'Combined', amount: 22862.50, note: 'Facilitation and advisory' },
  { item: 'Joe Saari (4 Invoices)', category: 'Facilitators', entity: 'Combined', amount: 18625.00, note: 'Financial wellness and coaching' },
  { item: 'Brandon Shamim (13 Invoices)', category: 'Facilitators', entity: 'Combined', amount: 16452.00, note: 'CESIM simulation and facilitation' },
  { item: 'Emily Marasco (2 Invoices)', category: 'Facilitators', entity: 'Combined', amount: 4000.00, note: 'Program facilitation' },
  { item: 'Jessica Hardy (2 Invoices)', category: 'Facilitators', entity: 'Combined', amount: 1000.00, note: 'Subject matter expert sessions' },

  // Fall FastPath Pitch Event ($15,087.76 verified total)
  { item: 'Fall Pitch: Participant Dinner', category: 'Pitch Events', entity: 'FFCP', amount: 3455.18, note: '16 attendees (13 founders + 3 team)' },
  { item: 'Fall Pitch: Participant Hotel', category: 'Pitch Events', entity: 'FFCDC', amount: 3301.20, note: '9 founders ($366.80 avg)' },
  { item: 'Fall Pitch: Participant Flights', category: 'Pitch Events', entity: 'FFCDC', amount: 3276.80, note: '9 founders ($364.09 avg)' },
  { item: 'Fall Pitch: Award Prizes', category: 'Pitch Events', entity: 'FFCDC', amount: 2100.00, note: '5 award recipients' },
  { item: 'Fall Pitch: Staff Hotel', category: 'Pitch Events', entity: 'FFCP', amount: 1223.17, note: '1 staff room' },
  { item: 'Fall Pitch: Catering', category: 'Pitch Events', entity: 'FFCDC', amount: 1063.49, note: '20 attendees ($53.17 avg)' },
  { item: 'Fall Pitch: Staff Flight', category: 'Pitch Events', entity: 'FFCP', amount: 473.81, note: '1 staff flight' },
  { item: 'Fall Pitch: Staff Transport', category: 'Pitch Events', entity: 'FFCP', amount: 116.91, note: 'Ground transportation' },
  { item: 'Fall Pitch: Materials and Printing', category: 'Pitch Events', entity: 'FFCP', amount: 77.20, note: '9 packets ($8.58 avg)' },

  // Spring FastPath Pitch Event ($6,073.21 net; $976.48 catering offset by Cooley $1,000 donation)
  { item: 'Spring Pitch: Hotels (Hilton La Jolla)', category: 'Pitch Events', entity: 'FFCP', amount: 4048.65, note: '5 rooms (4 founders + coordinator)' },
  { item: 'Spring Pitch: Founder Flight Subsidies', category: 'Pitch Events', entity: 'FFCP', amount: 1600.00, note: '4 founders @ $400 cap via Balboa' },
  { item: 'Spring Pitch: Executive Dinner (Seasons 52)', category: 'Pitch Events', entity: 'FFCP', amount: 424.56, note: '6 attendees @ $70.76/person' },
  { item: 'Spring Pitch: Catering (Cooley Sponsored)', category: 'Pitch Events', entity: 'FFCDC', amount: 0.00, note: '$976.48 gross offset by $1,000 Cooley gift' },

  // Core Program Delivery & Tools ($10,940.00)
  { item: 'MYBOSS Standard Delivery (31 Billable)', category: 'Program Tools', entity: 'Combined', amount: 9300.00, note: '31 standard participants @ $300/ea (excl. COSD)' },
  { item: 'CESIM Simulations (16 Seats)', category: 'Program Tools', entity: 'Combined', amount: 1280.00, note: '6 Spring + 10 Fall seats @ $80.00/seat' },
  { item: 'DISC Assessments (15 Reports)', category: 'Program Tools', entity: 'Combined', amount: 360.00, note: '5 Spring + 10 Fall reports @ $24.00/report' },
  { item: 'Adam Riggs-Zeigen (Internal / Non-Invoiced)', category: 'Facilitators', entity: 'FFCP', amount: 0.00, note: '~28 hrs Passport Premium 1:1 + SME & Pitch MC' },

  // County of San Diego (COSD) Contract Delivery (Separated from Core Budget)
  { item: 'COSD: MYBOSS w/ Accounting (11 CORE)', category: 'COSD Contract', entity: 'COSD', amount: 0.00, note: '11 CORE bookkeeping clients (COSD funded; rate TBD)' },
  { item: 'COSD: CORE & BUILD Program Delivery', category: 'COSD Contract', entity: 'COSD', amount: 0.00, note: '75 CORE + 4 BUILD activated (COSD contract budget)' }
];

document.addEventListener('DOMContentLoaded', () => {
  const catSelect = document.getElementById('costCategoryFilter');
  const entSelect = document.getElementById('costEntityFilter');
  const tbody = document.getElementById('costTableBody');
  const countEl = document.getElementById('costRowCount');
  const bannerTotal = document.getElementById('costBannerTotal');
  const bannerLabel = document.getElementById('costBannerLabel');
  let costChart = null;

  if (!tbody) return;

  function formatMoney(val) {
    return '$' + val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function renderCostSection() {
    const catVal = catSelect ? catSelect.value : 'ALL';
    const entVal = entSelect ? entSelect.value : 'ALL';

    const filtered = COST_LEDGER.filter(row => {
      const catOk = catVal === 'ALL' || row.category === catVal;
      const entOk = entVal === 'ALL' || row.entity === entVal;
      return catOk && entOk;
    });

    const totalSum = filtered.reduce((acc, r) => acc + r.amount, 0);
    if (bannerTotal) bannerTotal.textContent = formatMoney(totalSum);
    if (bannerLabel) {
      bannerLabel.textContent = (catVal === 'ALL' && entVal === 'ALL')
        ? 'Verified 2026 Delivery and Event Investment'
        : `Filtered Investment (${catVal === 'ALL' ? 'All Categories' : catVal} • ${entVal === 'ALL' ? 'All Entities' : entVal})`;
    }
    if (countEl) countEl.textContent = `Showing ${filtered.length} line items`;

    tbody.innerHTML = filtered.map(r => {
      const displayAmt = (r.amount === 0 && r.note.includes('Non-Invoiced')) ? '.00 (Internal)' : ((r.amount === 0 && r.category === 'COSD Contract') ? '[COSD Budget]' : formatMoney(r.amount));
      return `
        <tr>
          <td>
            <strong>${r.item}</strong>
            <span class="cost-note-sub">${r.note}</span>
          </td>
          <td>${r.category}</td>
          <td>${r.entity}</td>
          <td style="text-align: right;"><strong>${displayAmt}</strong></td>
        </tr>
      `;
    }).join('');

    // Render top items horizontal bar chart
    const ctx = document.getElementById('costBreakdownChart');
    if (!ctx || typeof Chart === 'undefined') return;

    const topItems = [...filtered].filter(r => r.amount > 0).sort((a, b) => b.amount - a.amount).slice(0, 8);
    if (costChart) costChart.destroy();

    costChart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: topItems.map(i => i.item.replace(/\s*\(.*?\)/g, '')),
        datasets: [{
          label: '2026 Cost ($)',
          data: topItems.map(i => i.amount),
          backgroundColor: topItems.map(i => i.category === 'Facilitators' ? '#082B64' : (i.category === 'Pitch Events' ? '#F5A623' : '#00A896')),
          borderRadius: 6
        }]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#082B64',
            callbacks: {
              label: (ctx) => ' $' + ctx.parsed.x.toLocaleString('en-US', { minimumFractionDigits: 2 })
            }
          }
        },
        scales: {
          x: {
            beginAtZero: true,
            grid: { color: '#E6ECF5' },
            ticks: {
              callback: (v) => '$' + (v / 1000).toFixed(0) + 'k',
              font: { family: 'Montserrat', weight: '600', size: 11 }
            }
          },
          y: {
            grid: { display: false },
            ticks: { font: { family: 'Poppins', weight: '600', size: 11 }, color: '#082B64' }
          }
        }
      }
    });
  }

  if (catSelect) catSelect.addEventListener('change', renderCostSection);
  if (entSelect) entSelect.addEventListener('change', renderCostSection);
  renderCostSection();
});




/* ============================================================================
   F. PROGRESSIVE DISCLOSURE DRAWERS (+) & SECTION 9 SUMMARY TABLE
   ============================================================================ */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.drawer-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const panel = document.getElementById(targetId);
      if (!panel) return;

      const isHidden = panel.classList.contains('hidden');
      panel.classList.toggle('hidden');
      btn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');

      const icon = btn.querySelector('.drawer-icon');
      if (icon) icon.textContent = isHidden ? '−' : '+';

      // Re-trigger Chart.js or Leaflet resize if revealed inside a hidden drawer
      window.dispatchEvent(new Event('resize'));
    });
  });

  // Populate Section 9 Executive Cohort Outcomes Summary Table from data/participants.csv
  if (typeof Papa !== 'undefined') {
    Papa.parse('data/participants.csv', {
      download: true,
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const tbody = document.getElementById('cohortSummaryBody');
        if (!tbody || !results.data) return;

        const programs = ['FastPath', 'Zebra Leadership', 'MYBOSS', 'Passport Premium', 'Passport Community'];
        const rowsHtml = programs.map(prog => {
          const subset = results.data.filter(r => (r.Program || '').trim().toLowerCase() === prog.toLowerCase());
          const total = subset.length;
          const completed = subset.filter(r => (r.Current_Status || '').toLowerCase().includes('comp')).length;
          const dropped = subset.filter(r => (r.Current_Status || '').toLowerCase().includes('drop')).length;
          const pipeline = subset.filter(r => (r.Current_Status || '').toLowerCase().includes('awaiting') || (r.Cohort || '').includes('2027')).length;
          const active = total - completed - dropped - pipeline;

          return `
            <tr>
              <td><strong>${prog}</strong></td>
              <td style="text-align: center;">${total}</td>
              <td style="text-align: center; color: #007A6D; font-weight: 700;">${completed}</td>
              <td style="text-align: center;">${active}</td>
              <td style="text-align: center;">${pipeline}</td>
              <td style="text-align: center; color: #991B1B;">${dropped}</td>
            </tr>
          `;
        }).join('');

        tbody.innerHTML = rowsHtml + `
          <tr style="background: #EEF2F8;">
            <td><strong>CORE &amp; BUILD (COSD Contract)</strong></td>
            <td style="text-align: center;">90 Activated</td>
            <td style="text-align: center;">In Progress / Concluding</td>
            <td style="text-align: center;">—</td>
            <td style="text-align: center;">Concludes 2026</td>
            <td style="text-align: center;">—</td>
          </tr>
        `;
      }
    });
  }
});
