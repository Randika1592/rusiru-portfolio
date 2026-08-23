/**
 * Project Showcase & Modal Controller - Rusiru Randika
 * Manages real automation, data analytics, and Power Platform project data.
 */

const PROJECTS_DATA = [
  {
    id: 'ce-dashboard-automation',
    title: 'CE Dashboard Automation',
    category: 'automation',
    categoryLabel: 'Automation & Analytics',
    summary: 'Automated the Customer Experience Dashboard reporting framework by consolidating multi-source feeds with VBA and PowerShell.',
    description: 'Automated the entire Customer Experience (CE) Dashboard reporting lifecycle by consolidating raw operational and feedback outputs from multiple distributed sources. Employs Excel VBA macros and Windows PowerShell to automate asset collection, standardized visual report assembly, and automated Outlook email distribution on schedule without manual intervention.',
    tags: ['Excel VBA', 'PowerShell', 'Tableau', 'SharePoint', 'Outlook', 'Task Scheduler'],
    gradient: 'linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%)',
    icon: '📈',
    metrics: { 'Time Saved': '85%', 'Manual Steps': '0', 'Accuracy': '100%' },
    features: [
      'Automated multi-source dashboard data aggregation and validation',
      'PowerShell script orchestration for image capture & report packaging',
      'Scheduled unattended execution via Windows Task Scheduler',
      'Centralized SharePoint report archive and automated Outlook email triggers'
    ],
    github: '#',
    live: '#'
  },
  {
    id: 'mtd-reporting-automation',
    title: 'MTD Reporting Automation',
    category: 'automation',
    categoryLabel: 'Data Automation & Reporting',
    summary: 'Consolidated Month-To-Date reporting framework centralizing legacy outputs into an automated refresh and SharePoint publishing pipeline.',
    description: 'Engineered an enterprise-grade automated reporting framework to consolidate multiple legacy operational spreadsheets into a centralized, single-click MTD reporting pipeline. Eliminates repetitive manual data manipulation, performs automated data validation checks, executes calculation macros, and publishes updated views directly to SharePoint.',
    tags: ['Excel VBA', 'PowerShell', 'Tableau', 'SharePoint', 'Power Query'],
    gradient: 'linear-gradient(135deg, #0284c7 0%, #2563eb 100%)',
    icon: '⚙️',
    metrics: { 'Reporting Speed': '5x Faster', 'Error Rate': '0.0%', 'Data Sources': '8+' },
    features: [
      'End-to-end data extraction and Power Query transformation',
      'Pre-flight data validation rules to detect missing records or outliers',
      'Automated SharePoint list and document library publishing',
      'Centralized KPI visualization in Tableau for leadership review'
    ],
    github: '#',
    live: '#'
  },
  {
    id: 'shift-mate',
    title: 'Shift Mate – Preferred Shift Management',
    category: 'powerplatform',
    categoryLabel: 'Power Platform & WFM',
    summary: 'Custom Microsoft Power Apps & Power Automate solution streamlining agent shift preferences, Team Leader approvals, and WFM scheduling.',
    description: 'Developed an enterprise business application using Microsoft Power Apps and Power Automate to centralize agent preferred shift requests, automate Team Leader approval workflows, enforce workforce allocation rules, and integrate directly with workforce scheduling rosters.',
    tags: ['Power Apps', 'Power Automate', 'SharePoint', 'Microsoft Teams', 'WFM Logic'],
    gradient: 'linear-gradient(135deg, #7c3aed 0%, #db2777 100%)',
    icon: '🗓️',
    metrics: { 'Turnaround': '<24h', 'Agent Adoption': '100%', 'Approval Flow': 'Automated' },
    features: [
      'Intuitive mobile & desktop user interface for contact center agents',
      'Automated multi-tier Team Leader approval flows with instant MS Teams notifications',
      'Workforce capacity rule enforcement to prevent over/under-staffing',
      'Live SharePoint backend data synchronization with full audit history'
    ],
    github: '#',
    live: '#'
  },
  {
    id: 'rtm-reporting-automation',
    title: 'RTM Reporting Automation',
    category: 'wfm',
    categoryLabel: 'Workforce Analytics & RTM',
    summary: 'Real-time management operational data pipeline extracting contact center metrics from Avaya CMS with automated KPI reporting.',
    description: 'Automated real-time management reporting pipelines by extracting live telephony and queue statistics directly from Avaya CMS, transforming core workforce metrics (AHT, Service Level, Occupancy, Shrinkage), and outputting standardized operational intelligence in Tableau and Excel.',
    tags: ['Excel VBA', 'Avaya CMS', 'Power Query', 'Tableau', 'Workforce Metrics'],
    gradient: 'linear-gradient(135deg, #059669 0%, #0284c7 100%)',
    icon: '⏱️',
    metrics: { 'Refresh': 'Real-Time', 'SLA Tracking': 'Instant', 'Manual Prep': '-90%' },
    features: [
      'Direct extraction from Avaya CMS operational databases',
      'Instant calculation of key metrics (Service Level, AHT, Shrinkage, Occupancy)',
      'Dynamic visual dashboards designed for Operations Managers & Floor Leads',
      'Automated threshold alerts when queues exceed target wait times'
    ],
    github: '#',
    live: '#'
  },
  {
    id: 'wfm-capacity-model',
    title: 'WFM Capacity & Forecasting Model',
    category: 'wfm',
    categoryLabel: 'Forecasting & Capacity Planning',
    summary: 'Advanced Erlang C and time-series capacity planning model in Excel & Python to optimize agent headcount and minimize shrinkage.',
    description: 'A mathematical workforce forecasting and headcount capacity model incorporating historical call volume trends, seasonality, Erlang C staffing formulas, and shrinkage buffers to ensure consistent SLA targets across peak and off-peak operating intervals.',
    tags: ['Python', 'Advanced Excel', 'Erlang C', 'Tableau', 'SQL', 'Forecasting'],
    gradient: 'linear-gradient(135deg, #ea580c 0%, #d97706 100%)',
    icon: '📊',
    metrics: { 'Accuracy': '94%+', 'Overtime Cost': '-22%', 'SLA Met': '98.5%' },
    features: [
      'Historical volume decomposition and seasonal trend analysis',
      'Erlang C staffing requirement calculator with customizable shrinkage parameters',
      'Interval-level intra-day staffing curve projections',
      'Executive scenario modeling for headcount budgeting and hiring plans'
    ],
    github: '#',
    live: '#'
  }
];

