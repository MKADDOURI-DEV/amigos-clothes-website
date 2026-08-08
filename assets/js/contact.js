/* Contact page — validates the form and opens WhatsApp with the message. */
(function () {
  'use strict';
  const { $, waLink } = window.AMIGOS;

  document.addEventListener('DOMContentLoaded', function () {
    const form = $('#contact-form');
    if (!form) return;
    const hint = $('#form-hint');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const contact = String(data.get('email') || '').trim();
      const message = String(data.get('message') || '').trim();

      if (!name || !contact || !message) {
        hint.textContent = 'Please fill in your name, contact and message.';
        return;
      }

      hint.textContent = '';
      const text =
        `Hello AMIGOS CLOTHES,\n\n` +
        `Name: ${name}\n` +
        `Contact: ${contact}\n` +
        `Subject: ${data.get('subject')}\n\n` +
        message;

      window.open(waLink(text), '_blank', 'noopener');
    });
  });
})();
