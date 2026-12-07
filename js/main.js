document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMobileNav();
  initProjects();
  initCopyEmail();
  updateFooterYear();
});

/* ==========================================================================
   1. Gerenciamento de Tema Claro / Escuro
   ========================================================================== */
function initTheme() {
  const themeToggle = document.getElementById('theme-toggle');
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('portfolio-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');
  applyTheme(initialTheme);

  themeToggle?.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('portfolio-theme', next);
  });

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeToggle) {
      const label = theme === 'dark'
        ? 'Alternar para tema claro'
        : 'Alternar para tema escuro';
      themeToggle.setAttribute('aria-label', label);
    }
  }
}

/* ==========================================================================
   2. Navegação Mobile Responsiva
   ========================================================================== */
function initMobileNav() {
  const menuToggle = document.querySelector('.menu-toggle');
  const navList = document.getElementById('nav-list');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!menuToggle || !navList) return;

  menuToggle.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isExpanded));
    navList.classList.toggle('open');
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      navList.classList.remove('open');
    });
  });
}

/* ==========================================================================
   3. Carregamento via Fetch e Filtro de Projetos (data/projects.json)
   ========================================================================== */
async function initProjects() {
  const grid = document.getElementById('projects-grid');
  const filterButtons = document.querySelectorAll('.filter-btn');
  let allProjects = [];

  if (!grid) return;

  try {
    const response = await fetch('data/projects.json');
    if (!response.ok) {
      throw new Error(`Erro HTTP: ${response.status}`);
    }
    allProjects = await response.json();
    renderProjects(allProjects, grid);
  } catch (error) {
    console.error('Falha ao carregar projetos:', error);
    grid.innerHTML = `
      <p class="loading-state">
        Não foi possível carregar os projetos no momento. Verifique se o arquivo <code>data/projects.json</code> está acessível via servidor web.
      </p>
    `;
    return;
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filterValue = btn.getAttribute('data-filter');

      filterButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });

      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      const filtered = filterValue === 'all'
        ? allProjects
        : allProjects.filter((project) => project.category === filterValue);

      renderProjects(filtered, grid);
    });
  });
}

function renderProjects(projects, container) {
  if (!projects.length) {
    container.innerHTML = '<p class="loading-state">Nenhum projeto encontrado nesta categoria.</p>';
    return;
  }

  container.innerHTML = projects
    .map((project) => {
      const techList = project.technologies
        .map((tech) => `<li>${escapeHTML(tech)}</li>`)
        .join('');

      // Só cria o HTML do link se project.repoUrl existir e não estiver vazio
      const repoLink = project.repoUrl && project.repoUrl.trim() !== ''
        ? `<a href="${escapeHTML(project.repoUrl)}" target="_blank" rel="noopener noreferrer" class="project-link">
             <span>Repositório</span>
             <span aria-hidden="true">&nearr;</span>
           </a>`
        : '';

      // Só cria o HTML da demonstração se project.demoUrl existir e não estiver vazio
      const demoLink = project.demoUrl && project.demoUrl.trim() !== ''
        ? `<a href="${escapeHTML(project.demoUrl)}" target="_blank" rel="noopener noreferrer" class="project-link">
             <span>${escapeHTML(project.demoLabel || 'Demonstração / PDF')}</span>
             <span aria-hidden="true">&nearr;</span>
           </a>`
        : '';

      // Só renderiza a div .project-links se houver pelo menos um dos dois links
      const linksSection = (repoLink || demoLink)
        ? `<div class="project-links">
             ${repoLink}
             ${demoLink}
           </div>`
        : '';

      return `
        <article class="project-card">
          <span class="project-tag ${escapeHTML(project.category)}">
            ${escapeHTML(project.categoryLabel)}
          </span>
          <h3 class="project-title">${escapeHTML(project.title)}</h3>
          <p class="project-summary">${escapeHTML(project.summary)}</p>
          <ul class="project-tech" aria-label="Tecnologias e metodologias">
            ${techList}
          </ul>
          ${linksSection}
        </article>
      `;
    })
    .join('');
}

function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

/* ==========================================================================
   4. Copiar E-mail com Feedback Visual e Acessível
   ========================================================================== */
function initCopyEmail() {
  const copyBtn = document.getElementById('copy-email-btn');
  const emailText = document.getElementById('email-text');
  const btnLabel = document.getElementById('copy-btn-label');
  const feedback = document.getElementById('copy-feedback');

  if (!copyBtn || !emailText) return;

  copyBtn.addEventListener('click', async () => {
    const email = emailText.textContent.trim();

    try {
      await navigator.clipboard.writeText(email);
      btnLabel.textContent = 'Copiado!';
      feedback.textContent = 'Endereço de e-mail copiado para a área de transferência.';

      setTimeout(() => {
        btnLabel.textContent = 'Copiar E-mail';
        feedback.textContent = '';
      }, 3000);
    } catch {
      feedback.textContent = 'Não foi possível copiar automaticamente. Selecione o e-mail manualmente.';
    }
  });
}

/* ==========================================================================
   5. Ano Dinâmico no Rodapé
   ========================================================================== */
function updateFooterYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}