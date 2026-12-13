(function () {
  const copy = {
    es: {
      open: 'Abrir asistente de DisRespel',
      close: 'Cerrar asistente',
      title: 'Asistente DisRespel IA',
      intro: 'Hola, puedo orientarte sobre cómo preparar y dónde disponer residuos peligrosos en Bogotá, Soacha y Chía.',
      placeholder: 'Escribe tu pregunta…',
      send: 'Enviar',
      typing: 'Escribiendo…',
      requestError: 'No pude conectarme en este momento. Consulta la guía principal de DisRespel e inténtalo de nuevo.',
      inputLabel: 'Tu pregunta'
    },
    en: {
      open: 'Open DisRespel assistant',
      close: 'Close assistant',
      title: 'DisRespel AI Assistant',
      intro: 'Hi, I can help with preparing and disposing of hazardous waste in Bogotá, Soacha, and Chía.',
      placeholder: 'Type your question…',
      send: 'Send',
      typing: 'Typing…',
      requestError: 'I could not connect right now. Check the main DisRespel guide and try again.',
      inputLabel: 'Your question'
    }
  };

  const root = document.createElement('div');
  root.id = 'ai-chat-widget';
  root.innerHTML = '<button id="ai-chat-fab" type="button" aria-controls="ai-chat-panel" aria-expanded="false"><i class="fa-solid fa-comments" aria-hidden="true"></i><span class="ai-chat-sr-only" id="ai-chat-open-label"></span></button><section id="ai-chat-panel" role="dialog" aria-modal="false" aria-labelledby="ai-chat-title" hidden><header class="ai-chat-header"><div><span class="ai-chat-kicker">DisRespel</span><h2 id="ai-chat-title"></h2></div><button id="ai-chat-close" type="button" class="ai-chat-close" aria-label=""><i class="fa-solid fa-xmark" aria-hidden="true"></i></button></header><div id="ai-chat-messages" class="ai-chat-messages" role="log" aria-live="polite" aria-relevant="additions text"></div><div id="ai-chat-typing" class="ai-chat-typing" role="status" aria-live="polite" hidden></div><form id="ai-chat-form" class="ai-chat-form"><label class="ai-chat-sr-only" id="ai-chat-input-label" for="ai-chat-input"></label><textarea id="ai-chat-input" rows="1" maxlength="1000" required></textarea><button id="ai-chat-send" type="submit"><span></span><i class="fa-solid fa-paper-plane" aria-hidden="true"></i></button></form></section>';
  document.body.appendChild(root);

  const fab = document.getElementById('ai-chat-fab');
  const panel = document.getElementById('ai-chat-panel');
  const closeButton = document.getElementById('ai-chat-close');
  const form = document.getElementById('ai-chat-form');
  const input = document.getElementById('ai-chat-input');
  const messages = document.getElementById('ai-chat-messages');
  const typing = document.getElementById('ai-chat-typing');
  const sendButton = document.getElementById('ai-chat-send');
  let welcomed = false;

  function currentCopy() {
    const lang = window.I18n && window.I18n.getLang ? window.I18n.getLang() : 'es';
    return copy[lang === 'en' ? 'en' : 'es'];
  }

  function updateLabels() {
    const t = currentCopy();
    document.getElementById('ai-chat-open-label').textContent = t.open;
    document.getElementById('ai-chat-title').textContent = t.title;
    closeButton.setAttribute('aria-label', t.close);
    input.placeholder = t.placeholder;
    document.getElementById('ai-chat-input-label').textContent = t.inputLabel;
    sendButton.querySelector('span').textContent = t.send;
    typing.textContent = t.typing;
    fab.setAttribute('aria-label', t.open);
  }

  function addMessage(kind, text) {
    const row = document.createElement('div');
    row.className = 'ai-chat-message ai-chat-message-' + kind;
    const bubble = document.createElement('p');
    bubble.className = 'ai-chat-bubble';
    bubble.textContent = String(text || '');
    row.appendChild(bubble);
    messages.appendChild(row);
    messages.scrollTop = messages.scrollHeight;
  }

  function openPanel() {
    panel.hidden = false;
    fab.setAttribute('aria-expanded', 'true');
    if (!welcomed) {
      addMessage('assistant', currentCopy().intro);
      welcomed = true;
    }
    input.focus();
  }

  function closePanel() {
    panel.hidden = true;
    fab.setAttribute('aria-expanded', 'false');
    fab.focus();
  }

  fab.addEventListener('click', function () {
    if (panel.hidden) openPanel();
    else closePanel();
  });

  closeButton.addEventListener('click', closePanel);

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && !panel.hidden) closePanel();
  });

  document.querySelectorAll('[data-lang]').forEach(function (button) {
    button.addEventListener('click', updateLabels);
  });

  form.addEventListener('submit', async function (event) {
    event.preventDefault();
    const message = input.value.trim();
    if (!message || sendButton.disabled) return;

    addMessage('user', message);
    input.value = '';
    input.disabled = true;
    sendButton.disabled = true;
    typing.hidden = false;
    panel.setAttribute('aria-busy', 'true');

    try {
      const response = await fetch('api/ai-chat', {
        method: 'POST',
        headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: message })
      });
      const data = await response.json();
      if (data && data.reply) addMessage('assistant', data.reply);
      else throw new Error('empty_reply');
    } catch (error) {
      addMessage('assistant', currentCopy().requestError);
    } finally {
      input.disabled = false;
      sendButton.disabled = false;
      typing.hidden = true;
      panel.setAttribute('aria-busy', 'false');
      input.focus();
    }
  });

  input.addEventListener('keydown', function (event) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      form.requestSubmit();
    }
  });

  updateLabels();
})();
