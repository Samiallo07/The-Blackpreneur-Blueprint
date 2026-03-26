document.addEventListener('DOMContentLoaded', function() {
  // Smooth scrolling for in-page anchors
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href && href.length > 1) {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'start' 
          });
        }
      }
    });
  });

  // Price animation
  const priceSection = document.querySelector('.price-section');
  if (priceSection) {
    const priceObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-price');
          priceObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    priceObserver.observe(priceSection);
  }

  // Pulse animation for CTA button
  const ctaButton = document.querySelector('.cta-button');
  if (ctaButton) {
    const pulseInterval = setInterval(() => {
      ctaButton.classList.add('pulse');
      setTimeout(() => {
        ctaButton.classList.remove('pulse');
      }, 1000);
    }, 8000);

    // Cleanup on unmount
    window.addEventListener('beforeunload', () => {
      clearInterval(pulseInterval);
    });
  }

  // Blueprint image hover effects
  const blueprintImage = document.querySelector('.blueprint-image');
  if (blueprintImage) {
    const boxLid = document.querySelector('.box-lid');
    
    const handleMouseEnter = () => {
      blueprintImage.style.transform = 'translateZ(30px) scale(1.05)';
      if (boxLid) boxLid.style.transform = 'translateZ(15px) rotateX(-10deg)';
    };
    
    const handleMouseLeave = () => {
      blueprintImage.style.transform = 'translateZ(20px)';
      if (boxLid) boxLid.style.transform = 'translateZ(10px)';
    };
    
    blueprintImage.addEventListener('mouseenter', handleMouseEnter);
    blueprintImage.addEventListener('mouseleave', handleMouseLeave);
    
    // Cleanup
    blueprintImage.removeEventListener('mouseenter', handleMouseEnter);
    blueprintImage.removeEventListener('mouseleave', handleMouseLeave);
  }

  // Animate achievement numbers
  const achievements = document.querySelectorAll('.achievement-number');
  achievements.forEach(achievement => {
    const text = achievement.textContent.trim();
    const target = parseInt(text.replace(/[^0-9]/g, ''));
    if (!isNaN(target)) {
      animateValue(achievement, 0, target, 1500);
    }
  });

  // Signature hover effect
  const signature = document.querySelector('.author-signature');
  if (signature) {
    signature.addEventListener('mouseenter', () => {
      signature.style.transform = 'translateY(-5px)';
    });
    
    signature.addEventListener('mouseleave', () => {
      signature.style.transform = 'translateY(0)';
    });
  }

  // Number animation function
  function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const value = Math.floor(progress * (end - start) + start);
      element.textContent = value + (element.textContent.includes('%') ? '%' : '+');
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }

  // Scroll reveal animations
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.achievement-item, .feature, .step, .testimonial-card, .author-wrapper, .about-columns').forEach(el => {
    el.classList.add('reveal');
    revealObserver.observe(el);
  });

  // Testimonial counter animation
  const counter = document.querySelector('.counter');
  if (counter) {
    const match = counter.textContent.match(/([0-9,]+)/);
    if (match) {
      const targetNumber = parseInt(match[1].replace(/,/g, ''), 10);
      animateCounter(counter, targetNumber);
    }
  }

  function animateCounter(element, target) {
    let current = 0;
    const increment = Math.ceil(target / 100);
    const update = () => {
      current += increment;
      if (current >= target) {
        element.textContent = target.toLocaleString() + '+';
        return;
      }
      element.textContent = current.toLocaleString();
      requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  }

  // Scroll progress bar
  const progressBar = document.createElement('div');
  progressBar.id = 'scroll-progress';
  document.body.appendChild(progressBar);

  const updateProgress = () => {
    const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = scrollHeight ? `${(scrollTop / scrollHeight) * 100}%` : '0%';
  };

  const throttledUpdate = throttle(updateProgress, 100);
  window.addEventListener('scroll', throttledUpdate);
  updateProgress();

  // Back to top button
  const backToTop = document.createElement('div');
  backToTop.id = 'back-to-top';
  backToTop.innerHTML = '<span>&uarr;</span>';
  document.body.appendChild(backToTop);

  const toggleBackToTop = () => {
    backToTop.classList.toggle('show', window.scrollY > 400);
  };

  window.addEventListener('scroll', toggleBackToTop);
  toggleBackToTop();

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Step animations
  const steps = document.querySelectorAll('.luxury-step');
  steps.forEach(step => {
    const badge = step.querySelector('.step-badge');
    const title = step.querySelector('.step-title');

    step.addEventListener('mouseenter', () => {
      if (badge) badge.style.transform = 'scale(1.1)';
      if (title) title.style.color = '#D4AF37';
    });

    step.addEventListener('mouseleave', () => {
      if (badge) badge.style.transform = 'scale(1)';
      if (title) title.style.color = '#2B4162';
    });

    revealObserver.observe(step);
  });

  // Enhanced Carousel Functionality
  const track = document.querySelector('.testimonial-track');
  if (track) {
    const testimonials = document.querySelectorAll('.luxury-testimonial:not(.clone)');
    const nextBtn = document.querySelector('.carousel-nav.next');
    const prevBtn = document.querySelector('.carousel-nav.prev');
    
    if (testimonials.length && nextBtn && prevBtn) {
      const testimonialWidth = testimonials[0].offsetWidth + 30;
      let currentPosition = 0;
      let autoScrollInterval;
      
      // Set up initial duplicate items for infinite loop
      const firstTestimonial = testimonials[0].cloneNode(true);
      firstTestimonial.classList.add('clone');
      track.appendChild(firstTestimonial);
      
      // Navigation functions
      const moveToNextTestimonial = () => {
        if (currentPosition > -testimonialWidth * testimonials.length) {
          currentPosition -= testimonialWidth;
        } else {
          track.style.transition = 'none';
          currentPosition = 0;
          track.style.transform = `translateX(${currentPosition}px)`;
          void track.offsetWidth; // Force reflow
          track.style.transition = 'transform 0.5s ease';
          currentPosition = -testimonialWidth;
        }
        track.style.transform = `translateX(${currentPosition}px)`;
      };
      
      const resetAutoScroll = () => {
        clearInterval(autoScrollInterval);
        autoScrollInterval = setInterval(moveToNextTestimonial, 5000);
      };
      
      nextBtn.addEventListener('click', () => {
        moveToNextTestimonial();
        resetAutoScroll();
      });
      
      prevBtn.addEventListener('click', () => {
        if (currentPosition < 0) {
          currentPosition += testimonialWidth;
          track.style.transform = `translateX(${currentPosition}px)`;
        } else {
          currentPosition = -testimonialWidth * (testimonials.length - 1);
          track.style.transform = `translateX(${currentPosition}px)`;
        }
        resetAutoScroll();
      });
      
      // Auto-scroll every 5 seconds
      resetAutoScroll();
      
      // Pause on hover
      track.addEventListener('mouseenter', () => {
        clearInterval(autoScrollInterval);
      });
      
      track.addEventListener('mouseleave', resetAutoScroll);
      
      // Cleanup
      window.addEventListener('beforeunload', () => {
        clearInterval(autoScrollInterval);
        track.removeEventListener('mouseenter', () => clearInterval(autoScrollInterval));
        track.removeEventListener('mouseleave', resetAutoScroll);
      });
    }
  }

  // Initialize particles.js if available
  if (window.particlesJS) {
    particlesJS('particles-js', {
      particles: {
        number: { value: 80, density: { enable: true, value_area: 800 } },
        color: { value: "#D4AF37" },
        shape: { type: "circle", stroke: { width: 0, color: "#000000" } },
        opacity: {
          value: 0.3,
          random: true,
          anim: { enable: true, speed: 1, opacity_min: 0.1 }
        },
        size: {
          value: 3,
          random: true,
          anim: { enable: true, speed: 2, size_min: 0.1 }
        },
        line_linked: {
          enable: true,
          distance: 150,
          color: "#D4AF37",
          opacity: 0.2,
          width: 1
        },
        move: {
          enable: true,
          speed: 1,
          direction: "none",
          random: true,
          straight: false,
          out_mode: "out",
          bounce: false,
          attract: { enable: true, rotateX: 600, rotateY: 1200 }
        }
      },
      interactivity: {
        detect_on: "canvas",
        events: {
          onhover: { enable: true, mode: "grab" },
          onclick: { enable: true, mode: "push" },
          resize: true
        },
        modes: {
          grab: { distance: 140, line_linked: { opacity: 0.5 } },
          push: { particles_nb: 4 }
        }
      },
      retina_detect: true
    });
  }

  // Hero content animation
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    setTimeout(() => {
      heroContent.style.opacity = '1';
      heroContent.style.transform = 'translateY(0)';
    }, 300);
  }

  // CTA button hover effect
  if (ctaButton) {
    const arrow = ctaButton.querySelector('i');
    if (arrow) {
      ctaButton.addEventListener('mouseenter', () => {
        arrow.style.transform = 'translateX(5px)';
      });
      
      ctaButton.addEventListener('mouseleave', () => {
        arrow.style.transform = 'translateX(0)';
      });
    }
  }

  // Throttle function for scroll events
  function throttle(func, limit) {
    let lastFunc;
    let lastRan;
    return function() {
      const context = this;
      const args = arguments;
      if (!lastRan) {
        func.apply(context, args);
        lastRan = Date.now();
      } else {
        clearTimeout(lastFunc);
        lastFunc = setTimeout(function() {
          if ((Date.now() - lastRan) >= limit) {
            func.apply(context, args);
            lastRan = Date.now();
          }
        }, limit - (Date.now() - lastRan));
      }
    };
  }
});

