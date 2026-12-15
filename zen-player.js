/* Lecteur audio facultatif : aucune lecture automatique. */
(function () {
  if (document.querySelector('.zen-player')) return;
  const player = document.createElement('section');
  player.className = 'zen-player';
  player.setAttribute('role', 'region');
  player.setAttribute('aria-label', 'Choix de l’ambiance sonore');
  player.innerHTML = `
    <span class="zen-label"><strong>Votre ambiance</strong> · musique facultative</span>
    <span class="zen-actions">
      <button type="button" class="zen-on" aria-pressed="false" title="Activer la musique japonaise">🎵 Zen</button>
      <button type="button" class="zen-off" aria-pressed="true" title="Couper la musique">🔇 Silence</button>
    </span>`;
  document.body.appendChild(player);
  const on = player.querySelector('.zen-on');
  const off = player.querySelector('.zen-off');
  const audio = new Audio((location.pathname.includes('/articles/') ? '../' : '') + 'audio/zen.mp3');
  audio.loop = true;
  audio.volume = 0.28;
  let preference = 'silence';
  try { preference = localStorage.getItem('japonZenPreference') || 'silence'; } catch (e) {}
  // Le choix est mémorisé, mais jamais relancé automatiquement.
  function update(mode) {
    on.setAttribute('aria-pressed', String(mode === 'zen'));
    off.setAttribute('aria-pressed', String(mode === 'silence'));
    on.classList.toggle('playing', mode === 'zen');
    off.classList.toggle('playing', mode === 'silence');
  }
  update(preference);
  on.addEventListener('click', async function () {
    try {
      await audio.play();
      preference = 'zen';
      try { localStorage.setItem('japonZenPreference', preference); } catch (e) {}
      update('zen');
    } catch (e) {
      on.title = 'Lecture impossible : vérifiez la présence du fichier audio.';
    }
  });
  off.addEventListener('click', function () {
    audio.pause();
    audio.currentTime = 0;
    preference = 'silence';
    try { localStorage.setItem('japonZenPreference', preference); } catch (e) {}
    update('silence');
  });
  audio.addEventListener('error', function () {
    on.title = 'Fichier audio indisponible pour le moment.';
    on.disabled = true;
  });
})();
