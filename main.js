(function () {
  var doc = document.documentElement;
  doc.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Sticky header border
  var header = document.querySelector('header.site');
  var onScroll = function () { header.classList.toggle('scrolled', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Reveal on scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // Hero chat: play the conversation step by step
  var steps = document.querySelectorAll('#hero-chat [data-step]');
  var typing = document.querySelector('#hero-chat .typing');
  if (reduce) {
    steps.forEach(function (s) { s.classList.add('on'); });
  } else {
    var i = 0;
    var next = function () {
      if (i >= steps.length) return;
      var el = steps[i];
      var isBot = el.classList.contains('out');
      if (isBot) {
        el.parentNode.insertBefore(typing, el);
        typing.classList.add('show');
      }
      setTimeout(function () {
        typing.classList.remove('show');
        el.classList.add('on');
        i++;
        setTimeout(next, 700);
      }, isBot ? 1100 : 450);
    };
    setTimeout(next, 500);
  }

  // Hide floating WhatsApp button while the contact section is visible
  var floatBtn = document.querySelector('.wa-float');
  var contact = document.getElementById('contacto');
  if (floatBtn && contact && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      floatBtn.classList.toggle('hide', entries[0].isIntersecting);
    }, { threshold: 0.2 }).observe(contact);
  }
})();
