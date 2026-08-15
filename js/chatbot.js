/**
 * Rusiru AI Assistant - Interactive Portfolio Chatbot
 * Powered by an intelligent NLP Intent Engine with typo tolerance, fuzzy token matching,
 * and comprehensive domain knowledge about Rusiru Randika.
 */

const RUSIRU_KNOWLEDGE_BASE = {
  profile: {
    name: "Rusiru Randika",
    title: "Data Analyst | Workforce Management & Automation Specialist",
    location: "Sri Lanka (GMT+5:30) • Available Globally for Remote & Freelance Projects",
    email: "randikarusirun@gmail.com",
    linkedin: "https://www.linkedin.com/in/rusiru-rathnayaka-273980360",
    github: "https://github.com/Randika1592",
    experience_years: "3+ Years",
    projects_count: "15+ Completed Projects",
    automation_count: "10+ Enterprise Automation Solutions"
  },
  services: [
    "📊 **Custom Dashboard Development**: Designing interactive executive dashboards in **Tableau**, **Power BI**, and **Advanced Excel** with real-time KPI tracking.",
    "⚙️ **Excel & VBA Macro Automation**: Building automated data consolidation, validation, and scheduled reporting tools that eliminate hours of manual work.",
    "📱 **Microsoft Power Platform Apps**: Developing custom **Power Apps** for operational workflows, shift management, and automated **Power Automate** approval pipelines.",
    "⏱️ **Workforce Management & Capacity Modeling**: Erlang C mathematical staffing models, intra-day forecasting, shrinkage analysis, and SLA optimization.",
    "🐍 **Data Extraction & Python Analytics**: Automated ETL pipelines, data parsing, and SQL database integration (MySQL / PostgreSQL)."
  ],
  experience: [
    "🏢 **Workforce Planner & Performance Analyst (WFM & MIS)** at *Dialog Business Services Pvt Ltd* (2023 — Present):\n• Leading workforce forecasting, scheduling, and SLA management.\n• Engineering automated MIS reports using Excel VBA, Power Apps, PowerShell, Tableau, and SharePoint.\n• Analyzing operational KPIs such as AHT, Service Level, Occupancy, Shrinkage, and Call Volume.",
    "📞 **Contact Center Operations Specialist** at *Dialog Business Services Pvt Ltd* (2021 — 2023):\n• Front-line operational workflow management and service quality adherence, which inspired the transition into analytics and process automation."
  ],
  certifications: [
    "🎓 **HND in AI & Data Science** — Polymath Campus",
    "☁️ **Certified AI Foundations Associate (2025)** — Oracle Cloud Infrastructure",
    "⚡ **Lean Six Sigma Yellow Belt** — Process Improvement & Quality Governance",
    "📊 **Data Analytics Using Microsoft Power BI** — Microsoft Ecosystem",
    "📈 **Business Data Analytics: Strategies & Tools**",
    "📗 **Diploma in Advanced Microsoft Excel (Beginners to Experts)**"
  ],
  skills: {
    data: "Advanced Excel, Power Query, Power Pivot, Tableau, Power BI, SQL (MySQL, PostgreSQL), Workforce Analytics, Capacity Planning, Forecasting",
    automation: "Excel VBA & Macros, Microsoft Power Automate, Microsoft Power Apps, Windows PowerShell, Task Scheduler, SharePoint",
    tech: "Python (Pandas, NumPy), HTML5/CSS3, JavaScript, PHP, Avaya CMS, Verint, Git/GitHub, Figma"
  },
  projects: [
    "1. **CE Dashboard Automation**: Consolidated Customer Experience reporting using Excel VBA and PowerShell to automate image capture and Outlook report delivery.",
    "2. **MTD Reporting Automation**: Centralized Month-To-Date reporting framework that automates data refresh, validation, and SharePoint publishing.",
    "3. **Shift Mate (Preferred Shift Management)**: Power Apps & Power Automate solution for contact center agent shift requests, approval workflows, and roster synchronization.",
    "4. **RTM Reporting Automation**: Direct operational data extraction from Avaya CMS with real-time workforce KPI dashboards in Tableau.",
    "5. **WFM Capacity & Forecasting Model**: Erlang C mathematical headcount forecasting and scenario budgeting in Excel & Python."
  ]
};