class ProjectManager {
  constructor() {
    this.grid = document.getElementById('projects-grid');
    this.filterButtons = document.querySelectorAll('.filter-btn');
    this.modal = document.getElementById('project-modal');
    this.currentCategory = 'all';

    this.init();
  }

  init() {
    this.renderProjects('all');
    this.bindFilterEvents();
    this.bindModalEvents();
  }

  bindFilterEvents() {
    this.filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        this.filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const category = btn.getAttribute('data-filter') || 'all';
        this.currentCategory = category;
        this.renderProjects(category);

        if (window.soundFX) {
          window.soundFX.play('click');
        }
      });
    });
  }

  renderProjects(category) {
    if (!this.grid) return;

    const filtered = category === 'all' 
      ? PROJECTS_DATA 
      : PROJECTS_DATA.filter(p => p.category === category);

    this.grid.innerHTML = filtered.map(p => `
      <article class="project-card" data-id="${p.id}">
        <div class="project-banner">
          <div class="project-banner-canvas" style="background: ${p.gradient};">
            <span style="font-size: 3.5rem; filter: drop-shadow(0 4px 10px rgba(0,0,0,0.4));">${p.icon}</span>
          </div>
          <span class="project-category-badge">${p.categoryLabel}</span>
        </div>
        <div class="project-body">
          <h3 class="project-title">${p.title}</h3>
          <p class="project-description">${p.summary}</p>
          <div class="project-tech-tags">
            ${p.tags.map(t => `<span class="tech-tag">${t}</span>`).join('')}
          </div>
          <div class="project-actions">
            <button class="btn btn-secondary btn-sm open-modal-btn" data-project-id="${p.id}">
              <span>View Case Study</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
            </button>
            <div class="project-links">
              <span class="badge-tag" style="font-family: var(--font-mono); font-size: 0.75rem; color: var(--accent-secondary); background: rgba(6,182,212,0.1); padding: 0.25rem 0.6rem; border-radius: 4px; border: 1px solid rgba(6,182,212,0.2);">Internal Solution</span>
            </div>
          </div>
        </div>
      </article>
    `).join('');

    // Rebind modal buttons
    this.grid.querySelectorAll('.open-modal-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-project-id');
        this.openModal(id);
      });
    });
  }

  bindModalEvents() {
    if (!this.modal) return;

    const closeBtn = this.modal.querySelector('.modal-close-btn');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => this.closeModal());
    }

    this.modal.addEventListener('click', (e) => {
      const rect = this.modal.getBoundingClientRect();
      const isInDialog = (
        rect.top <= e.clientY &&
        e.clientY <= rect.top + rect.height &&
        rect.left <= e.clientX &&
        e.clientX <= rect.left + rect.width
      );
      if (!isInDialog) {
        this.closeModal();
      }
    });

    this.modal.addEventListener('cancel', () => {
      this.closeModal();
    });
  }

  openModal(projectId) {
    const project = PROJECTS_DATA.find(p => p.id === projectId);
    if (!project || !this.modal) return;

    const modalTitle = this.modal.querySelector('.modal-title');
    const modalHero = this.modal.querySelector('.modal-hero-preview');
    const modalBody = this.modal.querySelector('.modal-body-content');

    if (modalTitle) modalTitle.textContent = project.title;
    if (modalHero) {
      modalHero.style.background = project.gradient;
      modalHero.innerHTML = `<span style="font-size: 4.5rem; filter: drop-shadow(0 6px 15px rgba(0,0,0,0.5));">${project.icon}</span>`;
    }

    const metricsHtml = Object.entries(project.metrics).map(([k, v]) => `
      <div style="background: rgba(255,255,255,0.05); padding: 0.75rem 1rem; border-radius: 8px; border: 1px solid rgba(255,255,255,0.08); text-align: center;">
        <div style="font-size: 1.25rem; font-weight: 800; color: var(--accent-secondary); font-family: var(--font-heading);">${v}</div>
        <div style="font-size: 0.72rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.05em;">${k}</div>
      </div>
    `).join('');

    if (modalBody) {
      modalBody.innerHTML = `
        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.75rem; margin-bottom: 1.5rem;">
          ${metricsHtml}
        </div>
        <p style="font-size: 1.02rem; color: var(--text-primary); line-height: 1.7; margin-bottom: 1.5rem;">
          ${project.description}
        </p>
        <h4 style="font-size: 1.05rem; font-weight: 700; margin-bottom: 0.75rem; color: var(--text-primary);">Key Architectural Capabilities</h4>
        <ul class="modal-features-list">
          ${project.features.map(f => `
            <li>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              <span>${f}</span>
            </li>
          `).join('')}
        </ul>
        <h4 style="font-size: 1.05rem; font-weight: 700; margin-bottom: 0.75rem; color: var(--text-primary);">Tech Stack & Tools</h4>
        <div class="project-tech-tags">
          ${project.tags.map(t => `<span class="tech-tag">${t}</span>`).join('')}
        </div>
      `;
    }

    this.modal.showModal();

    if (window.soundFX) {
      window.soundFX.play('beep');
    }
  }

  closeModal() {
    if (this.modal && this.modal.open) {
      this.modal.close();
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.projectManager = new ProjectManager();
});
