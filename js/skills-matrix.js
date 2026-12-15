/**
 * Modular Interactive Skills Tile Grid & Inspector (v1.0.1)
 */
(function () {
  'use strict';

  const PROJECTS_META = {
    'project-zentrainer': { label: 'ZenTrainer', deckIndex: 0 },
    'project-aercs': { label: 'AERCS', deckIndex: 1 },
    'project-citelle': { label: 'Citélle', deckIndex: 2 },
    'project-bandspace': { label: 'BandSpace', deckIndex: 3 },
    'project-trancit': { label: 'TranCIT', deckIndex: 4 }
  };

  const SVG_ICONS = {
    sql: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>',
    api: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>',
    servicenow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="3"></circle></svg>',
    portal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"></rect><path d="M3 9h18"></path></svg>',
    qa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"></path><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path></svg>'
  };

  const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/';

  const SKILLS_DATA = {
    languages: [
      {
        id: 'java',
        name: 'Java (17+)',
        tileLabel: 'Java (17+)',
        category: 'Language · Core Backend & Systems',
        icon: `${DEVICON}java/java-original.svg`,
        desc: 'Primary language for backend APIs, system utilities, Android apps, and low-level memory tools.',
        projects: ['project-zentrainer', 'project-bandspace']
      },
      {
        id: 'python',
        name: 'Python',
        tileLabel: 'Python',
        category: 'Language · Web & Scripting',
        icon: `${DEVICON}python/python-original.svg`,
        desc: 'Used for Django full-stack web backends, data modeling, and rapid automation scripting.',
        projects: ['project-aercs', 'project-trancit']
      },
      {
        id: 'typescript',
        name: 'TypeScript',
        tileLabel: 'TypeScript',
        category: 'Language · Typed Frontend',
        icon: `${DEVICON}typescript/typescript-original.svg`,
        desc: 'Type-safe UI components, structured API contracts, and scalable React web architectures.',
        projects: []
      },
      {
        id: 'javascript',
        name: 'JavaScript',
        tileLabel: 'JavaScript',
        category: 'Language · Web & ServiceNow',
        icon: `${DEVICON}javascript/javascript-original.svg`,
        desc: 'Client scripts, ServiceNow server/business rules, interactive DOM logic, and web applications.',
        projects: ['project-citelle']
      },
      {
        id: 'kotlin',
        name: 'Kotlin',
        tileLabel: 'Kotlin',
        category: 'Language · Android Modern UI',
        icon: `${DEVICON}kotlin/kotlin-original.svg`,
        desc: 'Modern Android mobile UI development alongside Jetpack Compose.',
        projects: []
      },
      {
        id: 'cpp',
        name: 'C / C++',
        tileLabel: 'C / C++',
        category: 'Language · Systems Fundamentals',
        icon: `${DEVICON}cplusplus/cplusplus-original.svg`,
        desc: 'Foundational systems programming, memory addressing, and algorithmic problem solving.',
        projects: []
      },
      {
        id: 'sql',
        name: 'SQL',
        tileLabel: 'SQL',
        category: 'Language · Relational Queries',
        svgKey: 'sql',
        desc: 'Relational schema design, multi-table queries, indexing, and row-level authorization policies.',
        projects: ['project-aercs', 'project-bandspace', 'project-trancit']
      }
    ],
    tools: [
      {
        id: 'spring-boot',
        name: 'Spring Boot 3',
        tileLabel: 'Spring Boot 3',
        category: 'Backend Framework',
        icon: `${DEVICON}spring/spring-original.svg`,
        desc: 'Structured enterprise Java REST services, layered controllers, and service architecture.',
        projects: []
      },
      {
        id: 'spring-security',
        name: 'Spring Security',
        tileLabel: 'Spring Security',
        category: 'Authentication · JWT / RBAC',
        icon: `${DEVICON}spring/spring-original.svg`,
        desc: 'Stateless JWT authentication filters and role-based access control (RBAC) guards.',
        projects: []
      },
      {
        id: 'spring-jpa',
        name: 'Spring Data JPA',
        tileLabel: 'Spring Data JPA',
        category: 'ORM & Persistence',
        icon: `${DEVICON}spring/spring-original.svg`,
        desc: 'Entity relationships, repository abstractions, and clean transactional database persistence.',
        projects: []
      },
      {
        id: 'rest-apis',
        name: 'RESTful APIs',
        tileLabel: 'RESTful APIs',
        category: 'Backend Architecture',
        svgKey: 'api',
        desc: 'Designing clean JSON endpoints, validation workflows, and frontend-backend integrations.',
        projects: ['project-aercs', 'project-citelle']
      },
      {
        id: 'servicenow',
        name: 'ServiceNow',
        tileLabel: 'ServiceNow',
        category: 'Enterprise Cloud · Scoped Apps',
        svgKey: 'servicenow',
        desc: 'Scoped application architecture, GlideRecord business rules, approval flows, and RBAC.',
        projects: ['project-citelle']
      },
      {
        id: 'service-portal',
        name: 'Service Portal',
        tileLabel: 'Service Portal',
        category: 'Enterprise UI · ServiceNow',
        svgKey: 'portal',
        desc: 'Custom ServiceNow reservation portals and user-facing booking interfaces.',
        projects: ['project-citelle']
      },
      {
        id: 'django',
        name: 'Django',
        tileLabel: 'Django',
        category: 'Backend Web Framework',
        icon: `${DEVICON}django/django-plain.svg`,
        desc: 'Relational models, authentication views, and structured backend logic for full-stack apps.',
        projects: ['project-aercs', 'project-trancit']
      },
      {
        id: 'react',
        name: 'React.js',
        tileLabel: 'React.js',
        category: 'Frontend Library',
        icon: `${DEVICON}react/react-original.svg`,
        desc: 'Component-driven institutional dashboards, interactive repositories, and state management.',
        projects: ['project-aercs']
      },
      {
        id: 'react-router',
        name: 'React Router',
        tileLabel: 'React Router',
        category: 'Frontend Routing',
        icon: `${DEVICON}reactrouter/reactrouter-original.svg`,
        desc: 'Multi-view single-page navigation and protected role-based routes.',
        projects: ['project-aercs']
      },
      {
        id: 'tailwind',
        name: 'Tailwind CSS',
        tileLabel: 'Tailwind CSS',
        category: 'UI Styling',
        icon: `${DEVICON}tailwindcss/tailwindcss-original.svg`,
        desc: 'Utility-first responsive layouts, clean component spacing, and consistent design tokens.',
        projects: ['project-aercs']
      },
      {
        id: 'html-css',
        name: 'HTML5 / CSS3',
        tileLabel: 'HTML5 / CSS3',
        category: 'Web Fundamentals',
        icon: `${DEVICON}html5/html5-original.svg`,
        desc: 'Semantic markup, CSS Grid/Flexbox layouts, 3D animations, and responsive web UI.',
        projects: ['project-trancit']
      },
      {
        id: 'android-studio',
        name: 'Android Studio',
        tileLabel: 'Android Studio',
        category: 'Mobile IDE & Platform',
        icon: `${DEVICON}androidstudio/androidstudio-original.svg`,
        desc: 'Building companion Android views and SQLite-backed mobile reservation workflows.',
        projects: ['project-bandspace']
      },
      {
        id: 'jetpack-compose',
        name: 'Jetpack Compose',
        tileLabel: 'Compose',
        category: 'Declarative Android UI',
        icon: `${DEVICON}jetpackcompose/jetpackcompose-original.svg`,
        desc: 'Declarative Kotlin UI components and reactive state layouts for Android.',
        projects: []
      },
      {
        id: 'postgresql',
        name: 'PostgreSQL',
        tileLabel: 'PostgreSQL',
        category: 'Relational Database',
        icon: `${DEVICON}postgresql/postgresql-original.svg`,
        desc: 'Structured institutional schemas, relational integrity, and Row-Level Security (RLS).',
        projects: ['project-aercs']
      },
      {
        id: 'supabase',
        name: 'Supabase',
        tileLabel: 'Supabase',
        category: 'Database & Storage',
        icon: `${DEVICON}supabase/supabase-original.svg`,
        desc: 'Managed PostgreSQL, authentication, bucket file storage, and RLS authorization.',
        projects: ['project-aercs']
      },
      {
        id: 'mysql',
        name: 'MySQL',
        tileLabel: 'MySQL',
        category: 'Relational Database',
        icon: `${DEVICON}mysql/mysql-original.svg`,
        desc: 'Relational tables, transactional CRUD queries, and application database management.',
        projects: []
      },
      {
        id: 'git',
        name: 'Git & GitHub',
        tileLabel: 'Git & GitHub',
        category: 'Version Control',
        icon: `${DEVICON}git/git-original.svg`,
        desc: 'Branching workflows, pull requests, and collaborative codebase management across all projects.',
        projects: ['project-zentrainer', 'project-aercs', 'project-citelle', 'project-bandspace', 'project-trancit']
      },
      {
        id: 'docker',
        name: 'Docker',
        tileLabel: 'Docker',
        category: 'Containerization',
        icon: `${DEVICON}docker/docker-original.svg`,
        desc: 'Containerized local development and reproducible backend service environments.',
        projects: []
      },
      {
        id: 'postman',
        name: 'Postman',
        tileLabel: 'Postman',
        category: 'API Testing',
        icon: `${DEVICON}postman/postman-original.svg`,
        desc: 'Testing REST endpoints, auth headers, request payloads, and error handling.',
        projects: []
      },
      {
        id: 'qa-testing',
        name: 'QA Testing',
        tileLabel: 'QA Testing',
        category: 'Quality Assurance',
        svgKey: 'qa',
        desc: 'Structured test cases, edge-case validation, and end-to-end verification before release.',
        projects: []
      }
    ]
  };

  const tabBtns = document.querySelectorAll('.skills-tab-btn');
  const tileGrid = document.getElementById('skillsTileGrid');
  const inspectorTop = document.getElementById('skillsInspectorTop');
  const inspectorLogo = document.getElementById('inspectorLogoWrap');
  const inspectorTitle = document.getElementById('inspectorTitle');
  const inspectorCat = document.getElementById('inspectorCategory');
  const inspectorDesc = document.getElementById('inspectorDesc');
  const inspectorProjects = document.getElementById('inspectorProjectLinks');
  const inspectorUsedLabel = document.getElementById('inspectorUsedLabel');

  if (!tileGrid || !inspectorTop) return;

  let currentTab = 'languages';
  let currentSkillId = SKILLS_DATA.languages[0].id;

  function renderIconMarkup(item) {
    if (item.svgKey && SVG_ICONS[item.svgKey]) {
      return SVG_ICONS[item.svgKey];
    }
    return `<img src="${item.icon}" alt="" loading="lazy" />`;
  }

  function renderInspector(item) {
    inspectorTop.classList.remove('is-updating');
    void inspectorTop.offsetWidth;
    inspectorTop.classList.add('is-updating');

    inspectorLogo.innerHTML = renderIconMarkup(item);
    inspectorTitle.textContent = item.name;
    inspectorCat.textContent = item.category;
    inspectorDesc.textContent = item.desc;

    inspectorProjects.innerHTML = '';
    if (item.projects && item.projects.length > 0) {
      inspectorUsedLabel.textContent = "WHERE I'VE USED IT";
      item.projects.forEach((projId) => {
        const meta = PROJECTS_META[projId];
        if (!meta) return;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'inspector-project-btn';
        btn.innerHTML = `<span>${meta.label}</span><span aria-hidden="true">&#8599;</span>`;
        btn.addEventListener('click', () => {
          if (typeof window.__setDeckIndex === 'function') {
            window.__setDeckIndex(meta.deckIndex);
          }
          if (typeof window.__openProjectModal === 'function') {
            window.__openProjectModal(projId);
          }
        });
        inspectorProjects.appendChild(btn);
      });
    } else {
      inspectorUsedLabel.textContent = 'TOOLKIT';
      const note = document.createElement('span');
      note.className = 'inspector-toolkit-note';
      note.textContent = 'Part of my engineering toolkit.';
      inspectorProjects.appendChild(note);
    }
  }

  function renderGrid() {
    const items = SKILLS_DATA[currentTab] || [];
    tileGrid.innerHTML = '';

    items.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `skill-tile${item.id === currentSkillId ? ' active' : ''}`;
      btn.setAttribute('data-skill-id', item.id);
      btn.innerHTML = `
        <span class="skill-tile-icon">${renderIconMarkup(item)}</span>
        <span class="skill-tile-label">${item.tileLabel}</span>
      `;
      btn.addEventListener('click', () => {
        if (currentSkillId === item.id) return;
        currentSkillId = item.id;
        tileGrid.querySelectorAll('.skill-tile').forEach((t) => {
          t.classList.toggle('active', t.getAttribute('data-skill-id') === currentSkillId);
        });
        renderInspector(item);
      });
      tileGrid.appendChild(btn);
    });

    const activeItem = items.find((i) => i.id === currentSkillId) || items[0];
    if (activeItem) {
      currentSkillId = activeItem.id;
      renderInspector(activeItem);
    }
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextTab = btn.getAttribute('data-skills-tab');
      if (!nextTab || nextTab === currentTab) return;
      currentTab = nextTab;
      tabBtns.forEach((b) => b.classList.toggle('active', b.getAttribute('data-skills-tab') === currentTab));
      currentSkillId = SKILLS_DATA[currentTab][0]?.id || '';
      renderGrid();
    });
  });

  renderGrid();
})();