// Common typos & synonym normalizer dictionary
const TYPO_DICTIONARY = {
  'dashbaord': 'dashboard',
  'dashbord': 'dashboard',
  'deshboard': 'dashboard',
  'dash': 'dashboard',
  'qulification': 'qualification',
  'qulifications': 'qualification',
  'qualifacation': 'qualification',
  'expreance': 'experience',
  'experiance': 'experience',
  'expirience': 'experience',
  'expeirance': 'experience',
  'experince': 'experience',
  'autmation': 'automation',
  'automtion': 'automation',
  'autometion': 'automation',
  'certifcate': 'certification',
  'certifaction': 'certification',
  'certifications': 'certification',
  'certs': 'certification',
  'cert': 'certification',
  'excl': 'excel',
  'excle': 'excel',
  'tablo': 'tableau',
  'tableu': 'tableau',
  'powerbi': 'power bi',
  'powerb': 'power bi',
  'powerapp': 'power apps',
  'powerapps': 'power apps',
  'pyton': 'python',
  'pythn': 'python',
  'shcedule': 'scheduling',
  'schdule': 'scheduling',
  'forcast': 'forecasting',
  'forcasting': 'forecasting',
  'wrkforce': 'workforce',
  'wfm': 'workforce management',
  'projct': 'project',
  'progect': 'project',
  'projcts': 'project',
  'cntact': 'contact',
  'contct': 'contact',
  'emial': 'email',
  'linkdin': 'linkedin',
  'linledin': 'linkedin'
};

class PortfolioChatbot {
  constructor() {
    this.launcher = document.getElementById('chatbot-launcher');
    this.window = document.getElementById('chatbot-window');
    this.closeBtn = document.getElementById('chatbot-close');
    this.clearBtn = document.getElementById('chatbot-clear');
    this.messagesContainer = document.getElementById('chatbot-messages');
    this.input = document.getElementById('chatbot-input');
    this.sendBtn = document.getElementById('chatbot-send');
    this.chipsContainer = document.getElementById('chatbot-chips');
    this.unreadBadge = document.getElementById('chatbot-unread-badge');
    this.teaserBubble = document.getElementById('chatbot-teaser');

    this.isOpen = false;
    this.isTyping = false;
    this.init();
  }

