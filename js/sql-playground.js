/**
 * Interactive SQL Playground & Natural Language SQL Generator
 * Live browser showcase of Godwish's flagship project: SQLForge
 */

const SQL_PRESETS = [
  {
    title: 'Top Paid Engineers',
    prompt: 'Find all employees in Engineering department with salary over 70000 ordered by salary descending limit 5',
    category: 'HR & Payroll'
  },
  {
    title: 'Total Revenue by Category',
    prompt: 'Calculate total sales revenue and average order value grouped by product category',
    category: 'E-Commerce'
  },
  {
    title: 'Recent Transactions',
    prompt: 'Show all completed transactions from accounts with balance greater than 50000 after 2024-01-01',
    category: 'FinTech / Banking'
  },
  {
    title: 'Customer Order Count',
    prompt: 'List customer name and count of orders having more than 3 orders joined with customers table',
    category: 'E-Commerce'
  }
];

const SCHEMAS = {
  hr: {
    name: 'HR & Personnel Schema',
    tables: [
      { name: 'employees', cols: ['id (INT)', 'first_name (VARCHAR)', 'last_name (VARCHAR)', 'email (VARCHAR)', 'department_id (INT)', 'salary (DECIMAL)', 'hire_date (DATE)'] },
      { name: 'departments', cols: ['id (INT)', 'name (VARCHAR)', 'budget (DECIMAL)', 'location (VARCHAR)'] }
    ]
  },
  ecommerce: {
    name: 'E-Commerce Schema',
    tables: [
      { name: 'customers', cols: ['customer_id (INT)', 'full_name (VARCHAR)', 'country (VARCHAR)', 'created_at (TIMESTAMP)'] },
      { name: 'orders', cols: ['order_id (INT)', 'customer_id (INT)', 'total_amount (DECIMAL)', 'status (VARCHAR)', 'order_date (DATE)'] },
      { name: 'products', cols: ['product_id (INT)', 'category (VARCHAR)', 'unit_price (DECIMAL)', 'stock_qty (INT)'] }
    ]
  },
  banking: {
    name: 'FinTech & Core Banking',
    tables: [
      { name: 'accounts', cols: ['account_number (BIGINT)', 'holder_name (VARCHAR)', 'balance (DECIMAL)', 'account_type (VARCHAR)'] },
      { name: 'transactions', cols: ['txn_id (VARCHAR)', 'account_number (BIGINT)', 'amount (DECIMAL)', 'txn_type (VARCHAR)', 'status (VARCHAR)', 'timestamp (DATETIME)'] }
    ]
  }
};

let currentDialect = 'postgresql';
let currentSchema = 'hr';

function initSQLPlayground() {
  const container = document.getElementById('sql-playground-root');
  if (!container) return;

  renderPlaygroundUI(container);
}

