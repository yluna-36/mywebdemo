(function () {
  'use strict';
  if (window.__noaChat) return;
  const API = 'https://noa-pet-api-643360244067.asia-east1.run.app';
  const TOKEN_KEY = 'yluna-noa-session-v1';
  let panel, input, log, status, send, returnFocus, busy = false, timer, until = 0, token = '', pending;
  let history = [], contextEpoch = 0, voiceBusy = false;
  const audioUrls = new Set();
  const encoder = new TextEncoder();
  function shorten(text, maxBytes = 750) {
    let result = '', size = 0;
    for (const character of text) { size += encoder.encode(character).length; if (size > maxBytes) break; result += character; }
    return result;
  }
  function recentHistory() {
    const result = []; let bytes = 0;
    for (let i = history.length - 2; i >= Math.max(0, history.length - 4); i -= 2) {
      const pair = history.slice(i, i + 2).map(item => ({ role: item.role, content: shorten(item.content) }));
      const size = pair.reduce((sum, item) => sum + encoder.encode(item.content).length, 0);
      if (bytes + size > 1800) break;
      bytes += size; result.unshift(...pair);
    }
    return result;
  }
  const allowedPaths = new Set(['/inner/', '/about/', '/spark/', '/interview/', '/books/', '/gallery/', '/archives/', '/spark/companion-design-scrap/', '/2026/11/05/personal-site-refresh/']);
  function navigation(links) {
    if (!Array.isArray(links)) return;
    const nav = document.createElement('nav'); nav.className = 'noa-chat-links'; nav.setAttribute('aria-label', '相关站内页面');
    for (const link of links.slice(0, 3)) {
      if (!link || !allowedPaths.has(link.path) || typeof link.title !== 'string') continue;
      const anchor = document.createElement('a'); anchor.href = link.path; anchor.textContent = link.title.slice(0, 65) + ' ↗'; nav.appendChild(anchor);
    }
    if (nav.children.length) log.appendChild(nav);
    log.scrollTop = log.scrollHeight;
  }
  try { token = localStorage.getItem(TOKEN_KEY) || ''; } catch (_) {}
  const messages = {
    user_day_limit: '今天已经聊了 10 次啦，明天再来找我吧。',
    ip_day_limit: '这个网络今天的聊天次数用完了，明天再来吧。',
    daily_call_limit: '今天来聊天的朋友很多，我先休息一下，明天见。',
    monthly_call_limit: '这段时间的聊天额度用完啦，我先安静陪你。',
    lifetime_call_limit: '这期聊天额度已用完，我仍然会在这里陪你。',
    expired: '这期聊天服务已到期，等站长续好后再聊吧。',
    invalid_session: '连接凭证过期了，再点一次发送就好。',
    upstream_timeout: '这次没有及时收到回答，先稍等一下。',
    upstream_failed: '聊天服务暂时没有回应，稍后再试吧。',
    origin_denied: '请在站长的正式网站里和我聊天。',
    invalid_request: '消息有点长啦，试着简短一些吧。',
    invalid_context: '这页对话暂时接不上了，可以清空后重新聊。'
  };
  function voiceControl(item, voice) {
    if (!voice?.ticket || typeof voice.text !== 'string') return;
    const wrap = document.createElement('div'); wrap.className = 'noa-voice';
    const button = document.createElement('button'); button.type = 'button'; button.textContent = '听诺亚说 · 短句';
    const note = document.createElement('small'); note.textContent = '朗读：' + voice.text;
    wrap.append(button, note); item.appendChild(wrap);
    button.addEventListener('click', async () => {
      if (voiceBusy || button.disabled) return;
      voiceBusy = true; button.disabled = true; button.textContent = '正在准备声音…';
      note.textContent = '首次加载可能需要 1～2 分钟，请稍等。';
      const controller = new AbortController(); const timeout = setTimeout(() => controller.abort(), 155000);
      try {
        const response = await fetch(API + '/v1/voice', { method: 'POST', mode: 'cors', credentials: 'omit',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
          body: JSON.stringify({ ticket: voice.ticket }), signal: controller.signal });
        if (!response.ok) { const error = await response.json(); throw Object.assign(new Error(), error); }
        const blob = await response.blob();
        if (!item.isConnected) return;
        const url = URL.createObjectURL(blob); audioUrls.add(url);
        const player = document.createElement('audio'); player.controls = true; player.preload = 'none'; player.src = url;
        player.setAttribute('aria-label', '诺亚的 AI 合成语音');
        // Explicit playback works on mobile Safari; repeated playback makes no API call.
        button.replaceWith(player); note.textContent = 'AI 合成语音 · 可重复播放，不再扣次数。';
      } catch (error) {
        button.textContent = '暂时无法生成';
        const tips = { voice_daily_limit: '全站今天的 10 次语音已用完，明天再听吧。', voice_user_limit: '你的语音次数今天已用完，明天再听吧。', voice_monthly_limit: '本期语音额度已用完，仍然可以文字聊天。', voice_busy: '诺亚正在准备另一段声音，稍后可再点。', invalid_voice_ticket: '这段回答的语音凭证已过期，请听新的回答。', voice_already_used: '这段语音已请求过，不会重复生成。', voice_disabled: '语音尚未开放，请先听下方示例。' };
        note.textContent = tips[error.code] || '这次声音没有准备好。为避免重复扣次数，不自动重试；文字聊天仍可用。';
        if (error.code === 'voice_busy') { button.disabled = false; button.textContent = '稍后再听'; }
      } finally { clearTimeout(timeout); voiceBusy = false; }
    });
  }
  function line(who, text, voice) {
    const item = document.createElement('p'); item.className = `noa-chat-line noa-chat-${who}`;
    const label = document.createElement('span'); label.textContent = who === 'user' ? '你' : '诺亚';
    const content = document.createElement('span'); content.className = 'noa-chat-text'; content.textContent = text;
    item.append(label, content); log.appendChild(item);
    if (who === 'assistant') voiceControl(item, voice);
    while (log.children.length > 24) log.firstElementChild.remove();
    log.scrollTop = log.scrollHeight;
  }
  function viewport() {
    if (!panel) return;
    const view = window.visualViewport;
    panel.style.setProperty('--noa-view-height', `${view?.height || innerHeight}px`);
    panel.style.setProperty('--noa-view-top', `${view?.offsetTop || 0}px`);
    panel.classList.toggle('noa-chat-compact', (view?.height || innerHeight) < 480);
  }
  function updateButton() {
    const remaining = Math.max(0, Math.ceil((until - Date.now()) / 1000));
    send.disabled = busy || remaining > 0 || !input.value.trim();
    send.textContent = busy ? '正在想…' : remaining ? `${remaining} 秒后再聊` : '发送';
    clearTimeout(timer);
    if (remaining) timer = setTimeout(updateButton, 500);
  }
  function pauseAudio() {
    panel?.querySelectorAll('audio').forEach(audio => audio.pause());
  }
  function close(restoreFocus = true) {
    if (!panel) return;
    panel.hidden = true;
    pauseAudio();
    if (restoreFocus && returnFocus?.isConnected && document.body.classList.contains('inner-site-active')) returnFocus.focus({ preventScroll: true });
  }
  async function request(path, body, auth) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);
    try {
      const response = await fetch(API + path, { method: 'POST', mode: 'cors', credentials: 'omit',
        headers: { 'Content-Type': 'application/json', ...(auth ? { Authorization: `Bearer ${auth}` } : {}) },
        body: JSON.stringify(body), signal: controller.signal });
      const data = await response.json();
      if (!response.ok) throw Object.assign(new Error(data.code || 'service_unavailable'), data);
      return data;
    } finally { clearTimeout(timeout); }
  }
  async function submit(event) {
    event.preventDefault();
    const message = input.value.trim();
    if (busy || Date.now() < until || !message) return;
    if (new TextEncoder().encode(message).length > 1200) { status.textContent = '消息有点长啦，请缩短到约 400 个汉字以内。'; return; }
    if (!pending || pending.message !== message) pending = { message, requestId: crypto.randomUUID(), history: recentHistory(), page: location.pathname.slice(0, 240) };
    const attempt = pending;
    const epoch = contextEpoch;
    busy = true; input.readOnly = true; status.textContent = '诺亚正在认真听…'; updateButton();
    try {
      if (!token) {
        token = (await request('/v1/session', {})).token;
        try { localStorage.setItem(TOKEN_KEY, token); } catch (_) {}
      }
      const data = await request('/v1/chat', attempt, token);
      if (epoch !== contextEpoch) { until = Date.now() + 15000; return; }
      if (data.duplicate) {
        status.textContent = data.status === 'pending' ? '这条消息还在处理中，请稍等；不会重复扣次数。' : '这条消息已经处理过了。若回答未收到，请换一条消息再聊。';
        if (data.status !== 'pending') pending = null;
      } else if (data.result?.text) {
        line('user', message); line('assistant', data.result.text, data.result.voice);
        history.push({ role: 'user', content: message }, { role: 'assistant', content: data.result.text });
        history = history.slice(-4);
        navigation(data.result.links);
        input.value = ''; pending = null;
        status.textContent = data.tier === 'economy' ? '轻聊模式 · 我会回答得简短一点。' : '我在这里，慢慢聊。';
      }
      until = Date.now() + 15000;
    } catch (error) {
      if (epoch !== contextEpoch) return;
      if (error.code === 'invalid_session') {
        token = ''; try { localStorage.removeItem(TOKEN_KEY); } catch (_) {}
      }
      if (error.retryAfterMs) until = Date.now() + Math.min(error.retryAfterMs, 86400000);
      status.textContent = messages[error.code] || (error.retryAfterMs ? '稍微等一会儿，再来聊吧。' : '暂时连接不上，等网络恢复后再试。');
    } finally { busy = false; input.readOnly = false; updateButton(); }
  }
  // Keep empty until a visitor-capable backend passes end-to-end acceptance.
  const INTRO_API = API + '/v1/intro';
  async function introTransport(path, payload, session, retried = false) {
    if (!INTRO_API || !['/guest/start','/guest/chat','/guest/withdraw'].includes(path)) throw new Error('intro_unavailable');
    const headers = { 'Content-Type': 'application/json' };
    if(path==='/guest/start'){
      if(!token){token=(await request('/v1/session',{})).token;try{localStorage.setItem(TOKEN_KEY,token);}catch{}}
      headers.Authorization='Bearer '+token;
    }else if(session)headers.Authorization='Bearer '+session;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 60000);
    try {
      const result = await fetch(INTRO_API + path, {
        method: 'POST', mode: 'cors', credentials: 'omit', cache: 'no-store',
        redirect: 'error', referrerPolicy: 'no-referrer', headers,
        body: JSON.stringify(payload), signal: controller.signal
      });
      const data = await result.json();
      if(!result.ok){
        if(path==='/guest/start'&&result.status===401&&data.code==='invalid_session'&&!retried){token='';try{localStorage.removeItem(TOKEN_KEY);}catch{}return introTransport(path,payload,session,true);}
        throw Object.assign(new Error('intro_failed'),{status:result.status,code:data.code});
      }
      if (path === '/guest/withdraw' && data.withdrawn !== true) throw new Error('withdraw_unconfirmed');
      return data;
    } finally { clearTimeout(timer); }
  }
  function mountNoaInlineIntro(panel, transport, ready = true) {
    const sheet = document.createElement('link');
    sheet.rel = 'stylesheet'; sheet.href = '/css/noa-scene.css?v=20261214-twilight';
    document.head.append(sheet);
    const switcher = document.createElement('div');
    switcher.className = 'noa-switcher';
    const toggle = document.createElement('button');
    toggle.type = 'button'; toggle.className = 'noa-intro-toggle';
    toggle.setAttribute('aria-pressed','false');
    toggle.style.cssText = 'min-height:44px;width:100%;font-weight:600';
    toggle.textContent = '切换到「恋爱先聊聊」';
    switcher.append(toggle); panel.querySelector('header').after(switcher);
    const normal = [...panel.querySelectorAll('.noa-chat-log,.noa-chat-topics,.noa-chat-status,.noa-chat-form,.noa-chat-extras')];
    const view = document.createElement('section');
    view.className = 'noa-inline-intro'; view.hidden = true;
    view.setAttribute('aria-label','恋爱先聊聊');
    view.innerHTML = `
      <div class="vn-scenery" aria-hidden="true"></div>
      <div class="vn-title">恋爱先聊聊</div>
      <div class="vn-portrait">
        <button type="button" class="vn-actor" aria-label="和诺亚挥手" title="和诺亚挥手"></button>
      </div>
      <div class="vn-dock">
        <div class="vn-textbox">
          <div class="vn-speaker"><strong>诺亚</strong><span>NOA</span><i></i>
            <button type="button" data-recall hidden>回看</button><button type="button" data-info>说明</button>
          </div>
          <div class="vn-line" tabindex="0" role="region" aria-label="诺亚的台词"></div>
        </div>
        <form data-guest-start>
          <label><input name="adult" type="checkbox" required> 我已满 18 岁</label>
          <label><input name="consent" type="checkbox" required> 我了解这是 AI，同意模型处理消息</label>
          <button class="vn-primary" type="submit">开始和诺亚聊 <span aria-hidden="true">✦</span></button>
        </form>
        <form data-guest-chat hidden>
          <div class="vn-options">
            <button type="button" data-fill="我想先了解一下站长，平时喜欢做什么？">先聊聊站长</button>
            <button type="button" data-fill="我想先聊聊自己期待的相处方式。">说说我的期待</button>
          </div>
          <div class="vn-compose"><textarea name="message" rows="1" aria-label="发给诺亚" placeholder="写下想说的话…" required maxlength="560"></textarea>
            <button class="vn-primary" type="submit">发送 <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M2 3l20 9-20 9 4-9zM6 12h16" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.8"/></svg></button>
          </div>
        </form>
        <p role="status" aria-live="polite" data-guest-status></p>
        <div class="vn-foot"><small>北京时间每日共享 $1 模型额度</small>
          <button type="button" data-guest-exit hidden>结束并撤回对话</button>
        </div>
      </div>
      <section class="vn-sheet" hidden>
        <div class="vn-speaker"><strong></strong><i></i><button type="button" data-return>返回</button></div>
        <div data-guest-log role="log" aria-label="本轮对话" tabindex="0"></div>
        <div data-terms tabindex="0">
          <p>诺亚是非官方 AI 助手，只根据站长允许分享的介绍回答，不能代表站长本人。你可以跳过任何问题。</p>
          <p>发送后，消息和最近两轮对话会交给模型生成回复。正文只留在当前浏览器，服务端仅记录会话和请求的哈希及状态，用于到期、撤回和防重复扣费。未经你同意，不会把对话发给站长。请不要填写隐私信息。</p>
          <p>无需邀请码。模型额度每天共享 1 美元，按北京时间计算，到额即停。选择话题只会填入草稿。</p>
          <p>会话最长 30 分钟。切回日常聊天或关闭窗口会保留当前会话。要结束本轮，请点「结束并撤回对话」。</p>
        </div>
      </section>`;
    panel.append(view);
    const $ = selector => view.querySelector(selector);
    const start = $('[data-guest-start]'), chat = $('[data-guest-chat]'), edit = chat.elements.message;
    const quit = $('[data-guest-exit]'), log = $('[data-guest-log]'), status = $('[data-guest-status]');
    const dock = $('.vn-dock'), actor = $('.vn-actor'), line = $('.vn-line'), options = $('.vn-options');
    const drawer = $('.vn-sheet'), recall = $('[data-recall]'), info = $('[data-info]'), back = $('[data-return]');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const welcome = '你好，我是诺亚，站长的 AI 助手。想认识站长的话，我们就从你感兴趣的事聊起吧。';
    const opening = '你想先了解站长，还是先说说，你期待怎样的相处方式？';
    let session = '', busy = false, pending = null, introHistory = [], poseTimer, typing, fullText = '', restore;
    edit.autocomplete = 'off'; edit.setAttribute('autocapitalize','off');
    const say = t => { status.textContent = t; };
    function pose(name, duration = 0) {
      clearTimeout(poseTimer); actor.dataset.pose = name;
      if (duration) poseTimer = setTimeout(() => pose('listen'), duration);
    }
    actor.onclick = () => { if (!busy) pose(actor.dataset.pose === 'wave' ? 'think' : 'wave', 1700); };
    function finish() { clearInterval(typing); line.textContent = fullText; }
    function speak(value, animate = false) {
      clearInterval(typing); fullText = value; line.scrollTop = 0;
      if (!animate || motion.matches || panel.hidden || view.hidden || !drawer.hidden) return finish();
      const chars = Array.from(value);
      let i = 0; line.textContent = '';
      typing = setInterval(() => {
        i += Math.max(1, Math.ceil(chars.length / 90));
        if (i >= chars.length) finish();
        else line.textContent = chars.slice(0,i).join('');
      }, 24);
    }
    line.onclick = finish;
    line.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); finish(); } };
    const append = (who,value) => {
      const p = document.createElement('p'); p.textContent = who + '：' + value; log.append(p);
    };
    function showDrawer(button) {
      finish(); restore = button;
      const history = button === recall;
      drawer.hidden = false; dock.hidden = true;
      drawer.querySelector('strong').textContent = history ? '本轮对话' : '聊天说明';
      log.hidden = !history; $('[data-terms]').hidden = history;
      log.scrollTop = log.scrollHeight; back.focus({preventScroll:true});
    }
    function hideDrawer() {
      if (drawer.hidden) return;
      drawer.hidden = true; dock.hidden = false;
      if (!panel.hidden && !view.hidden) restore?.focus({preventScroll:true});
    }
    recall.onclick = () => showDrawer(recall); info.onclick = () => showDrawer(info); back.onclick = hideDrawer;
    view.addEventListener('keydown', e => {
      if (e.key === 'Escape' && !drawer.hidden) { e.stopPropagation(); e.preventDefault(); hideDrawer(); }
    });
    function render() {
      start.hidden = !!session || !ready; chat.hidden = quit.hidden = recall.hidden = !session;
      options.hidden = !!introHistory.length || !!edit.value;
      chat.querySelector('[type=submit]').disabled = busy || !edit.value.trim();
      view.classList.toggle('vn-active',!!session);
    }
    function setBusy(value) {
      busy = value; edit.readOnly = value;
      for (const control of view.querySelectorAll('form button,form input,[data-guest-exit]')) control.disabled = value;
      render();
    }
    edit.oninput = render;
    edit.onkeydown = e => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && !e.isComposing) { e.preventDefault(); chat.requestSubmit(); }
    };
    for (const b of options.children) b.onclick = () => {
      if (busy || edit.value) return;
      edit.value = b.dataset.fill; render(); edit.focus({preventScroll:true}); pose('wave',1200);
    };
    const normalBeforeSwitch = new Map();
    toggle.onclick = () => {
      const active = view.hidden;
      view.hidden = !active; panel.classList.toggle('noa-in-scene',active);
      toggle.setAttribute('aria-pressed',String(active));
      toggle.textContent = active ? '切回日常聊天' : '切换到「恋爱先聊聊」';
      for (const e of normal) {
        if (active) {
          normalBeforeSwitch.set(e,{hidden:e.hidden,display:e.style.getPropertyValue('display'),priority:e.style.getPropertyPriority('display')});
          e.hidden = true; e.style.setProperty('display','none','important');
        } else {
          const previous = normalBeforeSwitch.get(e); if (!previous) continue;
          e.hidden = previous.hidden;
          if (previous.display) e.style.setProperty('display',previous.display,previous.priority);
          else e.style.removeProperty('display');
        }
      }
      if (active) {
        pauseAudio(); if (!busy) pose('wave',1600);
      } else { normalBeforeSwitch.clear(); finish(); hideDrawer(); }
      render();
    };
    start.onsubmit = async e => {
      e.preventDefault(); if (busy || session) return;
      if (!ready || !start.elements.adult.checked || !start.elements.consent.checked) { say('请先确认年龄和聊天同意。'); return; }
      setBusy(true); pose('think'); say('正在准备对话…');
      try {
        const r = await transport('/guest/start',{adult:true,agreedToChat:true}); if (!r?.session) throw Error();
        session = r.session; pending = null; introHistory = []; start.reset(); log.replaceChildren();
        append('诺亚',opening); say(''); render(); pose('wave',1500); speak(opening,true);
      } catch { pose('listen'); say('暂时无法开始聊天，请稍后再试。'); }
      finally { setBusy(false); }
    };
    function clearSession(message) {
      hideDrawer(); session = ''; pending = null; introHistory = []; log.replaceChildren(); chat.reset();
      start.reset(); render(); pose('listen'); speak(welcome); say(message);
    }
    chat.onsubmit = async e => {
      e.preventDefault(); const msg = edit.value.trim(); if (busy || !session || !msg) return;
      if (!pending || pending.message !== msg) pending = {message:msg,requestId:crypto.randomUUID(),history:introHistory.map(v => ({...v}))};
      const attempt = pending;
      setBusy(true); finish(); pose('think'); say('诺亚正在想…'); edit.blur();
      try {
        const r = await transport('/guest/chat',attempt,session);
        if (r?.duplicate) {
          say(r.status === 'pending' ? '这条消息仍在处理，重试不会重复调用模型。' : r.status === 'completed' ? '这条消息已处理，不会再次扣费。回复未送达时请换一条消息。' : r.status === 'not_sent' ? '这条消息没有调用模型，请稍后发送新消息。' : '结果暂未确认，不会重复调用模型。');
          return;
        }
        if (!r?.reply) throw Error();
        append('你',msg); append('诺亚',r.reply);
        introHistory.push({role:'user',content:shorten(msg,700)},{role:'assistant',content:shorten(r.reply,700)});
        introHistory = introHistory.slice(-4); pending = null; chat.reset(); say('');
        pose(/开心|很高兴|谢谢|哈哈|太好/.test(r.reply) ? 'wave' : 'listen',1800); speak(r.reply,true);
        if (!drawer.hidden) log.scrollTop = log.scrollHeight;
      } catch (err) {
        if (err?.status === 401) { clearSession('这轮会话已结束或过期，请重新开始。'); return; }
        say(err?.status === 429 ? '今天的额度已用完或发送过快，请稍后再试。' : '暂未收到回复。重试同一条消息不会重复调用模型。');
      } finally { if (actor.dataset.pose === 'think') pose('listen'); setBusy(false); }
    };
    quit.onclick = async () => {
      if (busy || !session) return;
      setBusy(true); say('正在撤回…');
      try { await transport('/guest/withdraw',{},session); clearSession('已结束并撤回本轮对话。'); }
      catch { say('还没收到撤回确认，请再试一次。'); } finally { setBusy(false); }
    };
    speak(welcome); render();
    if (!ready) say('这个模式还没接通访客服务，当前不会发送任何内容。');
    return {view,toggle};
  }

  let scene;
  function make() {
    panel = document.createElement('section'); panel.className = 'noa-chat'; panel.hidden = true;
    panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', '和诺亚聊聊');
    panel.innerHTML = `<header class="noa-chat-header"><div><strong>诺亚 <span>✦</span></strong><small>生盐诺亚 · 里站书记 · 非官方 AI</small></div><button type="button" class="noa-chat-close" aria-label="关闭聊天">×</button></header><div class="noa-chat-log" role="log" aria-live="polite" aria-label="聊天记录"></div><div class="noa-chat-topics" aria-label="聊天话题"><button type="button" data-topic="介绍一下这个网站的主人吧。">介绍站长</button><button type="button" data-topic="你了解这个网页吗？带我逛逛吧。">带我逛逛</button><button type="button" data-topic="诺亚，你和优香平时是怎么相处的？">聊聊诺亚</button></div><p class="noa-chat-status" role="status"></p><form class="noa-chat-form"><label for="noa-chat-input">想和我说点什么？</label><textarea id="noa-chat-input" rows="2" maxlength="1200" placeholder="老师，今天想聊些什么？"></textarea><div class="noa-chat-actions"><button type="button" class="noa-chat-clear">清空对话</button><button type="submit" class="noa-chat-send">发送</button></div></form><div class="noa-chat-extras" tabindex="0" role="region" aria-label="语音示例与使用说明"><details class="noa-voice-sample"><summary>试听诺亚的声音 · AI 合成</summary><audio controls preload="none" src="/media/noa-voice-sample.wav" aria-label="诺亚语音示例"></audio><small>固定示例，可反复试听。聊天语音需点击生成：全站每天 10 次，每人 2 次，每次最多 60 字。</small></details><p class="noa-chat-note">文字每天 10 次，间隔 15 秒。AI 会收到消息及最近两轮对话，请勿填写隐私；本页对话在刷新或清空后重置。</p></div>`;
    document.body.appendChild(panel);
    input = panel.querySelector('textarea'); log = panel.querySelector('.noa-chat-log');
    status = panel.querySelector('.noa-chat-status'); send = panel.querySelector('.noa-chat-send');
    panel.querySelector('.noa-chat-close').addEventListener('click', () => close());
    panel.querySelector('form').addEventListener('submit', submit);
    panel.querySelector('.noa-chat-actions .noa-chat-clear').addEventListener('click', () => {
      for (const url of audioUrls) URL.revokeObjectURL(url); audioUrls.clear();
      for (const audio of log.querySelectorAll('audio')) audio.pause();
      contextEpoch++; history = []; pending = null; input.value = ''; log.replaceChildren();
      status.textContent = '这一页的对话已经清空，我们重新开始吧。'; updateButton();
    });
    panel.querySelector('.noa-chat-topics').addEventListener('click', event => {
      const topic = event.target.closest('[data-topic]')?.dataset.topic;
      if (!topic || busy) return;
      input.value = topic; updateButton(); input.focus({ preventScroll: true });
    });
    scene = mountNoaInlineIntro(panel, introTransport, Boolean(INTRO_API));
    input.addEventListener('input', updateButton);
    input.addEventListener('keydown', event => { if ((event.ctrlKey || event.metaKey) && event.key === 'Enter' && !event.isComposing) submit(event); });
    panel.addEventListener('keydown', event => { if (event.key === 'Escape') { event.preventDefault(); close(); } });
    line('assistant', '老师，欢迎回来。我是生盐诺亚，今天也在这里陪您。想先认识一下站长，还是翻翻这里的文章？');
    new MutationObserver(() => {
      if (!document.body.classList.contains('inner-site-active') || document.body.classList.contains('gallery-viewer-open') || document.body.classList.contains('show-header-drawer')) close(false);
    }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
    window.addEventListener('resize', viewport);
    window.visualViewport?.addEventListener('resize', viewport);
    window.visualViewport?.addEventListener('scroll', viewport);
    document.addEventListener('pjax:send', () => close(false));
    document.addEventListener('visibilitychange', () => { if (document.hidden) pauseAudio(); });
    window.addEventListener('pagehide', pauseAudio);
  }
  window.__noaChat = { open(trigger, mode) {
    if (!document.body.classList.contains('inner-site-active')) return;
    if (!panel) make();
    returnFocus = trigger; panel.hidden = false; viewport(); updateButton();
    if ((mode === 'intro' && scene.view.hidden) || (mode === 'chat' && !scene.view.hidden)) scene.toggle.click();
    panel.querySelector('.noa-chat-close').focus({ preventScroll: true });
  } };
})();
