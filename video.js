// Botón "Ver video": abre el video del plugin encima de la página. El video se descarga recién al tocarlo.
(function () {
  var en = document.documentElement.lang === 'en';
  var box = document.createElement('dialog');
  box.className = 'video-box';
  box.innerHTML = '<button type="button" class="video-close" aria-label="' + (en ? 'Close' : 'Cerrar') + '">✕</button><video controls playsinline></video>';
  document.body.appendChild(box);
  var video = box.querySelector('video');
  document.querySelectorAll('.play').forEach(function (b) {
    b.addEventListener('click', function (e) {
      if (!box.showModal) return;          // navegador viejo: el enlace abre el video solo
      e.preventDefault();
      video.src = b.href;
      box.setAttribute('aria-label', b.getAttribute('aria-label'));
      box.showModal();
      var p = video.play(); if (p) p.catch(function () {});
    });
  });
  box.addEventListener('click', function (e) { if (e.target !== video) box.close(); });
  box.addEventListener('close', function () { video.pause(); video.removeAttribute('src'); video.load(); });
})();
