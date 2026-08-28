/**
 * Main Application Logic for Godwish G H's Portfolio
 */

// Typing animation phrases
const TYPING_PHRASES = [
  'Software Engineer',
  'Java & Backend Developer',
  'SQL & Database Specialist',
  'Full-Stack Problem Solver',
  'Aspiring Cloud Architect'
];

// Project Data Details for Modal & Filter
const PROJECTS_DATA = [
  {
    id: 'sqlforge',
    title: 'SQLForge - Conversational SQL Query Generator',
    category: 'sql',
    tag: 'Flagship Project',
    badgeClass: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
    shortDesc: 'A natural language interface that converts plain-English queries into optimized SQL statements with multi-dialect support and live sandbox testing.',
    technologies: ['Java', 'SQL', 'Node.js & Express', 'PostgreSQL', 'MySQL', 'SQLite', 'T-SQL', 'Regex & NLP'],
    highlights: [
      'Engineered offline NLP pattern parser translating natural English questions into valid SQL queries across 5 enterprise dialects.',
      'Implemented robust query-parsing and syntax validation logic in Java, guaranteeing injection-safe parameterization and schema awareness.',
      'Built in-browser visual query builder with aggregate functions, joins, where conditions, and explain breakdown.',
      'Integrated in-memory sandbox with instant schema inspector and tabular query execution.'
    ],
    github: 'https://github.com/godwish07/sql-query-generator',
    demoType: 'playground'
  },
  {
    id: 'jpmorgan-sim',
    title: 'JPMorgan Chase & Co. - Software Engineering Simulation',
    category: 'java',
    tag: 'Industry Job Simulation',
    badgeClass: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    shortDesc: 'Enterprise financial data processing pipeline simulating real-time financial market feeds, data aggregation, and trader charting interface.',
    technologies: ['Java', 'Python', 'Perspective Chart Library', 'Unit Testing', 'Git', 'Data Pipelines'],
    highlights: [
      'Interfaced with financial data feeds to compute real-time stock price ratios and market volatility alerts.',
      'Configured JPMorgan Perspective open-source charting framework to visualize live financial data for high-frequency traders.',
      'Authored unit test suites ensuring continuous calculation accuracy under market swing conditions.'
    ],
    github: 'https://github.com/godwish07',
    demoType: 'none'
  },
  {
    id: 'aws-cloud-db',
    title: 'AWS Cloud-Native Database Architecture & Schema Manager',
    category: 'fullstack',
    tag: 'Cloud & Database',
    badgeClass: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
    shortDesc: 'Cloud database design featuring relational (PostgreSQL/MySQL) and NoSQL modeling with connection pooling and query optimization.',
    technologies: ['AWS RDS', 'PostgreSQL', 'DynamoDB', 'SQL Optimization', 'Connection Pooling', 'Schema Indexing'],
    highlights: [
      'Designed 3NF normalized relational schemas with composite B-Tree indexes, reducing complex query latency by 40%.',
      'Architected resilient connection management using HikariCP connection pooling and transaction isolation levels.',
      'Created automated migration scripts and backup verification workflows on cloud database instances.'
    ],
    github: 'https://github.com/godwish07',
    demoType: 'none'
  },
  {
    id: 'algo-dsa-suite',
    title: 'Algorithmic Problem Solving & Data Structures Suite',
    category: 'java',
    tag: 'Core CS & DSA',
    badgeClass: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
    shortDesc: 'Comprehensive Java repository of solved data structure and algorithmic challenges across LeetCode, focusing on optimal time & space complexity.',
    technologies: ['Java Core', 'Data Structures', 'Dynamic Programming', 'Trees & Graphs', 'LeetCode', 'Time/Space Analysis'],
    highlights: [
      'Implemented clean, modular object-oriented Java solutions for array manipulation, graph traversals (BFS/DFS), and binary trees.',
      'Practiced space and time complexity optimizations targeting O(1) auxiliary memory and O(N log N) asymptotic runtimes.',
      'Maintained consistent coding standard with comprehensive edge-case assertions.'
    ],
    github: 'https://leetcode.com/u/GODWISH',
    demoType: 'none'
  }
];

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initTypingEffect();
  initProjects();
  initSkillsFilter();
  initContactForm();
  initModals();
  initScrollSpy();
  initCopyActions();
});

/**
 * Dark / Light Theme Management
 */
function initTheme() {
  const toggleBtn = document.getElementById('theme-toggle');
  const toggleMobileBtn = document.getElementById('theme-toggle-mobile');
  const html = document.documentElement;

  // Check saved theme or system preference
  const savedTheme = localStorage.getItem('godwish-theme') || 'dark';
  if (savedTheme === 'light') {
    html.classList.add('light');
    updateThemeIcons(true);
  } else {
    html.classList.remove('light');
    updateThemeIcons(false);
  }

  function toggle() {
    const isLight = html.classList.toggle('light');
    localStorage.setItem('godwish-theme', isLight ? 'light' : 'dark');
    updateThemeIcons(isLight);
    showToast(isLight ? 'Switched to Light Mode' : 'Switched to Dark Mode', 'info');
  }

  if (toggleBtn) toggleBtn.addEventListener('click', toggle);
  if (toggleMobileBtn) toggleMobileBtn.addEventListener('click', toggle);
}

