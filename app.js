const projects = {
  formula: { title: 'Formula SAE', summary: 'A student race-car engineering project focused on iterative design, manufacturing, and team-based problem solving.', tech: 'CAD, machining, FEA, systems engineering' },
  compression: { title: 'Compression Mold Design', summary: 'A mold-design study exploring manufacturability, tolerances, material flow, and practical fabrication constraints.', tech: 'SolidWorks, DFM, technical drawings' },
  eeg: { title: 'EEG Motor Imagery Classification', summary: 'A research project investigating the classification of motor-imagery signals for neurotechnology applications.', tech: 'Python, signal processing, machine learning' }
};

const pages = {
  '/': () => `
    <p class="intro">Mechanical engineering student interested in engineering design, biomechanics, and neurotechnology. I enjoy solving real-world problems through research, CAD design, and hands-on engineering.</p>
    <h2>Explore</h2>
    <ul class="list"><li><a href="#/projects">View projects</a></li><li><a href="#/experience">Experience</a></li><li><a href="#/contact">Contact</a></li></ul>`,
  '/about': () => `
    <h1>About</h1><p>I’m interested in the practical work behind useful, well-considered products and systems.</p>
    <h2>Interests</h2><ul class="list"><li>Product design</li><li>Biomechanics</li><li>Neurotechnology</li><li>CAD</li><li>Engineering research</li></ul>
    <h2>Outside of work</h2><ul class="list"><li>Weightlifting</li><li>Running</li><li>Making music</li><li>Learning about neuroscience</li></ul>`,
  '/projects': () => `<h1>Projects</h1><p>Selected engineering and research work.</p>${Object.entries(projects).map(([slug,p]) => `<article class="entry"><h3><a href="#/projects/${slug}">${p.title}</a></h3><p>${p.summary}</p><span class="tags">${p.tech}</span></article>`).join('')}`,
  '/experience': () => `<h1>Experience</h1><p>Roles and teams that have shaped how I approach engineering work.</p><article class="entry"><h3>Research Assistant</h3><p>Placeholder for laboratory, university, or research organization. Add a concise description of your focus and contributions here.</p><span class="meta">Month Year - Present</span></article><article class="entry"><h3>Formula SAE Team Member</h3><p>Placeholder for team, subsystem, and hands-on responsibilities. Add the problems you helped solve and the tools you used.</p><span class="meta">Month Year - Month Year</span></article>`,
  '/contact': () => `<h1>Contact</h1><p>I’m always glad to connect about engineering, research, and collaborative projects.</p><ul class="list"><li><a href="mailto:your.email@example.com">Email</a></li><li><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</a></li><li><a href="https://github.com/" target="_blank" rel="noreferrer">GitHub</a></li></ul><form class="contact-form" id="contact-form"><label>Name<input name="name" required autocomplete="name"></label><label>Email<input name="email" type="email" required autocomplete="email"></label><label>Message<textarea name="message" required></textarea></label><button class="submit" type="submit">Send message</button><p class="form-note" aria-live="polite"></p></form>`
};

function projectPage(slug) {
  const p = projects[slug];
  if (!p) return notFound();
  return `<article class="case-study"><a class="back" href="#/projects">← All projects</a><h1>${p.title}</h1><p>${p.summary}</p><div class="placeholder">Project image / gallery placeholder<br>Replace with project images when ready.</div><section><h2>Overview</h2><p>Replace this short project summary with the context, role, and scope of the work.</p></section><section><h2>Problem</h2><p>Describe the engineering challenge or research question this project addressed.</p></section><section><h2>Design process</h2><p>Document research, ideation, analysis, prototyping, and testing in your own words.</p></section><section><h2>Engineering challenges</h2><p>Explain the technical constraints, tradeoffs, and decisions that mattered.</p></section><section><h2>Results</h2><p>Add outcomes, performance measures, and what changed because of the work.</p></section><section><h2>Skills learned</h2><p>${p.tech}</p></section></article>`;
}

function notFound() { return `<h1>Page not found</h1><p><a href="#/">Return home</a></p>`; }
function render() {
  const path = location.hash.slice(1) || '/';
  const page = path.startsWith('/projects/') ? () => projectPage(path.split('/').pop()) : pages[path] || notFound;
  document.querySelector('#app').innerHTML = page();
  document.querySelectorAll('nav a').forEach(a => a.toggleAttribute('aria-current', a.getAttribute('href') === `#${path}`));
  document.querySelector('#site-nav').classList.remove('open'); document.querySelector('.menu-toggle').setAttribute('aria-expanded', 'false');
  document.querySelector('#app').focus({preventScroll:true}); window.scrollTo(0, 0);
  const form = document.querySelector('#contact-form');
  if (form) form.addEventListener('submit', event => { event.preventDefault(); form.querySelector('.form-note').textContent = 'This demo form is ready to connect to your preferred email or form service.'; });
}

const root = document.documentElement;
const savedTheme = localStorage.getItem('theme');
if (savedTheme) root.dataset.theme = savedTheme;
function updateThemeLabel() { document.querySelector('.theme-toggle').textContent = root.dataset.theme === 'dark' ? 'Light' : 'Dark'; }
document.querySelector('.theme-toggle').addEventListener('click', () => { root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; localStorage.setItem('theme', root.dataset.theme); updateThemeLabel(); });
document.querySelector('.menu-toggle').addEventListener('click', () => { const nav = document.querySelector('#site-nav'); const open = nav.classList.toggle('open'); document.querySelector('.menu-toggle').setAttribute('aria-expanded', String(open)); });
document.querySelector('#year').textContent = new Date().getFullYear(); updateThemeLabel();
window.addEventListener('hashchange', render); render();
