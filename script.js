/* ============================================================================
   VERIFIED PASSPORT ON-DEMAND DATA (CLEANED: EXCLUDES INTERNAL/TEST ACCOUNTS)
   ============================================================================ */

const PULSE_DATA = {
  '2026': {
    title: '2026 Passport On-Demand Activity',
    monthlyLabels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    monthlyJoins:  [9, 62, 203, 1147, 610, 125, 122, 33, 568, 452, 90, 13],
    monthlyLogins: [5, 22, 75,  635,  479, 188, 57,  211, 529, 530, 222, 24]
  },
  '2025': {
    title: '2025 Passport On-Demand Activity (Baseline)',
    monthlyLabels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    monthlyJoins:  [26, 13, 107, 373, 142, 357, 4, 19, 100, 150, 24, 3],
    monthlyLogins: [9,  12, 30,  245, 101, 81,  19, 8,  40,  114, 21, 4]
  }
};

/* ============================================================================
   DIRECT PROGRAM DELIVERY & FACILITATION EXPENSES ($155,919.47 VERIFIED CORE)
   ============================================================================ */
const COST_LEDGER = [
  // Instructional & Coaching Fees ($123,818.50)
  { item: 'Jenny DuFresne (10 Invoices)', category: 'Instructional & Coaching', entity: 'Combined', amount: 32924.00, note: 'Cohort facilitation and coaching' },
  { item: 'Kim Davis King (19 Invoices)', category: 'Instructional & Coaching', entity: 'Combined', amount: 27955.00, note: 'Lead facilitation and coaching' },
  { item: 'Mark Kleinschmidt (15 Invoices)', category: 'Instructional & Coaching', entity: 'Combined', amount: 22862.50, note: 'Facilitation and advisory' },
  { item: 'Joe Saari (4 Invoices)', category: 'Instructional & Coaching', entity: 'Combined', amount: 18625.00, note: 'Financial wellness and coaching' },
  { item: 'Brandon Shamim (13 Invoices)', category: 'Instructional & Coaching', entity: 'Combined', amount: 16452.00, note: 'CESIM simulation and facilitation' },
  { item: 'Emily Marasco (2 Invoices)', category: 'Instructional & Coaching', entity: 'Combined', amount: 4000.00, note: 'Program facilitation' },
  { item: 'Jessica Hardy (2 Invoices)', category: 'Instructional & Coaching', entity: 'Combined', amount: 1000.00, note: 'Subject matter expert sessions' },
  { item: 'Adam Riggs-Zeigen (Internal / Non-Invoiced)', category: 'Instructional & Coaching', entity: 'FFCP', amount: 0.00, note: '~28 hrs Passport Premium 1:1 + SME & Pitch MC' },

  // Live Pitch Event Production & Travel ($21,160.97)
  { item: 'Spring FastPath Pitch Event (Net Event Total)', category: 'Pitch Event Production', entity: 'FFCP', amount: 6073.21, note: 'Hotels ($4,048.65), Flights ($1,600), Dinner ($424.56); Cooley catering offset by $1,000 gift' },
  { item: 'Fall Pitch: Participant Dinner', category: 'Pitch Event Production', entity: 'FFCP', amount: 3455.18, note: '16 attendees (13 founders + 3 team)' },
  { item: 'Fall Pitch: Participant Hotel', category: 'Pitch Event Production', entity: 'FFCDC', amount: 3301.20, note: '9 founders ($366.80 avg)' },
  { item: 'Fall Pitch: Participant Flights', category: 'Pitch Event Production', entity: 'FFCDC', amount: 3276.80, note: '9 founders ($364.09 avg)' },
  { item: 'Fall Pitch: Award Prizes', category: 'Pitch Event Production', entity: 'FFCDC', amount: 2100.00, note: '5 award recipients' },
  { item: 'Fall Pitch: Staff Hotel & Travel', category: 'Pitch Event Production', entity: 'FFCP', amount: 1813.89, note: 'Staff hotel ($1,223.17), flight ($473.81), transport ($116.91)' },
  { item: 'Fall Pitch: Catering & Materials', category: 'Pitch Event Production', entity: 'Combined', amount: 1140.69, note: 'Catering ($1,063.49 FFCDC) + printing ($77.20 FFCP)' },

  // Curriculum Licensing & Assessments ($10,940.00)
  { item: 'MYBOSS Standard Delivery (31 Billable)', category: 'Curriculum & Assessments', entity: 'Combined', amount: 9300.00, note: '31 standard participants @ $300/ea (excl. COSD)' },
  { item: 'CESIM Business Simulations (16 Seats)', category: 'Curriculum & Assessments', entity: 'Combined', amount: 1280.00, note: '6 Spring + 10 Fall seats @ $80.00/seat' },
  { item: 'DISC Leadership Assessments (15 Reports)', category: 'Curriculum & Assessments', entity: 'Combined', amount: 360.00, note: '5 Spring + 10 Fall reports @ $24.00/report' },

  // County of San Diego (COSD) Contract Direct Costs
  { item: 'COSD: MYBOSS w/ Accounting (11 CORE)', category: 'COSD Contract', entity: 'COSD', amount: 0.00, note: '11 CORE bookkeeping clients (COSD funded; rate TBD)' },
  { item: 'COSD: CORE & BUILD Direct Delivery', category: 'COSD Contract', entity: 'COSD', amount: 0.00, note: '75 CORE + 4 BUILD activated (COSD contract budget)' }
];