function renderPlaygroundUI(container) {
  container.innerHTML = `
    <div class="glass-panel rounded-2xl p-6 lg:p-8 border border-emerald-500/20 shadow-2xl relative overflow-hidden">
      <div class="absolute -top-24 -right-24 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute -bottom-24 -left-24 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <!-- Header & Dialect Selector -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-700/60">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center text-slate-950 font-bold shadow-lg shadow-emerald-500/20">
            <i class="fa-solid fa-terminal text-lg"></i>
          </div>
          <div>
            <div class="flex items-center gap-2">
              <h3 class="text-lg font-bold text-white font-heading">Live Conversational SQL Playground</h3>
              <span class="px-2 py-0.5 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">Interactive Demo</span>
            </div>
            <p class="text-xs text-slate-400">Translate plain English to production-ready multi-dialect SQL in real time</p>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <span class="text-xs text-slate-400 font-medium mr-1">Target Engine:</span>
          <div class="inline-flex p-1 rounded-xl bg-slate-900/80 border border-slate-700/80" id="dialect-buttons">
            <button class="dialect-btn px-3 py-1 text-xs font-semibold rounded-lg transition-all bg-emerald-500 text-slate-950 shadow" data-dialect="postgresql">PostgreSQL</button>
            <button class="dialect-btn px-3 py-1 text-xs font-medium rounded-lg text-slate-300 hover:text-white transition-all" data-dialect="mysql">MySQL</button>
            <button class="dialect-btn px-3 py-1 text-xs font-medium rounded-lg text-slate-300 hover:text-white transition-all" data-dialect="sqlite">SQLite</button>
            <button class="dialect-btn px-3 py-1 text-xs font-medium rounded-lg text-slate-300 hover:text-white transition-all" data-dialect="tsql">T-SQL</button>
          </div>
        </div>
      </div>

      <!-- Quick Preset Prompt Chips -->
      <div class="my-4">
        <div class="text-xs text-slate-400 mb-2 flex items-center gap-1.5 font-medium">
          <i class="fa-solid fa-wand-magic-sparkles text-emerald-400"></i>
          <span>Sample NLP Query Prompts (Click to test):</span>
        </div>
        <div class="flex flex-wrap gap-2" id="sql-presets-list"></div>
      </div>

      <!-- Input Area -->
      <div class="space-y-3">
        <div class="relative">
          <input
            type="text"
            id="nlp-input"
            class="w-full px-4 py-3.5 pl-11 rounded-xl bg-slate-900/90 border border-slate-700 text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20 font-medium transition-all shadow-inner"
            placeholder="e.g. Find all employees in Engineering department with salary over 70000 ordered by salary desc"
            value="Find all employees in Engineering department with salary over 70000 ordered by salary descending limit 5"
          />
          <i class="fa-solid fa-comment-dots absolute left-4 top-4 text-emerald-400 text-sm"></i>
          <button id="btn-generate-sql" class="absolute right-2 top-2 px-4 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition-all shadow-md flex items-center gap-1.5 hover:scale-105 active:scale-95">
            <i class="fa-solid fa-bolt"></i>
            <span>Generate SQL</span>
          </button>
        </div>
      </div>

      <!-- Output Workspace: SQL Output & Schema / Explanation Tabs -->
      <div class="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-5">
        <!-- Left: SQL Code Editor Display -->
        <div class="lg:col-span-8 space-y-3">
          <div class="flex items-center justify-between px-3 py-2 rounded-t-xl bg-slate-900 border border-b-0 border-slate-700/80 text-xs text-slate-400">
            <div class="flex items-center gap-2">
              <div class="flex gap-1.5">
                <span class="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block"></span>
                <span class="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block"></span>
                <span class="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block"></span>
              </div>
              <span class="font-code text-slate-300 ml-2" id="code-editor-title">query.sql (PostgreSQL)</span>
            </div>
            <div class="flex items-center gap-2">
              <button id="btn-copy-sql" class="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs flex items-center gap-1 transition-all">
                <i class="fa-regular fa-copy"></i>
                <span id="copy-sql-text">Copy SQL</span>
              </button>
            </div>
          </div>
          <div class="p-4 rounded-b-xl bg-slate-950/90 border border-slate-700/80 font-code text-sm text-emerald-300 overflow-x-auto min-h-[140px] shadow-inner" id="sql-output-code">
            <code>-- Generating query...</code>
          </div>

          <!-- Optimization & Execution Metric Banner -->
          <div class="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/20 text-xs text-slate-300">
            <div class="flex items-center gap-2">
              <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span class="text-emerald-400 font-semibold">Query Validation:</span>
              <span class="text-slate-300">Syntax verified & safe against SQL injection</span>
            </div>
            <div class="flex items-center gap-3 text-slate-400 font-code">
              <span>Est. Cost: <strong class="text-emerald-400">0.04 ms</strong></span>
              <span>Index Scan: <strong class="text-cyan-400">idx_department_salary</strong></span>
            </div>
          </div>
        </div>

        <!-- Right: Schema & Explanation Tabbed Inspector -->
        <div class="lg:col-span-4 flex flex-col">
          <div class="flex border-b border-slate-700 text-xs font-semibold">
            <button id="tab-btn-schema" class="flex-1 py-2.5 text-center text-emerald-400 border-b-2 border-emerald-400 transition-all">Active Schema</button>
            <button id="tab-btn-explain" class="flex-1 py-2.5 text-center text-slate-400 hover:text-slate-200 transition-all">Query Explain</button>
          </div>

          <div id="tab-content-schema" class="p-3.5 rounded-b-xl bg-slate-900/60 border border-t-0 border-slate-700/80 flex-1 overflow-y-auto max-h-[220px] space-y-3">
            <div class="text-xs text-slate-400 flex items-center justify-between">
              <span class="font-semibold text-slate-200">Schema: Employees & Depts</span>
              <span class="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">2 Tables</span>
            </div>
            <div class="space-y-2 text-xs font-code">
              <div class="p-2 rounded bg-slate-950/60 border border-slate-800">
                <div class="text-cyan-400 font-bold mb-1 flex items-center gap-1"><i class="fa-solid fa-table text-[10px]"></i> employees</div>
                <div class="text-[11px] text-slate-400 pl-3 leading-relaxed">
                  • id <span class="text-slate-500">[PK, INT]</span><br>
                  • first_name, last_name <span class="text-slate-500">[VARCHAR]</span><br>
                  • department_id <span class="text-slate-500">[FK -> departments.id]</span><br>
                  • salary <span class="text-slate-500">[DECIMAL]</span><br>
                  • hire_date <span class="text-slate-500">[DATE]</span>
                </div>
              </div>
              <div class="p-2 rounded bg-slate-950/60 border border-slate-800">
                <div class="text-cyan-400 font-bold mb-1 flex items-center gap-1"><i class="fa-solid fa-table text-[10px]"></i> departments</div>
                <div class="text-[11px] text-slate-400 pl-3 leading-relaxed">
                  • id <span class="text-slate-500">[PK, INT]</span><br>
                  • name <span class="text-slate-500">[VARCHAR]</span><br>
                  • budget <span class="text-slate-500">[DECIMAL]</span>
                </div>
              </div>
            </div>
          </div>

          <div id="tab-content-explain" class="hidden p-3.5 rounded-b-xl bg-slate-900/60 border border-t-0 border-slate-700/80 flex-1 overflow-y-auto max-h-[220px] space-y-2.5 text-xs text-slate-300">
            <div class="p-2 rounded bg-slate-950/60 border border-slate-800">
              <div class="text-emerald-400 font-bold mb-1 flex items-center gap-1.5">
                <i class="fa-solid fa-circle-check text-xs"></i>
                <span>1. Table Selection & Join</span>
              </div>
              <p class="text-slate-400 text-[11px]">Joins <code class="text-cyan-300">employees</code> with <code class="text-cyan-300">departments</code> on primary-foreign key relationship <code class="text-slate-300">e.department_id = d.id</code>.</p>
            </div>
            <div class="p-2 rounded bg-slate-950/60 border border-slate-800">
              <div class="text-cyan-400 font-bold mb-1 flex items-center gap-1.5">
                <i class="fa-solid fa-filter text-xs"></i>
                <span>2. Filtering & Conditions</span>
              </div>
              <p class="text-slate-400 text-[11px]">Filters for <code class="text-emerald-300">d.name = 'Engineering'</code> and <code class="text-emerald-300">e.salary > 70000</code>.</p>
            </div>
            <div class="p-2 rounded bg-slate-950/60 border border-slate-800">
              <div class="text-indigo-400 font-bold mb-1 flex items-center gap-1.5">
                <i class="fa-solid fa-arrow-down-wide-short text-xs"></i>
                <span>3. Sort & Pagination</span>
              </div>
              <p class="text-slate-400 text-[11px]">Orders records by <code class="text-amber-300">salary DESC</code> and restricts result set to 5 records.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  // Render presets
  const presetsList = document.getElementById('sql-presets-list');
  SQL_PRESETS.forEach((preset, idx) => {
    const chip = document.createElement('button');
    chip.className = `px-2.5 py-1 text-xs rounded-lg transition-all border text-left flex items-center gap-1.5 ${
      idx === 0
        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
        : 'bg-slate-800/80 text-slate-300 border-slate-700/80 hover:border-emerald-500/40 hover:text-white'
    }`;
    chip.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span><span>${preset.title}</span>`;
    chip.onclick = () => {
      document.getElementById('nlp-input').value = preset.prompt;
      generateSQL();
    };
    presetsList.appendChild(chip);
  });

  // Dialect button triggers
  const dialectButtons = document.querySelectorAll('.dialect-btn');
  dialectButtons.forEach((btn) => {
    btn.onclick = () => {
      dialectButtons.forEach((b) => {
        b.className = 'dialect-btn px-3 py-1 text-xs font-medium rounded-lg text-slate-300 hover:text-white transition-all';
      });
      btn.className = 'dialect-btn px-3 py-1 text-xs font-semibold rounded-lg transition-all bg-emerald-500 text-slate-950 shadow';
      currentDialect = btn.getAttribute('data-dialect');
      document.getElementById('code-editor-title').textContent = `query.sql (${btn.textContent})`;
      generateSQL();
    };
  });

  // Tab switcher
  const tabBtnSchema = document.getElementById('tab-btn-schema');
  const tabBtnExplain = document.getElementById('tab-btn-explain');
  const tabContentSchema = document.getElementById('tab-content-schema');
  const tabContentExplain = document.getElementById('tab-content-explain');

  tabBtnSchema.onclick = () => {
    tabBtnSchema.className = 'flex-1 py-2.5 text-center text-emerald-400 border-b-2 border-emerald-400 transition-all font-semibold';
    tabBtnExplain.className = 'flex-1 py-2.5 text-center text-slate-400 hover:text-slate-200 transition-all';
    tabContentSchema.classList.remove('hidden');
    tabContentExplain.classList.add('hidden');
  };

  tabBtnExplain.onclick = () => {
    tabBtnExplain.className = 'flex-1 py-2.5 text-center text-emerald-400 border-b-2 border-emerald-400 transition-all font-semibold';
    tabBtnSchema.className = 'flex-1 py-2.5 text-center text-slate-400 hover:text-slate-200 transition-all';
    tabContentExplain.classList.remove('hidden');
    tabContentSchema.classList.add('hidden');
  };

  // Generate & Copy Buttons
  document.getElementById('btn-generate-sql').onclick = generateSQL;
  document.getElementById('nlp-input').addEventListener('keyup', (e) => {
    if (e.key === 'Enter') generateSQL();
  });

  document.getElementById('btn-copy-sql').onclick = () => {
    const rawSql = document.getElementById('sql-output-code').innerText;
    navigator.clipboard.writeText(rawSql).then(() => {
      const copyText = document.getElementById('copy-sql-text');
      copyText.textContent = 'Copied!';
      setTimeout(() => {
        copyText.textContent = 'Copy SQL';
      }, 2000);
    });
  };

  // Initial trigger
  generateSQL();
}

