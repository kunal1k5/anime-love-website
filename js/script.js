/* ============================================
   ANIME LOVE WEBSITE - JAVASCRIPT
   Animations, Interactions, Confetti & Effects
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
  initializeAnimations();
  initializeCountdown();
  initializeForm();
  initializeScrollReveal();
});

/* ============================================
   SCROLL ANIMATIONS
   ============================================ */

function initializeScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = getAnimationForElement(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.timeline-item, .plan-card, .gallery-item').forEach(el => {
    observer.observe(el);
  });
}

function getAnimationForElement(el) {
  if (el.classList.contains('timeline-item')) {
    return el.classList.contains('timeline-item:nth-child(even)') 
      ? 'slideInRight 0.8s ease-out' 
      : 'slideInLeft 0.8s ease-out';
  }
  return 'fadeInUp 0.8s ease-out';
}

/* ============================================
   COUNTDOWN TIMER
   ============================================ */

function initializeCountdown() {
  const countdownElement = document.getElementById('countdown-timer');
  if (!countdownElement) return;

  // Set target date to next Valentine's Day or next important date
  let targetDate = new Date();
  if (targetDate.getMonth() < 1 || (targetDate.getMonth() === 1 && targetDate.getDate() < 14)) {
    targetDate.setFullYear(targetDate.getFullYear());
  } else {
    targetDate.setFullYear(targetDate.getFullYear() + 1);
  }
  targetDate.setMonth(1);
  targetDate.setDate(14);

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate.getTime() - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');

    if (distance < 0) {
      countdownElement.innerHTML = '<h3>Happy Valentine\'s Day! ❤️</h3>';
    }
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

/* ============================================
   FORM SUBMISSION & CONFETTI
   ============================================ */

function initializeForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    // Simple validation
    if (name.trim() === '' || email.trim() === '' || message.trim() === '') {
      alert('💌 Please fill in all fields!');
      return;
    }

    // Trigger confetti
    createConfetti();
    
    // Reset form
    form.reset();
    
    // Show success message
    showSuccessMessage();
  });
}

function createConfetti() {
  const confettiCount = 50;
  const colors = ['#ffd6e8', '#ff8fab', '#d4a5ff', '#ffb6c1', '#fff5f7'];

  for (let i = 0; i < confettiCount; i++) {
    const confetti = document.createElement('div');
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    confetti.style.position = 'fixed';
    confetti.style.width = Math.random() * 20 + 5 + 'px';
    confetti.style.height = confetti.style.width;
    confetti.style.backgroundColor = color;
    confetti.style.left = Math.random() * 100 + '%';
    confetti.style.top = '-10px';
    confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
    confetti.style.pointerEvents = 'none';
    confetti.style.zIndex = '9999';
    
    document.body.appendChild(confetti);

    const duration = Math.random() * 2 + 2;
    const animation = confetti.animate([
      {
        transform: 'translateY(0) translateX(0) rotate(0deg)',
        opacity: 1
      },
      {
        transform: `translateY(${window.innerHeight}px) translateX(${Math.random() * 200 - 100}px) rotate(${Math.random() * 720}deg)`,
        opacity: 0
      }
    ], {
      duration: duration * 1000,
      easing: 'ease-in'
    });

    animation.onfinish = () => confetti.remove();
  }
}

function showSuccessMessage() {
  const message = document.createElement('div');
  message.innerHTML = '💌 Thank you! Your message has been sent with love! 💕';
  message.style.cssText = `
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: linear-gradient(135deg, #ffd6e8, #e8d5f2);
    color: #ff8fab;
    padding: 2rem;
    border-radius: 20px;
    font-size: 1.2rem;
    font-weight: 600;
    z-index: 10000;
    box-shadow: 0 20px 60px rgba(255, 105, 180, 0.3);
    text-align: center;
    animation: fadeInDown 0.5s ease-out;
  `;

  document.body.appendChild(message);

  setTimeout(() => {
    message.style.animation = 'fadeInUp 0.5s ease-out';
    setTimeout(() => message.remove(), 500);
  }, 2000);
}

/* ============================================
   RANDOM HEART POP ANIMATION (Gallery Hover)
   ============================================ */

function createHeartPops(x, y) {
  for (let i = 0; i < 5; i++) {
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.style.position = 'fixed';
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    heart.style.fontSize = '2rem';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '1000';

    const angle = (Math.PI * 2 * i) / 5;
    const distance = 80;
    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance;

    document.body.appendChild(heart);

    const animation = heart.animate([
      { opacity: 1, transform: 'translate(0, 0) scale(1)' },
      { opacity: 0, transform: `translate(${tx}px, ${ty}px) scale(0.5)` }
    ], {
      duration: 600,
      easing: 'ease-out'
    });

    animation.onfinish = () => heart.remove();
  }
}

/* ============================================
   SPARKLE EFFECT ON SCROLL
   ============================================ */

function createSparkles(x, y) {
  const sparkle = document.createElement('div');
  sparkle.innerHTML = '✨';
  sparkle.style.position = 'fixed';
  sparkle.style.left = x + 'px';
  sparkle.style.top = y + 'px';
  sparkle.style.fontSize = '1.5rem';
  sparkle.style.pointerEvents = 'none';
  sparkle.style.zIndex = '900';

  document.body.appendChild(sparkle);

  const animation = sparkle.animate([
    { opacity: 1, transform: 'translate(0, 0) scale(1)' },
    { opacity: 0, transform: 'translate(0, -50px) scale(0)' }
  ], {
    duration: 1000,
    easing: 'ease-out'
  });

  animation.onfinish = () => sparkle.remove();
}

/* ============================================
   GENERAL ANIMATIONS INITIALIZATION
   ============================================ */

function initializeAnimations() {
  // Add sparkles on mouse move (optional effect)
  let lastSparkleTime = 0;
  document.addEventListener('mousemove', (e) => {
    const now = Date.now();
    if (now - lastSparkleTime > 100 && Math.random() > 0.7) {
      createSparkles(e.clientX, e.clientY);
      lastSparkleTime = now;
    }
  });

  // Gallery item pop hearts on hover
  const galleryItems = document.querySelectorAll('.gallery-item');
  galleryItems.forEach(item => {
    item.addEventListener('mouseenter', function(e) {
      const rect = this.getBoundingClientRect();
      createHeartPops(rect.left + rect.width / 2, rect.top + rect.height / 2);
    });
  });

  // Add smooth scroll behavior for navigation
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href !== '#') {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });
}

/* ============================================
   UTILITY FUNCTIONS
   ============================================ */

// Add animation delay to elements
function addAnimationDelay(selector, baseDelay = 0.1) {
  const elements = document.querySelectorAll(selector);
  elements.forEach((el, index) => {
    el.style.animationDelay = (baseDelay * (index + 1)) + 's';
  });
}
