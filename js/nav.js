const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav');

toggle.addEventListener('click', () => {
  nav.classList.toggle('open');
  const isOpen = nav.classList.contains('open');  //accessibility
  toggle.setAttribute('aria-expanded', isOpen);  //accessibility
});

// accessibility Esc button to close the menu
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.focus();
  }
});



document.addEventListener("DOMContentLoaded", function() {
  
  const path = window.location.pathname;
  
  // 1. CLEAR MEMORY IF WE ARE ON THE ROOT HOMEPAGE
  const isRootHomepage = path.endsWith('/') || path.endsWith('/index.html');
  
  if (isRootHomepage && !path.includes('/applications/')) {
    localStorage.removeItem('activeJobFolder');
  }

  // 2. SAVE MEMORY IF WE ARE IN A JOB FOLDER
  if (path.includes('/applications/')) {
    const parts = path.split('/applications/');
    if (parts.length > 1) {
      const jobFolder = parts[1].split('/')[0]; 
      localStorage.setItem('activeJobFolder', jobFolder);
    }
  }

  // 3. GET ELEMENTS AND MEMORY
  const savedJob = localStorage.getItem('activeJobFolder');
  
  // Grab ALL elements with the class (instead of just one ID)
  const resumeLinks = document.querySelectorAll('.js-nav-resume');
  const homeLinks = document.querySelectorAll('.js-nav-home');

  // 4. APPLY LOGIC TO RESUME LINKS
  if (savedJob && resumeLinks.length > 0) {
    resumeLinks.forEach(link => {
      if (path.includes('/applications/')) {
        link.href = 'resume.html';
      } else {
        link.href = `applications/${savedJob}/resume.html`;
      }
    });
  }

  // 5. APPLY LOGIC TO HOME LINKS
  if (savedJob && homeLinks.length > 0) {
    homeLinks.forEach(link => {
      if (path.includes('/applications/')) {
        link.href = 'index.html';
      } else {
        link.href = `applications/${savedJob}/index.html`;
      }
    });
  }
});