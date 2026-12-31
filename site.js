const copyButton = document.querySelector('.copy');
const bibtex = document.querySelector('#bibtex');
const copyStatus = document.querySelector('#copy-status');

if (copyButton && bibtex && copyStatus) {
  let resetTimer;
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    clearTimeout(resetTimer);
    try {
      await navigator.clipboard.writeText(bibtex.textContent);
      copyButton.textContent = 'Copied!';
      copyStatus.textContent = 'BibTeX citation copied.';
      resetTimer = setTimeout(() => { copyButton.textContent = 'Copy BibTeX'; }, 2200);
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(bibtex);
      selection.removeAllRanges();
      selection.addRange(range);
      copyStatus.textContent = 'BibTeX selected. Use your copy shortcut to copy it.';
      copyButton.textContent = 'Selected – copy manually';
      resetTimer = setTimeout(() => { copyButton.textContent = 'Copy BibTeX'; }, 4200);
    }
  });
}

// Play silent comparisons in view and respect manual pauses.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const resume = new WeakSet();
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const video = entry.target;
      if (entry.intersectionRatio >= 0.4) {
        if (resume.delete(video)) video.play().catch(() => {});
      } else if (!video.paused && document.fullscreenElement !== video) {
        resume.add(video);
        video.pause();
      }
    }
  }, { threshold: 0.4 });
  document.querySelectorAll('.demo-grid video').forEach(video => {
    resume.add(video);
    observer.observe(video);
  });
}
