const sections = [...document.querySelectorAll('[data-section]')];
const navLinks = [...document.querySelectorAll('[data-nav-link]')];
const searchInput = document.querySelector('#section-search');
const searchStatus = document.querySelector('#search-status');

function setActiveSection(id) {
  navLinks.forEach((link) => {
    const isActive = link.getAttribute('href') === `#${id}`;
    link.classList.toggle('active', isActive);
    if (isActive) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

const observer = new IntersectionObserver((entries) => {
  const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
  if (visible[0]) setActiveSection(visible[0].target.id);
}, { rootMargin: '-18% 0px -68% 0px', threshold: [0, .25, .5, .75, 1] });

sections.forEach((section) => observer.observe(section));
setActiveSection(window.location.hash.slice(1) || sections[0]?.id);

searchInput?.addEventListener('input', (event) => {
  const query = event.target.value.trim().toLowerCase();
  let visibleCount = 0;
  sections.forEach((section) => {
    const matches = !query || section.dataset.searchable.includes(query);
    section.classList.toggle('is-hidden', !matches);
    if (matches) visibleCount += 1;
  });
  searchStatus.textContent = query ? `找到 ${visibleCount} 個分類` : '';
});