document.addEventListener('DOMContentLoaded', function() {
  // Initialize particles.js if available
  if (typeof particlesJS !== 'undefined') {
    particlesJS('particles-js', {
      particles: {
        number: { value: 120, density: { enable: true, value_area: 800 } },
        color: { value: "#D4AF37" },
        shape: { type: "circle" },
        opacity: {
          value: 0.5,
          random: true,
          anim: { enable: true, speed: 1, opacity_min: 0.1 }
        },
        size: {
          value: 3,
          random: true,
          anim: { enable: true, speed: 2, size_min: 0.1 }
        },
        line_linked: {
          enable: true,
          distance: 150,
          color: "#D4AF37",
          opacity: 0.2,
          width: 1
        },
        move: {
          enable: true,
          speed: 1.5,
          direction: "none",
          random: true,
          straight: false,
          out_mode: "out",
          attract: { enable: true, rotateX: 600, rotateY: 1200 }
        }
      },
      interactivity: {
        detect_on: "canvas",
        events: {
          onhover: { enable: true, mode: "grab" },
          onclick: { enable: true, mode: "push" },
          resize: true
        },
        modes: {
          grab: { distance: 140, line_linked: { opacity: 0.5 } },
          push: { particles_nb: 4 }
        }
      },
      retina_detect: true
    });
  }

  // Scroll reveal animation
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealOnScroll = function() {
    for (let i = 0; i < revealElements.length; i++) {
      const windowHeight = window.innerHeight;
      const elementTop = revealElements[i].getBoundingClientRect().top;
      const elementVisible = 150;
      
      if (elementTop < windowHeight - elementVisible) {
        revealElements[i].classList.add('in-view');
      }
    }
  };
  
  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll(); // Check on load
  
  // Back to top button
  const backToTopButton = document.createElement('div');
  backToTopButton.id = 'back-to-top';
  backToTopButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
  document.body.appendChild(backToTopButton);
  
  window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
      backToTopButton.classList.add('show');
    } else {
      backToTopButton.classList.remove('show');
    }
  });
  
  backToTopButton.addEventListener('click', function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
  
  // Scroll progress bar
  const scrollProgress = document.createElement('div');
  scrollProgress.id = 'scroll-progress';
  document.body.appendChild(scrollProgress);
  
  window.addEventListener('scroll', function() {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    scrollProgress.style.width = scrolled + '%';
  });
});



