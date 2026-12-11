// --- MENU TOGGLE & ACCESSIBILITY ---
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    const isOpen = nav.classList.contains('open');  
    toggle.setAttribute('aria-expanded', isOpen);  
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav && nav.classList.contains('open')) {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.focus();
  }
});

// --- JOB FOLDER LOGIC ---

document.addEventListener("DOMContentLoaded", function() {
  const path = window.location.pathname;
  const urlParams = new URLSearchParams(window.location.search);
  
  // 1. Find out the job folder (from URL tag OR physical folder path)
  let jobFolder = urlParams.get('job');
  if (!jobFolder && path.includes('/applications/')) {
    const parts = path.split('/applications/');
    if (parts.length > 1) {
      jobFolder = parts[1].split('/')[0];
    }
  }

  // 2. Update the Home and Resume links if we are in a job folder
  if (jobFolder) {
    const resumeLinks = document.querySelectorAll('.js-nav-resume');
    const homeLinks = document.querySelectorAll('.js-nav-home');
    const isInsideFolder = path.includes('/applications/');

    resumeLinks.forEach(link => {
      link.href = isInsideFolder ? 'resume.html' : `applications/${jobFolder}/resume.html?job=${jobFolder}`;
    });

    homeLinks.forEach(link => {
      link.href = isInsideFolder ? 'index.html' : `applications/${jobFolder}/index.html?job=${jobFolder}`;
    });
  }
});

// 3. Pass the tag to the next page when ANY link is clicked
document.addEventListener("click", function(e) {
  const link = e.target.closest('a');
  
  if (link && link.getAttribute('href')) {
    const href = link.getAttribute('href');
    
    const path = window.location.pathname;
    const urlParams = new URLSearchParams(window.location.search);
    let job = urlParams.get('job');
    
    // If no ?job= tag in URL, check if we are physically inside the applications folder
    if (!job && path.includes('/applications/')) {
      const parts = path.split('/applications/');
      if (parts.length > 1) {
        job = parts[1].split('/')[0];
      }
    }

    // Intercept the click and add the tag if we have a job folder
    if (job && !href.startsWith('mailto:') && !href.startsWith('tel:') && !href.startsWith('#') && !href.includes('job=')) {
      e.preventDefault();
      const separator = href.includes('?') ? '&' : '?';
      window.location.href = href + separator + 'job=' + job;
    }
  }
});