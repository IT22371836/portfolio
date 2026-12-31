import { projects, skills, publications } from './data/portfolio.js';

const motionReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');
const navLinks = [...document.querySelectorAll('.site-nav a')];

function closeMenu() {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
  document.body.classList.remove('menu-open');
}

menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  document.body.classList.toggle('menu-open', open);
});
navLinks.forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeMenu();
});
window.matchMedia('(min-width: 951px)').addEventListener('change', event => {
  if (event.matches) closeMenu();
});

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

const grid = document.getElementById('project-grid');
projects.forEach(project => {
  const card = element('article', 'project-card reveal');
  card.dataset.filters = project.filters.join(' ');
  const art = element('div', 'project-art');
  const preview = document.createElement('img');
  preview.src = project.image;
  preview.alt = project.imageAlt;
  preview.loading = 'lazy';
  preview.decoding = 'async';
  preview.width = 960;
  preview.height = 640;
  art.append(preview);
  const content = element('div', 'project-content');
  content.append(element('span', 'project-category', project.category), element('h3', '', project.name + ' — ' + project.subtitle), element('p', '', project.summary));
  const tags = element('div', 'project-tags');
  project.technologies.forEach(technology => tags.append(element('span', '', technology)));
  content.append(tags);
  if (project.url) {
    const link = element('a', 'project-link', project.url.startsWith('#') ? 'EXPLORE RESEARCH ↗' : 'VIEW REPOSITORY ↗');
    link.href = project.url;
    if (!project.url.startsWith('#')) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    link.setAttribute('aria-label', project.url.startsWith('#') ? 'Explore Weda.lk research' : 'View ' + project.name + ' repository');
    content.append(link);
  }
  card.append(art, content);
  grid.append(card);
});

const skillGrid = document.getElementById('skills-grid');
skills.forEach(group => {
  const block = element('article', 'skill-block reveal');
  const list = element('ul', 'skill-list');
  group.items.forEach(item => list.append(element('li', '', item)));
  block.append(element('h3', '', group.category), list);
  skillGrid.append(block);
});

const publicationGrid = document.getElementById('publication-grid');
publications.forEach((publication, index) => {
  const card = element('article', 'publication-card reveal');
  const top = element('div', 'publication-card-top');
  top.append(element('span', 'publication-number', String(index + 1).padStart(2, '0')), element('span', 'publication-conference', publication.conference));
  const status = element('span', 'publication-status', publication.status);
  const title = element('h3', '', publication.title);
  const detail = element('p', 'publication-venue', publication.venue + (publication.institution ? ' · ' + publication.institution : ''));
  const role = element('span', 'publication-role', publication.role);
  card.append(top, status, title, detail, role);
  publicationGrid.append(card);
});

const revealItems = document.querySelectorAll('.reveal');
if (!motionReduced.matches && 'IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
  revealItems.forEach(item => revealObserver.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('is-visible'));
}

const filters = [...document.querySelectorAll('.filter')];
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(filter => {
    const selected = filter === button;
    filter.classList.toggle('active', selected);
    filter.setAttribute('aria-pressed', String(selected));
  });
  const category = button.dataset.filter;
  grid.querySelectorAll('.project-card').forEach(card => {
    card.hidden = category !== 'all' && !card.dataset.filters.split(' ').includes(category);
  });
}));

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const activeId = entry.target.id === 'publications' ? 'research' : entry.target.id;
    navLinks.forEach(link => link.classList.toggle('active', link.hash === '#' + activeId));
  });
}, { rootMargin: '-30% 0px -55% 0px' });
document.querySelectorAll('main > section[id]').forEach(section => sectionObserver.observe(section));

const progress = document.querySelector('.scroll-progress');
let scrollTicking = false;
window.addEventListener('scroll', () => {
  if (scrollTicking) return;
  scrollTicking = true;
  requestAnimationFrame(() => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (scrollable > 0 ? window.scrollY / scrollable * 100 : 0) + '%';
    scrollTicking = false;
  });
}, { passive: true });

if (finePointer.matches && !motionReduced.matches) {
  const portrait = document.querySelector('[data-depth]');
  const hero = document.querySelector('.hero');
  hero.addEventListener('pointermove', event => {
    const x = (event.clientX / window.innerWidth - .5) * 10;
    const y = (event.clientY / window.innerHeight - .5) * 10;
    portrait.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
  }, { passive: true });
  hero.addEventListener('pointerleave', () => { portrait.style.transform = ''; });
}

document.getElementById('year').textContent = String(new Date().getFullYear());