document.addEventListener('DOMContentLoaded', function() {
  // Initialize particles.js if available
  if (typeof particlesJS !== 'undefined') {
    particlesJS('particles-js', {
      particles: {
        number: { value: 120, density: { enable: true, value_area: 800 } },
        color: { value: "#D4AF37" },
        shape: { type: "circle" },
        opacity: {
          value: 0.5,
          random: true,
          anim: { enable: true, speed: 1, opacity_min: 0.1 }
        },
        size: {
          value: 3,
          random: true,
          anim: { enable: true, speed: 2, size_min: 0.1 }
        },
        line_linked: {
          enable: true,
          distance: 150,
          color: "#D4AF37",
          opacity: 0.2,
          width: 1
        },
        move: {
          enable: true,
          speed: 1.5,
          direction: "none",
          random: true,
          straight: false,
          out_mode: "out",
          attract: { enable: true, rotateX: 600, rotateY: 1200 }
        }
      },
      interactivity: {
        detect_on: "canvas",
        events: {
          onhover: { enable: true, mode: "grab" },
          onclick: { enable: true, mode: "push" },
          resize: true
        },
        modes: {
          grab: { distance: 140, line_linked: { opacity: 0.5 } },
          push: { particles_nb: 4 }
        }
      },
      retina_detect: true
    });
  }

  // Scroll reveal animation
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealOnScroll = function() {
    for (let i = 0; i < revealElements.length; i++) {
      const windowHeight = window.innerHeight;
      const elementTop = revealElements[i].getBoundingClientRect().top;
      const elementVisible = 150;
      
      if (elementTop < windowHeight - elementVisible) {
        revealElements[i].classList.add('in-view');
      }
    }
  };
  
  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll(); // Check on load
  
  // Back to top button
  const backToTopButton = document.createElement('div');
  backToTopButton.id = 'back-to-top';
  backToTopButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
  document.body.appendChild(backToTopButton);
  
  window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
      backToTopButton.classList.add('show');
    } else {
      backToTopButton.classList.remove('show');
    }
  });
  
  backToTopButton.addEventListener('click', function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
  
  // Scroll progress bar
  const scrollProgress = document.createElement('div');
  scrollProgress.id = 'scroll-progress';
  document.body.appendChild(scrollProgress);
  
  window.addEventListener('scroll', function() {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    scrollProgress.style.width = scrolled + '%';
  });
});
