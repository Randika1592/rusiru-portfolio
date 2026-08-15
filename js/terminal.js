/**
 * Interactive Developer Terminal Emulator - Rusiru Randika
 * Emulates a real UNIX-like CLI shell tailored for Data Analytics, WFM, and Automation.
 */
class DeveloperTerminal {
  constructor() {
    this.terminal = document.getElementById('interactive-terminal');
    if (!this.terminal) return;

    this.historyEl = this.terminal.querySelector('.terminal-history');
    this.input = this.terminal.querySelector('.terminal-input');
    this.history = [];
    this.historyIndex = -1;

    this.commands = {
      help: () => [
        'Available commands:',
        '  <span class="info">about</span>       - Print professional background & bio',
        '  <span class="info">skills</span>      - List analytics, automation & programming toolsets',
        '  <span class="info">projects</span>    - Display enterprise automation case studies',
        '  <span class="info">certs</span>       - View education & industry certifications',
        '  <span class="info">contact</span>     - Show direct email & LinkedIn links',
        '  <span class="info">hire</span>        - Trigger direct email for opportunities',
        '  <span class="info">theme &lt;dark|light&gt;</span> - Switch current UI theme',
        '  <span class="info">date</span>        - Display local Sri Lanka system time',
        '  <span class="info">clear</span>       - Clear the terminal console',
        '  <span class="info">cat &lt;file&gt;</span>   - Read virtual files (e.g., cat bio.txt)'
      ],
      about: () => [
        '<span class="success">📊 Rusiru Randika — Data Analyst & WFM Automation Specialist</span>',
        'Specializing in workforce analytics, automated reporting frameworks, executive dashboards, and process optimization.',
        'Core focus: Transforming complex manual operational workflows into reliable, automated, data-driven solutions.'
      ],
      skills: () => [
        '📊 <span class="info">Data & Analytics:</span> Advanced Excel, Power Query, Power Pivot, Tableau, Power BI, SQL, Workforce Analytics, Forecasting',
        '⚙️ <span class="info">Automation:</span> Excel VBA & Macros, Power Automate, Power Apps, SharePoint, Windows PowerShell, Task Scheduler',
        '💻 <span class="info">Programming & AI:</span> Python, HTML5/CSS3, JavaScript, PHP, MySQL, PostgreSQL, GenAI Foundations',
        '🛠️ <span class="info">Enterprise Tools:</span> Avaya CMS, Verint, Contact Analyzer, Locobuzz, Git, Figma'
      ],
      projects: () => [
        '📁 <span class="success">Highlighted Automation Solutions:</span>',
        '  1. <span class="info">CE Dashboard Automation</span> - Multi-source automated Customer Experience reporting',
        '  2. <span class="info">MTD Reporting Automation</span> - Enterprise Month-To-Date data pipeline & SharePoint publisher',
        '  3. <span class="info">Shift Mate</span> - Power Apps & Automate agent shift request & allocation system',
        '  4. <span class="info">RTM Reporting Automation</span> - Avaya CMS operational data extraction & Tableau KPI dashboard',
        '  5. <span class="info">WFM Capacity Model</span> - Erlang C mathematical headcount forecasting & scenario modeling'
      ],
      certs: () => [
        '🎓 <span class="success">Education & Professional Certifications:</span>',
        '  • <span class="info">HND in AI & Data Science</span> — Polymath Campus',
        '  • <span class="info">Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate</span> — Oracle',
        '  • <span class="info">Lean Six Sigma Yellow Belt</span>',
        '  • <span class="info">Data Analytics Using Microsoft Power BI</span>',
        '  • <span class="info">Business Data Analytics: Strategies & Tools</span>',
        '  • <span class="info">Diploma in Microsoft Excel for Beginners & Experts</span>'
      ],
      contact: () => [
        '📬 <span class="success">Direct Contact Channels:</span>',
        '  • Email:    <a href="mailto:randikarusirun@gmail.com" style="color:#38bdf8">randikarusirun@gmail.com</a>',
        '  • LinkedIn: <a href="https://www.linkedin.com/in/rusiru-rathnayaka-273980360" target="_blank" style="color:#818cf8">linkedin.com/in/rusiru-rathnayaka-273980360</a>',
        '  • Location: <span class="info">Sri Lanka (GMT+5:30) • Open to Remote & Freelance</span>'
      ],
      hire: () => {
        setTimeout(() => {
          window.location.href = 'mailto:randikarusirun@gmail.com?subject=Inquiry%20from%20Portfolio&body=Hi%20Rusiru,%20I%20saw%20your%20portfolio%20and%20would%20love%20to%20discuss%20a%20project%20or%20role.';
        }, 600);
        return ['<span class="success">✨ Launching your email client to contact Rusiru Randika...</span>'];
      },
      date: () => [
        `Local Time (Sri Lanka / GMT+5:30): <span class="info">${new Date().toLocaleString('en-US', { timeZone: 'Asia/Colombo' })}</span>`
      ],
      clear: () => {
        this.historyEl.innerHTML = '';
        return [];
      }
    };

    this.init();
  }

