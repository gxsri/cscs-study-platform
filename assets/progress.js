// === NSCA-CSCS Progress & Navigation Module ===

const NSCA = {
  // All pages metadata
  pages: [
    { file: '0001-cscs-overview.html', title: 'CSCS 考试总览', domain: '考试指南', group: 'lesson' },
    { file: '0002-program-design.html', title: '训练方案设计', domain: '训练方案设计', group: 'lesson' },
    { file: '0003-resistance-training.html', title: '力量训练技术', domain: '科学基础', group: 'lesson' },
    { file: '0004-cardiovascular.html', title: '心血管与呼吸系统', domain: '科学基础', group: 'lesson' },
    { file: '0005-nutrition.html', title: '运动营养与补剂', domain: '科学基础', group: 'lesson' },
    { file: '0006-sport-psychology.html', title: '运动心理学', domain: '科学基础', group: 'lesson' },
    { file: '0007-testing-evaluation.html', title: '体能测试与评估', domain: '测试评估', group: 'lesson' },
    { file: '0008-injury-prevention.html', title: '损伤预防与康复', domain: '科学基础', group: 'lesson' },
    { file: '0009-special-populations.html', title: '特殊人群与运动专项', domain: '特殊人群', group: 'lesson' },
    { file: '0010-exam-practice.html', title: '模拟考试', domain: '综合复习', group: 'lesson' },
    { file: '0011-muscle-anatomy.html', title: '肌肉解剖详解', domain: '科学基础', group: 'lesson' },
    { file: '0012-cardiovascular-disease.html', title: '心血管疾病运动处方', domain: '科学基础', group: 'lesson' },
    { file: '0013-organization-administration.html', title: '组织管理', domain: '组织管理', group: 'lesson' },
    { file: '0014-mock-exam-1.html', title: '模拟考试一（100题）', domain: '模拟考试', group: 'lesson' },
    { file: '0015-mock-exam-2.html', title: '分领域专项练习', domain: '模拟考试', group: 'lesson' },
    { file: '0016-exam-style-questions.html', title: '真实考试风格题（英文）', domain: '模拟考试', group: 'lesson' },
    { file: '0017-exam-style-chinese.html', title: '真实考试风格题（中文）', domain: '模拟考试', group: 'lesson' },
    { file: 'quick-reference.html', title: '核心速查表', domain: '参考', group: 'reference' },
    { file: 'anatomy-reference.html', title: '运动解剖速查', domain: '参考', group: 'reference' },
    { file: 'anatomy-detailed.html', title: '解剖与生物力学', domain: '深度参考', group: 'reference' },
    { file: 'nutrition-detailed.html', title: '运动营养详解', domain: '深度参考', group: 'reference' },
    { file: 'rehabilitation-detailed.html', title: '损伤康复详解', domain: '深度参考', group: 'reference' },
    { file: 'recovery-detailed.html', title: '恢复策略详解', domain: '深度参考', group: 'reference' }
  ],

  STORAGE_KEY: 'nscac_progress',

  getProgress() {
    try { return JSON.parse(localStorage.getItem(this.STORAGE_KEY)) || {}; }
    catch { return {}; }
  },

  saveProgress(p) { localStorage.setItem(this.STORAGE_KEY, JSON.stringify(p)); },

  markRead(file) {
    const p = this.getProgress();
    p[file] = { read: true, ts: Date.now() };
    this.saveProgress(p);
  },

  isRead(file) { return !!this.getProgress()[file]?.read; },

  getProgressPct() {
    const p = this.getProgress();
    const total = this.pages.length;
    const read = this.pages.filter(d => p[d.file]?.read).length;
    return Math.round((read / total) * 100);
  },

  // Get current file from URL
  getCurrentFile() {
    const path = window.location.pathname;
    return path.split('/').pop();
  },

  // Get current page index
  getCurrentIdx() {
    const file = this.getCurrentFile();
    return this.pages.findIndex(p => p.file === file);
  },

  // Get prev/next
  getNav() {
    const idx = this.getCurrentIdx();
    if (idx === -1) return { prev: null, next: null };
    return {
      prev: idx > 0 ? this.pages[idx - 1] : null,
      next: idx < this.pages.length - 1 ? this.pages[idx + 1] : null
    };
  },

  // Detect if we're in lessons/ or reference/
  getPrefix() {
    return window.location.pathname.includes('/lessons/') ? '../' : '';
  },

  // Render navigation bar
  renderNav() {
    const file = this.getCurrentFile();
    const page = this.pages.find(p => p.file === file);
    if (!page) return;

    const { prev, next } = this.getNav();
    const prefix = this.getPrefix();
    const pct = this.getProgressPct();

    const nav = document.createElement('div');
    nav.className = 'nsca-nav';
    nav.innerHTML = `
      <div class="nsca-nav-inner">
        <a href="${prefix}index.html" class="nsca-nav-home">← 首页</a>
        <div class="nsca-nav-center">
          <a href="${prev ? prev.file : '#'}" class="nsca-nav-link ${prev ? '' : 'disabled'}">‹ 上一课</a>
          <span class="nsca-nav-title">${page.title}</span>
          <a href="${next ? next.file : '#'}" class="nsca-nav-link ${next ? '' : 'disabled'}">下一课 ›</a>
        </div>
        <div class="nsca-nav-right">
          <span class="nsca-nav-progress">${pct}%</span>
          <button class="search-btn" onclick="NSCA.openSearch()">🔍</button>
        </div>
      </div>
      <div class="nsca-progress-bar"><div class="nsca-progress-fill" style="width:${pct}%"></div></div>
    `;
    document.body.prepend(nav);

    // Scroll progress
    window.addEventListener('scroll', () => {
      const fill = nav.querySelector('.nsca-progress-fill');
      if (fill) {
        const pct = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
        fill.style.width = Math.min(pct, 100) + '%';
      }
    });
  },

  // Render back-to-top
  renderBackToTop() {
    const btn = document.createElement('button');
    btn.className = 'back-to-top';
    btn.innerHTML = '↑';
    btn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
    document.body.appendChild(btn);
    window.addEventListener('scroll', () => {
      btn.classList.toggle('visible', window.scrollY > 300);
    });
  },

  // Render mobile bottom navigation
  renderBottomNav() {
    const file = this.getCurrentFile();
    const idx = this.getCurrentIdx();
    if (idx === -1) return;

    const prefix = this.getPrefix();
    const { prev, next } = this.getNav();

    const bottomNav = document.createElement('div');
    bottomNav.className = 'nsca-bottom-nav';
    bottomNav.innerHTML = `
      <div class="nsca-bottom-nav-inner">
        <a href="${prefix}index.html" class="nsca-bottom-nav-item">
          <span class="nav-icon">🏠</span>
          <span>首页</span>
        </a>
        <a href="${prev ? prev.file : '#'}" class="nsca-bottom-nav-item ${prev ? '' : 'disabled'}">
          <span class="nav-icon">◀</span>
          <span>上一课</span>
        </a>
        <a href="${prefix}knowledge-map.html" class="nsca-bottom-nav-item">
          <span class="nav-icon">🗺️</span>
          <span>图谱</span>
        </a>
        <a href="${next ? next.file : '#'}" class="nsca-bottom-nav-item ${next ? '' : 'disabled'}">
          <span class="nav-icon">▶</span>
          <span>下一课</span>
        </a>
        <button class="nsca-bottom-nav-item" onclick="NSCA.openSearch()">
          <span class="nav-icon">🔍</span>
          <span>搜索</span>
        </button>
      </div>
    `;
    document.body.appendChild(bottomNav);
  },

  // Search
  openSearch() {
    const modal = document.getElementById('search-modal');
    if (modal) {
      modal.classList.add('active');
      setTimeout(() => modal.querySelector('input')?.focus(), 100);
    }
  },

  closeSearch() {
    const modal = document.getElementById('search-modal');
    if (modal) modal.classList.remove('active');
  },

  doSearch(query) {
    const results = document.getElementById('search-results');
    if (!results) return;
    if (!query.trim()) {
      results.innerHTML = '<div class="search-empty">输入关键词搜索课程和参考文档</div>';
      return;
    }
    const q = query.toLowerCase();
    const matches = this.pages.filter(p =>
      p.title.toLowerCase().includes(q) || p.domain.toLowerCase().includes(q)
    );
    if (!matches.length) {
      results.innerHTML = '<div class="search-empty">未找到匹配结果</div>';
      return;
    }
    const prefix = this.getPrefix();
    results.innerHTML = matches.map(p => `
      <a href="${prefix}${p.file}" class="search-result-item">
        <div class="title">${p.title}</div>
        <div class="path">${p.domain} · ${p.file}</div>
      </a>
    `).join('');
  },

  // Mark current page as read on index
  updateIndexCards() {
    const cards = document.querySelectorAll('.course-card');
    cards.forEach(card => {
      const href = card.getAttribute('href');
      if (!href) return;
      const file = href.split('/').pop();
      if (this.isRead(file)) {
        card.classList.add('read');
      }
    });
    // Update progress display
    const pctEl = document.getElementById('hero-progress');
    if (pctEl) pctEl.textContent = this.getProgressPct() + '%';
  },

  // Init on lesson/reference page
  init() {
    const file = this.getCurrentFile();
    if (!file || file === 'index.html') return;

    this.markRead(file);
    this.renderNav();
    this.renderBackToTop();
    this.renderBottomNav();
  },

  // Init on index page
  initIndex() {
    this.updateIndexCards();
  }
};

// Auto-init
document.addEventListener('DOMContentLoaded', () => {
  const file = window.location.pathname.split('/').pop();
  if (file === 'index.html' || file === '') {
    NSCA.initIndex();
  } else {
    NSCA.init();
  }
});

// Keyboard shortcut
document.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
    e.preventDefault();
    NSCA.openSearch();
  }
  if (e.key === 'Escape') NSCA.closeSearch();
});
