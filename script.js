(function () {
  'use strict';

  var sidebar = document.querySelector('.sidebar');
  var hamburger = document.querySelector('.hamburger');
  var overlay = document.querySelector('.sidebar-overlay');
  var sidebarLinks = document.querySelectorAll('.sidebar-link');
  var main = document.querySelector('.main');

  function closeSidebar() {
    if (sidebar) sidebar.classList.remove('open');
    if (hamburger) hamburger.classList.remove('open');
    if (overlay) overlay.classList.remove('visible');
    document.body.style.overflow = '';
  }

  // ----- 스크롤 시 섹션 등장 -----
  var sections = document.querySelectorAll('.section');
  var sectionObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { rootMargin: '-80px 0px -80px 0px', threshold: 0 }
  );
  sections.forEach(function (section) {
    sectionObserver.observe(section);
  });

  // ----- 사이드바 링크 클릭: 스무스 스크롤 + 모바일에서 사이드바 닫기 -----
  sidebarLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      var href = this.getAttribute('href');
      if (href && href.startsWith('#')) {
        var target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          if (window.innerWidth <= 768) closeSidebar();
        }
      }
    });
  });

  // ----- 현재 보이는 섹션에 따라 사이드바 링크 활성화 -----
  var navObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.getAttribute('id');
          sidebarLinks.forEach(function (navLink) {
            navLink.classList.toggle('active', navLink.getAttribute('href') === '#' + id);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
  );
  sections.forEach(function (section) {
    if (section.id) {
      navObserver.observe(section);
    }
  });

  // ----- 햄버거 메뉴: 사이드바 열기/닫기 -----
  if (hamburger && sidebar) {
    function toggleSidebar() {
      var isOpen = sidebar.classList.toggle('open');
      hamburger.classList.toggle('open');
      if (overlay) overlay.classList.toggle('visible', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    }
    hamburger.addEventListener('click', toggleSidebar);
    hamburger.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleSidebar();
      }
    });
    if (overlay) overlay.addEventListener('click', closeSidebar);
    main.addEventListener('click', function () {
      if (window.innerWidth <= 768 && sidebar.classList.contains('open')) closeSidebar();
    });
  }
})();
