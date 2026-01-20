// Simple Chat Module with localStorage persistence
(() => {
  const LS_KEY = 'simpleChatMessages_v1';
  const chatMain = document.getElementById('chatMain');
  const input = document.getElementById('messageInput');
  const sendBtn = document.getElementById('sendBtn');
  const clearBtn = document.getElementById('clearBtn');

  let messages = loadMessages();

  function loadMessages() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (!raw) return [];
      return JSON.parse(raw);
    } catch (e) {
      console.error('Failed to load messages', e);
      return [];
    }
  }

  function saveMessages() {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(messages));
    } catch (e) {
      console.error('Failed to save messages', e);
    }
  }

  function timeNow() {
    const d = new Date();
    // format hh:mm AM/PM
    let hh = d.getHours();
    const mm = d.getMinutes();
    const ampm = hh >= 12 ? 'PM' : 'AM';
    hh = hh % 12;
    if (hh === 0) hh = 12;
    // ensure two-digit minutes
    const mmStr = mm < 10 ? '0' + mm : String(mm);
    return `${hh}:${mmStr} ${ampm}`;
  }

  function createMessageElem(msgObj) {
    const row = document.createElement('div');
    row.className = 'row';

    const bubble = document.createElement('div');
    bubble.className = 'message ' + (msgObj.sender === 'me' ? 'sent' : 'received');

    if (msgObj.sender !== 'me') {
      const av = document.createElement('div');
      av.className = 'avatar';
      av.textContent = 'B';
      row.appendChild(av);
    }

    const content = document.createElement('div');
    content.innerHTML = escapeHtml(msgObj.text).replace(/\n/g, '<br/>');
    bubble.appendChild(content);

    const meta = document.createElement('div');
    meta.className = 'meta';
    meta.textContent = timeNowFor(msgObj.time);
    bubble.appendChild(meta);

    row.appendChild(bubble);
    return row;
  }

  function timeNowFor(ts) {
    // ts may be a string stored earlier; if absent use current time
    try {
      if (!ts) return timeNow();
      const d = new Date(ts);
      if (isNaN(d.getTime())) return timeNow();
      let hh = d.getHours();
      const mm = d.getMinutes();
      const ampm = hh >= 12 ? 'PM' : 'AM';
      hh = hh % 12;
      if (hh === 0) hh = 12;
      const mmStr = mm < 10 ? '0' + mm : String(mm);
      return `${hh}:${mmStr} ${ampm}`;
    } catch {
      return timeNow();
    }
  }

  function render() {
    chatMain.innerHTML = '';
    if (messages.length === 0) {
      const note = document.createElement('div');
      note.className = 'empty-note';
      note.textContent = 'No messages yet — say hello 👋';
      chatMain.appendChild(note);
      return;
    }
    messages.forEach(m => {
      const el = createMessageElem(m);
      chatMain.appendChild(el);
    });
    chatMain.scrollTop = chatMain.scrollHeight;
  }

  function sendMessage() {
    const raw = input.value;
    const text = raw.trim();
    if (!text) return;
    const msgObj = {
      sender: 'me',
      text: raw,
      time: new Date().toISOString()
    };
    messages.push(msgObj);
    saveMessages();
    render();
    input.value = '';
    input.focus();

    // simulate bot reply after short delay
    setTimeout(() => {
      const reply = {
        sender: 'bot',
        text: autoReplyText(raw),
        time: new Date().toISOString()
      };
      messages.push(reply);
      saveMessages();
      render();
    }, 800 + Math.random() * 900);
  }

  function autoReplyText(userText) {
    // simple canned reply logic; replace with smarter logic if needed
    const t = userText.toLowerCase();
    if (t.includes('hi') || t.includes('hello')) return 'Hi there! How can I help?';
    if (t.includes('time')) return `Current time is ${timeNow()}`;
    if (t.includes('name')) return `I'm a demo bot — built with HTML/CSS/JS.`;
    return "Bot: Message received!";
  }

  function escapeHtml(unsafe) {
    return unsafe
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#039;');
  }

  // keyboard: Enter to send, Shift+Enter to insert newline
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  });

  sendBtn.addEventListener('click', sendMessage);

  clearBtn.addEventListener('click', () => {
    if (!confirm('Clear entire chat history?')) return;
    messages = [];
    saveMessages();
    render();
  });

  // initial render
  render();

})();
