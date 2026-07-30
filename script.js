const slider = document.getElementById('compareSlider');
const afterImage = document.getElementById('compareAfter');
const handle = document.querySelector('.compare-handle');

if (slider && afterImage && handle) {
  const updateCompare = () => {
    const value = slider.value;
    afterImage.style.width = `${value}%`;
    handle.style.left = `${value}%`;
  };

  slider.addEventListener('input', updateCompare);
  updateCompare();
}

const reviewCards = Array.from(document.querySelectorAll('.review-card'));
const dots = Array.from(document.querySelectorAll('.dot'));

let activeIndex = 0;

const showReview = (index) => {
  reviewCards.forEach((card, cardIndex) => {
    card.classList.toggle('active', cardIndex === index);
  });

  dots.forEach((dot, dotIndex) => {
    dot.classList.toggle('is-active', dotIndex === index);
  });
};

if (reviewCards.length && dots.length) {
  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      activeIndex = Number(dot.dataset.index);
      showReview(activeIndex);
    });
  });

  setInterval(() => {
    activeIndex = (activeIndex + 1) % reviewCards.length;
    showReview(activeIndex);
  }, 5000);
}

const reveals = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.15 }
);

reveals.forEach((item) => observer.observe(item));