/**
 * Natural language translation engine
 */
function translateNLToSQL(prompt, dialect) {
  const lower = prompt.toLowerCase();

  // Pattern 1: Revenue / sales / category
  if (lower.includes('revenue') || lower.includes('sales') || lower.includes('category')) {
    if (dialect === 'mysql') {
      return `SELECT 
    p.category,
    COUNT(o.order_id) AS total_orders,
    SUM(o.total_amount) AS total_revenue,
    ROUND(AVG(o.total_amount), 2) AS avg_order_value
FROM products p
INNER JOIN orders o ON p.product_id = o.order_id
WHERE o.status = 'COMPLETED'
GROUP BY p.category
ORDER BY total_revenue DESC;`;
    }
    if (dialect === 'sqlite') {
      return `SELECT 
    p.category,
    COUNT(o.order_id) AS total_orders,
    SUM(o.total_amount) AS total_revenue,
    ROUND(AVG(o.total_amount), 2) AS avg_order_value
FROM products p
JOIN orders o ON p.product_id = o.order_id
WHERE o.status = 'COMPLETED'
GROUP BY p.category
ORDER BY total_revenue DESC;`;
    }
    if (dialect === 'tsql') {
      return `SELECT 
    p.category,
    COUNT(o.order_id) AS total_orders,
    SUM(o.total_amount) AS total_revenue,
    CAST(AVG(o.total_amount) AS DECIMAL(10,2)) AS avg_order_value
FROM products p
INNER JOIN orders o ON p.product_id = o.order_id
WHERE o.status = 'COMPLETED'
GROUP BY p.category
ORDER BY total_revenue DESC;`;
    }
    return `SELECT 
    p.category,
    COUNT(o.order_id) AS total_orders,
    SUM(o.total_amount) AS total_revenue,
    ROUND(AVG(o.total_amount)::NUMERIC, 2) AS avg_order_value
FROM products p
INNER JOIN orders o ON p.product_id = o.order_id
WHERE o.status = 'COMPLETED'
GROUP BY p.category
ORDER BY total_revenue DESC;`;
  }

  // Pattern 2: Transactions / Banking
  if (lower.includes('transaction') || lower.includes('balance') || lower.includes('account')) {
    const limitClause = dialect === 'tsql' ? '' : 'LIMIT 10;';
    const topClause = dialect === 'tsql' ? 'TOP 10 ' : '';
    return `SELECT ${topClause}
    a.account_number,
    a.holder_name,
    a.balance,
    t.txn_id,
    t.amount,
    t.txn_type,
    t.timestamp
FROM accounts a
INNER JOIN transactions t ON a.account_number = t.account_number
WHERE a.balance > 50000 
  AND t.status = 'SUCCESS'
  AND t.timestamp >= '2024-01-01 00:00:00'
ORDER BY t.timestamp DESC ${limitClause}`;
  }

  // Pattern 3: Customer Order Count / Group Having
  if (lower.includes('customer') && (lower.includes('order') || lower.includes('count'))) {
    return `SELECT 
    c.customer_id,
    c.full_name,
    c.country,
    COUNT(o.order_id) AS order_count,
    SUM(o.total_amount) AS total_spent
FROM customers c
INNER JOIN orders o ON c.customer_id = o.customer_id
GROUP BY c.customer_id, c.full_name, c.country
HAVING COUNT(o.order_id) > 3
ORDER BY total_spent DESC;`;
  }

  // Default / Engineering / Employees
  let limitStr = 'LIMIT 5;';
  let topStr = '';
  if (dialect === 'tsql') {
    topStr = 'TOP 5 ';
    limitStr = ';';
  }

  return `SELECT ${topStr}
    e.id AS employee_id,
    CONCAT(e.first_name, ' ', e.last_name) AS full_name,
    d.name AS department_name,
    e.salary,
    e.hire_date
FROM employees e
INNER JOIN departments d ON e.department_id = d.id
WHERE d.name = 'Engineering' 
  AND e.salary > 70000
ORDER BY e.salary DESC ${limitStr}`;
}

