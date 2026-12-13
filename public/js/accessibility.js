(function () {
  const readButton = document.getElementById('btn-read-screen');
  const transcriptButton = document.getElementById('btn-transcript');
  if (!readButton || !transcriptButton) return;
  let reading = false;
  let previousFocus = null;

  function setReading(value) {
    reading = value;
    readButton.classList.toggle('is-active', reading);
    readButton.setAttribute('aria-pressed', String(reading));
    const label = I18n.t(reading ? 'accessibility.stopReading' : 'accessibility.readScreen');
    readButton.setAttribute('aria-label', label);
    readButton.title = label;
  }

  function stopReading() {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    setReading(false);
  }

  readButton.addEventListener('click', function () {
    if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
      UI.notify(I18n.t('accessibility.noSpeech'), 'info');
      return;
    }
    if (reading) {
      stopReading();
      return;
    }
    const main = document.getElementById('app');
    const text = main ? main.innerText.replace(/\s+/g, ' ').trim() : '';
    if (!text) {
      UI.notify(I18n.t('accessibility.noContent'), 'info');
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = I18n.locale();
    utterance.onend = function () { setReading(false); };
    utterance.onerror = function () { setReading(false); };
    setReading(true);
    window.speechSynthesis.speak(utterance);
  });

  transcriptButton.addEventListener('click', function () {
    const main = document.getElementById('app');
    const text = main ? main.innerText.trim() : '';
    if (!text) {
      UI.notify(I18n.t('accessibility.noContent'), 'info');
      return;
    }
    previousFocus = document.activeElement;
    const dialog = document.createElement('dialog');
    dialog.className = 'a11y-transcript-dialog';
    dialog.setAttribute('aria-labelledby', 'a11y-transcript-title');
    const header = document.createElement('div');
    header.className = 'a11y-transcript-header';
    const title = document.createElement('h2');
    title.id = 'a11y-transcript-title';
    title.textContent = I18n.t('accessibility.transcriptTitle');
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'icon-btn';
    close.setAttribute('aria-label', I18n.t('common.close'));
    close.innerHTML = '<i class="fa-solid fa-xmark" aria-hidden="true"></i>';
    header.append(title, close);
    const content = document.createElement('div');
    content.className = 'a11y-transcript-content';
    content.tabIndex = 0;
    content.textContent = text;
    dialog.append(header, content);
    document.body.appendChild(dialog);
    const closeDialog = function () {
      if (dialog.open) dialog.close();
    };
    close.addEventListener('click', closeDialog);
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) closeDialog();
    });
    dialog.addEventListener('close', function () {
      dialog.remove();
      if (previousFocus && previousFocus.isConnected) previousFocus.focus();
    }, { once: true });
    dialog.showModal();
    close.focus();
  });

  window.addEventListener('hashchange', stopReading);
  document.querySelectorAll('[data-lang]').forEach(function (button) {
    button.addEventListener('click', function () {
      if (reading) stopReading();
      setTimeout(function () {
        readButton.setAttribute('aria-label', I18n.t('accessibility.readScreen'));
        readButton.title = I18n.t('accessibility.readScreen');
        transcriptButton.setAttribute('aria-label', I18n.t('accessibility.transcript'));
        transcriptButton.title = I18n.t('accessibility.transcript');
      }, 0);
    });
  });
})();