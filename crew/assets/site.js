// Copy buttons next to the commands.
document.querySelectorAll('.copy').forEach(b => {
  const label = b.textContent;
  b.addEventListener('click', async () => {
    const code = b.parentElement.querySelector('code');
    try {
      await navigator.clipboard.writeText(code.textContent);
      b.textContent = b.dataset.done;
      b.classList.add('done');
      setTimeout(() => { b.textContent = label; b.classList.remove('done'); }, 1800);
    } catch {
      getSelection().selectAllChildren(code); // no clipboard: select it for Ctrl+C
    }
  });
});

// The language menu closes on Escape and on a click beside it.
const lang = document.querySelector('.lang');
document.addEventListener('click', e => { if (!lang.contains(e.target)) lang.open = false; });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && lang.open) { lang.open = false; lang.querySelector('summary').focus(); }
});