  init() {
    if (!this.launcher || !this.window) return;

    this.launcher.addEventListener('click', () => this.toggleChat());
    this.closeBtn?.addEventListener('click', () => this.closeChat());
    this.clearBtn?.addEventListener('click', () => this.clearChat());

    this.sendBtn?.addEventListener('click', () => this.handleUserSubmit());
    this.input?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        this.handleUserSubmit();
      }
    });

    this.chipsContainer?.querySelectorAll('.chat-chip').forEach(chip => {
      chip.addEventListener('click', (e) => {
        const query = e.currentTarget.getAttribute('data-query');
        if (query) {
          this.sendUserMessage(query);
        }
      });
    });

    this.teaserBubble?.addEventListener('click', () => this.openChat());

    if (this.messagesContainer && this.messagesContainer.children.length === 0) {
      this.appendBotMessage(
        "👋 **Hi there!** I'm Rusiru's AI Assistant. You can ask me anything about his **dashboard development**, **Excel/VBA automation**, **workforce analytics**, **certifications**, or **hiring him**.",
        false
      );
    }
  }

  toggleChat() {
    if (this.isOpen) {
      this.closeChat();
    } else {
      this.openChat();
    }
  }

  openChat() {
    this.isOpen = true;
    this.window.classList.add('open');
    this.launcher.classList.add('active');
    if (this.teaserBubble) this.teaserBubble.style.display = 'none';
    if (this.unreadBadge) this.unreadBadge.style.display = 'none';
    if (this.input) this.input.focus();
    if (window.soundFX) window.soundFX.play('click');
  }

  closeChat() {
    this.isOpen = false;
    this.window.classList.remove('open');
    this.launcher.classList.remove('active');
    if (window.soundFX) window.soundFX.play('click');
  }

  clearChat() {
    if (!this.messagesContainer) return;
    this.messagesContainer.innerHTML = '';
    this.appendBotMessage(
      "Conversation cleared! How can I help you regarding Rusiru's skills and projects?",
      false
    );
  }

  handleUserSubmit() {
    const text = this.input.value.trim();
    if (!text || this.isTyping) return;
    this.input.value = '';
    this.sendUserMessage(text);
  }

  sendUserMessage(text) {
    this.appendUserMessage(text);
    if (window.soundFX) window.soundFX.play('click');

    this.showTypingIndicator();

    setTimeout(() => {
      const response = this.generateResponse(text);
      this.hideTypingIndicator();
      this.appendBotMessage(response, true);
    }, 500 + Math.random() * 350);
  }

  appendUserMessage(text) {
    const msgEl = document.createElement('div');
    msgEl.className = 'chat-msg chat-msg-user';
    msgEl.innerHTML = `<div class="msg-bubble">${this.escapeHtml(text)}</div>`;
    this.messagesContainer.appendChild(msgEl);
    this.scrollToBottom();
  }

  appendBotMessage(markdownText, playAudio = true) {
    const msgEl = document.createElement('div');
    msgEl.className = 'chat-msg chat-msg-bot';
    
    const formattedHtml = this.formatMarkdown(markdownText);
    
    msgEl.innerHTML = `
      <div class="bot-avatar">🤖</div>
      <div class="msg-bubble">${formattedHtml}</div>
    `;
    this.messagesContainer.appendChild(msgEl);
    this.scrollToBottom();

    if (playAudio && window.soundFX) {
      window.soundFX.play('hover');
    }
  }

  showTypingIndicator() {
    this.isTyping = true;
    const typingEl = document.createElement('div');
    typingEl.id = 'chat-typing-indicator';
    typingEl.className = 'chat-msg chat-msg-bot typing';
    typingEl.innerHTML = `
      <div class="bot-avatar">🤖</div>
      <div class="msg-bubble typing-dots">
        <span></span><span></span><span></span>
      </div>
    `;
    this.messagesContainer.appendChild(typingEl);
    this.scrollToBottom();
  }

  hideTypingIndicator() {
    this.isTyping = false;
    const typingEl = document.getElementById('chat-typing-indicator');
    if (typingEl) typingEl.remove();
  }

  scrollToBottom() {
    if (this.messagesContainer) {
      this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
    }
  }

  normalizeText(rawText) {
    let text = rawText.toLowerCase().trim();
    // Remove extra punctuation
    text = text.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, ' ');

    // Normalize known typos and synonyms
    const words = text.split(/\s+/).map(w => TYPO_DICTIONARY[w] || w);
    return words.join(' ');
  }

  generateResponse(rawQuery) {
    const query = this.normalizeText(rawQuery);
    const original = rawQuery.toLowerCase();

    // -------------------------------------------------------------
    // INTENT 1: Specific question on DASHBOARD BUILDING
    // (e.g. "i need to build a dashbaord. can he do it", "can you make dashboards", "tableau dashboards")
    // -------------------------------------------------------------
    if (
      query.includes('dashboard') || query.includes('tableau') || query.includes('power bi') ||
      query.includes('visualize') || query.includes('visualization') || query.includes('report design')
    ) {
      return `### 📊 Yes, Absolutely! Dashboard Development is a Core Specialty.\n\n` +
        `Rusiru has extensive hands-on experience building clean, interactive, executive-ready dashboards in:\n\n` +
        `• **Tableau**: Real-time operational KPI dashboards, queue metrics, and trend monitoring.\n` +
        `• **Microsoft Power BI**: Business intelligence reporting, data modeling, and automated refresh.\n` +
        `• **Advanced Excel**: Interactive dynamic dashboards using Power Query, Power Pivot, slicers, and custom VBA.\n\n` +
        `🚀 **Examples of his work:**\n` +
        `• *CE Dashboard Automation* (Consolidates multi-source customer experience metrics)\n` +
        `• *RTM Operational Reporting* (Live contact center queue monitoring)\n\n` +
        `👉 **Need a dashboard built for your business?** Send a message via the [Contact Form](#contact) or email **${RUSIRU_KNOWLEDGE_BASE.profile.email}** to get started!`;
    }

    // -------------------------------------------------------------
    // INTENT 2: Specific question on EXCEL & VBA AUTOMATION
    // (e.g. "can he automate excel", "vba macros", "automate reports", "spreadsheet help")
    // -------------------------------------------------------------
    if (
      query.includes('vba') || query.includes('macro') || query.includes('automate excel') ||
      query.includes('excel automation') || query.includes('power query') || query.includes('powershell')
    ) {
      return `### ⚙️ Yes! Excel & VBA Automation is Rusiru's Primary Superpower.\n\n` +
        `Rusiru has built **10+ enterprise automation systems** that eliminate manual spreadsheet work:\n\n` +
        `• **Automated Data Processing**: Consolidating raw data from multiple files with 1-click execution.\n` +
        `• **Scheduled Execution**: Unattended report generation using Windows PowerShell and Task Scheduler.\n` +
        `• **Automated Emailing**: Formatting visual reports and sending them via Outlook automatically.\n` +
        `• **SharePoint Sync**: Publishing live updated outputs directly to team repositories.\n\n` +
        `💡 *His automation solutions have reduced manual reporting time by up to 85%!*`;
    }

    // -------------------------------------------------------------
    // INTENT 3: Specific question on POWER APPS & POWER PLATFORM
    // (e.g. "can he build apps", "power apps", "power automate", "shift mate")
    // -------------------------------------------------------------
    if (
      query.includes('power apps') || query.includes('power automate') ||
      query.includes('power platform') || query.includes('shift mate') || query.includes('build app')
    ) {
      return `### 📱 Yes! Power Apps & Power Automate Solutions.\n\n` +
        `Rusiru develops custom business applications on the **Microsoft Power Platform**:\n\n` +
        `• **Custom UI Applications**: Built *Shift Mate*, allowing hundreds of agents to submit shift preferences.\n` +
        `• **Approval Workflows**: Automated multi-tier Team Leader approval flows with instant MS Teams notifications.\n` +
        `• **SharePoint Integration**: Secure cloud backend synchronization with audit history.\n\n` +
        `👉 You can view the *Shift Mate* case study in the [Projects Section](#projects).`;
    }

    // -------------------------------------------------------------
    // INTENT 4: Specific question on WORKFORCE MANAGEMENT (WFM) & FORECASTING
    // (e.g. "wfm", "workforce", "capacity planning", "erlang c", "scheduling", "shrinkage")
    // -------------------------------------------------------------
    if (
      query.includes('workforce') || query.includes('capacity') || query.includes('forecast') ||
      query.includes('erlang') || query.includes('shrinkage') || query.includes('scheduling') ||
      query.includes('avaya') || query.includes('aht') || query.includes('sla')
    ) {
      return `### ⏱️ Workforce Planning & Capacity Modeling Expertise.\n\n` +
        `As an active **Workforce Planner & Performance Analyst at Dialog Business Services**, Rusiru specializes in:\n\n` +
        `• **Mathematical Forecasting**: Applying Erlang C formulas and historical trend decomposition to calculate exact staffing requirements.\n` +
        `• **KPI Analysis**: Continuous monitoring of AHT, Service Level, Occupancy, Shrinkage, and Call Volumes.\n` +
        `• **Scheduling & Rostering**: Aligning agent capacity with fluctuating customer demand intervals.\n` +
        `• **Avaya CMS & Verint**: Extracting and processing live telephony queue metrics.`;
    }

    // -------------------------------------------------------------
    // INTENT 5: GENERAL CAPABILITY / "WHAT CAN HE DO / HIRE HIM / SERVICES"
    // (e.g. "what can you do", "what can he do for me", "services", "why should i hire", "can he help")
    // -------------------------------------------------------------
    if (
      query.includes('what can') || query.includes('can he') || query.includes('can you') ||
      query.includes('service') || query.includes('offer') || query.includes('help me') ||
      query.includes('hire') || query.includes('freelance') || query.includes('why should') ||
      query.includes('need to') || query.includes('want to') || query.includes('able to')
    ) {
      return `### 💼 What Rusiru Can Do For You:\n\n` +
        `Rusiru bridges business understanding with automation technology to solve real-world problems:\n\n` +
        RUSIRU_KNOWLEDGE_BASE.services.join('\n\n') +
        `\n\n👉 **Have a specific project or business requirement?**\n` +
        `Reach out directly via the [Contact Form](#contact) or email **${RUSIRU_KNOWLEDGE_BASE.profile.email}**!`;
    }

    // -------------------------------------------------------------
    // INTENT 6: EXPERIENCE & WORK HISTORY
    // (e.g. "tell me about your experience", "where do you work", "career", "background")
    // -------------------------------------------------------------
    if (
      query.includes('experience') || query.includes('work') || query.includes('background') ||
      query.includes('career') || query.includes('job') || query.includes('dialog') || query.includes('role')
    ) {
      return `### 📈 Professional Experience:\n\n` +
        `Rusiru has **${RUSIRU_KNOWLEDGE_BASE.profile.experience_years}** of demonstrated experience in Workforce Management and MIS Analytics:\n\n` +
        RUSIRU_KNOWLEDGE_BASE.experience.join('\n\n') +
        `\n\n📌 **Key Focus**: Turning manual, error-prone reporting routines into automated, high-precision dashboards.`;
    }

    // -------------------------------------------------------------
    // INTENT 7: QUALIFICATIONS & CERTIFICATIONS
    // (e.g. "what are your qualifications", "degree", "education", "certificates", "oracle", "hnd")
    // -------------------------------------------------------------
    if (
      query.includes('qualification') || query.includes('education') || query.includes('certification') ||
      query.includes('degree') || query.includes('study') || query.includes('polymath') ||
      query.includes('oracle') || query.includes('six sigma') || query.includes('diploma')
    ) {
      return `### 🎓 Education & Professional Certifications:\n\n` +
        `Here are Rusiru's academic and verified industry credentials:\n\n` +
        RUSIRU_KNOWLEDGE_BASE.certifications.join('\n') +
        `\n\nHe continually expands his skillset in modern AI systems, business analytics, and cloud engineering.`;
    }

    // -------------------------------------------------------------
    // INTENT 8: PROJECTS & CASE STUDIES
    // (e.g. "show me your projects", "portfolio works", "case studies", "ce dashboard", "mtd", "rtm")
    // -------------------------------------------------------------
    if (
      query.includes('project') || query.includes('case study') || query.includes('portfolio') ||
      query.includes('sample') || query.includes('ce dashboard') || query.includes('mtd') || query.includes('rtm')
    ) {
      return `### 🚀 Featured Enterprise Projects:\n\n` +
        `Rusiru has designed and delivered **10+ automation and analytics solutions**:\n\n` +
        RUSIRU_KNOWLEDGE_BASE.projects.join('\n\n') +
        `\n\n💡 *You can click on any project in the [Projects Section](#projects) to view full architecture metrics!*`;
    }

    // -------------------------------------------------------------
    // INTENT 9: SKILLS & TECHNOLOGIES
    // (e.g. "what skills do you have", "what tools", "python", "sql", "tech stack")
    // -------------------------------------------------------------
    if (
      query.includes('skill') || query.includes('tool') || query.includes('tech') ||
      query.includes('python') || query.includes('sql') || query.includes('stack')
    ) {
      return `### ⚡ Technical Skills & Competencies:\n\n` +
        `• **📊 Data & Analytics**: ${RUSIRU_KNOWLEDGE_BASE.skills.data}\n\n` +
        `• **⚙️ Automation & Power Platform**: ${RUSIRU_KNOWLEDGE_BASE.skills.automation}\n\n` +
        `• **💻 Programming & Enterprise Tools**: ${RUSIRU_KNOWLEDGE_BASE.skills.tech}\n\n` +
        `His primary domain is **Excel VBA automation**, **Power Platform development**, **Tableau dashboards**, and **WFM analytics**.`;
    }

    // -------------------------------------------------------------
    // INTENT 10: CONTACT / EMAIL / LINKEDIN / AVAILABILITY
    // (e.g. "how to contact", "email address", "linkedin", "where is he located")
    // -------------------------------------------------------------
    if (
      query.includes('contact') || query.includes('email') || query.includes('reach') ||
      query.includes('linkedin') || query.includes('github') || query.includes('location') ||
      query.includes('phone') || query.includes('where') || query.includes('available') || query.includes('rate')
    ) {
      return `### 📬 Contact & Availability:\n\n` +
        `• **Email**: [${RUSIRU_KNOWLEDGE_BASE.profile.email}](mailto:${RUSIRU_KNOWLEDGE_BASE.profile.email})\n` +
        `• **LinkedIn**: [Rusiru Randika on LinkedIn](${RUSIRU_KNOWLEDGE_BASE.profile.linkedin})\n` +
        `• **GitHub**: [github.com/Randika1592](${RUSIRU_KNOWLEDGE_BASE.profile.github})\n` +
        `• **Location**: ${RUSIRU_KNOWLEDGE_BASE.profile.location}\n\n` +
        `👉 Send a quick inquiry directly using the [Contact Form below](#contact)!`;
    }

    // -------------------------------------------------------------
    // INTENT 11: GREETINGS & SMALL TALK
    // -------------------------------------------------------------
    if (query.includes('hello') || query.includes('hi') || query.includes('hey') || query.includes('good morning') || query.includes('good afternoon')) {
      return `Hello! 😊 I'm Rusiru's AI Assistant. How can I help you today? You can ask about his **dashboard building**, **automation solutions**, **work experience**, or **how to collaborate**.`;
    }

    if (query.includes('who are you') || query.includes('who made you')) {
      return `I am Rusiru Randika's portfolio AI assistant, built to give visitors instant answers about his skills, experience, and projects!`;
    }

    if (query.includes('joke') || query.includes('funny')) {
      const jokes = [
        "Why do data analysts love nature? Because it has so many decision trees and random forests! 🌲📊",
        "Why was the Excel workbook feeling stressed? Because it had too many unresolved circular dependencies! 😅",
        "There are 10 types of people in the world: Those who understand binary, and those who don't!"
      ];
      return jokes[Math.floor(Math.random() * jokes.length)];
    }

    if (query.includes('thank') || query.includes('thanks') || query.includes('awesome') || query.includes('great')) {
      return `You're welcome! Feel free to ask more questions or reach out directly to Rusiru via the [Contact Form](#contact). Have a great day! 🚀`;
    }

    // -------------------------------------------------------------
    // DEFAULT SMART FALLBACK
    // -------------------------------------------------------------
    return `I can help you with anything regarding Rusiru's work:\n\n` +
      `• 📊 **Dashboards**: Tableau, Power BI, and Advanced Excel reporting\n` +
      `• ⚙️ **Automation**: Excel VBA macros, PowerShell, and Power Automate\n` +
      `• 📱 **Apps**: Microsoft Power Apps development (like *Shift Mate*)\n` +
      `• ⏱️ **Workforce Management**: Capacity forecasting, Erlang C, and MIS\n` +
      `• 🎓 **Qualifications**: HND in AI & Data Science, Oracle Cloud AI, Six Sigma\n` +
      `• 📬 **Contact**: Email [${RUSIRU_KNOWLEDGE_BASE.profile.email}](mailto:${RUSIRU_KNOWLEDGE_BASE.profile.email})\n\n` +
      `*Feel free to try asking: "Can you build a dashboard for me?" or "What automation projects have you built?"*`;
  }

  formatMarkdown(text) {
    let html = text
      .replace(/### (.*?)\n/g, '<h4 class="chat-heading">$1</h4>')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
      .replace(/\n\n/g, '<br><br>')
      .replace(/\n/g, '<br>');
    return html;
  }

  escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.portfolioChatbot = new PortfolioChatbot();
});

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { PortfolioChatbot, RUSIRU_KNOWLEDGE_BASE };
}
