/**
 * Structured Resume Data & ATS Renderer for Godwish G H
 */
const RESUME_DATA = {
  name: 'Godwish G H',
  title: 'B.E. Computer Science Engineering | Software Engineer & Developer',
  contact: {
    phone: '+91 9342340498',
    email: 'godwishktr07@gmail.com',
    location: 'Kanyakumari, Tamil Nadu, India',
    linkedin: 'https://linkedin.com/in/godwish-g-h-659874391',
    github: 'https://github.com/godwish07',
    leetcode: 'https://leetcode.com/u/GODWISH'
  },
  careerObjective: 'Aspiring software professional with a solid foundation in Java and SQL, gained through academic coursework, internship experience, and industry job simulations. Passionate about developing clean, efficient solutions and eager to contribute to real-world software projects while continuously improving technical and problem-solving skills.',
  education: [
    {
      degree: 'B.E. Computer Science Engineering',
      period: '2023 - 2027',
      institution: 'V.S.B. College of Engineering & Technical Campus, Coimbatore',
      score: 'CGPA: 7.52'
    },
    {
      degree: 'Higher Secondary Certificate (HSC)',
      period: '2019 - 2021',
      institution: 'Mar Gregorios Matriculation Higher Secondary School',
      score: 'Percentage: 78.8%'
    },
    {
      degree: 'Secondary School Leaving Certificate (SSLC)',
      period: '2018 - 2019',
      institution: 'Good Shepherd Matriculation Higher Secondary School',
      score: 'Percentage: 68.8%'
    }
  ],
  technicalSkills: {
    programming: ['Java (Core, OOP, Collections, Concurrency)', 'SQL', 'JavaScript / Modern Web', 'HTML5 / CSS3'],
    database: ['SQL (PostgreSQL, MySQL, SQLite, T-SQL)', 'Database Design & Schema Normalization', 'Query Optimization & Indexing', 'AWS Cloud Relational & NoSQL Databases'],
    toolsAndPractices: ['Git & GitHub', 'VS Code', 'IntelliJ IDEA', 'SDLC Best Practices', 'RESTful APIs', 'Object-Oriented Design (OOD)']
  },
  experience: [
    {
      role: 'Software Development Intern',
      company: 'Viruzverse Solutions',
      period: 'Internship',
      highlights: [
        'Gained practical exposure to the end-to-end software development lifecycle and industry-standard coding best practices.',
        'Assisted in relational database-related tasks using SQL for structured data storage, indexing, and high-performance retrieval.'
      ]
    }
  ],
  certifications: [
    {
      title: 'Software Engineering Job Simulation',
      issuer: 'Forage - JPMorgan Chase & Co.',
      description: 'Engineered financial data feed feeds, implemented perspective chart visualization, and maintained enterprise unit test suites.'
    },
    {
      title: 'Introduction to Building with AWS Databases',
      issuer: 'Amazon Web Services (AWS)',
      description: 'Architected scalable cloud database solutions using AWS RDS, Aurora, and DynamoDB principles.'
    }
  ],
  projects: [
    {
      name: 'Conversational SQL Query Generator (SQLForge)',
      tech: 'Java, SQL (Multi-Dialect), Natural Language Processing Logic',
      description: 'Developed a natural language interface that converts plain-English queries into optimized SQL statements, making databases accessible to non-technical users.',
      bullets: [
        'Implemented query-parsing and validation logic in Java, ensuring accurate translation of user intent into correct, secure SQL syntax.',
        'Applied database design and query optimization principles to improve accuracy and execution efficiency across schemas.',
        'Built multi-dialect support across PostgreSQL, MySQL, SQLite, and T-SQL.'
      ]
    }
  ],
  softSkills: ['Teamwork & Collaboration', 'Effective Technical Communication', 'Leadership & Initiative', 'Analytical Problem Solving']
};

