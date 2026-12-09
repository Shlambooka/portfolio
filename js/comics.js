document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('comic-modal');
  if (!modal) return;

  const container = document.getElementById('comic-panels');
  const endCard = document.getElementById('comic-end-card');
  const endCardTitle = document.getElementById('end-card-title');
  const closeBtn = modal.querySelector('.comic-close');
  const prevBtn = modal.querySelector('.comic-nav-btn.prev');
  const nextBtn = modal.querySelector('.comic-nav-btn.next');
  const comicButtons = document.querySelectorAll('.comic-card');

  let currentSlideIndex = 0;
  let currentComicIndex = 0;
  let allPanels = [];

  const comicLibrary = {
    "patterns": {
      title: "People-Pleasing Patterns",
      panels: [
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P01_LMA_S1.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P01_LMA_S2.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P01_LMA_S3.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P01_LMA_S4.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P01_LMA_S5.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P01_LMA_S6.png"
      ]
    },
    "broken-trust": {
      title: "Broken Trust",
      panels: [
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P03_LWR_S1.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P03_LWR_S2.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P03_LWR_S3.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P03_LWR_S4.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P03_LWR_S5.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P03_LWR_S6.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P03_LWR_S7.png"
      ]
    },
    "big-love": {
      title: "Big Love",
      panels: [
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P04_RCN_S1.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P04_RCN_S2.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P04_RCN_S3.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P04_RCN_S4.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P04_RCN_S5.png"
      ]
    },
    "overwhelmed-owl": {
      title: "Overwhelmed Owl",
      panels: [
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P05_OWLPoem_S1.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P05_OWLPoem_S2.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P05_OWLPoem_S3.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P05_OWLPoem_S4.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P05_OWLPoem_S5.png"
      ]
    },
    "dear-diary": {
      title: "Dear Diary",
      panels: [
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P06_OWL_S1.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P06_OWL_S2.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P06_OWL_S3.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P06_OWL_S4.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P06_OWL_S05.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P06_OWL_S06.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P06_OWL_S07.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P06_OWL_S08.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P06_OWL_S09.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P06_OWL_S10.png"
      ]
    },
    "coping-mechanism": {
      title: "Coping Mechanism",
      panels: [
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P07_LWR_S01.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P07_LWR_S02.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P07_LWR_S03.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P07_LWR_S04.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P07_LWR_S05.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P07_LWR_S06.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P07_LWR_S07.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P07_LWR_S08.png"
      ]
    },
    "hey-beautiful": {
      title: "Hey, Beautiful",
      panels: [
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P08_MOON_S01.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P08_MOON_S02.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P08_MOON_S03.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P08_MOON_S04.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P08_MOON_S05.png"
      ]
    },
    "fog": {
      title: "Fear, Obligation & Guilt",
      panels: [
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P09_LMA_S01.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P09_LMA_S02.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P09_LMA_S03.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P09_LMA_S04.png"
      ]
    },
    "dear-diary-2": {
      title: "Dear Diary 2",
      panels: [
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P10_OWL_S1.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P10_OWL_S2.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P10_OWL_S3.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P10_OWL_S4.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P10_OWL_S5.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P10_OWL_S6.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P10_OWL_S7.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P10_OWL_S8.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P10_OWL_S9.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P10_OWL_S10.png"
      ]
    },
    "boundaries": {
      title: "Boundaries",
      panels: [
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P11_LWR_Poem.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P11_LWR_S02.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P11_LWR_S03.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P11_LWR_S04.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P11_LWR_S05.png"
      ]
    },
    "why": {
      title: "Why People-Please?",
      panels: [
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P13_LMA_S01.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P13_LMA_S02.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P13_LMA_S03.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P13_LMA_S04.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P13_LMA_S05.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P13_LMA_S06.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P13_LMA_S07.png"
      ]
    },
    "avoid-conflict": {
      title: "Avoid Conflict",
      panels: [
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P16_LWR_S01.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P16_LWR_S02.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P16_LWR_S03.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P16_LWR_S04.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P16_LWR_S05.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P16_LWR_S06.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P16_LWR_S07.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P16_LWR_S08.png",
        "images/research-gallery/people-pleasing-comic/LMA_WormMoon2024_P16_LWR_S09.png"
      ]
    }
  };

  const comicOrder = [...comicButtons].map(btn => btn.getAttribute('data-story'));

  // Helper function to build panels and jump to a specific index
  function buildPanels(comicId, startAtIndex = 0) {
    const comic = comicLibrary[comicId];
    if (!comic) return;

    container.innerHTML = '';
    endCard.classList.remove('active');
    allPanels = comic.panels;
    currentSlideIndex = startAtIndex;

    allPanels.forEach((src, index) => {
      const img = document.createElement('img');
      img.src = src;
      img.alt = `${comic.title} - Panel ${index + 1}`; 
      
      if (index === currentSlideIndex) {
        img.classList.add('active');
      }
      container.appendChild(img);
    });
  }

  function showEndCard() {
    const nextComicId = comicOrder[currentComicIndex + 1];
    
    if (nextComicId && comicLibrary[nextComicId]) {
      endCardTitle.textContent = `Up Next: ${comicLibrary[nextComicId].title}`;
    } else {
      endCardTitle.textContent = "You've read them all!";
    }
    
    endCard.classList.add('active');
  }

  function updateSlide() {
    const images = container.querySelectorAll('img');
    
    images.forEach(img => img.classList.remove('active'));
    
    if (images[currentSlideIndex]) {
      images[currentSlideIndex].classList.add('active');
    }
  }

  // ==========================================
  // UPDATED PREV BUTTON LOGIC
  // ==========================================
  prevBtn.addEventListener('click', () => {
    // 1. If on End Card, go back to the last panel of the current comic
    if (endCard.classList.contains('active')) {
      endCard.classList.remove('active');
      return;
    }

    // 2. If on the first panel, go to the PREVIOUS comic
    if (currentSlideIndex === 0) {
      if (currentComicIndex > 0) {
        currentComicIndex--;
        const prevComicId = comicOrder[currentComicIndex];
        const prevComic = comicLibrary[prevComicId];
        
        // Load the previous comic, but jump to its last panel
        buildPanels(prevComicId, prevComic.panels.length - 1);
      }
      return;
    }

    // 3. Otherwise, just go back a panel
    currentSlideIndex--;
    updateSlide();
  });

  nextBtn.addEventListener('click', () => {
    if (endCard.classList.contains('active')) {
      currentComicIndex++;
      const nextComicId = comicOrder[currentComicIndex];
      
      if (nextComicId) {
        endCard.classList.remove('active');
        buildPanels(nextComicId);
      }
      return;
    }

    if (currentSlideIndex < allPanels.length - 1) {
      currentSlideIndex++;
      updateSlide();
    } else {
      showEndCard();
    }
  });

  comicButtons.forEach(button => {
    button.addEventListener('click', () => {
      const storyId = button.getAttribute('data-story');
      currentComicIndex = comicOrder.indexOf(storyId);
      buildPanels(storyId);
      
      modal.hidden = false;
      document.body.style.overflow = 'hidden'; 
    });
  });

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = ''; 
  }

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  
  document.addEventListener('keydown', (e) => {
    if (modal.hidden) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowRight') nextBtn.click();
    if (e.key === 'ArrowLeft') prevBtn.click();
  });
});