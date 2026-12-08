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