  init() {
    this.terminal.addEventListener('click', () => {
      this.input.focus();
    });

    this.input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const cmd = this.input.value.trim();
        if (cmd) {
          this.executeCommand(cmd);
          this.history.push(cmd);
          this.historyIndex = this.history.length;
          this.input.value = '';
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (this.historyIndex > 0) {
          this.historyIndex--;
          this.input.value = this.history[this.historyIndex];
        }
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (this.historyIndex < this.history.length - 1) {
          this.historyIndex++;
          this.input.value = this.history[this.historyIndex];
        } else {
          this.historyIndex = this.history.length;
          this.input.value = '';
        }
      }
    });

    // Welcome banner
    this.appendOutputLine('<span class="info">Rusiru Randika — Analytics & Automation Shell v2.4.0</span>');
    this.appendOutputLine('Type <span class="success">help</span> to explore background, skills, and projects.');
  }

  executeCommand(rawCmd) {
    const parts = rawCmd.split(' ');
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1);

    this.appendOutputLine(`<span class="terminal-prompt">rusiru@analytics:~$</span> ${this.escapeHtml(rawCmd)}`);

    if (window.soundFX) {
      window.soundFX.play('click');
    }

    if (cmd === 'theme') {
      const targetTheme = args[0]?.toLowerCase();
      if (targetTheme === 'dark' || targetTheme === 'light') {
        if (window.themeManager) {
          window.themeManager.applyTheme(targetTheme);
          this.appendOutputLine(`<span class="success">Theme set to ${targetTheme}.</span>`);
        }
      } else {
        this.appendOutputLine('<span class="error">Usage: theme &lt;dark|light&gt;</span>');
      }
    } else if (cmd === 'cat') {
      const fileName = args[0]?.toLowerCase();
      if (fileName === 'bio.txt' || fileName === 'about.txt') {
        this.appendOutputLine('Workforce Planner and Data Analyst specializing in VBA, Power Platform, Tableau, and automated reporting systems.');
      } else {
        this.appendOutputLine(`<span class="error">cat: ${this.escapeHtml(fileName || '')}: No such file. Try 'about' command.</span>`);
      }
    } else if (this.commands[cmd]) {
      const result = this.commands[cmd]();
      if (Array.isArray(result)) {
        result.forEach(line => this.appendOutputLine(line));
      }
    } else {
      this.appendOutputLine(`<span class="error">command not found: ${this.escapeHtml(cmd)}. Type <span class="info">help</span> for assistance.</span>`);
    }

    const body = this.terminal.querySelector('.terminal-body');
    if (body) {
      body.scrollTop = body.scrollHeight;
    }
  }

  appendOutputLine(html) {
    const line = document.createElement('div');
    line.className = 'terminal-output-line';
    line.innerHTML = html;
    this.historyEl.appendChild(line);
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
  window.devTerminal = new DeveloperTerminal();
});
