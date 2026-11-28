// BRANDLINK 500 — Interactive App Logic (AI Voice Guide + LipSync + Message Vending + DB + Pipeline + PWA)

(function () {
  const LS_KEYS = {
    brands: 'bl500_brands_v1',
    influencers: 'bl500_influencers_v1',
    deals: 'bl500_deals_v1',
    logs: 'bl500_logs_v1',
    profile: 'bl500_profile_v1'
  };

  let brands = loadLS(LS_KEYS.brands, window.BRANDLINK_DATA.initialBrands);
  let influencers = loadLS(LS_KEYS.influencers, window.BRANDLINK_DATA.initialInfluencers);
  let deals = loadLS(LS_KEYS.deals, window.BRANDLINK_DATA.initialDeals);
  let sendLogs = loadLS(LS_KEYS.logs, []);
  let profile = loadLS(LS_KEYS.profile, {
    senderName: '브랜드링크 500 파트너',
    senderContact: '010-0000-0000'
  });

  let currentBrandStyle = 'partner';
  let currentInfStyle = 'hook3s';
  let deferredPrompt = null;

  function loadLS(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : JSON.parse(JSON.stringify(fallback));
    } catch {
      return JSON.parse(JSON.stringify(fallback));
    }
  }
  function saveLS(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), 2600);
  }
  window.showToast = showToast;

  // =========================================================
  // 1. 말하는 AI 영상 안내 비서 (60fps 실시간 립싱크 + 오디오 파형)
  // =========================================================
  const avatarCanvas = document.getElementById('aiAvatarCanvas');
  const aCtx = avatarCanvas.getContext('2d');
  const waveCanvas = document.getElementById('waveCanvas');
  const wCtx = waveCanvas.getContext('2d');
  const aiSubtitle = document.getElementById('aiSubtitle');
  const aiOverlay = document.getElementById('aiPlayOverlay');

  let audioEl = new Audio();
  audioEl.crossOrigin = 'anonymous';
  let audioCtx = null;
  let analyser = null;
  let dataArray = null;
  let isSpeaking = false;
  let currentScriptKey = 'welcome';
  let blinkTimer = 0;

  function setupAudioAnalyser() {
    if (audioCtx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    audioCtx = new AC();
    const src = audioCtx.createMediaElementSource(audioEl);
    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 128;
    dataArray = new Uint8Array(analyser.frequencyBinCount);
    src.connect(analyser);
    analyser.connect(audioCtx.destination);
  }

  function playAIScript(key) {
    const sc = window.BRANDLINK_DATA.aiScripts[key];
    if (!sc) return;
    currentScriptKey = key;
    document.querySelectorAll('.topic-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.script === key);
    });
    aiSubtitle.textContent = sc.text;
    aiOverlay.classList.add('hidden');
    try {
      setupAudioAnalyser();
      if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
    } catch {}
    audioEl.src = sc.audio;
    audioEl.play().then(() => {
      isSpeaking = true;
    }).catch(() => {
      isSpeaking = false;
      showToast('화면을 한 번 더 터치하면 음성이 재생됩니다.');
    });
  }

  audioEl.addEventListener('ended', () => { isSpeaking = false; });
  audioEl.addEventListener('pause', () => { isSpeaking = false; });

  document.getElementById('aiStage').addEventListener('click', () => {
    if (isSpeaking) {
      audioEl.pause();
      isSpeaking = false;
    } else {
      playAIScript(currentScriptKey);
    }
  });

  document.querySelectorAll('.topic-btn').forEach((btn) => {
    btn.addEventListener('click', () => playAIScript(btn.dataset.script));
  });

  document.getElementById('aiStopBtn').addEventListener('click', () => {
    audioEl.pause();
    audioEl.currentTime = 0;
    isSpeaking = false;
    showToast('AI 음성 안내를 멈췄습니다.');
  });

  // 60fps Studio Avatar + Audio Waveform Loop
  function drawAvatarLoop(ts) {
    let amp = 0;
    if (isSpeaking && analyser && dataArray) {
      analyser.getByteFrequencyData(dataArray);
      let sum = 0;
      for (let i = 2; i < 24; i++) sum += dataArray[i];
      amp = Math.min(1, sum / (22 * 130));
    } else if (isSpeaking) {
      amp = 0.25 + 0.45 * Math.abs(Math.sin(ts / 95));
    }

    // Draw Avatar (560x560)
    const W = 560, H = 560;
    aCtx.clearRect(0, 0, W, H);

    // Background studio bokeh
    const bg = aCtx.createRadialGradient(280, 200, 40, 280, 280, 320);
    bg.addColorStop(0, '#243E82');
    bg.addColorStop(0.6, '#101E44');
    bg.addColorStop(1, '#070E24');
    aCtx.fillStyle = bg;
    aCtx.fillRect(0, 0, W, H);

    // Subtle speaking halo
    if (isSpeaking) {
      aCtx.beginPath();
      aCtx.arc(280, 235, 145 + amp * 26, 0, Math.PI * 2);
      aCtx.strokeStyle = `rgba(251, 191, 36, ${0.18 + amp * 0.45})`;
      aCtx.lineWidth = 4;
      aCtx.stroke();
    }

    const swayX = Math.sin(ts / 1100) * 3.5;
    const swayY = Math.cos(ts / 900) * 2.5 - amp * 3;
    aCtx.save();
    aCtx.translate(swayX, swayY);

    // Back hair
    aCtx.fillStyle = '#1E1614';
    aCtx.beginPath();
    aCtx.ellipse(280, 238, 118, 145, 0, 0, Math.PI * 2);
    aCtx.fill();

    // Shoulders & Ivory Blazer
    aCtx.fillStyle = '#F8F5EE';
    aCtx.beginPath();
    aCtx.moveTo(115, 560);
    aCtx.quadraticCurveTo(135, 405, 225, 385);
    aCtx.lineTo(335, 385);
    aCtx.quadraticCurveTo(425, 405, 445, 560);
    aCtx.closePath();
    aCtx.fill();

    // Inner Navy Blouse
    aCtx.fillStyle = '#0F1C3F';
    aCtx.beginPath();
    aCtx.moveTo(235, 385);
    aCtx.lineTo(280, 470);
    aCtx.lineTo(325, 385);
    aCtx.closePath();
    aCtx.fill();

    // Gold lapel pin
    aCtx.fillStyle = '#FBBF24';
    aCtx.beginPath();
    aCtx.arc(342, 435, 7, 0, Math.PI * 2);
    aCtx.fill();

    // Neck
    aCtx.fillStyle = '#F3C9B2';
    aCtx.fillRect(256, 338, 48, 60);

    // Face
    const faceGrad = aCtx.createRadialGradient(272, 235, 20, 280, 255, 115);
    faceGrad.addColorStop(0, '#FDE2D2');
    faceGrad.addColorStop(1, '#F1C2A8');
    aCtx.fillStyle = faceGrad;
    aCtx.beginPath();
    aCtx.ellipse(280, 248, 86, 108, 0, 0, Math.PI * 2);
    aCtx.fill();

    // Pearl earrings
    aCtx.fillStyle = '#FFFDF7';
    aCtx.beginPath(); aCtx.arc(193, 274, 6, 0, Math.PI * 2); aCtx.fill();
    aCtx.beginPath(); aCtx.arc(367, 274, 6, 0, Math.PI * 2); aCtx.fill();

    // Front hair bangs
    aCtx.fillStyle = '#241A17';
    aCtx.beginPath();
    aCtx.moveTo(186, 230);
    aCtx.quadraticCurveTo(192, 120, 280, 116);
    aCtx.quadraticCurveTo(368, 120, 374, 230);
    aCtx.quadraticCurveTo(340, 178, 305, 168);
    aCtx.quadraticCurveTo(255, 175, 186, 230);
    aCtx.fill();

    // Eyebrows
    aCtx.strokeStyle = '#3B2820';
    aCtx.lineWidth = 4.5;
    aCtx.lineCap = 'round';
    aCtx.beginPath(); aCtx.moveTo(226, 212); aCtx.quadraticCurveTo(244, 206, 260, 212); aCtx.stroke();
    aCtx.beginPath(); aCtx.moveTo(300, 212); aCtx.quadraticCurveTo(316, 206, 334, 212); aCtx.stroke();

    // Eyes with natural blink
    blinkTimer = (ts % 3800);
    const blinking = blinkTimer > 3660;
    if (blinking) {
      aCtx.strokeStyle = '#1E1614';
      aCtx.lineWidth = 4;
      aCtx.beginPath(); aCtx.moveTo(228, 236); aCtx.quadraticCurveTo(244, 244, 260, 236); aCtx.stroke();
      aCtx.beginPath(); aCtx.moveTo(300, 236); aCtx.quadraticCurveTo(316, 244, 332, 236); aCtx.stroke();
    } else {
      [244, 316].forEach((ex) => {
        aCtx.fillStyle = '#FFFFFF';
        aCtx.beginPath(); aCtx.ellipse(ex, 236, 16, 11, 0, 0, Math.PI * 2); aCtx.fill();
        aCtx.fillStyle = '#241914';
        aCtx.beginPath(); aCtx.arc(ex, 236, 8.5, 0, Math.PI * 2); aCtx.fill();
        aCtx.fillStyle = '#FFFFFF';
        aCtx.beginPath(); aCtx.arc(ex - 3, 233, 2.8, 0, Math.PI * 2); aCtx.fill();
      });
    }

    // Soft cheek blush
    aCtx.fillStyle = 'rgba(251, 113, 133, 0.17)';
    aCtx.beginPath(); aCtx.ellipse(226, 272, 18, 10, 0, 0, Math.PI * 2); aCtx.fill();
    aCtx.beginPath(); aCtx.ellipse(334, 272, 18, 10, 0, 0, Math.PI * 2); aCtx.fill();

    // Nose
    aCtx.strokeStyle = 'rgba(180, 120, 95, 0.55)';
    aCtx.lineWidth = 2.5;
    aCtx.beginPath(); aCtx.moveTo(280, 246); aCtx.lineTo(276, 270); aCtx.lineTo(284, 272); aCtx.stroke();

    // Mouth (Real-time Lip-Sync)
    const mouthOpen = isSpeaking ? (4 + amp * 20) : 0;
    if (mouthOpen > 3.5) {
      aCtx.fillStyle = '#9F1239';
      aCtx.beginPath();
      aCtx.ellipse(280, 304, 22, mouthOpen, 0, 0, Math.PI * 2);
      aCtx.fill();
      aCtx.fillStyle = '#FFFFFF';
      aCtx.beginPath();
      aCtx.ellipse(280, 304 - mouthOpen * 0.45, 16, Math.min(5, mouthOpen * 0.35), 0, 0, Math.PI * 2);
      aCtx.fill();
      aCtx.strokeStyle = '#E11D48';
      aCtx.lineWidth = 3;
      aCtx.beginPath();
      aCtx.ellipse(280, 304, 22, mouthOpen, 0, 0, Math.PI * 2);
      aCtx.stroke();
    } else {
      aCtx.strokeStyle = '#E11D48';
      aCtx.lineWidth = 4.2;
      aCtx.beginPath();
      aCtx.moveTo(257, 300);
      aCtx.quadraticCurveTo(280, 314, 303, 300);
      aCtx.stroke();
    }

    aCtx.restore();

    // Draw Audio Waveform
    const ww = waveCanvas.width, wh = waveCanvas.height;
    wCtx.clearRect(0, 0, ww, wh);
    const bars = 44;
    const gap = ww / bars;
    for (let i = 0; i < bars; i++) {
      let val = 0.08;
      if (isSpeaking && dataArray) {
        val = Math.max(0.1, dataArray[i % dataArray.length] / 255);
      } else if (isSpeaking) {
        val = 0.15 + 0.6 * Math.abs(Math.sin(ts / 140 + i * 0.45));
      } else {
        val = 0.08 + 0.06 * Math.sin(ts / 500 + i * 0.3);
      }
      const bh = Math.max(4, val * (wh - 12));
      const grad = wCtx.createLinearGradient(0, wh, 0, 0);
      grad.addColorStop(0, '#F59E0B');
      grad.addColorStop(1, '#FB7185');
      wCtx.fillStyle = grad;
      wCtx.fillRect(i * gap + 3, (wh - bh) / 2, gap - 6, bh);
    }

    requestAnimationFrame(drawAvatarLoop);
  }
  requestAnimationFrame(drawAvatarLoop);

  // =========================================================
  // 2. 탭 전환 & 통계 업데이트
  // =========================================================
  function switchTab(tabId) {
    document.querySelectorAll('.tab-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.tab === tabId);
    });
    document.querySelectorAll('.tab-panel').forEach((p) => {
      p.classList.toggle('active', p.id === 'tab-' + tabId);
    });
  }
  window.switchTab = switchTab;

  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  function updateHeaderStats() {
    document.getElementById('statBrands').textContent = brands.length;
    document.getElementById('statInfluencers').textContent = influencers.length;
    document.getElementById('statSent').textContent = sendLogs.length;
    const totalComm = deals.reduce((acc, d) => acc + Math.round((d.estSales || 0) * ((d.marginRate || 0) / 100)), 0);
    document.getElementById('statCommission').textContent = formatKRWShort(totalComm);
  }

  function formatKRWShort(n) {
    if (n >= 100000000) return (n / 100000000).toFixed(1).replace(/\.0$/, '') + '억 원';
    if (n >= 10000) return Math.round(n / 10000).toLocaleString() + '만 원';
    return n.toLocaleString() + '원';
  }

  // =========================================================
  // 3. 메시지 자판기 핵심 엔진 + 실시간 전환율 진단
  // =========================================================
  const vmBrandSelect = document.getElementById('vmBrandSelect');
  const vmInfSelect = document.getElementById('vmInfSelect');
  const vmSenderName = document.getElementById('vmSenderName');
  const vmSenderContact = document.getElementById('vmSenderContact');
  const vmBrandName = document.getElementById('vmBrandName');
  const vmProductName = document.getElementById('vmProductName');
  const vmRetailPrice = document.getElementById('vmRetailPrice');
  const vmGroupPrice = document.getElementById('vmGroupPrice');
  const vmMarginRate = document.getElementById('vmMarginRate');
  const brandMsgOutput = document.getElementById('brandMsgOutput');
  const infMsgOutput = document.getElementById('infMsgOutput');

  vmSenderName.value = profile.senderName || '';
  vmSenderContact.value = profile.senderContact || '';

  function populateVendingDropdowns() {
    vmBrandSelect.innerHTML = brands.map((b) =>
      `<option value="${b.id}">[${b.category}] ${b.brand} — ${b.product} (${b.marginRate}%)</option>`
    ).join('');
    vmInfSelect.innerHTML = influencers.map((inf) =>
      `<option value="${inf.id}">[${inf.category}] ${inf.name} (@${inf.handle} · ${inf.followers})</option>`
    ).join('');
  }

  function syncFromSelectedBrand() {
    const b = brands.find((x) => x.id === vmBrandSelect.value) || brands[0];
    if (!b) return;
    vmBrandName.value = b.brand;
    vmProductName.value = b.product;
    vmRetailPrice.value = b.retailPrice;
    vmGroupPrice.value = b.groupPrice;
    vmMarginRate.value = b.marginRate;
    regenerateMessages();
  }

  function getVendingPayload() {
    const b = brands.find((x) => x.id === vmBrandSelect.value) || {};
    const inf = influencers.find((x) => x.id === vmInfSelect.value) || {};
    return {
      brand: vmBrandName.value.trim(),
      product: vmProductName.value.trim(),
      retailPrice: vmRetailPrice.value,
      groupPrice: vmGroupPrice.value,
      marginRate: vmMarginRate.value,
      category: b.category || '리빙/가전',
      season: b.season || '이번 시즌',
      avgSales: b.avgSales || '수천만~억대',
      hook: b.hook || '최근 공구 시장 전환율 최상위 검증 상품',
      brandEmail: b.contactEmail || '',
      infName: inf.name || '대표',
      infHandle: inf.handle || '',
      infEmail: inf.email || '',
      senderName: vmSenderName.value.trim() || '브랜드링크 500 파트너',
      senderContact: vmSenderContact.value.trim() || '010-0000-0000'
    };
  }

  function scoreMessage(text, type) {
    let score = 52;
    const checks = [];
    if (/최저가|특가|할인|OFF/.test(text)) { score += 14; checks.push('최저가 후킹'); }
    if (/샘플|무상|무료/.test(text)) { score += 14; checks.push('무료샘플 무기'); }
    if (/회신|답장|출고|연락/.test(text)) { score += 12; checks.push('답장 CTA'); }
    if (text.length >= 160 && text.length <= 580) { score += 8; checks.push('최적 길이'); }
    score = Math.min(99, score);
    const label = type === 'brand' ? '브랜드 회신 예상' : '인플루언서 답장 예상';
    return `<span>🎯 ${label}: <strong style="color:#34D399">${score}점</strong></span><span>${checks.map(c => '✅ ' + c).join(' · ')}</span>`;
  }

  function regenerateMessages() {
    profile.senderName = vmSenderName.value;
    profile.senderContact = vmSenderContact.value;
    saveLS(LS_KEYS.profile, profile);

    const p = getVendingPayload();
    const bMsg = window.BRANDLINK_DATA.generateBrandMessage(currentBrandStyle, p);
    const iMsg = window.BRANDLINK_DATA.generateInfluencerMessage(currentInfStyle, p);
    brandMsgOutput.value = bMsg;
    infMsgOutput.value = iMsg;
    document.getElementById('brandScoreBar').innerHTML = scoreMessage(bMsg, 'brand');
    document.getElementById('infScoreBar').innerHTML = scoreMessage(iMsg, 'inf');
  }

  vmBrandSelect.addEventListener('change', syncFromSelectedBrand);
  vmInfSelect.addEventListener('change', regenerateMessages);
  [vmSenderName, vmSenderContact, vmBrandName, vmProductName, vmRetailPrice, vmGroupPrice, vmMarginRate].forEach((el) => {
    el.addEventListener('input', regenerateMessages);
  });
  brandMsgOutput.addEventListener('input', () => {
    document.getElementById('brandScoreBar').innerHTML = scoreMessage(brandMsgOutput.value, 'brand');
  });
  infMsgOutput.addEventListener('input', () => {
    document.getElementById('infScoreBar').innerHTML = scoreMessage(infMsgOutput.value, 'inf');
  });

  document.querySelectorAll('#brandStylePills .style-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentBrandStyle = btn.dataset.style;
      document.querySelectorAll('#brandStylePills .style-pill').forEach((b) => b.classList.toggle('active', b === btn));
      regenerateMessages();
    });
  });

  document.querySelectorAll('#infStylePills .style-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentInfStyle = btn.dataset.style;
      document.querySelectorAll('#infStylePills .style-pill').forEach((b) => b.classList.toggle('active', b === btn));
      regenerateMessages();
    });
  });

  // AI 최적 조합 추천 (카테고리가 일치하는 브랜드 + 인플루언서 자동 매칭)
  document.getElementById('autoMatchBtn').addEventListener('click', () => {
    const b = brands[Math.floor(Math.random() * brands.length)];
    const matchedInf = influencers.find((inf) => inf.category === b.category) || influencers[Math.floor(Math.random() * influencers.length)];
    vmBrandSelect.value = b.id;
    vmInfSelect.value = matchedInf.id;
    syncFromSelectedBrand();
    showToast(`✨ 최적 매칭 완료: ${b.brand} × ${matchedInf.name}`);
  });

  function logSend(type, target, product) {
    const now = new Date();
    const dt = `${now.getMonth() + 1}/${now.getDate()} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    sendLogs.unshift({
      id: 'LOG-' + Date.now(),
      date: dt,
      type: type === 'brand' ? '제조사(브랜드)' : '인플루언서 DM',
      target,
      product,
      status: '발송완료'
    });
    saveLS(LS_KEYS.logs, sendLogs);
    renderLogs();
    updateHeaderStats();
  }

  window.copyMessage = function (type) {
    const p = getVendingPayload();
    const text = type === 'brand' ? brandMsgOutput.value : infMsgOutput.value;
    navigator.clipboard.writeText(text).then(() => {
      logSend(type, type === 'brand' ? p.brand : `${p.infName} (@${p.infHandle})`, p.product);
      showToast(type === 'brand' ? '📋 제조사 메시지 복사 완료! 발송 이력에 기록되었습니다.' : '📋 인플루언서 DM 복사 완료! 바로 붙여넣기 하세요.');
    }).catch(() => {
      const ta = type === 'brand' ? brandMsgOutput : infMsgOutput;
      ta.select();
      document.execCommand('copy');
      logSend(type, type === 'brand' ? p.brand : `${p.infName} (@${p.infHandle})`, p.product);
      showToast('📋 복사 완료! 발송 이력에 기록되었습니다.');
    });
  };

  window.openInstaDM = function () {
    const p = getVendingPayload();
    navigator.clipboard.writeText(infMsgOutput.value).catch(() => {});
    logSend('inf', `${p.infName} (@${p.infHandle})`, p.product);
    const url = p.infHandle ? `https://www.instagram.com/${p.infHandle}/` : 'https://www.instagram.com/direct/inbox/';
    window.open(url, '_blank');
    showToast('📲 메시지 자동 복사 완료! 인스타에서 바로 붙여넣기 하세요.');
  };

  window.sendEmail = function (type) {
    const p = getVendingPayload();
    const to = type === 'brand' ? p.brandEmail : p.infEmail;
    const subj = type === 'brand'
      ? `[공동구매 협업 제안] ${p.brand} - ${p.product} 인플루언서 매칭`
      : `[단독 최저가 공구 제안] ${p.brand} ${p.product} 무료 샘플 안내`;
    const body = type === 'brand' ? brandMsgOutput.value : infMsgOutput.value;
    logSend(type, type === 'brand' ? p.brand : p.infName, p.product);
    window.location.href = `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
  };

  window.sendSMS = function (type) {
    const body = type === 'brand' ? brandMsgOutput.value : infMsgOutput.value;
    window.location.href = `sms:?body=${encodeURIComponent(body)}`;
  };

  window.registerDealFromVending = function () {
    const p = getVendingPayload();
    deals.unshift({
      id: 'DL-' + Date.now(),
      brand: p.brand,
      product: p.product,
      influencer: `${p.infName} (@${p.infHandle})`,
      stage: '제안발송',
      estSales: 50000000,
      marginRate: Number(p.marginRate) || 12,
      openDate: new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10),
      memo: '메시지 자판기에서 즉시 등록'
    });
    saveLS(LS_KEYS.deals, deals);
    renderDeals();
    updateHeaderStats();
    switchTab('pipeline');
    showToast('🚀 공구 파이프라인에 등록되었습니다!');
  };

  // 발송 로그 렌더링
  const LOG_STATUSES = ['발송완료', '회신옴', '샘플발송', '성사완료', '팔로업필요'];
  function renderLogs() {
    const tbody = document.getElementById('sendLogTbody');
    if (!sendLogs.length) {
      tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;color:var(--muted);padding:24px;">아직 발송 기록이 없습니다. 위 자판기에서 [복사 + 발송기록] 버튼을 눌러 첫 메시지를 보내보세요!</td></tr>';
      return;
    }
    tbody.innerHTML = sendLogs.map((log, idx) => {
      const badgeCls = log.status === '성사완료' ? 'badge-emerald' : log.status === '회신옴' ? 'badge-gold' : log.status === '팔로업필요' ? 'badge-coral' : 'badge-sky';
      return `<tr>
        <td>${log.date}</td>
        <td><span class="badge ${log.type.includes('브랜드') ? 'badge-gold' : 'badge-coral'}">${log.type}</span></td>
        <td><strong>${log.target}</strong></td>
        <td>${log.product}</td>
        <td><button class="badge ${badgeCls}" style="cursor:pointer;" onclick="cycleLogStatus(${idx})">${log.status} ↻</button></td>
        <td><button class="btn btn-ghost btn-sm" onclick="deleteLog(${idx})">삭제</button></td>
      </tr>`;
    }).join('');
  }
  window.cycleLogStatus = function (idx) {
    const cur = LOG_STATUSES.indexOf(sendLogs[idx].status);
    sendLogs[idx].status = LOG_STATUSES[(cur + 1) % LOG_STATUSES.length];
    saveLS(LS_KEYS.logs, sendLogs);
    renderLogs();
  };
  window.deleteLog = function (idx) {
    sendLogs.splice(idx, 1);
    saveLS(LS_KEYS.logs, sendLogs);
    renderLogs();
    updateHeaderStats();
  };
  window.exportLogsCSV = function () {
    const rows = [['일시', '구분', '대상', '상품', '상태'], ...sendLogs.map(l => [l.date, l.type, l.target, l.product, l.status])];
    const csv = '\uFEFF' + rows.map(r => r.map(x => `"${String(x).replace(/"/g, '""')}"`).join(',')).join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
    a.download = 'brandlink500_send_logs.csv';
    a.click();
    showToast('⬇️ 발송 이력 CSV 파일을 다운로드했습니다.');
  };

  // =========================================================
  // 4. 브랜드 500 카탈로그
  // =========================================================
  function renderBrands() {
    const q = (document.getElementById('brandSearch').value || '').toLowerCase();
    const cat = document.getElementById('brandCatFilter').value;
    const season = document.getElementById('brandSeasonFilter').value;

    const filtered = brands.filter((b) => {
      const hitQ = !q || (b.brand + b.product + b.hook + b.category).toLowerCase().includes(q);
      const hitCat = !cat || b.category === cat;
      const hitS = !season || b.season === season;
      return hitQ && hitCat && hitS;
    });

    const grid = document.getElementById('brandGrid');
    grid.innerHTML = filtered.map((b) => {
      const disc = b.retailPrice ? Math.round((1 - b.groupPrice / b.retailPrice) * 100) : 0;
      return `<div class="item-card">
        <div>
          <div class="item-top">
            <span class="badge badge-sky">${b.category} · ${b.season}</span>
            <span class="badge badge-gold">수수료 ${b.marginRate}%</span>
          </div>
          <div class="item-name">${b.product}</div>
          <div class="item-meta">${b.brand} · 평균 공구매출 <strong style="color:#6EE7B7">${b.avgSales}</strong></div>
        </div>
        <div class="price-row">
          <span class="price-old">${Number(b.retailPrice).toLocaleString()}원</span>
          <span class="price-new">${Number(b.groupPrice).toLocaleString()}원</span>
          <span class="badge badge-coral">-${disc}%</span>
        </div>
        <div class="hook-note">💡 ${b.hook}</div>
        <button class="btn btn-gold btn-sm" style="width:100%;" onclick="pickBrandForVending('${b.id}')">⚡ 메시지 자판기에 불러오기</button>
      </div>`;
    }).join('');
  }

  window.pickBrandForVending = function (id) {
    vmBrandSelect.value = id;
    syncFromSelectedBrand();
    switchTab('vending');
    document.getElementById('mainTabs').scrollIntoView();
    showToast('⚡ 브랜드 상품이 메시지 자판기에 자동 세팅되었습니다!');
  };

  ['brandSearch', 'brandCatFilter', 'brandSeasonFilter'].forEach((id) => {
    document.getElementById(id).addEventListener('input', renderBrands);
  });

  window.addBrand = function () {
    const brand = document.getElementById('newBrandName').value.trim();
    const product = document.getElementById('newProductName').value.trim();
    if (!brand || !product) return showToast('브랜드명과 상품명을 입력해 주세요.');
    brands.unshift({
      id: 'BR-' + Date.now(),
      brand,
      product,
      category: document.getElementById('newBrandCat').value,
      season: document.getElementById('newBrandSeason').value,
      retailPrice: Number(document.getElementById('newRetailPrice').value) || 0,
      groupPrice: Number(document.getElementById('newGroupPrice').value) || 0,
      marginRate: Number(document.getElementById('newMarginRate').value) || 15,
      avgSales: '신규발굴',
      contactEmail: document.getElementById('newBrandEmail').value.trim(),
      hook: document.getElementById('newBrandHook').value.trim() || '신규 등록 공구 추천 상품'
    });
    saveLS(LS_KEYS.brands, brands);
    populateVendingDropdowns();
    renderBrands();
    updateHeaderStats();
    closeModal('brandModal');
    showToast('✅ 새 브랜드/상품이 카탈로그에 등록되었습니다!');
  };

  // =========================================================
  // 5. 인플루언서 매칭 DB
  // =========================================================
  function renderInfluencers() {
    const q = (document.getElementById('infSearch').value || '').toLowerCase();
    const tier = document.getElementById('infTierFilter').value;
    const filtered = influencers.filter((inf) => {
      const hitQ = !q || (inf.name + inf.handle + inf.category + inf.note).toLowerCase().includes(q);
      const hitT = !tier || inf.tier === tier;
      return hitQ && hitT;
    });
    document.getElementById('infGrid').innerHTML = filtered.map((inf) => `
      <div class="item-card">
        <div>
          <div class="item-top">
            <span class="badge badge-coral">${inf.tier}</span>
            <span class="badge badge-emerald">${inf.status}</span>
          </div>
          <div class="item-name">${inf.name}</div>
          <div class="item-meta">@${inf.handle} · ${inf.category} · 팔로워 <strong>${inf.followers}</strong></div>
        </div>
        <div class="price-row">
          <span style="font-size:12px;color:var(--muted)">평균 공구매출</span>
          <span class="price-new">${inf.avgSales}</span>
        </div>
        <div class="hook-note">📝 ${inf.note}</div>
        <div style="display:flex;gap:6px;">
          <button class="btn btn-coral btn-sm" style="flex:1;" onclick="pickInfForVending('${inf.id}')">⚡ DM 자판기 불러오기</button>
          <a class="btn btn-ghost btn-sm" href="https://www.instagram.com/${inf.handle}/" target="_blank">인스타 ↗</a>
        </div>
      </div>
    `).join('');
  }

  window.pickInfForVending = function (id) {
    vmInfSelect.value = id;
    regenerateMessages();
    switchTab('vending');
    document.getElementById('mainTabs').scrollIntoView();
    showToast('🌟 인플루언서가 DM 자판기에 자동 세팅되었습니다!');
  };

  ['infSearch', 'infTierFilter'].forEach((id) => {
    document.getElementById(id).addEventListener('input', renderInfluencers);
  });

  window.addInfluencer = function () {
    const name = document.getElementById('newInfName').value.trim();
    const handle = document.getElementById('newInfHandle').value.trim().replace(/^@/, '');
    if (!name || !handle) return showToast('닉네임과 인스타 ID를 입력해 주세요.');
    influencers.unshift({
      id: 'INF-' + Date.now(),
      name,
      handle,
      platform: 'Instagram',
      followers: document.getElementById('newInfFollowers').value.trim() || '1만',
      tier: document.getElementById('newInfTier').value,
      category: document.getElementById('newInfCat').value.trim() || '리빙/가전',
      avgSales: document.getElementById('newInfSales').value.trim() || '3,000만',
      email: document.getElementById('newInfEmail').value.trim(),
      note: document.getElementById('newInfNote').value.trim() || '신규 등록 셀러',
      status: '협업가능'
    });
    saveLS(LS_KEYS.influencers, influencers);
    populateVendingDropdowns();
    renderInfluencers();
    updateHeaderStats();
    closeModal('infModal');
    showToast('✅ 새 인플루언서가 매칭 DB에 등록되었습니다!');
  };

  // =========================================================
  // 6. 공구 파이프라인 & 수익 시뮬레이터
  // =========================================================
  const DEAL_STAGES = ['제안발송', '샘플발송', '일정확정', '공구진행중', '정산완료'];
  function renderDeals() {
    const tbody = document.getElementById('dealTbody');
    tbody.innerHTML = deals.map((d, idx) => {
      const comm = Math.round((d.estSales || 0) * ((d.marginRate || 0) / 100));
      const bCls = d.stage === '정산완료' ? 'badge-emerald' : d.stage === '공구진행중' ? 'badge-coral' : d.stage === '일정확정' ? 'badge-gold' : 'badge-sky';
      return `<tr>
        <td><strong>${d.brand}</strong><div style="font-size:12px;color:var(--muted)">${d.product}</div></td>
        <td>${d.influencer}</td>
        <td><button class="badge ${bCls}" style="cursor:pointer;" onclick="advanceDeal(${idx})">${d.stage} →</button></td>
        <td>${formatKRWShort(d.estSales)}</td>
        <td><strong style="color:var(--gold)">${formatKRWShort(comm)}</strong> (${d.marginRate}%)</td>
        <td><div>${d.openDate}</div><div style="font-size:11.5px;color:var(--muted)">${d.memo || ''}</div></td>
        <td><button class="btn btn-ghost btn-sm" onclick="deleteDeal(${idx})">삭제</button></td>
      </tr>`;
    }).join('');
  }
  window.advanceDeal = function (idx) {
    const cur = DEAL_STAGES.indexOf(deals[idx].stage);
    deals[idx].stage = DEAL_STAGES[(cur + 1) % DEAL_STAGES.length];
    saveLS(LS_KEYS.deals, deals);
    renderDeals();
    showToast(`📊 단계 변경: ${deals[idx].stage}`);
  };
  window.deleteDeal = function (idx) {
    deals.splice(idx, 1);
    saveLS(LS_KEYS.deals, deals);
    renderDeals();
    updateHeaderStats();
  };

  function updateCalculator() {
    const salesMan = Number(document.getElementById('calcSales').value);
    const rate = Number(document.getElementById('calcRate').value);
    const cnt = Number(document.getElementById('calcCount').value);
    const perDeal = Math.round(salesMan * (rate / 100));
    const monthly = perDeal * cnt;
    document.getElementById('calcSalesVal').textContent = salesMan >= 10000 ? (salesMan / 10000).toFixed(1).replace(/\.0$/, '') + '억 원' : salesMan.toLocaleString() + '만 원';
    document.getElementById('calcRateVal').textContent = rate + '%';
    document.getElementById('calcCountVal').textContent = cnt + '건';
    document.getElementById('calcMonthlyProfit').textContent = monthly >= 10000 ? (monthly / 10000).toFixed(2).replace(/\.00$/, '') + '억 원' : monthly.toLocaleString() + '만 원';
    document.getElementById('calcPerDeal').textContent = `건당 ${perDeal.toLocaleString()}만 원 × 월 ${cnt}건`;
  }
  ['calcSales', 'calcRate', 'calcCount'].forEach((id) => {
    document.getElementById(id).addEventListener('input', updateCalculator);
  });

  // =========================================================
  // 7. 모달 & 정식 PWA 1초 설치
  // =========================================================
  window.openModal = (id) => document.getElementById(id).classList.add('open');
  window.closeModal = (id) => document.getElementById(id).classList.remove('open');
  window.openInstallModal = () => openModal('installModal');

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    document.getElementById('installDirectWrap').style.display = 'block';
  });

  async function triggerPWAInstall() {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      deferredPrompt = null;
      if (outcome === 'accepted') {
        showToast('🎉 브랜드링크 500 앱이 홈 화면에 설치되었습니다!');
        closeModal('installModal');
      }
    } else {
      openModal('installModal');
    }
  }
  document.getElementById('pwaInstallBtn').addEventListener('click', triggerPWAInstall);
  document.getElementById('modalInstallBtn').addEventListener('click', triggerPWAInstall);

  // 초기화 실행
  populateVendingDropdowns();
  syncFromSelectedBrand();
  renderBrands();
  renderInfluencers();
  renderDeals();
  renderLogs();
  updateCalculator();
  updateHeaderStats();
})();
