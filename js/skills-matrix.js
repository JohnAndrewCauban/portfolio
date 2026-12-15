/**
 * Modular Interactive Core Skills — Emerald Glassmorphic Bento (v1.0.8)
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

  const SKILLS = [
    // Languages (7)
    {
      id: 'java',
      name: 'Java (17+)',
      group: 'languages',
      category: 'Languages · Backend & Systems',
      icon: `${DEVICON}java/java-original.svg`,
      desc: 'Primary language for backend APIs, system utilities, Android apps, and low-level memory tools.',
      projects: ['project-zentrainer', 'project-bandspace']
    },
    {
      id: 'python',
      name: 'Python',
      group: 'languages',
      category: 'Languages · Web & Scripting',
      icon: `${DEVICON}python/python-original.svg`,
      desc: 'Used for Django full-stack web backends, relational data modeling, and rapid scripting.',
      projects: ['project-aercs', 'project-trancit']
    },
    {
      id: 'typescript',
      name: 'TypeScript',
      group: 'languages',
      category: 'Languages · Typed Frontend',
      icon: `${DEVICON}typescript/typescript-original.svg`,
      desc: 'Type-safe UI components, structured API contracts, and maintainable React applications.',
      projects: []
    },
    {
      id: 'javascript',
      name: 'JavaScript',
      group: 'languages',
      category: 'Languages · Web & ServiceNow',
      icon: `${DEVICON}javascript/javascript-original.svg`,
      desc: 'Client scripts, ServiceNow server business rules, interactive DOM logic, and web applications.',
      projects: ['project-citelle']
    },
    {
      id: 'kotlin',
      name: 'Kotlin',
      group: 'languages',
      category: 'Languages · Android',
      icon: `${DEVICON}kotlin/kotlin-original.svg`,
      desc: 'Modern Android mobile development paired with Jetpack Compose.',
      projects: []
    },
    {
      id: 'cpp',
      name: 'C / C++',
      group: 'languages',
      category: 'Languages · Systems',
      icon: `${DEVICON}cplusplus/cplusplus-original.svg`,
      desc: 'Foundational systems programming, memory addressing, and algorithmic problem solving.',
      projects: []
    },
    {
      id: 'sql',
      name: 'SQL',
      group: 'languages',
      category: 'Languages · Relational Data',
      svgKey: 'sql',
      desc: 'Relational schema design, multi-table queries, indexing, and row-level authorization policies.',
      projects: ['project-aercs', 'project-bandspace', 'project-trancit']
    },

    // Backend (6)
    {
      id: 'spring-boot',
      name: 'Spring Boot 3',
      group: 'backend',
      category: 'Backend Framework',
      icon: `${DEVICON}spring/spring-original.svg`,
      desc: 'Structured enterprise Java REST services, layered controllers, and service architecture.',
      projects: []
    },
    {
      id: 'spring-security',
      name: 'Spring Security (JWT / RBAC)',
      group: 'backend',
      category: 'Backend · Auth & Access Control',
      icon: `${DEVICON}spring/spring-original.svg`,
      desc: 'Stateless JWT authentication filters and role-based access control (RBAC) guards.',
      projects: []
    },
    {
      id: 'spring-jpa',
      name: 'Spring Data JPA',
      group: 'backend',
      category: 'Backend · ORM & Persistence',
      icon: `${DEVICON}spring/spring-original.svg`,
      desc: 'Entity relationships, repository abstractions, and clean transactional persistence.',
      projects: []
    },
    {
      id: 'rest-apis',
      name: 'RESTful APIs',
      group: 'backend',
      category: 'Backend Architecture',
      svgKey: 'api',
      desc: 'Designing clean JSON endpoints, validation workflows, and frontend-backend integrations.',
      projects: ['project-aercs', 'project-citelle']
    },
    {
      id: 'servicenow',
      name: 'ServiceNow (Scoped Apps, Business Rules)',
      group: 'backend',
      category: 'Enterprise Cloud · ServiceNow',
      svgKey: 'servicenow',
      desc: 'Scoped application architecture, GlideRecord business rules, approval flows, and RBAC.',
      projects: ['project-citelle']
    },
    {
      id: 'django',
      name: 'Django',
      group: 'backend',
      category: 'Backend Web Framework',
      icon: `${DEVICON}django/django-plain.svg`,
      desc: 'Relational models, authentication views, and structured backend logic for full-stack apps.',
      projects: ['project-aercs', 'project-trancit']
    },

    // Frontend & UI (7)
    {
      id: 'react',
      name: 'React.js',
      group: 'frontend',
      category: 'Frontend Library',
      icon: `${DEVICON}react/react-original.svg`,
      desc: 'Component-driven institutional dashboards, interactive repositories, and state management.',
      projects: ['project-aercs']
    },
    {
      id: 'react-router',
      name: 'React Router',
      group: 'frontend',
      category: 'Frontend Routing',
      icon: `${DEVICON}reactrouter/reactrouter-original.svg`,
      desc: 'Multi-view single-page navigation and protected role-based routes.',
      projects: ['project-aercs']
    },
    {
      id: 'tailwind',
      name: 'Tailwind CSS',
      group: 'frontend',
      category: 'Frontend Styling',
      icon: `${DEVICON}tailwindcss/tailwindcss-original.svg`,
      desc: 'Utility-first responsive layouts, clean component spacing, and consistent design tokens.',
      projects: ['project-aercs']
    },
    {
      id: 'html-css',
      name: 'HTML5 / CSS3',
      group: 'frontend',
      category: 'Frontend Fundamentals',
      icon: `${DEVICON}html5/html5-original.svg`,
      desc: 'Semantic markup, CSS Grid/Flexbox layouts, 3D animations, and responsive web UI.',
      projects: ['project-trancit']
    },
    {
      id: 'android-studio',
      name: 'Android Studio',
      group: 'frontend',
      category: 'Mobile Platform',
      icon: `${DEVICON}androidstudio/androidstudio-original.svg`,
      desc: 'Building companion Android views and SQLite-backed mobile reservation workflows.',
      projects: ['project-bandspace']
    },
    {
      id: 'jetpack-compose',
      name: 'Jetpack Compose',
      group: 'frontend',
      category: 'Declarative Android UI',
      icon: `${DEVICON}jetpackcompose/jetpackcompose-original.svg`,
      desc: 'Declarative Kotlin UI components and reactive state layouts for Android.',
      projects: []
    },
    {
      id: 'service-portal',
      name: 'ServiceNow Service Portal',
      group: 'frontend',
      category: 'Enterprise UI · ServiceNow',
      svgKey: 'portal',
      desc: 'Custom ServiceNow reservation portals and user-facing booking interfaces.',
      projects: ['project-citelle']
    },

    // Data & Tools (7)
    {
      id: 'postgresql',
      name: 'PostgreSQL',
      group: 'data',
      category: 'Data & Storage · RDBMS',
      icon: `${DEVICON}postgresql/postgresql-original.svg`,
      desc: 'Structured institutional schemas, relational integrity, and Row-Level Security (RLS).',
      projects: ['project-aercs']
    },
    {
      id: 'supabase',
      name: 'Supabase (Database & Storage)',
      group: 'data',
      category: 'Data & Storage · BaaS',
      icon: `${DEVICON}supabase/supabase-original.svg`,
      desc: 'Managed PostgreSQL, authentication, bucket file storage, and RLS authorization.',
      projects: ['project-aercs']
    },
    {
      id: 'mysql',
      name: 'MySQL',
      group: 'data',
      category: 'Data & Storage · RDBMS',
      icon: `${DEVICON}mysql/mysql-original.svg`,
      desc: 'Relational tables, transactional CRUD queries, and application database management.',
      projects: []
    },
    {
      id: 'git',
      name: 'Git & GitHub',
      group: 'data',
      category: 'Tools · Version Control',
      icon: `${DEVICON}git/git-original.svg`,
      desc: 'Branching workflows, pull requests, and collaborative codebase management across all projects.',
      projects: ['project-zentrainer', 'project-aercs', 'project-citelle', 'project-bandspace', 'project-trancit']
    },
    {
      id: 'docker',
      name: 'Docker',
      group: 'data',
      category: 'Tools · Containers',
      icon: `${DEVICON}docker/docker-original.svg`,
      desc: 'Containerized local development and reproducible backend service environments.',
      projects: []
    },
    {
      id: 'postman',
      name: 'Postman',
      group: 'data',
      category: 'Tools · API Testing',
      icon: `${DEVICON}postman/postman-original.svg`,
      desc: 'Testing REST endpoints, auth headers, request payloads, and error handling.',
      projects: []
    },
    {
      id: 'qa-testing',
      name: 'QA Test Engineering',
      group: 'data',
      category: 'Tools · Quality Assurance',
      svgKey: 'qa',
      desc: 'Structured test cases, edge-case validation, and end-to-end verification before release.',
      projects: []
    }
  ];

  const catPills = document.querySelectorAll('.skills-cat-pill');
  const chipCloud = document.getElementById('skillsChipCloud');
  const spotlightContent = document.getElementById('spotlightContent');
  const spotlightHalo = document.getElementById('spotlightIconHalo');
  const spotlightCat = document.getElementById('spotlightCatBadge');
  const spotlightTitle = document.getElementById('spotlightTitle');
  const spotlightDesc = document.getElementById('spotlightDesc');
  const spotlightUsedLabel = document.getElementById('spotlightUsedLabel');
  const spotlightProjectPills = document.getElementById('spotlightProjectPills');

  if (!chipCloud || !spotlightContent) return;

  let activeGroup = 'all';
  let activeSkillId = SKILLS[0].id;

  function renderIcon(item) {
    if (item.svgKey && SVG_ICONS[item.svgKey]) {
      return SVG_ICONS[item.svgKey];
    }
    return `<img src="${item.icon}" alt="" loading="lazy" />`;
  }

  function renderSpotlight(item) {
    spotlightContent.classList.remove('is-updating');
    void spotlightContent.offsetWidth;
    spotlightContent.classList.add('is-updating');

    spotlightHalo.innerHTML = renderIcon(item);
    spotlightCat.textContent = item.category;
    spotlightTitle.textContent = item.name;
    spotlightDesc.textContent = item.desc;

    spotlightProjectPills.innerHTML = '';
    if (item.projects && item.projects.length > 0) {
      spotlightUsedLabel.textContent = 'Used in Selected Projects';
      item.projects.forEach((projId) => {
        const meta = PROJECTS_META[projId];
        if (!meta) return;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'spotlight-project-btn';
        btn.innerHTML = `<span>${meta.label}</span><span aria-hidden="true">&#8599;</span>`;
        btn.addEventListener('click', () => {
          if (typeof window.__setDeckIndex === 'function') {
            window.__setDeckIndex(meta.deckIndex);
          }
          if (typeof window.__openProjectModal === 'function') {
            window.__openProjectModal(projId);
          }
        });
        spotlightProjectPills.appendChild(btn);
      });
    } else {
      spotlightUsedLabel.textContent = 'Engineering Toolkit';
      const note = document.createElement('span');
      note.className = 'spotlight-toolkit-note';
      note.textContent = 'Part of my core development & coursework stack.';
      spotlightProjectPills.appendChild(note);
    }
  }

  function renderChips() {
    const visibleSkills = activeGroup === 'all' ? SKILLS : SKILLS.filter((s) => s.group === activeGroup);
    if (!visibleSkills.some((s) => s.id === activeSkillId) && visibleSkills.length > 0) {
      activeSkillId = visibleSkills[0].id;
    }

    chipCloud.innerHTML = '';
    visibleSkills.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `vibe-skill-chip${item.id === activeSkillId ? ' active' : ''}`;
      btn.setAttribute('data-skill-id', item.id);
      const hasProjectsDot = item.projects && item.projects.length > 0 ? '<span class="chip-dot" title="Used in showcase projects"></span>' : '';
      const djangoCls = item.id === 'django' ? ' chip-icon-django' : '';
      btn.innerHTML = `
        <span class="chip-icon${djangoCls}">${renderIcon(item)}</span>
        <span>${item.name}</span>
        ${hasProjectsDot}
      `;
      btn.addEventListener('click', () => {
        if (activeSkillId === item.id) return;
        activeSkillId = item.id;
        chipCloud.querySelectorAll('.vibe-skill-chip').forEach((c) => {
          c.classList.toggle('active', c.getAttribute('data-skill-id') === activeSkillId);
        });
        renderSpotlight(item);
      });
      chipCloud.appendChild(btn);
    });

    const selected = visibleSkills.find((s) => s.id === activeSkillId) || visibleSkills[0];
    if (selected) renderSpotlight(selected);
  }

  catPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const nextGroup = pill.getAttribute('data-skills-group') || 'all';
      if (nextGroup === activeGroup) return;
      activeGroup = nextGroup;
      catPills.forEach((p) => p.classList.toggle('active', p.getAttribute('data-skills-group') === activeGroup));
      renderChips();
    });
  });

  renderChips();
})();