function updateThemeIcons(isLight) {
  const icons = document.querySelectorAll('.theme-icon');
  icons.forEach((icon) => {
    if (isLight) {
      icon.className = 'theme-icon fa-solid fa-moon text-amber-500';
    } else {
      icon.className = 'theme-icon fa-solid fa-sun text-yellow-400';
    }
  });
}

/**
 * Dynamic Typing Animation
 */
function initTypingEffect() {
  const typingElement = document.getElementById('typing-text');
  if (!typingElement) return;

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typeSpeed = 75;
  const deleteSpeed = 40;
  const pauseEnd = 1600;

  function type() {
    const currentPhrase = TYPING_PHRASES[phraseIndex];

    if (isDeleting) {
      typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
      setTimeout(() => (isDeleting = true), pauseEnd);
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % TYPING_PHRASES.length;
    }

    const nextDelay = isDeleting ? deleteSpeed : typeSpeed;
    setTimeout(type, nextDelay);
  }

  type();
}

/**
 * Projects Rendering & Filtering
 */
function initProjects() {
  const projectsGrid = document.getElementById('projects-grid');
  const filterButtons = document.querySelectorAll('.project-filter-btn');
  if (!projectsGrid) return;

  renderProjects('all');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => {
        b.className = 'project-filter-btn px-4 py-1.5 rounded-full text-xs font-semibold transition-all bg-slate-800/80 text-slate-400 hover:text-white border border-slate-700/60';
      });
      btn.className = 'project-filter-btn px-4 py-1.5 rounded-full text-xs font-semibold transition-all bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20 border border-emerald-400';
      const category = btn.getAttribute('data-filter');
      renderProjects(category);
    });
  });
}

function renderProjects(category) {
  const projectsGrid = document.getElementById('projects-grid');
  if (!projectsGrid) return;

  const filtered = category === 'all'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter((p) => p.category === category);

  projectsGrid.innerHTML = filtered.map((project) => `
    <div class="glass-panel rounded-2xl p-6 border border-slate-800 hover-lift flex flex-col justify-between group relative overflow-hidden transition-all">
      <div class="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/15 transition-all"></div>
      
      <div>
        <div class="flex items-center justify-between gap-2 mb-3">
          <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${project.badgeClass}">${project.tag}</span>
          <div class="flex items-center gap-2">
            ${project.demoType === 'playground' ? `
              <a href="#playground" class="text-xs text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1 transition-colors">
                <i class="fa-solid fa-play text-[10px]"></i> Live Demo
              </a>
            ` : ''}
            <a href="${project.github}" target="_blank" class="text-slate-400 hover:text-white text-sm transition-colors" title="View Source Code">
              <i class="fa-brands fa-github"></i>
            </a>
          </div>
        </div>

        <h3 class="text-lg font-bold text-slate-100 group-hover:text-emerald-400 transition-colors font-heading mb-2">
          ${project.title}
        </h3>
        
        <p class="text-xs text-slate-400 leading-relaxed mb-4">
          ${project.shortDesc}
        </p>
      </div>

      <div>
        <div class="flex flex-wrap gap-1.5 mb-4">
          ${project.technologies.slice(0, 4).map((tech) => `
            <span class="px-2 py-0.5 rounded-md bg-slate-900/90 text-slate-300 border border-slate-800 text-[10px] font-code">
              ${tech}
            </span>
          `).join('')}
          ${project.technologies.length > 4 ? `
            <span class="px-2 py-0.5 rounded-md bg-slate-900/90 text-slate-400 border border-slate-800 text-[10px] font-code">
              +${project.technologies.length - 4} more
            </span>
          ` : ''}
        </div>

        <button onclick="openProjectModal('${project.id}')" class="w-full py-2 px-3 rounded-xl bg-slate-900/80 hover:bg-emerald-500 hover:text-slate-950 text-slate-300 text-xs font-semibold transition-all border border-slate-800 flex items-center justify-center gap-2 group/btn">
          <span>Explore Architecture & Details</span>
          <i class="fa-solid fa-arrow-right text-[11px] group-hover/btn:translate-x-1 transition-transform"></i>
        </button>
      </div>
    </div>
  `).join('');
}

