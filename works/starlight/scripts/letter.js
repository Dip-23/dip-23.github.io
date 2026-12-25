(() => {
  const letter = document.getElementById('letter');
  const status = document.getElementById('copied');
  const url = document.querySelector('link[rel="canonical"]').href;
  document.getElementById('openLetter').onclick = () => {
    status.textContent = '';
    letter.showModal();
  };
  document.getElementById('closeLetter').onclick = () => letter.close();
  letter.addEventListener('click', e => {
    if (e.target === letter) letter.close();
  });
  document.getElementById('copyLink').onclick = async () => {
    try {
      await navigator.clipboard.writeText(url);
      status.textContent = '链接已复制';
    } catch {
      status.textContent = url;
    }
  };
})();
