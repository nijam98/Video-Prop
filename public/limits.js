// Panjang kapsyen bagi setiap platform. Dikongsi oleh pelayar (window.LIMITS) dan pelayan (require).
(function (root) {
  const CAPTION_MAX = { tiktok: 2200, threads: 500, facebook: 5000 };

  // Threads kira emoji ikut bilangan bait UTF-8, bukan satu aksara.
  function captionLength(platform, text) {
    if (platform !== 'threads') return text.length;
    let n = 0;
    for (const ch of text) n += /\p{Extended_Pictographic}/u.test(ch) ? new TextEncoder().encode(ch).length : 1;
    return n;
  }

  const api = { CAPTION_MAX, captionLength };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.LIMITS = api;
})(typeof self !== 'undefined' ? self : this);
