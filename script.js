(function () {
  'use strict';

  document.documentElement.classList.add('js');

  // The only contact channel used on the page.
  var WHATSAPP_URL = 'https://wa.me/77015167222?text=' +
    encodeURIComponent('Здравствуйте, Villa! Хочу узнать по мебели.');

  document.querySelectorAll('[data-wa]').forEach(function (link) {
    link.href = WHATSAPP_URL;
    link.setAttribute('aria-label', 'Написать в WhatsApp: +7 701 516 72 22');
  });

  // Header state on scroll.
  var header = document.getElementById('siteHeader');
  var onScroll = function () {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile navigation.
  var nav = document.getElementById('siteNav');
  var toggle = document.getElementById('navToggle');
  var setNav = function (open) {
    nav.classList.toggle('is-open', open);
    toggle.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  };
  toggle.addEventListener('click', function () {
    setNav(!nav.classList.contains('is-open'));
  });
  nav.addEventListener('click', function (event) {
    if (event.target.closest('a')) setNav(false);
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 820) setNav(false);
  });

  // Scroll reveals.
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { observer.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // Gallery filters.
  var filterButtons = Array.prototype.slice.call(document.querySelectorAll('.filter-btn'));
  var galleryItems = Array.prototype.slice.call(document.querySelectorAll('.gallery-item'));
  filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      var value = button.dataset.filter;
      filterButtons.forEach(function (btn) { btn.classList.toggle('is-active', btn === button); });
      galleryItems.forEach(function (item) {
        item.classList.toggle('is-hidden', value !== 'all' && item.dataset.cat !== value);
      });
    });
  });

  // Accessible lightbox.
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightboxImg');
  var lightboxCount = document.getElementById('lightboxCount');
  var visibleItems = [];
  var current = 0;

  var refreshVisible = function () {
    visibleItems = galleryItems.filter(function (item) { return !item.classList.contains('is-hidden'); });
  };

  var show = function (index) {
    refreshVisible();
    if (!visibleItems.length) return;
    current = (index + visibleItems.length) % visibleItems.length;
    var item = visibleItems[current];
    var img = item.querySelector('img');
    lightboxImg.src = img.getAttribute('src');
    lightboxImg.alt = img.alt;
    lightboxCount.textContent = (current + 1) + ' / ' + visibleItems.length;
  };

  galleryItems.forEach(function (item, index) {
    item.setAttribute('role', 'button');
    item.setAttribute('tabindex', '0');
    item.addEventListener('click', function () {
      refreshVisible();
      show(visibleItems.indexOf(item) === -1 ? index : visibleItems.indexOf(item));
      if (typeof lightbox.showModal === 'function') lightbox.showModal();
    });
    item.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        item.click();
      }
    });
  });

  document.getElementById('lightboxClose').addEventListener('click', function () { lightbox.close(); });
  document.getElementById('lightboxPrev').addEventListener('click', function () { show(current - 1); });
  document.getElementById('lightboxNext').addEventListener('click', function () { show(current + 1); });
  lightbox.addEventListener('click', function (event) {
    if (event.target === lightbox) lightbox.close();
  });
  document.addEventListener('keydown', function (event) {
    if (!lightbox.open) return;
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });

  // Only one FAQ answer open at a time.
  var details = Array.prototype.slice.call(document.querySelectorAll('.faq-list details'));
  details.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (!item.open) return;
      details.forEach(function (other) {
        if (other !== item) other.open = false;
      });
    });
  });
})();
