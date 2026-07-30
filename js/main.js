/* Relax — интерактив лендинга */
(function () {
  'use strict';

  var PHONE_WA = '77786830882';

  /* --- Мобильное меню --- */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');

  function closeNav() {
    nav.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  }

  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeNav();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeNav();
    });
  }

  /* --- Тень у шапки при скролле --- */
  var header = document.getElementById('header');
  function onScroll() {
    header.classList.toggle('is-scrolled', window.scrollY > 20);
  }
  if (header) {
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* --- Появление блоков --- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    reveals.forEach(function (el, i) {
      el.style.transitionDelay = Math.min(i % 4, 3) * 70 + 'ms';
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* --- Форма записи --- */
  var form = document.getElementById('bookingForm');
  var status = document.getElementById('formStatus');

  function setError(input, message) {
    var field = input.closest('.field');
    var box = field.querySelector('.field__error');
    field.classList.toggle('is-invalid', Boolean(message));
    if (box) box.textContent = message || '';
  }

  function validPhone(value) {
    // достаточно 10+ цифр — покрывает и 8778…, и +7 778…
    return (value.match(/\d/g) || []).length >= 10;
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var name = form.elements.name;
      var phone = form.elements.phone;
      var ok = true;

      if (!name.value.trim()) {
        setError(name, 'Укажите, как к вам обращаться');
        ok = false;
      } else {
        setError(name, '');
      }

      if (!validPhone(phone.value)) {
        setError(phone, 'Введите номер телефона для связи');
        ok = false;
      } else {
        setError(phone, '');
      }

      if (!ok) {
        status.textContent = '';
        form.querySelector('.is-invalid input').focus();
        return;
      }

      // Бэкенда нет: заявка уходит в WhatsApp салона готовым сообщением.
      var text =
        'Здравствуйте! Хочу записаться в Relax.\n' +
        'Имя: ' + name.value.trim() + '\n' +
        'Телефон: ' + phone.value.trim() + '\n' +
        'Услуга: ' + form.elements.service.value + '\n' +
        'Удобное время: ' + (form.elements.datetime.value.trim() || 'на ваше усмотрение');

      window.open('https://wa.me/' + PHONE_WA + '?text=' + encodeURIComponent(text), '_blank', 'noopener');

      status.textContent = 'Заявка сформирована — отправьте сообщение в открывшемся окне WhatsApp.';
      form.reset();
    });

    form.addEventListener('input', function (e) {
      if (e.target.closest('.field.is-invalid')) setError(e.target, '');
    });
  }

  /* --- Год в подвале --- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