function renderResumeModal() {
  const container = document.getElementById('resume-modal-body');
  if (!container) return;

  container.innerHTML = `
    <div class="p-6 md:p-8 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-xl font-sans space-y-6">
      <!-- Header -->
      <div class="border-b pb-5 border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 class="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white font-heading">${RESUME_DATA.name}</h1>
          <p class="text-sm font-semibold text-emerald-600 dark:text-emerald-400 mt-0.5">${RESUME_DATA.title}</p>
          <div class="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600 dark:text-slate-400 mt-2">
            <span><i class="fa-solid fa-phone text-emerald-500 mr-1"></i> ${RESUME_DATA.contact.phone}</span>
            <span><i class="fa-solid fa-envelope text-emerald-500 mr-1"></i> ${RESUME_DATA.contact.email}</span>
            <span><i class="fa-solid fa-location-dot text-emerald-500 mr-1"></i> ${RESUME_DATA.contact.location}</span>
          </div>
        </div>
        <div class="flex flex-wrap gap-2 text-xs font-code">
          <a href="${RESUME_DATA.contact.linkedin}" target="_blank" class="px-2.5 py-1 rounded bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800 hover:underline">LinkedIn</a>
          <a href="${RESUME_DATA.contact.github}" target="_blank" class="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 hover:underline">GitHub</a>
          <a href="${RESUME_DATA.contact.leetcode}" target="_blank" class="px-2.5 py-1 rounded bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800 hover:underline">LeetCode</a>
        </div>
      </div>

      <!-- Objective -->
      <div>
        <h2 class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5 flex items-center gap-1.5">
          <i class="fa-solid fa-bullseye text-emerald-500"></i> Career Objective
        </h2>
        <p class="text-xs text-slate-700 dark:text-slate-300 leading-relaxed text-justify">${RESUME_DATA.careerObjective}</p>
      </div>

      <!-- Education -->
      <div>
        <h2 class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
          <i class="fa-solid fa-graduation-cap text-emerald-500"></i> Education
        </h2>
        <div class="space-y-2.5">
          ${RESUME_DATA.education.map(e => `
            <div class="flex flex-col sm:flex-row sm:items-center justify-between text-xs border-l-2 border-emerald-500/40 pl-3">
              <div>
                <span class="font-bold text-slate-900 dark:text-white">${e.degree}</span>
                <p class="text-[11px] text-slate-600 dark:text-slate-400">${e.institution} • <span class="font-semibold text-emerald-600 dark:text-emerald-400">${e.score}</span></p>
              </div>
              <span class="text-[11px] text-slate-500 dark:text-slate-400 font-code font-medium">${e.period}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Skills -->
      <div>
        <h2 class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
          <i class="fa-solid fa-code text-emerald-500"></i> Technical Skills
        </h2>
        <div class="text-xs space-y-1.5">
          <p><strong class="text-slate-800 dark:text-slate-200">Languages:</strong> <span class="text-slate-600 dark:text-slate-400">${RESUME_DATA.technicalSkills.programming.join(', ')}</span></p>
          <p><strong class="text-slate-800 dark:text-slate-200">Database:</strong> <span class="text-slate-600 dark:text-slate-400">${RESUME_DATA.technicalSkills.database.join(', ')}</span></p>
          <p><strong class="text-slate-800 dark:text-slate-200">Tools & Concepts:</strong> <span class="text-slate-600 dark:text-slate-400">${RESUME_DATA.technicalSkills.toolsAndPractices.join(', ')}</span></p>
        </div>
      </div>

      <!-- Experience -->
      <div>
        <h2 class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
          <i class="fa-solid fa-briefcase text-emerald-500"></i> Internship Experience
        </h2>
        ${RESUME_DATA.experience.map(exp => `
          <div class="text-xs border-l-2 border-emerald-500/40 pl-3 space-y-1">
            <div class="flex justify-between items-center">
              <span class="font-bold text-slate-900 dark:text-white">${exp.company}</span>
              <span class="text-[11px] text-slate-500 dark:text-slate-400 font-code">${exp.period}</span>
            </div>
            <p class="text-emerald-600 dark:text-emerald-400 font-medium text-[11px]">${exp.role}</p>
            <ul class="list-disc list-inside text-slate-600 dark:text-slate-400 text-[11px] space-y-1">
              ${exp.highlights.map(h => `<li>${h}</li>`).join('')}
            </ul>
          </div>
        `).join('')}
      </div>

      <!-- Certifications -->
      <div>
        <h2 class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
          <i class="fa-solid fa-certificate text-emerald-500"></i> Certifications & Credentials
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
          ${RESUME_DATA.certifications.map(c => `
            <div class="p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40">
              <p class="font-bold text-slate-900 dark:text-white">${c.title}</p>
              <p class="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">${c.issuer}</p>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Projects -->
      <div>
        <h2 class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
          <i class="fa-solid fa-layer-group text-emerald-500"></i> Key Project
        </h2>
        ${RESUME_DATA.projects.map(p => `
          <div class="text-xs border-l-2 border-emerald-500/40 pl-3 space-y-1.5">
            <div class="flex justify-between items-center">
              <span class="font-bold text-slate-900 dark:text-white">${p.name}</span>
              <span class="text-[10px] px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-code font-semibold">Java + SQL</span>
            </div>
            <p class="text-slate-600 dark:text-slate-400 text-[11px]">${p.description}</p>
            <ul class="list-disc list-inside text-slate-600 dark:text-slate-400 text-[11px] space-y-0.5">
              ${p.bullets.map(b => `<li>${b}</li>`).join('')}
            </ul>
          </div>
        `).join('')}
      </div>

      <!-- Soft Skills -->
      <div>
        <h2 class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5 flex items-center gap-1.5">
          <i class="fa-solid fa-users text-emerald-500"></i> Soft Skills
        </h2>
        <div class="flex flex-wrap gap-1.5 text-xs">
          ${RESUME_DATA.softSkills.map(s => `
            <span class="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px]">${s}</span>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}
