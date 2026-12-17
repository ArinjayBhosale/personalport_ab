const projects = {
  eeg: { title: 'EEG-Based Motor Imagery Classification', summary: 'Developing an EEG-based motor-imagery classification pipeline using BCI Competition IV 2a data to distinguish imagined left- and right-hand movement.', details: ['Preprocesses multichannel EEG signals with MNE, including 8–30 Hz bandpass filtering, epoching, normalization, and artifact handling.', 'Extracts discriminative spatial features with Common Spatial Patterns (CSP).', 'Evaluates Logistic Regression, SVM, and Random Forest classifiers using accuracy, precision, recall, F1 score, and confusion matrices.'], tech: 'Python, MNE, signal processing, machine learning, Common Spatial Patterns' },
  components: { title: 'Mechanical Engineering Components & Machine Elements Reference Database', summary: 'Developed a structured Excel database cataloging more than 275 mechanical components across fasteners, gears, bearings, motors, springs, power transmission, joints, seals, and fluid-power systems.', details: ['Researches and documents component functions, materials, manufacturing processes, failure modes, applications, and relevant engineering standards.', 'Uses Excel Tables, data validation, filtering, conditional formatting, and categorization to create a searchable reference for mechanical-component selection and design.'], tech: 'Microsoft Excel, data validation, technical research, mechanical design' },
  cargo: { title: 'Three-Directional Access Cargo Carrier Design', summary: 'Designed and modeled a folding vehicle-mounted cargo carrier for wheelchair and mobility-device access.', details: ['Created the complete CAD assembly, including folding panels, hinge mechanisms, and a spring-loaded locking system.', 'Developed the bill of materials and detailed component breakdown to support assembly and manufacturability.', 'Collaborated with a four-person engineering team to evaluate concepts and develop a three-way flat-fold design that met dimensional, accessibility, and stowage requirements.'], tech: 'SOLIDWORKS, CAD assembly, bill of materials, mechanical design' }
};

const pages = {
  '/': () => `
    <p class="intro">Honors mechanical engineering student at the University of California, Riverside, focused on biomechanics and manufacturing. I work on mechanical design and EEG-based motor-imagery classification projects.</p>
    <h2>Explore</h2>
    <ul class="list"><li><a href="#/projects">View projects</a></li><li><a href="#/experience">Experience</a></li><li><a href="#/contact">Contact</a></li></ul>`,
  '/about': () => `
    <h1>About</h1><p>I am an honors mechanical engineering student at the University of California, Riverside with interests in biomechanics, manufacturing, mechanical design, and neurotechnology.</p>
    <h2>Education</h2><article class="entry"><h3>University of California, Riverside</h3><p>Bachelor's degree, Mechanical Engineering (Honors)</p><span class="meta">September 2025 – Present · Junior standing</span></article><article class="entry"><h3>Rancho Bernardo High School</h3><span class="meta">August 2021 – June 2025</span></article>
    <h2>Technical skills</h2><ul class="list"><li>Geometric Dimensioning &amp; Tolerancing</li><li>SOLIDWORKS</li><li>Adobe Illustrator and Adobe Photoshop</li><li>Microsoft Excel, Office, and Word</li><li>Google Docs, Drive, and Sheets</li><li>Team leadership</li></ul>
    <h2>Certifications</h2><ul class="list"><li>MATLAB Onramp — MathWorks, issued October 2026</li><li>Certified SOLIDWORKS Associate — SolidWorks Designer, issued March 2026</li></ul>`,
  '/projects': () => `<h1>Projects</h1><p>Selected engineering and research work.</p>${Object.entries(projects).map(([slug,p]) => `<article class="entry"><h3><a href="#/projects/${slug}">${p.title}</a></h3><p>${p.summary}</p><span class="tags">${p.tech}</span></article>`).join('')}`,
  '/experience': () => `<h1>Experience</h1><p>LinkedIn currently lists no professional, research, extracurricular, or leadership roles.</p>`,
  '/contact': () => `<h1>Contact</h1><p>I’m always glad to connect about engineering, research, and collaborative projects.</p><ul class="list"><li><a href="mailto:arinjay.bhosale@outlook.com">arinjay.bhosale@outlook.com</a></li><li><a href="https://www.linkedin.com/in/arinjay-bhosale/" target="_blank" rel="noreferrer">LinkedIn</a></li><li><a href="https://github.com/ArinjayBhosale" target="_blank" rel="noreferrer">GitHub</a></li></ul><form class="contact-form" id="contact-form"><label>Name<input name="name" required autocomplete="name"></label><label>Email<input name="email" type="email" required autocomplete="email"></label><label>Message<textarea name="message" required></textarea></label><button class="submit" type="submit">Send message</button><p class="form-note" aria-live="polite"></p></form>`
};

function projectPage(slug) {
  const p = projects[slug];
  if (!p) return notFound();
  return `<article class="case-study"><a class="back" href="#/projects">← All projects</a><h1>${p.title}</h1><p>${p.summary}</p><div class="placeholder">Project image / gallery placeholder<br>Replace with project images when ready.</div><section><h2>Overview</h2><p>${p.summary}</p></section><section><h2>Project details</h2><ul class="list">${p.details.map(detail => `<li>${detail}</li>`).join('')}</ul></section><section><h2>Skills &amp; tools</h2><p>${p.tech}</p></section></article>`;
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
