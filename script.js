(function () {
  'use strict';

  /* ===== Header scroll state ===== */
  var header = document.getElementById('header');

  window.addEventListener('scroll', function () {
    if (window.scrollY > 10) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  /* ===== Mobile menu ===== */
  var menuToggle = document.getElementById('menu-toggle');
  var mobileOverlay = document.getElementById('mobile-overlay');
  var mobilePanel = document.getElementById('mobile-panel');
  var mobilePanelClose = document.getElementById('mobile-panel-close');
  var iconMenu = menuToggle.querySelector('.icon-menu');
  var iconClose = menuToggle.querySelector('.icon-close');
  var mobileLinks = document.querySelectorAll('.mobile-link');

  function openMenu() {
    mobileOverlay.classList.add('open');
    mobilePanel.classList.add('open');
    iconMenu.classList.add('hidden');
    iconClose.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    mobileOverlay.classList.remove('open');
    mobilePanel.classList.remove('open');
    iconMenu.classList.remove('hidden');
    iconClose.classList.add('hidden');
    document.body.style.overflow = '';
  }

  menuToggle.addEventListener('click', function () {
    if (mobilePanel.classList.contains('open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  mobileOverlay.addEventListener('click', closeMenu);
  mobilePanelClose.addEventListener('click', closeMenu);
  mobileLinks.forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth >= 768 && mobilePanel.classList.contains('open')) {
      closeMenu();
    }
  });

  /* ===== Smooth scroll for anchor links ===== */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = anchor.getAttribute('href').substring(1);
      if (!targetId) return;
      var target = document.getElementById(targetId);
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.pageYOffset - 70;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });

  /* ===== Scroll reveal ===== */
  var revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var el = entry.target;
            var delay = parseInt(el.getAttribute('data-delay'), 10) || 0;
            setTimeout(function () {
              el.classList.add('is-visible');
            }, delay);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.2 }
    );

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* ===== Team carousel (mobile) ===== */
  var teamGrid = document.getElementById('team-grid');
  var track = document.getElementById('team-carousel-track');
  var dotsWrap = document.getElementById('team-dots');
  var prevBtn = document.getElementById('team-prev');
  var nextBtn = document.getElementById('team-next');

  if (teamGrid && track) {
    var photos = Array.prototype.slice.call(teamGrid.querySelectorAll('.team-photo'));

    photos.forEach(function (photo) {
      var img = photo.querySelector('img');
      var caption = photo.getAttribute('data-caption') || '';

      var slide = document.createElement('div');
      slide.className = 'carousel-slide';

      var slideImg = document.createElement('img');
      slideImg.src = img.src;
      slideImg.alt = img.alt;
      slideImg.loading = 'lazy';
      slide.appendChild(slideImg);

      if (caption) {
        var figcaption = document.createElement('figcaption');
        figcaption.textContent = caption;
        slide.appendChild(figcaption);
      }

      track.appendChild(slide);
    });

    var slides = Array.prototype.slice.call(track.children);
    var current = 0;
    var perView = 1;

    function getPerView() {
      var width = window.innerWidth;
      if (width >= 1024) return 3;
      if (width >= 768) return 2;
      return 1;
    }

    function maxIndex() {
      return Math.max(0, slides.length - perView);
    }

    function buildDots() {
      dotsWrap.innerHTML = '';
      var dotCount = maxIndex() + 1;
      for (var i = 0; i < dotCount; i++) {
        (function (index) {
          var dot = document.createElement('button');
          dot.className = 'carousel-dot' + (index === current ? ' active' : '');
          dot.setAttribute('aria-label', 'Ir para foto ' + (index + 1));
          dot.addEventListener('click', function () {
            goTo(index);
          });
          dotsWrap.appendChild(dot);
        })(i);
      }
    }

    function update() {
      var slideWidth = 100 / perView;
      track.style.transform = 'translateX(-' + current * slideWidth + '%)';
      Array.prototype.slice.call(dotsWrap.children).forEach(function (dot, index) {
        dot.classList.toggle('active', index === current);
      });
    }

    function goTo(index) {
      current = Math.min(Math.max(index, 0), maxIndex());
      update();
    }

    function next() { goTo(current + 1 > maxIndex() ? 0 : current + 1); }
    function prev() { goTo(current - 1 < 0 ? maxIndex() : current - 1); }

    nextBtn.addEventListener('click', next);
    prevBtn.addEventListener('click', prev);

    function refreshLayout() {
      perView = getPerView();
      current = Math.min(current, maxIndex());
      buildDots();
      update();
    }

    refreshLayout();
    window.addEventListener('resize', refreshLayout);
  }

  /* ===== Footer year ===== */
  var footerYear = document.getElementById('footer-year');
  if (footerYear) {
    footerYear.textContent = '© ' + new Date().getFullYear() + ' Abreu Consultoria e BPO Financeiro. Todos os direitos reservados.';
  }
})();
