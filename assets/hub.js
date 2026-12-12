// Film hubs: any element with data-yt="VIDEO_ID" plays that video in the page's main player.
// Optional: data-t="seconds" to start at a timestamp, data-target="iframe id" (default "player").
(function () {
  // Videos marked age-restricted (18+) on YouTube. YouTube refuses to play these inside
  // another website, so they open on youtube.com instead. If you lift the age restriction
  // in YouTube Studio, delete the video's id from this list and it will play on the page.
  var RESTRICTED = {
    'y7BMH_AeiNA': 1, // The Way Things Seem to Be — full feature
    'jQ6oLQT_aUs': 1, // The Way Things Seem to Be — Volume I
    'FtZn9a8zavc': 1, // Love Funeral — full film
    'qA0AN2Ixviw': 1, // Love Funeral — behind the camera
    '7z2T4uvPvXM': 1, // Love Funeral — full take one, Zhan's camera
    'Xk3etEHgYuA': 1, 'M3YT42lx-04': 1, 'fUv5SheTygA': 1, 'JGL9STZFJs8': 1, 'sU6MYJ3hEKw': 1, 'HQCj5x5lNm4': 1 // Love Funeral camera files
  };
  window.HUB_RESTRICTED = RESTRICTED;

  function onYouTube(id, t) {
    window.open('https://www.youtube.com/watch?v=' + id + (t ? '&t=' + t + 's' : ''), '_blank', 'noopener');
  }
  function play(id, t, target) {
    var frame = document.getElementById(target || 'player');
    if (RESTRICTED[id] || !frame) { onYouTube(id, t); return null; }
    frame.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&playsinline=1' + (t ? '&start=' + t : '');
    document.querySelectorAll('[data-yt].on').forEach(function (el) { el.classList.remove('on'); });
    return { frame: frame, title: document.querySelector('[data-now-playing]') };
  }
  window.hubPlay = play;

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-yt]');
    if (!el) return;
    e.preventDefault();
    var r = play(el.dataset.yt, parseInt(el.dataset.t || '0', 10), el.dataset.target);
    if (!r) return;
    el.classList.add('on');
    if (r.title && el.dataset.label) r.title.textContent = el.dataset.label;
    r.frame.closest('.video').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  // Tile thumbnails, plus a label on videos that open on YouTube
  document.querySelectorAll('.tile[data-yt]').forEach(function (tile) {
    var id = tile.dataset.yt, img = tile.querySelector('img');
    if (img && !img.getAttribute('src')) { img.src = 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg'; img.loading = 'lazy'; img.alt = ''; }
    if (RESTRICTED[id]) {
      var cap = tile.querySelector('.cap .meta') || tile.querySelector('.cap');
      if (cap) cap.insertAdjacentHTML('beforeend', ' · <span class="yt-out">18+ · opens on YouTube ↗</span>');
    }
  });
})();