function openProjectModal(id) {
  const project = PROJECTS_DATA.find((p) => p.id === id);
  if (!project) return;

  const modalBody = document.getElementById('project-modal-body');
  if (!modalBody) return;

  modalBody.innerHTML = `
    <div class="p-6 md:p-8 space-y-6">
      <div class="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold border ${project.badgeClass}">${project.tag}</span>
          <h2 class="text-xl md:text-2xl font-bold text-white font-heading mt-2">${project.title}</h2>
        </div>
      </div>

      <div>
        <h4 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Overview</h4>
        <p class="text-sm text-slate-300 leading-relaxed">${project.shortDesc}</p>
      </div>

      <div>
        <h4 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Key Engineering Highlights & Architecture</h4>
        <ul class="space-y-2 text-xs text-slate-300">
          ${project.highlights.map((h) => `
            <li class="flex items-start gap-2">
              <i class="fa-solid fa-check text-emerald-400 mt-0.5 text-xs flex-shrink-0"></i>
              <span class="leading-relaxed">${h}</span>
            </li>
          `).join('')}
        </ul>
      </div>

      <div>
        <h4 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Tech Stack & Tools</h4>
        <div class="flex flex-wrap gap-2">
          ${project.technologies.map((t) => `
            <span class="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 text-xs font-code">
              ${t}
            </span>
          `).join('')}
        </div>
      </div>

      <div class="flex flex-wrap gap-3 pt-4 border-t border-slate-800">
        ${project.demoType === 'playground' ? `
          <a href="#playground" onclick="closeModal('project-modal')" class="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-2 transition-all shadow-lg shadow-emerald-500/20">
            <i class="fa-solid fa-play"></i> Jump to Interactive Demo
          </a>
        ` : ''}
        <a href="${project.github}" target="_blank" class="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs flex items-center gap-2 transition-all border border-slate-700">
          <i class="fa-brands fa-github"></i> View on GitHub
        </a>
      </div>
    </div>
  `;

  openModal('project-modal');
}

/**
 * Skills Category Filter
 */
function initSkillsFilter() {
  const skillBtns = document.querySelectorAll('.skill-filter-btn');
  const skillCards = document.querySelectorAll('.skill-category-card');

  skillBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      skillBtns.forEach((b) => {
        b.className = 'skill-filter-btn px-4 py-1.5 rounded-full text-xs font-semibold transition-all bg-slate-800/80 text-slate-400 hover:text-white border border-slate-700/60';
      });
      btn.className = 'skill-filter-btn px-4 py-1.5 rounded-full text-xs font-semibold transition-all bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20 border border-cyan-400';
      const category = btn.getAttribute('data-skill-category');

      skillCards.forEach((card) => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

/**
 * Modals Manager
 */
function initModals() {
  // Resume Modal Triggers
  const openResumeBtns = document.querySelectorAll('.btn-open-resume');
  openResumeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (typeof renderResumeModal === 'function') {
        renderResumeModal();
      }
      openModal('resume-modal');
    });
  });

  // Close modals on clicking backdrop
  const modals = document.querySelectorAll('.modal-wrapper');
  modals.forEach((modal) => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal(modal.id);
      }
    });
  });

  // Mobile navigation drawer toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav-drawer');
  const mobileCloseBtn = document.getElementById('mobile-nav-close');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileNav.classList.remove('translate-x-full');
    });
  }
  if (mobileCloseBtn && mobileNav) {
    mobileCloseBtn.addEventListener('click', () => {
      mobileNav.classList.add('translate-x-full');
    });
  }
  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (mobileNav) mobileNav.classList.add('translate-x-full');
    });
  });
}

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.classList.add('hidden');
  document.body.style.overflow = '';
}

/**
 * Copy to clipboard helpers
 */
function initCopyActions() {
  const copyEmailBtns = document.querySelectorAll('.btn-copy-email');
  copyEmailBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      navigator.clipboard.writeText('godwishktr07@gmail.com').then(() => {
        showToast('Email address copied to clipboard: godwishktr07@gmail.com', 'success');
      });
    });
  });

  const copyPhoneBtns = document.querySelectorAll('.btn-copy-phone');
  copyPhoneBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      navigator.clipboard.writeText('+919342340498').then(() => {
        showToast('Phone number copied to clipboard: +91 9342340498', 'success');
      });
    });
  });
}

/**
 * Interactive Contact Form
 */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const subject = document.getElementById('contact-subject').value.trim() || 'Portfolio Contact / Opportunity';
    const message = document.getElementById('contact-message').value.trim();

    if (!name || !email || !message) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }

    const mailtoUrl = `mailto:godwishktr07@gmail.com?subject=${encodeURIComponent(subject + ' - ' + name)}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    )}`;

    window.open(mailtoUrl, '_blank');
    showToast('Drafting email in your default mail client!', 'success');
    form.reset();
  });
}

/**
 * Scroll Spy
 */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollY = window.pageYOffset;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('text-emerald-400', 'font-bold');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('text-emerald-400', 'font-bold');
      }
    });
  });
}

/**
 * Toast Notification Utility
 */
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  const icon = type === 'success' ? 'fa-circle-check text-emerald-400' : type === 'error' ? 'fa-circle-exclamation text-rose-400' : 'fa-circle-info text-cyan-400';
  
  toast.className = 'flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-900/95 border border-slate-700 text-slate-100 text-xs shadow-2xl backdrop-blur-md transform transition-all duration-300 translate-y-2 opacity-0';
  toast.innerHTML = `
    <i class="fa-solid ${icon} text-sm"></i>
    <span class="font-medium">${message}</span>
  `;

  container.appendChild(toast);

  // Trigger animation
  requestAnimationFrame(() => {
    toast.classList.remove('translate-y-2', 'opacity-0');
  });

  setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-2');
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}
