/* Google map loads only after the visitor taps "Show map", so no data goes to Google before that. */
document.addEventListener('click', function (e) {
  var btn = e.target.closest && e.target.closest('[data-map-load]');
  if (!btn) return;
  var box = btn.closest('[data-map-gate]').parentNode;
  var f = box.querySelector('iframe[data-src]');
  if (f && !f.getAttribute('src')) f.setAttribute('src', f.getAttribute('data-src'));
  btn.closest('[data-map-gate]').hidden = true;
});