/* ============================================================================
   BUILT-IN US CITY / STATE COORDINATES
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
  'bronx,ny': [40.8448, -73.8648],
  'buffalo,ny': [42.8864, -78.8784],
  'vestal,ny': [42.0851, -76.0541],
  'union,nj': [40.6976, -74.2632],
  'newark,nj': [40.7357, -74.1724],
  'philadelphia,pa': [39.9526, -75.1652],
  'pittsburgh,pa': [40.4406, -79.9959],
  'atlanta,ga': [33.7490, -84.3880],
  'belmont,ma': [42.3959, -71.1786],
  'boston,ma': [42.3601, -71.0589],
  'fayetteville,nc': [35.0527, -78.8784],
  'waxhaw,nc': [34.9243, -80.7434],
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
     A. SLIDE NAVIGATION & PROGRESSIVE DISCLOSURE DRAWERS (+)
     ========================================================================== */
  const slides = Array.from(document.querySelectorAll('.slide'));
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const indicator = document.getElementById('slideIndicator');
  let currentIndex = 0;

  function updateIndicator() {
    if (indicator) indicator.textContent = `Section ${currentIndex + 1} of ${slides.length}`;
  }

  function goToSlide(index) {
    if (index < 0) index = 0;
    if (index >= slides.length) index = slides.length - 1;
    currentIndex = index;
    slides[currentIndex].scrollIntoView({ behavior: 'smooth' });
    updateIndicator();
  }

  if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));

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

  // Progressive disclosure (+) buttons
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

      if (isHidden && targetId === 'drawer-costs') {
        renderCostSection();
      }
      window.dispatchEvent(new Event('resize'));
    });
  });

  /* ==========================================================================
     B. SECTION 5: DIRECT PROGRAM DELIVERY & FACILITATION EXPENSES
     ========================================================================== */
  const catSelect = document.getElementById('costCategoryFilter');
  const entSelect = document.getElementById('costEntityFilter');
  const tbody = document.getElementById('costTableBody');
  const countEl = document.getElementById('costRowCount');
  let costChart = null;

  function formatMoney(val) {
    return '$' + val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function renderCostSection() {
    if (!tbody) return;
    const catVal = catSelect ? catSelect.value : 'ALL';
    const entVal = entSelect ? entSelect.value : 'ALL';

    const filtered = COST_LEDGER.filter(row => {
      const catOk = catVal === 'ALL' || row.category === catVal;
      const entOk = entVal === 'ALL' || row.entity === entVal;
      return catOk && entOk;
    });

    if (countEl) countEl.textContent = `Showing ${filtered.length} line items`;

    tbody.innerHTML = filtered.map(r => {
      let displayAmt = formatMoney(r.amount);
      if (r.amount === 0 && r.note.includes('Non-Invoiced')) displayAmt = '$0.00 (Internal)';
      if (r.amount === 0 && r.category === 'COSD Contract') displayAmt = '[COSD Budget]';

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

    const ctx = document.getElementById('costBreakdownChart');
    if (!ctx || typeof Chart === 'undefined') return;

    const topItems = [...filtered].filter(r => r.amount > 0).sort((a, b) => b.amount - a.amount).slice(0, 8);
    if (costChart) costChart.destroy();

    costChart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: topItems.map(i => i.item.replace(/\s*\(.*?\)/g, '')),
        datasets: [{
          label: '2026 Direct Cost ($)',
          data: topItems.map(i => i.amount),
          backgroundColor: topItems.map(i => i.category === 'Instructional & Coaching' ? '#082B64' : (i.category === 'Pitch Event Production' ? '#F5A623' : '#00A896')),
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

  /* ==========================================================================
     C. SECTION 7: 2025 VS 2026 PASSPORT ON-DEMAND ACTIVITY (LOCKED SCALE 1,200)
     ========================================================================== */
  let pulseYear = '2026';
  let pulseChart = null;
  const pulseSectionTitle = document.getElementById('pulseSectionTitle');

  function renderPulseChart() {
    const ctx = document.getElementById('activityPulseChart');
    if (!ctx || typeof Chart === 'undefined') return;

    const dataset = PULSE_DATA[pulseYear];
    if (pulseSectionTitle) pulseSectionTitle.textContent = dataset.title;

    if (pulseChart) pulseChart.destroy();

    pulseChart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: dataset.monthlyLabels,
        datasets: [
          {
            label: 'New Accounts Joined',
            data: dataset.monthlyJoins,
            borderColor: '#082B64',
            backgroundColor: 'rgba(8, 43, 100, 0.09)',
            borderWidth: 3,
            fill: true,
            tension: 0.35,
            pointRadius: 5,
            pointHoverRadius: 8,
            pointBackgroundColor: '#082B64',
            pointBorderColor: '#FFFFFF',
            pointBorderWidth: 2
          },
          {
            label: 'Active Users (Most Recent Login)',
            data: dataset.monthlyLogins,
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
            max: 1200,
            grid: { color: '#E6ECF5' },
            ticks: {
              stepSize: 200,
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
      renderPulseChart();
    });
  });

  renderPulseChart();

  /* ==========================================================================
     D. SHARED PARTICIPANT CSV LOADER (SECTION 8 OUTCOMES & DIRECTORY + SECTION 9 MAP)
     ========================================================================== */
  let allParticipants = [];
  let mapDisplayMode = 'pins';
  let currentProgramFilter = 'ALL';
  let dirProgramFilter = 'ALL';
  let dirStatusFilter = 'ALL';
  let dirSearchQuery = '';
  let leafletMap = null;
  let markersLayer = null;

  function getField(row, keys) {
    for (const k of keys) {
      if (row[k] !== undefined && row[k] !== null && String(row[k]).trim() !== '') {
        return String(row[k]).trim();
      }
    }
    return '';
  }

  function standardizeProgramName(rawProg) {
    const p = (rawProg || '').trim();
    const low = p.toLowerCase();
    if (low === 'zebra' || low.includes('zebra')) return 'Zebra Leadership';
    if (low.startsWith('myboss')) return 'MYBOSS';
    if (low === 'fastpath') return 'FastPath';
    if (low === 'passport premium') return 'Passport Premium';
    if (low === 'passport community') return 'Passport Community';
    return p;
  }

  function normalizeParticipant(raw) {
    return {
      Company:         getField(raw, ['Company']),
      Name:            getField(raw, ['Name', 'Full_Name', 'Full Name']),
      Email:           getField(raw, ['Email']),
      Program:         standardizeProgramName(getField(raw, ['Program'])),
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

  function renderCohortSummaryTable() {
    const summaryBody = document.getElementById('cohortSummaryBody');
    if (!summaryBody) return;

    const programs = ['FastPath', 'Zebra Leadership', 'MYBOSS', 'Passport Premium', 'Passport Community'];
    const rowsHtml = programs.map(prog => {
      const subset = allParticipants.filter(r => r.Program.toLowerCase() === prog.toLowerCase());
      const total = subset.length;
      const completed = subset.filter(r => {
        const s = r.Current_Status.toLowerCase();
        return s.includes('comp') || s.includes('grad');
      }).length;
      const dropped = subset.filter(r => {
        const s = r.Current_Status.toLowerCase();
        return s.includes('drop') || s.includes('inactive');
      }).length;
      const pipeline = subset.filter(r => {
        const s = r.Current_Status.toLowerCase();
        const c = r.Cohort.toLowerCase();
        return s.includes('awaiting') || c.includes('2027') || c.includes('w27');
      }).length;
      const active = Math.max(0, total - completed - dropped - pipeline);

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

    summaryBody.innerHTML = rowsHtml + `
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

  function renderDirectory() {
    const grid = document.getElementById('directoryGrid');
    const note = document.getElementById('directoryCountNote');
    if (!grid) return;

    const filtered = allParticipants.filter(row => {
      const progMatch = dirProgramFilter === 'ALL' || row.Program.toLowerCase() === dirProgramFilter.toLowerCase();
      if (!progMatch) return false;

      const statusMatch = dirStatusFilter === 'ALL' || row.Current_Status.toLowerCase().includes(dirStatusFilter.toLowerCase());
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
      const statusClass = (statusLower.includes('comp') || statusLower.includes('grad')) ? 'status-completed' : (statusLower.includes('drop') ? 'status-dropped' : 'status-active');
      const cohortLine = [row.Cohort, row.Qtr_Started, row.Coach ? `Coach: ${row.Coach}` : ''].filter(Boolean).join(' • ');

      return `
        <article class="dir-card">
          <div class="dir-card-top">
            <div class="dir-logo-box">${logoHtml}</div>
            <div class="dir-badges-row">
              ${row.Current_Status ? `<span class="dir-status-badge ${statusClass}">${row.Current_Status}</span>` : ''}
              <span class="dir-prog-badge">${row.Program}</span>
            </div>
          </div>
          <div>
            <div class="dir-company">${row.Company}</div>
            <div class="dir-founder">${row.Name}${row.City || row.State ? ` &bull; ${[row.City, row.State].filter(Boolean).join(', ')}` : ''}</div>
            ${cohortLine ? `<div class="dir-subline">${cohortLine}</div>` : ''}
          </div>
          <div class="dir-meta-grid">
            <div class="dir-meta-item">
              <span>Activated (Start)</span>
              <strong>${row.Start_Date || '—'}</strong>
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
                <span>Status</span>
                <strong>${row.Current_Status || 'Active'}</strong>
              </div>
            `)}
            <div class="dir-meta-item">
              <span>Annual Revenue</span>
              <strong>${row.Revenue || '—'}</strong>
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
      note.textContent = `Showing ${filtered.length} of ${allParticipants.length} tracked records from data/participants.csv`;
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
          <span style="color: #4A5872; font-size: 11.5px;">${[row.City, row.State].filter(Boolean).join(', ')}</span><br/>
          <span style="display: inline-block; margin-top: 5px; background: #F5A623; color: #082B64; font-family: 'Poppins', sans-serif; font-weight: 700; font-size: 10.5px; padding: 2px 8px; border-radius: 999px;">${row.Program}</span>
          ${row.Current_Status ? `<span style="display: inline-block; margin-top: 5px; margin-left: 4px; background: #E6ECF5; color: #082B64; font-family: 'Poppins', sans-serif; font-weight: 700; font-size: 10.5px; padding: 2px 8px; border-radius: 999px;">${row.Current_Status}</span>` : ''}
        </div>
      `);
      markersLayer.addLayer(marker);
    });

    markersLayer.addTo(leafletMap);
    const badgeEl = document.getElementById('mapCountBadge');
    if (badgeEl) badgeEl.textContent = `${plottedCount} ${plottedCount === 1 ? 'Company' : 'Companies'} Mapped`;
  }

  function loadParticipantCsv() {
    const statusNote = document.getElementById('mapStatusNote');
    if (typeof Papa === 'undefined') return;

    Papa.parse('data/participants.csv', {
      download: true,
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        if (results.data && results.data.length > 0) {
          allParticipants = results.data.map(normalizeParticipant);
          if (statusNote) statusNote.textContent = `Synced with data/participants.csv (${allParticipants.length} records)`;
        }
        renderCohortSummaryTable();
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
     E. SECTION 10: 2026 DELIVERED VS 2027 EXPECTED CALENDAR TOGGLE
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