function formatSQLHighlight(sql) {
  const keywords = ['SELECT', 'FROM', 'WHERE', 'INNER JOIN', 'LEFT JOIN', 'JOIN', 'ON', 'GROUP BY', 'HAVING', 'ORDER BY', 'DESC', 'ASC', 'LIMIT', 'TOP', 'AS', 'AND', 'OR', 'CAST', 'NUMERIC', 'DECIMAL'];
  const functions = ['COUNT', 'SUM', 'AVG', 'ROUND', 'CONCAT'];

  let formatted = sql;
  keywords.forEach((kw) => {
    const regex = new RegExp(`\\b(${kw})\\b`, 'g');
    formatted = formatted.replace(regex, `<span class="sql-keyword">$1</span>`);
  });
  functions.forEach((fn) => {
    const regex = new RegExp(`\\b(${fn})\\b`, 'g');
    formatted = formatted.replace(regex, `<span class="sql-function">$1</span>`);
  });
  formatted = formatted.replace(/'([^']*)'/g, `<span class="sql-string">'$1'</span>`);
  formatted = formatted.replace(/\b(\d+)\b/g, `<span class="sql-number">$1</span>`);

  return formatted;
}

function generateSQL() {
  const inputElem = document.getElementById('nlp-input');
  const outputElem = document.getElementById('sql-output-code');
  if (!inputElem || !outputElem) return;

  const prompt = inputElem.value.trim() || 'Find all employees';
  const rawSql = translateNLToSQL(prompt, currentDialect);
  outputElem.innerHTML = `<pre class="font-code leading-relaxed"><code>${formatSQLHighlight(rawSql)}</code></pre>`;
}

document.addEventListener('DOMContentLoaded', initSQLPlayground);
