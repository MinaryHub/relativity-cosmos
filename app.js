(() => {
  'use strict';

  // =========================================================================
  // 1. DOM 참조
  // =========================================================================
  const bgCanvas = document.getElementById('bg-stars');
  const bgCtx = bgCanvas.getContext('2d');

  const stageCanvas = document.getElementById('stage');
  const stageWrap = document.getElementById('stage-wrap');
  const ctx = stageCanvas.getContext('2d');

  const actBtns = [
    document.getElementById('act-btn-1'),
    document.getElementById('act-btn-2'),
    document.getElementById('act-btn-3'),
    document.getElementById('act-btn-4'),
  ];
  const ctrlPanels = [
    document.getElementById('ctrl-1'),
    document.getElementById('ctrl-2'),
    document.getElementById('ctrl-3'),
    document.getElementById('ctrl-4'),
  ];

  const actKicker = document.getElementById('act-kicker');
  const actTitle = document.getElementById('act-title');
  const actSubtitle = document.getElementById('act-subtitle');
  const insightText = document.getElementById('insight-text');
  const proofStrip = document.getElementById('proof-strip');
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');

  const btnSound = document.getElementById('btn-sound');
  const soundLabel = document.getElementById('sound-label');

  // 제1막 컨트롤
  const s1Speed = document.getElementById('s1-speed');
  const s1Badge = document.getElementById('s1-badge');
  const s1Stop = document.getElementById('s1-stop');
  const s1Half = document.getElementById('s1-half');
  const s1Max = document.getElementById('s1-max');
  const s1Reset = document.getElementById('s1-reset');

  // 제2막 컨트롤
  const s2Btns = document.querySelectorAll('.s2-v-btn');
  const s2Replay = document.getElementById('s2-replay');

  // 제3막 컨트롤
  const s3Btns = document.querySelectorAll('.s3-m-btn');
  const s3Reset = document.getElementById('s3-reset');

  // 제4막 컨트롤
  const gpsOnBtn = document.getElementById('gps-on');
  const gpsOffBtn = document.getElementById('gps-off');
  const gpsDriftBadge = document.getElementById('gps-drift-badge');
  const gpsResetBtn = document.getElementById('gps-reset');

  // =========================================================================
  // 2. 천문관 색상 팔레트 & 공용 유틸
  // =========================================================================
  const PAL = {
    bgTop: '#0b1430',
    bgBot: '#050918',
    fg: '#f1f5f9',
    muted: '#94a3b8',
    dim: 'rgba(148, 163, 184, 0.25)',
    border: 'rgba(148, 163, 184, 0.18)',
    glass: 'rgba(13, 22, 48, 0.84)',
    cyan: '#38bdf8',
    gold: '#f6c453',
    amber: '#fb923c',
    violet: '#a78bfa',
    green: '#34d399',
    red: '#f87171',
    meshOuter: 'rgba(56, 189, 248, 0.20)',
    meshInner: 'rgba(96, 165, 250, 0.56)',
    meshWave: 'rgba(246, 196, 83, 0.65)',
  };

  let W = 880;
  let H = 390;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  // =========================================================================
  // 3. 순수 Web Audio 신시사이저 (외부 음원 없이 시계 틱·중력파 사운드 구현)
  // =========================================================================
  const sound = {
    enabled: false,
    ctx: null,
    init() {
      if (this.ctx) {
        if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
        return;
      }
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      try {
        this.ctx = new AC();
      } catch (_) {
        this.ctx = null;
      }
    },
    toggle() {
      this.enabled = !this.enabled;
      if (this.enabled) {
        this.init();
        this.playTick(580, 0.05);
      }
      btnSound.classList.toggle('is-on', this.enabled);
      btnSound.setAttribute('aria-pressed', String(this.enabled));
      soundLabel.textContent = this.enabled ? '소리 켜짐' : '소리 꺼짐';
    },
    playTick(freq = 660, vol = 0.06) {
      if (!this.enabled || !this.ctx) return;
      try {
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(vol, now + 0.008);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.095);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.11);
      } catch (_) {}
    },
    playMergerChirp() {
      if (!this.enabled || !this.ctx) return;
      try {
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(92, now);
        osc.frequency.exponentialRampToValueAtTime(420, now + 0.34);
        osc.frequency.exponentialRampToValueAtTime(140, now + 0.62);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.11, now + 0.28);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.68);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.72);
      } catch (_) {}
    },
  };

  btnSound.addEventListener('click', () => sound.toggle());

  // =========================================================================
  // 4. 배경 천문관 별빛 레이어
  // =========================================================================
  const stars = [];
  function initStars() {
    const bw = window.innerWidth;
    const bh = window.innerHeight;
    const bdpr = Math.min(window.devicePixelRatio || 1, 2);
    bgCanvas.width = Math.floor(bw * bdpr);
    bgCanvas.height = Math.floor(bh * bdpr);
    bgCtx.setTransform(bdpr, 0, 0, bdpr, 0, 0);

    stars.length = 0;
    const count = Math.min(95, Math.max(45, Math.floor((bw * bh) / 15000)));
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * bw,
        y: Math.random() * bh,
        r: 0.6 + Math.random() * 1.3,
        phase: Math.random() * Math.PI * 2,
        speed: 0.4 + Math.random() * 1.1,
        baseAlpha: 0.18 + Math.random() * 0.45,
      });
    }
  }

  function drawBgStars(timeSec) {
    const bw = window.innerWidth;
    const bh = window.innerHeight;
    bgCtx.clearRect(0, 0, bw, bh);
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const a = s.baseAlpha * (0.55 + 0.45 * Math.sin(timeSec * s.speed + s.phase));
      bgCtx.fillStyle = `rgba(226, 232, 240, ${a.toFixed(3)})`;
      bgCtx.beginPath();
      bgCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      bgCtx.fill();
    }
  }

  // =========================================================================
  // 5. 공용 그리기 헬퍼
  // =========================================================================
  function rrect(x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function drawGlowOrb(x, y, r, color) {
    ctx.save();
    const grad = ctx.createRadialGradient(x, y, r * 0.2, x, y, r * 2.6);
    grad.addColorStop(0, color);
    grad.addColorStop(0.45, color + '55');
    grad.addColorStop(1, color + '00');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r * 2.6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.globalAlpha = 0.72;
    ctx.beginPath();
    ctx.arc(x - r * 0.28, y - r * 0.28, r * 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawCelestialClock(cx, cy, r, ticks, color, pop) {
    ctx.save();
    const sc = 1 + pop * 0.08;
    ctx.translate(cx, cy);
    ctx.scale(sc, sc);

    ctx.fillStyle = 'rgba(8, 14, 32, 0.92)';
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 4개 시계 눈금
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.55)';
    ctx.lineWidth = 1.4;
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * (r - 5), Math.sin(a) * (r - 5));
      ctx.lineTo(Math.cos(a) * (r - 2), Math.sin(a) * (r - 2));
      ctx.stroke();
    }

    const ang = -Math.PI / 2 + (ticks / 12) * Math.PI * 2;
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(ang) * (r - 6.5), Math.sin(ang) * (r - 6.5));
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(0, 0, 2.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawGlassBubble(cx, y, text, accentColor) {
    ctx.save();
    ctx.font = '700 13px "Pretendard", system-ui, sans-serif';
    const tw = ctx.measureText(text).width;
    const bw = tw + 24;
    const bh = 32;
    const bx = Math.max(10, Math.min(W - bw - 10, cx - bw / 2));
    const by = y - bh;

    ctx.fillStyle = 'rgba(9, 15, 34, 0.94)';
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 1.8;
    rrect(bx, by, bw, bh, 12);
    ctx.fill();
    ctx.stroke();

    const tipX = Math.max(bx + 14, Math.min(bx + bw - 14, cx));
    ctx.fillStyle = 'rgba(9, 15, 34, 0.94)';
    ctx.beginPath();
    ctx.moveTo(tipX - 6, by + bh - 1);
    ctx.lineTo(tipX + 6, by + bh - 1);
    ctx.lineTo(tipX, by + bh + 7);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(tipX - 6, by + bh);
    ctx.lineTo(tipX, by + bh + 7);
    ctx.lineTo(tipX + 6, by + bh);
    ctx.stroke();

    ctx.fillStyle = accentColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, bx + bw / 2, by + bh / 2 + 0.5);
    ctx.restore();
  }

  // =========================================================================
  // 6. 4막 상태 정의
  // =========================================================================
  let currentAct = 1; // 1 | 2 | 3 | 4

  // 제1막: 빛 공 시계
  const act1 = {
    beta: 0.78,
    earthTicks: 0,
    shipTicks: 0,
    shipX: 0,
    trail: [],
    earthPop: 0,
    shipPop: 0,
    starOffset: 0,
  };

  // 제2막: 사라진 '동시'
  const act2 = {
    beta: 0.46,
    t: -0.25,
    playedFront: false,
    playedPlat: false,
  };

  // 제3막: 시공간 직물 & 블랙홀 충돌 중력파
  const act3 = {
    mode: 'blackhole', // 'empty' | 'sun' | 'blackhole' | 'merger'
    mass: 0.88,
    farTime: 0,
    nearTime: 0,
    marbles: [],
    lights: [],
    spawnT: 0,
    waveIdx: 0,
    // 블랙홀 충돌 중력파 상태
    mergerT: 0,
    merged: false,
    waveOriginT: -10,
  };

  // 제4막: GPS 11km 오차 실험
  const act4 = {
    correctionOn: true,
    hours: 0,          // 경과 시간 (0 ~ 24시간)
    satAngle: 0,
    pulsePhase: 0,
  };

  // =========================================================================
  // 7. 막 전환 & 서사 카피 업데이트
  // =========================================================================
  function goAct(n) {
    currentAct = n;
    actBtns.forEach((b, idx) => {
      const on = idx + 1 === n;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', String(on));
    });
    ctrlPanels.forEach((p, idx) => p.classList.toggle('is-hidden', idx + 1 !== n));
    proofStrip.classList.toggle('is-hidden', n !== 4);

    btnPrev.disabled = n === 1;
    stageCanvas.style.cursor = n === 3 ? 'pointer' : 'default';

    if (n === 1) {
      btnNext.textContent = "제2막: 사라진 '동시' →";
      updateAct1Copy();
    } else if (n === 2) {
      btnNext.textContent = '제3막: 휘어진 우주와 중력파 →';
      resetAct2();
      updateAct2Copy();
    } else if (n === 3) {
      btnNext.textContent = '제4막: 내 손안의 GPS 증명 →';
      if (act3.marbles.length === 0) seedAct3();
      updateAct3Copy();
    } else {
      btnNext.textContent = '제1막부터 다시 체험 ↺';
      updateAct4Copy();
    }
  }

  function updateAct1Copy() {
    const pct = Math.round(act1.beta * 100);
    const rate = Math.sqrt(Math.max(0.01, 1 - act1.beta * act1.beta));
    const ratePct = Math.round(rate * 100);
    s1Badge.textContent = pct === 0 ? '정지 (0%)' : `빛 속도의 ${pct}%`;

    if (currentAct !== 1) return;
    actKicker.textContent = '제1막 · 300년 상식의 붕괴';
    actTitle.textContent = pct === 0
      ? '멈춰 있을 때는 지구와 탐사선의 시간이 똑같이 흐릅니다'
      : `빛 속도의 ${pct}%로 날면 탐사선 시간은 ${ratePct}% 속도로 느려집니다`;
    actSubtitle.innerHTML = '우주에서 유일하게 절대적인 기준은 시간이 아니라 <strong>빛의 속도</strong>입니다. 우측 상단 <strong>소리 켜기</strong>로 두 시계의 박자 차이도 들어보세요.';
    insightText.innerHTML = pct === 0
      ? '탐사선이 멈춰 있어 두 빛 공 모두 <strong>똑같은 짧은 직선</strong>을 오갑니다. 슬라이더를 밀어 아광속으로 가속해 보세요.'
      : `탐사선이 앞으로 날면 빛 공이 <strong>대각선으로 더 긴 거리</strong>를 뛰어야 합니다. 빛의 속도는 늘 같으므로 한 번 왕복하는 데 더 오래 걸려 <strong>시간 자체가 ${ratePct}%로 느려집니다.</strong>`;
  }

  function resetAct2() {
    act2.t = -0.25;
    act2.playedFront = false;
    act2.playedPlat = false;
  }

  function updateAct2Copy() {
    if (currentAct !== 2) return;
    const moving = act2.beta > 0.01;
    actKicker.textContent = '제2막 · 시간과 공간이 하나로 얽히다';
    actTitle.textContent = moving
      ? '동시에 켜진 두 빛 — 왜 열차 안에서는 앞쪽 빛이 먼저 도착할까?'
      : '열차가 멈춰 있을 때는 두 관찰자 모두 양쪽 빛을 동시에 봅니다';
    actSubtitle.innerHTML = moving
      ? '열차가 <strong>오른쪽(주황 빛)을 향해 달려가고 있기</strong> 때문입니다. 두 관찰자의 말풍선이 뜨는 순간을 비교해 보세요.'
      : '아래 <strong>달리는 열차</strong>를 눌러 우주 열차를 출발시켜 보세요.';
    insightText.innerHTML = moving
      ? '누가 착각한 것이 아닙니다. 빛의 속도는 누구에게나 똑같으므로 열차 안에서는 <strong>"앞쪽 빛이 실제로 먼저 켜졌다"</strong>가 물리적 진실입니다. 즉 우주에 모두에게 공통된 <strong>단 하나의 "지금"은 존재하지 않습니다.</strong>'
      : '정지 상태에서는 열차 승객과 정거장 관찰자 모두 양쪽 빛을 정확히 동시에 받습니다.';
  }

  function updateAct3Copy() {
    if (currentAct !== 3) return;
    actKicker.textContent = '제3막 · 중력은 힘이 아니라 우주의 모양이다';

    if (act3.mode === 'empty') {
      actTitle.textContent = '질량이 없는 빈 우주는 평평한 시공간 직물입니다';
      actSubtitle.innerHTML = '아무것도 없으므로 별빛도 행성도 <strong>완벽한 직선</strong>으로 나아가며, 어디서나 시간이 같습니다.';
      insightText.innerHTML = '아래에서 <strong>태양</strong>이나 <strong>블랙홀</strong>, 또는 <strong>블랙홀 2개 충돌</strong>을 눌러 시공간의 모양이 어떻게 바뀌는지 확인해 보세요.';
    } else if (act3.mode === 'sun') {
      actTitle.textContent = '질량이 시공간을 오목하게 휘게 만들면, 행성과 빛이 그 경사를 따릅니다';
      actSubtitle.innerHTML = '화면을 클릭해 새 행성을 올려놓아 보세요. <strong>보이지 않는 줄 없이 시공간의 기울기를 따라 공전합니다.</strong>';
      insightText.innerHTML = '아인슈타인의 일반 상대성 이론은 중력을 <strong>"질량이 휘어 놓은 시공간의 곡률"</strong>로 재정의했습니다. 그래서 질량이 없는 빛조차 별 옆을 지날 때 휘어집니다.';
    } else if (act3.mode === 'blackhole') {
      const rate = Math.sqrt(Math.max(0.02, 1 - act3.mass));
      const extH = 1 / rate;
      const hh = Math.floor(extH);
      const mm = Math.round((extH - hh) * 60);
      actTitle.textContent = `블랙홀 곁 1시간 = 지구에서 ${hh}시간 ${mm}분`;
      actSubtitle.innerHTML = '시공간이 극한으로 깊어져 <strong>빛조차 탈출하지 못하고, 중력장 속 시간은 눈에 띄게 느려집니다.</strong>';
      insightText.innerHTML = `영화 &lt;인터스텔라&gt;의 시간 지연은 상상이 아니라 정확한 방정식의 예측입니다. 블랙홀 근처의 1시간 동안 먼 우주에서는 <strong>${hh}시간 ${mm}분</strong>이 흐릅니다.`;
    } else {
      actTitle.textContent = '두 블랙홀이 충돌하면 시공간 자체가 잔물결처럼 출렁입니다';
      actSubtitle.innerHTML = '2015년 인류는 13억 광년 밖 블랙홀 충돌이 보낸 <strong>중력파(Gravitational Wave)</strong>를 LIGO로 최초 수신했습니다.';
      insightText.innerHTML = '아인슈타인이 1916년 예언하고 꼭 100년 만에 인류가 직접 포착한 <strong>중력파</strong>는, 우주의 빈 공간이 텅 빈 무대가 아니라 실제로 떨리는 물리적 직물임을 증명했습니다.';
    }
  }

  function updateAct4Copy() {
    if (currentAct !== 4) return;
    actKicker.textContent = '제4막 · 지금 이 순간, 내 손안에서 작동하는 우주 법칙';
    if (act4.correctionOn) {
      actTitle.textContent = '상대성 이론이 없다면 오늘의 스마트폰 내비게이션도 작동하지 않습니다';
      actSubtitle.innerHTML = '고도 20,200km GPS 위성의 시계는 지구보다 매일 <strong>+38마이크로초</strong> 빨라지며, 시스템이 이를 자동 보정하고 있습니다.';
      insightText.innerHTML = '특수 상대성(위성 속도 때문에 <strong>-7μs/일 느려짐</strong>)과 일반 상대성(지구 중력이 약해 <strong>+45μs/일 빨라짐</strong>)을 합한 <strong>+38μs/일</strong>을 매초 보정합니다. 지금 <strong>보정 끄기</strong>를 눌러 무슨 일이 생기는지 확인해 보세요!';
      gpsDriftBadge.textContent = '오차 3m · 정상 주행';
      gpsDriftBadge.className = 'pill-metric pill-ok';
    } else {
      const driftKm = (act4.hours / 24) * 11.4;
      actTitle.textContent = `보정을 끄자 하루 만에 내 위치가 ${driftKm.toFixed(1)} km 빗나갔습니다!`;
      actSubtitle.innerHTML = '빛은 1마이크로초에 300m를 날아가므로, 하루 38μs의 시계 오차가 곧바로 <strong>11.4 km의 위치 오차</strong>로 쌓입니다.';
      insightText.innerHTML = '상대성 이론은 먼 우주의 철학이 아니라, 지금 이 순간에도 인류의 GPS·항공·금융 시각 동기화를 지탱하는 <strong>검증된 우주의 작동 원리</strong>입니다.';
      gpsDriftBadge.textContent = `${act4.hours.toFixed(1)}시간 경과 · 오차 ${driftKm.toFixed(1)} km`;
      gpsDriftBadge.className = 'pill-metric pill-danger';
    }
  }

  // =========================================================================
  // 8. 이벤트 바인딩
  // =========================================================================
  actBtns.forEach((b, i) => b.addEventListener('click', () => goAct(i + 1)));
  btnPrev.addEventListener('click', () => { if (currentAct > 1) goAct(currentAct - 1); });
  btnNext.addEventListener('click', () => { goAct(currentAct < 4 ? currentAct + 1 : 1); });

  // 제1막 이벤트
  s1Speed.addEventListener('input', () => {
    act1.beta = Number(s1Speed.value) / 100;
    if (act1.beta === 0) act1.trail = [];
    updateAct1Copy();
  });
  s1Stop.addEventListener('click', () => {
    act1.beta = 0; s1Speed.value = '0';
    act1.trail = []; act1.earthTicks = 0; act1.shipTicks = 0;
    updateAct1Copy();
  });
  s1Half.addEventListener('click', () => {
    act1.beta = 0.87; s1Speed.value = '87';
    act1.trail = []; act1.earthTicks = 0; act1.shipTicks = 0;
    updateAct1Copy();
  });
  s1Max.addEventListener('click', () => {
    act1.beta = 0.92; s1Speed.value = '92';
    act1.trail = []; act1.earthTicks = 0; act1.shipTicks = 0;
    updateAct1Copy();
  });
  s1Reset.addEventListener('click', () => {
    act1.earthTicks = 0; act1.shipTicks = 0; act1.shipX = 0; act1.trail = [];
  });

  // 제2막 이벤트
  s2Btns.forEach((b) => {
    b.addEventListener('click', () => {
      s2Btns.forEach((x) => x.classList.remove('is-selected'));
      b.classList.add('is-selected');
      act2.beta = Number(b.getAttribute('data-s2-v'));
      resetAct2();
      updateAct2Copy();
    });
  });
  s2Replay.addEventListener('click', () => {
    resetAct2();
    sound.playTick(520, 0.04);
  });

  // 제3막 이벤트
  s3Btns.forEach((b) => {
    b.addEventListener('click', () => {
      s3Btns.forEach((x) => x.classList.remove('is-selected'));
      b.classList.add('is-selected');
      const mode = b.getAttribute('data-s3-mode');
      setAct3Mode(mode);
    });
  });

  function setAct3Mode(mode) {
    act3.mode = mode;
    if (mode === 'empty') act3.mass = 0;
    else if (mode === 'sun') act3.mass = 0.42;
    else if (mode === 'blackhole') act3.mass = 0.88;
    else {
      act3.mass = 0.90;
      act3.mergerT = 0;
      act3.merged = false;
      act3.waveOriginT = -10;
    }
    updateAct3Copy();
  }

  s3Reset.addEventListener('click', () => {
    act3.farTime = 0;
    act3.nearTime = 0;
    if (act3.mode === 'merger') {
      act3.mergerT = 0;
      act3.merged = false;
      act3.waveOriginT = -10;
    }
    seedAct3();
  });

  // 제3막 캔버스 클릭 -> 행성 굴리기
  stageCanvas.addEventListener('pointerdown', (e) => {
    if (currentAct !== 3) return;
    const rect = stageCanvas.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    const p = getAct3Proj();
    const wx = Math.max(-2.8, Math.min(2.8, (sx - p.cx) / p.scaleX));
    const wy = Math.max(-1.8, Math.min(1.8, (sy - p.cy) / p.scaleY));
    const r = Math.hypot(wx, wy) || 1;
    const vOrb = act3.mass < 0.05 ? 1.5 : Math.sqrt((act3.mass * 2.9) / Math.max(0.65, r)) * 0.96;
    const vx = act3.mass < 0.05 ? 1.8 : (-wy / r) * vOrb;
    const vy = act3.mass < 0.05 ? 0 : (wx / r) * vOrb;
    const palette = [PAL.green, PAL.cyan, PAL.violet, PAL.gold];
    act3.marbles.push({
      x: wx, y: wy, vx, vy,
      trail: [{ x: wx, y: wy }],
      captured: false,
      color: palette[act3.marbles.length % palette.length],
    });
    if (act3.marbles.length > 7) act3.marbles.shift();
    sound.playTick(540, 0.04);
  });

  // 제4막 GPS 이벤트
  function setGPSCorrection(isOn) {
    act4.correctionOn = isOn;
    gpsOnBtn.classList.toggle('is-selected', isOn);
    gpsOffBtn.classList.toggle('is-selected', !isOn);
    act4.hours = 0;
    updateAct4Copy();
    sound.playTick(isOn ? 640 : 320, 0.05);
  }
  gpsOnBtn.addEventListener('click', () => setGPSCorrection(true));
  gpsOffBtn.addEventListener('click', () => setGPSCorrection(false));
  gpsResetBtn.addEventListener('click', () => {
    act4.hours = 0;
    updateAct4Copy();
  });

  // =========================================================================
  // 9. 제1막 렌더링: 깨진 시간의 상식 (빛 공 시계 + 사운드)
  // =========================================================================
  function stepAct1(dt) {
    const b = act1.beta;
    const rate = Math.sqrt(Math.max(0.01, 1 - b * b));
    const mirrorH = H - 156;
    const cPx = mirrorH * 1.12;

    const prevE = Math.floor(act1.earthTicks);
    const prevS = Math.floor(act1.shipTicks);
    act1.earthTicks += (cPx / mirrorH) * dt;
    act1.shipTicks += (cPx / mirrorH) * rate * dt;

    if (Math.floor(act1.earthTicks) > prevE) {
      act1.earthPop = 1;
      sound.playTick(680, 0.055);
    }
    if (Math.floor(act1.shipTicks) > prevS) {
      act1.shipPop = 1;
      sound.playTick(415, 0.06);
    }
    act1.earthPop = Math.max(0, act1.earthPop - dt * 3.4);
    act1.shipPop = Math.max(0, act1.shipPop - dt * 3.4);

    const leftW = W < 480 ? Math.max(122, W * 0.34) : Math.min(210, W * 0.28);
    const trackStart = leftW + 44;
    const trackEnd = W - 44;
    const trackSpan = Math.max(110, trackEnd - trackStart);

    if (b > 0.01) {
      act1.shipX += b * cPx * dt;
      act1.starOffset = (act1.starOffset + b * 110 * dt) % 80;
      if (act1.shipX > trackSpan) {
        act1.shipX -= trackSpan;
        act1.trail = [];
      }
    } else {
      act1.shipX += (trackSpan * 0.45 - act1.shipX) * Math.min(1, dt * 8);
    }

    const topY = 100;
    const botY = H - 58;
    const yFromTicks = (tk) => {
      const f = tk % 2;
      const tri = f <= 1 ? f : 2 - f;
      return topY + (botY - topY) * (1 - tri);
    };
    const sx = trackStart + act1.shipX;
    const sy = yFromTicks(act1.shipTicks);
    if (b > 0.01) {
      act1.trail.push({ x: sx, y: sy });
      if (act1.trail.length > 260) act1.trail.shift();
    }
  }

  function drawAct1() {
    const leftW = W < 480 ? Math.max(122, W * 0.34) : Math.min(210, W * 0.28);
    const topY = 100;
    const botY = H - 58;
    const yFromTicks = (tk) => {
      const f = tk % 2;
      const tri = f <= 1 ? f : 2 - f;
      return topY + (botY - topY) * (1 - tri);
    };

    // 은은한 우주 속도 유선(별빛 스트릭)
    if (act1.beta > 0.05) {
      ctx.save();
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
      ctx.lineWidth = 1;
      const len = 10 + act1.beta * 28;
      for (let i = 0; i < 9; i++) {
        const ly = 96 + ((i * 31) % (H - 150));
        const lx = W - (((i * 97 + act1.starOffset * 4) % (W - leftW - 20)) + 10);
        ctx.beginPath();
        ctx.moveTo(lx, ly);
        ctx.lineTo(lx + len, ly);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 중앙 구분선
    ctx.strokeStyle = PAL.border;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(leftW, 20);
    ctx.lineTo(leftW, H - 20);
    ctx.stroke();

    // ---------- 좌측: 지구 정거장 ----------
    const ex = leftW / 2;
    const ey = yFromTicks(act1.earthTicks);
    const isNarrow = W < 480;
    const eClockR = isNarrow ? 17 : 21;
    const eClockX = isNarrow ? Math.max(26, ex - 28) : ex - 38;
    const eTextX = eClockX + eClockR + 10;

    drawCelestialClock(eClockX, 46, eClockR, act1.earthTicks, PAL.cyan, act1.earthPop);
    ctx.textAlign = 'left';
    ctx.font = '600 12px "Pretendard", system-ui, sans-serif';
    ctx.fillStyle = PAL.muted;
    ctx.fillText('지구 시계', eTextX, 40);
    ctx.font = '800 18px ui-monospace, SFMono-Regular, monospace';
    ctx.fillStyle = PAL.cyan;
    ctx.fillText(`${Math.floor(act1.earthTicks)}초`, eTextX, 61);

    // 지구 유리 챔버
    ctx.fillStyle = 'rgba(56, 189, 248, 0.06)';
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
    ctx.lineWidth = 1.6;
    rrect(ex - 32, topY - 6, 64, botY - topY + 12, 12);
    ctx.fill();
    ctx.stroke();

    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.48)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(ex, topY);
    ctx.lineTo(ex, botY);
    ctx.stroke();
    ctx.restore();

    // 거울
    ctx.strokeStyle = PAL.cyan;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(ex - 18, topY); ctx.lineTo(ex + 18, topY);
    ctx.moveTo(ex - 18, botY); ctx.lineTo(ex + 18, botY);
    ctx.stroke();

    drawGlowOrb(ex, ey, 7, PAL.gold);

    ctx.textAlign = 'center';
    ctx.font = '600 12px "Pretendard", system-ui, sans-serif';
    ctx.fillStyle = PAL.cyan;
    ctx.fillText('짧은 직선 거리', ex, H - 22);

    // ---------- 우측: 아광속 탐사선 ----------
    const rightCx = leftW + (W - leftW) / 2;
    const rClockX = isNarrow ? leftW + 34 : rightCx - 58;
    drawCelestialClock(rClockX, 46, eClockR, act1.shipTicks, PAL.amber, act1.shipPop);
    ctx.textAlign = 'left';
    ctx.font = '600 12px "Pretendard", system-ui, sans-serif';
    ctx.fillStyle = PAL.muted;
    ctx.fillText('탐사선 시계', rClockX + eClockR + 10, 40);
    ctx.font = '800 18px ui-monospace, SFMono-Regular, monospace';
    ctx.fillStyle = PAL.amber;
    ctx.fillText(`${Math.floor(act1.shipTicks)}초`, rClockX + eClockR + 10, 61);

    const diff = Math.floor(act1.earthTicks) - Math.floor(act1.shipTicks);
    if (diff > 0 && W > 500) {
      ctx.font = '700 12px "Pretendard", system-ui, sans-serif';
      ctx.fillStyle = PAL.gold;
      ctx.textAlign = 'right';
      ctx.fillText(`지구보다 ${diff}초 느려짐`, W - 20, 52);
    }

    const trackStart = leftW + 44;
    const sx = trackStart + act1.shipX;
    const sy = yFromTicks(act1.shipTicks);

    // 대각선 황금 빛 궤적
    if (act1.trail.length > 1 && act1.beta > 0.01) {
      ctx.save();
      ctx.strokeStyle = PAL.gold;
      ctx.lineWidth = 3;
      ctx.shadowColor = 'rgba(246, 196, 83, 0.55)';
      ctx.shadowBlur = 10;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(act1.trail[0].x, act1.trail[0].y);
      for (let i = 1; i < act1.trail.length; i++) ctx.lineTo(act1.trail[i].x, act1.trail[i].y);
      ctx.stroke();
      ctx.restore();
    }

    // 로렌츠 수축이 반영된 탐사선 챔버
    const rate = Math.sqrt(Math.max(0.08, 1 - act1.beta * act1.beta));
    const rw = Math.max(24, 64 * rate);
    ctx.fillStyle = 'rgba(251, 146, 60, 0.09)';
    ctx.strokeStyle = 'rgba(251, 146, 60, 0.72)';
    ctx.lineWidth = 1.8;
    rrect(sx - rw / 2, topY - 6, rw, botY - topY + 12, 11);
    ctx.fill();
    ctx.stroke();

    if (act1.beta > 0.01) {
      ctx.fillStyle = PAL.amber;
      ctx.beginPath();
      ctx.moveTo(sx + rw / 2 + 11, (topY + botY) / 2);
      ctx.lineTo(sx + rw / 2, (topY + botY) / 2 - 11);
      ctx.lineTo(sx + rw / 2, (topY + botY) / 2 + 11);
      ctx.closePath();
      ctx.fill();
    }

    const mw = Math.max(10, rw * 0.55);
    ctx.strokeStyle = PAL.amber;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(sx - mw / 2, topY); ctx.lineTo(sx + mw / 2, topY);
    ctx.moveTo(sx - mw / 2, botY); ctx.lineTo(sx + mw / 2, botY);
    ctx.stroke();

    drawGlowOrb(sx, sy, 7, PAL.gold);

    ctx.textAlign = 'center';
    ctx.font = '600 12px "Pretendard", system-ui, sans-serif';
    ctx.fillStyle = act1.beta > 0.01 ? PAL.amber : PAL.muted;
    ctx.fillText(
      act1.beta > 0.01
        ? (isNarrow ? '긴 대각선 거리 (시간 지연)' : '긴 대각선 거리 (같은 빛 속도 → 한 틱이 더 오래 걸림)')
        : '정지 상태 (지구와 같은 직선 거리)',
      rightCx,
      H - 22
    );
  }

  // =========================================================================
  // 10. 제2막 렌더링: 사라진 '동시' (우주 열차와 빛 파동)
  // =========================================================================
  function stepAct2(dt) {
    const b = act2.beta;
    const tFront = 1 / (1 + b);
    const tMax = 1 / Math.max(0.15, 1 - b) + 1.55;
    act2.t += dt * 0.42;

    if (!act2.playedFront && act2.t >= tFront) {
      act2.playedFront = true;
      sound.playTick(540, 0.05);
    }
    if (!act2.playedPlat && act2.t >= 1.0) {
      act2.playedPlat = true;
      sound.playTick(720, 0.05);
    }
    if (act2.t > tMax) resetAct2();
  }

  function drawAct2() {
    const b = act2.beta;
    const cx = W * 0.5;
    const halfL = Math.min(W * 0.32, 230);
    const railY = H * 0.52;

    // 빛나는 자기부상 궤도 레일
    ctx.save();
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(24, railY + 26);
    ctx.lineTo(W - 24, railY + 26);
    ctx.stroke();
    ctx.restore();

    const moveT = Math.max(0, act2.t);
    const trainX = cx + b * moveT * halfL;
    const trainW = halfL * 1.88;
    const trainH = 82;
    const trainTop = railY - trainH + 20;
    const passY = trainTop + 34;

    // 우주 열차 캡슐
    ctx.save();
    ctx.fillStyle = 'rgba(18, 30, 64, 0.72)';
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.72)';
    ctx.lineWidth = 2;
    rrect(trainX - trainW / 2, trainTop, trainW, trainH, 18);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    const tFront = 1 / (1 + b);
    const tRear = 1 / Math.max(0.08, 1 - b);

    if (b > 0.01 && act2.t < tFront) {
      ctx.font = '600 12px "Pretendard", system-ui, sans-serif';
      ctx.fillStyle = PAL.cyan;
      ctx.textAlign = 'center';
      ctx.fillText('우주 열차 이동 방향 →→', trainX, trainTop - 12);
    }

    // 두 관찰자 (천문관 미니멀 발광 노드)
    drawObserverNode(trainX, passY, PAL.cyan, '열차 승객');

    const platY = railY + 94;
    drawObserverNode(cx, platY, PAL.green, '정거장 관찰자');

    // 양쪽 광원
    const leftSrcX = cx - halfL;
    const rightSrcX = cx + halfL;
    drawGlowOrb(leftSrcX, passY, 5.5, PAL.cyan);
    drawGlowOrb(rightSrcX, passY, 5.5, PAL.amber);

    ctx.font = '700 12px "Pretendard", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = PAL.cyan;
    ctx.fillText('왼쪽 빛', leftSrcX, 34);
    ctx.fillStyle = PAL.amber;
    ctx.fillText('오른쪽 빛', rightSrcX, 34);

    // 팽창하는 빛 파동 (양쪽 완전 동일 속력)
    const waveR = Math.max(0, act2.t) * halfL;
    if (act2.t >= 0) {
      drawLightWave(leftSrcX, passY, waveR, PAL.cyan, 1);
      drawLightWave(rightSrcX, passY, waveR, PAL.amber, -1);
    }

    // 말풍선 (겹침 없는 검증된 여백)
    if (act2.t >= tFront) {
      if (b < 0.02) {
        drawGlassBubble(trainX, trainTop - 14, '양쪽 빛이 정확히 동시에 도착했다!', PAL.green);
      } else if (act2.t < tRear) {
        drawGlassBubble(trainX, trainTop - 14, '앞쪽(오른쪽) 빛이 먼저 도착했다!', PAL.amber);
      } else {
        drawGlassBubble(trainX, trainTop - 14, '오른쪽이 먼저 → 왼쪽은 한참 뒤에!', PAL.cyan);
      }
    }

    if (act2.t >= 1.0) {
      drawGlassBubble(cx, platY - 24, '아니, 내 눈엔 양쪽이 딱 동시에 왔어!', PAL.green);
    } else if (act2.t < 0) {
      drawGlassBubble(cx, 68, '양쪽 끝에서 동시에 빛을 발사합니다...', PAL.muted);
    }
  }

  function drawObserverNode(x, y, color, label) {
    drawGlowOrb(x, y, 8.5, color);
    ctx.font = '700 12px "Pretendard", system-ui, sans-serif';
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.fillText(label, x, y + 25);
  }

  function drawLightWave(sx, sy, r, color, dir) {
    if (r < 2 || r > W) return;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.4;
    ctx.globalAlpha = Math.max(0.22, 1 - r / (W * 0.78));
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, Math.PI * 2);
    ctx.stroke();
    const fx = sx + dir * r;
    if (fx > 12 && fx < W - 12) drawGlowOrb(fx, sy, 5, color);
    ctx.restore();
  }

  // =========================================================================
  // 11. 제3막 렌더링: 시공간 직물 + 블랙홀 충돌 중력파
  // =========================================================================
  function seedAct3() {
    act3.marbles = [];
    act3.lights = [
      { x: -3.0, y: -1.18, vx: 2.45, vy: 0, trail: [{ x: -3.0, y: -1.18 }], captured: false, age: 0 },
      { x: -2.4, y: 1.02, vx: 2.45, vy: 0, trail: [{ x: -2.4, y: 1.02 }], captured: false, age: 0 },
    ];
    const r = 1.62;
    const vOrb = act3.mass < 0.05 ? 1.4 : Math.sqrt((act3.mass * 2.9) / r);
    act3.marbles.push({
      x: r, y: 0, vx: 0, vy: vOrb,
      trail: [{ x: r, y: 0 }],
      captured: false,
      color: PAL.green,
    });
  }

  function getAct3Proj() {
    const cx = W * 0.5;
    const cy = H * 0.43;
    const scaleX = Math.min(W * 0.145, 120);
    return { cx, cy, scaleX, scaleY: scaleX * 0.48, scaleZ: 72 };
  }

  function act3Depth(wx, wy) {
    const m = act3.mass;
    let z = 0;

    if (act3.mode === 'merger') {
      if (!act3.merged) {
        // 두 블랙홀이 나선형으로 가까워지며 각각의 우물을 형성
        const prog = Math.min(1, act3.mergerT / 2.4);
        const sep = 0.78 * (1 - prog * 0.92);
        const ang = act3.mergerT * (2.6 + prog * 6.5);
        const bx1 = Math.cos(ang) * sep;
        const by1 = Math.sin(ang) * sep;
        const bx2 = -bx1;
        const by2 = -by1;
        z -= 0.78 / Math.sqrt((wx - bx1) ** 2 + (wy - by1) ** 2 + 0.24);
        z -= 0.78 / Math.sqrt((wx - bx2) ** 2 + (wy - by2) ** 2 + 0.24);
        // 나선형 예비 중력파 잔물결
        const r = Math.hypot(wx, wy);
        const theta = Math.atan2(wy, wx);
        z += 0.08 * prog * Math.sin(2 * theta - r * 3.8 + act3.mergerT * 8) * Math.exp(-r * 0.22);
      } else {
        // 충돌 후 단일 거대 블랙홀 + 시공간 전체로 퍼지는 중력파!
        z -= 1.62 / Math.sqrt(wx * wx + wy * wy + 0.28);
        const dtWave = act3.mergerT - act3.waveOriginT;
        const r = Math.hypot(wx, wy);
        const front = dtWave * 2.1;
        const distFromFront = r - front;
        const envelope = Math.exp(-(distFromFront * distFromFront) / 0.55) * Math.exp(-dtWave * 0.45);
        z += 0.34 * envelope * Math.sin((r - front) * 9.5);
      }
      return z;
    }

    if (m > 0.01) {
      z = -(m * 1.68) / Math.sqrt(wx * wx + wy * wy + 0.28);
    }
    return z;
  }

  function proj3(wx, wy, wz) {
    const p = getAct3Proj();
    return { x: p.cx + wx * p.scaleX, y: p.cy + wy * p.scaleY - wz * p.scaleZ };
  }

  function stepAct3(dt) {
    const m = act3.mass;
    const rate = Math.sqrt(Math.max(0.02, 1 - m));
    act3.farTime += dt * 1.6;
    act3.nearTime += dt * 1.6 * rate;

    // 블랙홀 2개 충돌 타이머
    if (act3.mode === 'merger') {
      act3.mergerT += dt;
      if (!act3.merged && act3.mergerT >= 2.4) {
        act3.merged = true;
        act3.waveOriginT = act3.mergerT;
        sound.playMergerChirp();
      }
      // 6.2초마다 자연스럽게 다시 충돌 시연
      if (act3.mergerT >= 6.2) {
        act3.mergerT = 0;
        act3.merged = false;
        act3.waveOriginT = -10;
      }
    }

    // 빛줄기 발사
    act3.spawnT += dt;
    if (act3.spawnT > 0.95) {
      act3.spawnT = 0;
      const ys = [-1.18, 0.95, -0.84, 1.32];
      const by = ys[act3.waveIdx % ys.length];
      act3.waveIdx++;
      act3.lights.push({ x: -3.0, y: by, vx: 2.45, vy: 0, trail: [{ x: -3.0, y: by }], captured: false, age: 0 });
      if (act3.lights.length > 10) act3.lights.shift();
    }

    const sub = 4;
    const h = dt / sub;
    const GM = m * 2.9;
    const capR = m >= 0.72 ? 0.44 : 0.24;

    for (let i = act3.lights.length - 1; i >= 0; i--) {
      const l = act3.lights[i];
      l.age += dt;
      if (!l.captured) {
        for (let k = 0; k < sub; k++) {
          const r2 = l.x * l.x + l.y * l.y;
          if (m > 0.15 && Math.sqrt(r2) < capR) { l.captured = true; break; }
          if (GM > 0.01) {
            const d = Math.pow(r2 + 0.06, 1.5);
            const boost = 1 + (0.45 * m) / (r2 + 0.18);
            l.vx += ((-GM * boost * l.x) / d) * h;
            l.vy += ((-GM * boost * l.y) / d) * h;
            const sp = Math.hypot(l.vx, l.vy) || 1;
            l.vx = (l.vx / sp) * 2.45;
            l.vy = (l.vy / sp) * 2.45;
          }
          l.x += l.vx * h;
          l.y += l.vy * h;
        }
        l.trail.push({ x: l.x, y: l.y });
        if (l.trail.length > 70) l.trail.shift();
      }
      if (Math.abs(l.x) > 4.2 || Math.abs(l.y) > 3.2 || l.age > 5.5) act3.lights.splice(i, 1);
    }

    for (let i = act3.marbles.length - 1; i >= 0; i--) {
      const mb = act3.marbles[i];
      if (mb.captured) continue;
      for (let k = 0; k < sub; k++) {
        const r2 = mb.x * mb.x + mb.y * mb.y;
        if (m > 0.15 && Math.sqrt(r2) < capR) { mb.captured = true; break; }
        if (GM > 0.01) {
          const d = Math.pow(r2 + 0.08, 1.5);
          mb.vx += ((-GM * mb.x) / d) * h;
          mb.vy += ((-GM * mb.y) / d) * h;
        }
        mb.x += mb.vx * h;
        mb.y += mb.vy * h;
      }
      mb.trail.push({ x: mb.x, y: mb.y });
      if (mb.trail.length > 110) mb.trail.shift();
      if (Math.abs(mb.x) > 5.0 || Math.abs(mb.y) > 4.0) act3.marbles.splice(i, 1);
    }
  }

  function drawAct3() {
    const m = act3.mass;
    const rx = 3.0;
    const ry = 1.9;
    const cols = 18;
    const rows = 11;

    // 1) 3D 시공간 격자 (중력파 전파 시 황금빛 강조)
    const isRippling = act3.mode === 'merger' && act3.merged && (act3.mergerT - act3.waveOriginT) < 2.5;
    ctx.lineWidth = 1.15;

    for (let r = 0; r <= rows; r++) {
      const wy = -ry + (r / rows) * (ry * 2);
      ctx.beginPath();
      for (let c = 0; c <= cols * 2; c++) {
        const wx = -rx + (c / (cols * 2)) * (rx * 2);
        const pt = proj3(wx, wy, act3Depth(wx, wy));
        if (c === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      const near = 1 - Math.abs(wy) / ry > 0.52;
      ctx.strokeStyle = isRippling && near ? PAL.meshWave : (near && m > 0.08 ? PAL.meshInner : PAL.meshOuter);
      ctx.stroke();
    }
    for (let c = 0; c <= cols; c++) {
      const wx = -rx + (c / cols) * (rx * 2);
      ctx.beginPath();
      for (let r = 0; r <= rows * 2; r++) {
        const wy = -ry + (r / (rows * 2)) * (ry * 2);
        const pt = proj3(wx, wy, act3Depth(wx, wy));
        if (r === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      const near = 1 - Math.abs(wx) / rx > 0.52;
      ctx.strokeStyle = isRippling && near ? PAL.meshWave : (near && m > 0.08 ? PAL.meshInner : PAL.meshOuter);
      ctx.stroke();
    }

    // 2) 행성 궤적 & 본체
    for (const mb of act3.marbles) {
      if (mb.trail.length > 1) {
        ctx.save();
        ctx.strokeStyle = mb.color;
        ctx.lineWidth = 2.1;
        ctx.globalAlpha = mb.captured ? 0.25 : 0.75;
        ctx.beginPath();
        for (let i = 0; i < mb.trail.length; i++) {
          const t = mb.trail[i];
          const pt = proj3(t.x, t.y, act3Depth(t.x, t.y));
          if (i === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
        ctx.restore();
      }
      if (!mb.captured) {
        const pt = proj3(mb.x, mb.y, act3Depth(mb.x, mb.y));
        drawGlowOrb(pt.x, pt.y, 6, mb.color);
      }
    }

    // 3) 휘어지는 별빛
    for (const l of act3.lights) {
      if (l.trail.length < 2) continue;
      ctx.save();
      ctx.strokeStyle = PAL.gold;
      ctx.lineWidth = 2;
      ctx.globalAlpha = l.captured ? 0.28 : 0.88;
      ctx.beginPath();
      for (let i = 0; i < l.trail.length; i++) {
        const t = l.trail[i];
        const pt = proj3(t.x, t.y, act3Depth(t.x, t.y));
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();
      ctx.restore();
      if (!l.captured) {
        const pt = proj3(l.x, l.y, act3Depth(l.x, l.y));
        drawGlowOrb(pt.x, pt.y, 4, PAL.gold);
      }
    }

    // 4) 중심 천체 (태양 / 단일 블랙홀 / 충돌하는 쌍성 블랙홀)
    if (act3.mode === 'merger' && !act3.merged) {
      const prog = Math.min(1, act3.mergerT / 2.4);
      const sep = 0.78 * (1 - prog * 0.92);
      const ang = act3.mergerT * (2.6 + prog * 6.5);
      for (const sgn of [1, -1]) {
        const bx = Math.cos(ang) * sep * sgn;
        const by = Math.sin(ang) * sep * sgn;
        const pt = proj3(bx, by, act3Depth(bx, by) * 0.45);
        drawBlackHoleBody(pt.x, pt.y, 13);
      }
      ctx.font = '700 12px "Pretendard", system-ui, sans-serif';
      ctx.fillStyle = PAL.gold;
      ctx.textAlign = 'center';
      ctx.fillText('두 블랙홀 나선형 접근 중...', W * 0.5, 32);
    } else if (m > 0.05) {
      const cPt = proj3(0, 0, act3Depth(0, 0) * 0.44);
      if (m > 0.7) {
        // 중력파 폭발 링
        if (act3.mode === 'merger' && act3.merged) {
          const dtW = act3.mergerT - act3.waveOriginT;
          if (dtW < 2.2) {
            ctx.save();
            ctx.strokeStyle = PAL.gold;
            ctx.lineWidth = 3 * (1 - dtW / 2.2);
            ctx.globalAlpha = Math.max(0, 1 - dtW / 2.2);
            ctx.beginPath();
            ctx.ellipse(cPt.x, cPt.y, 26 + dtW * 150, 13 + dtW * 72, 0, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          }
          ctx.font = '700 12px "Pretendard", system-ui, sans-serif';
          ctx.fillStyle = PAL.gold;
          ctx.textAlign = 'center';
          ctx.fillText('충돌 완료! 시공간 중력파가 우주 끝으로 퍼져나갑니다', W * 0.5, 32);
        }
        drawBlackHoleBody(cPt.x, cPt.y, 22);
        ctx.font = '700 12px "Pretendard", system-ui, sans-serif';
        ctx.fillStyle = PAL.amber;
        ctx.textAlign = 'center';
        ctx.fillText('블랙홀 (빛도 탈출 불가)', cPt.x, cPt.y - 34);
      } else {
        drawGlowOrb(cPt.x, cPt.y, 17, PAL.amber);
        ctx.font = '700 12px "Pretendard", system-ui, sans-serif';
        ctx.fillStyle = PAL.amber;
        ctx.textAlign = 'center';
        ctx.fillText('태양', cPt.x, cPt.y - 28);
      }
    }

    // 5) 두 개의 시계 (먼 우주 vs 중력장 곁)
    drawCelestialClock(54, 44, 19, act3.farTime, PAL.cyan, 0);
    ctx.font = '700 12px "Pretendard", system-ui, sans-serif';
    ctx.fillStyle = PAL.fg;
    ctx.textAlign = 'center';
    ctx.fillText('먼 우주 시계', 54, 78);
    ctx.fillStyle = PAL.cyan;
    ctx.fillText('속도 100%', 54, 94);

    const rate = Math.sqrt(Math.max(0.02, 1 - m));
    const nearX = W - 64;
    const nearY = H - 72;
    const anchor = proj3(0.85, 0.35, act3Depth(0.85, 0.35));

    ctx.save();
    ctx.setLineDash([3, 3]);
    ctx.strokeStyle = m > 0.3 ? PAL.red : PAL.cyan;
    ctx.globalAlpha = 0.65;
    ctx.beginPath();
    ctx.moveTo(anchor.x, anchor.y);
    ctx.lineTo(nearX - 24, nearY);
    ctx.stroke();
    ctx.restore();
    drawGlowOrb(anchor.x, anchor.y, 3.8, m > 0.3 ? PAL.red : PAL.cyan);

    drawCelestialClock(nearX, nearY, 19, act3.nearTime, m > 0.3 ? PAL.red : PAL.cyan, 0);
    ctx.font = '700 12px "Pretendard", system-ui, sans-serif';
    ctx.fillStyle = PAL.fg;
    ctx.textAlign = 'center';
    ctx.fillText(m > 0.7 ? '블랙홀 곁 시계' : '별 곁 시계', nearX, nearY + 36);
    ctx.fillStyle = m > 0.3 ? PAL.red : PAL.cyan;
    ctx.fillText(m < 0.05 ? '속도 100%' : `속도 ${Math.round(rate * 100)}%`, nearX, nearY + 52);
  }

  function drawBlackHoleBody(x, y, r) {
    ctx.save();
    const glow = ctx.createRadialGradient(x, y, r * 0.85, x, y, r * 1.9);
    glow.addColorStop(0, 'rgba(251, 146, 60, 0.85)');
    glow.addColorStop(0.5, 'rgba(246, 196, 83, 0.22)');
    glow.addColorStop(1, 'rgba(251, 146, 60, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, r * 1.9, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = PAL.amber;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y, r + 2, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#03050c';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // =========================================================================
  // 12. 제4막 렌더링: 내 손안의 우주 법칙 (GPS 11.4 km 오차 실험)
  // =========================================================================
  function stepAct4(dt) {
    act4.satAngle += dt * 0.65;
    act4.pulsePhase = (act4.pulsePhase + dt * 1.1) % 1;

    if (!act4.correctionOn && act4.hours < 24) {
      act4.hours = Math.min(24, act4.hours + dt * 4.4); // 약 5.5초 동안 하루(24시간) 시뮬레이션
      updateAct4Copy();
    }
  }

  function drawAct4() {
    const mapTop = 104;
    const mapH = H - mapTop - 16;
    const mapLeft = 18;
    const mapW = W - 36;

    // ---------- 상단 우주 궤도 영역: GPS 위성 + 전파 빔 ----------
    const satCenterX = W > 520 ? W * 0.38 : W * 0.5;
    const satSwing = W > 520 ? Math.min(130, W * 0.16) : Math.min(100, W * 0.22);
    const satX = satCenterX + Math.sin(act4.satAngle) * satSwing;
    const satY = 38;

    // 궤도 곡선
    ctx.save();
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.22)';
    ctx.setLineDash([4, 5]);
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(satCenterX, 118, Math.min(220, W * 0.30), 80, 0, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
    ctx.restore();

    // 위성 본체 (태양전지판 + 코어)
    ctx.save();
    ctx.fillStyle = 'rgba(56, 189, 248, 0.35)';
    ctx.strokeStyle = PAL.cyan;
    ctx.lineWidth = 1.4;
    ctx.fillRect(satX - 24, satY - 4, 16, 8);
    ctx.strokeRect(satX - 24, satY - 4, 16, 8);
    ctx.fillRect(satX + 8, satY - 4, 16, 8);
    ctx.strokeRect(satX + 8, satY - 4, 16, 8);
    ctx.fillStyle = PAL.gold;
    ctx.fillRect(satX - 6, satY - 6, 12, 12);
    ctx.restore();

    ctx.font = '600 12px "Pretendard", system-ui, sans-serif';
    ctx.fillStyle = PAL.cyan;
    ctx.textAlign = 'center';
    ctx.fillText('GPS 위성 (고도 20,200 km)', satX, satY + 24);

    // 우측 상단 텔레메트리 요약
    if (W > 520) {
      ctx.textAlign = 'right';
      ctx.font = '600 12px ui-monospace, SFMono-Regular, monospace';
      ctx.fillStyle = PAL.muted;
      ctx.fillText('특수(-7μs) + 일반(+45μs) = +38μs/일', W - 20, 28);
    }

    // ---------- 하단 다크모드 도시 내비게이션 지도 ----------
    ctx.save();
    ctx.fillStyle = 'rgba(8, 15, 34, 0.92)';
    ctx.strokeStyle = PAL.border;
    ctx.lineWidth = 1.5;
    rrect(mapLeft, mapTop, mapW, mapH, 14);
    ctx.fill();
    ctx.stroke();

    // 지도 클리핑
    ctx.beginPath();
    rrect(mapLeft + 1, mapTop + 1, mapW - 2, mapH - 2, 13);
    ctx.clip();

    // 도시 블록 도로망 격자
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.10)';
    ctx.lineWidth = 1;
    const step = 36;
    for (let x = mapLeft; x < mapLeft + mapW; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, mapTop);
      ctx.lineTo(x, mapTop + mapH);
      ctx.stroke();
    }
    for (let y = mapTop; y < mapTop + mapH; y += step) {
      ctx.beginPath();
      ctx.moveTo(mapLeft, y);
      ctx.lineTo(mapLeft + mapW, y);
      ctx.stroke();
    }

    // 한강 스타일의 우측 굽이치는 강
    ctx.strokeStyle = 'rgba(14, 116, 144, 0.45)';
    ctx.lineWidth = Math.max(44, mapW * 0.14);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(mapLeft + mapW * 0.72, mapTop - 20);
    ctx.bezierCurveTo(
      mapLeft + mapW * 0.64, mapTop + mapH * 0.35,
      mapLeft + mapW * 0.80, mapTop + mapH * 0.65,
      mapLeft + mapW * 0.68, mapTop + mapH + 20
    );
    ctx.stroke();

    ctx.font = '600 12px "Pretendard", system-ui, sans-serif';
    ctx.fillStyle = 'rgba(125, 211, 252, 0.65)';
    ctx.textAlign = 'center';
    ctx.fillText('강 (수면)', mapLeft + mapW * 0.73, mapTop + mapH - 18);

    // 실제 차량이 달리는 간선도로 (좌측 세로-대각 도로)
    const roadX = mapLeft + mapW * 0.30;
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.38)';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(roadX, mapTop - 10);
    ctx.lineTo(roadX, mapTop + mapH + 10);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(241, 245, 249, 0.35)';
    ctx.setLineDash([8, 8]);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(roadX, mapTop - 10);
    ctx.lineTo(roadX, mapTop + mapH + 10);
    ctx.stroke();
    ctx.setLineDash([]);

    // 실제 내 차량 위치 (도로 위 고정)
    const carX = roadX;
    const carY = mapTop + mapH * 0.54;

    // 위성 -> 실제 차량 전파 신호선
    ctx.save();
    ctx.strokeStyle = act4.correctionOn ? 'rgba(52, 211, 153, 0.28)' : 'rgba(248, 113, 113, 0.28)';
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(satX, satY + 8);
    ctx.lineTo(carX, carY);
    ctx.stroke();
    ctx.restore();

    // GPS가 보고하는 위치 (보정 꺼지면 강 한가운데로 11.4km 이동!)
    const driftFrac = act4.correctionOn ? 0 : act4.hours / 24;
    const maxDriftPx = Math.min(mapW * 0.42, 340);
    const gpsX = carX + driftFrac * maxDriftPx;
    const gpsY = carY - driftFrac * (mapH * 0.08);
    const driftKm = driftFrac * 11.4;

    // 보정 꺼짐 시 오차 반경 & 연결 점선
    if (!act4.correctionOn && driftFrac > 0.02) {
      const errR = Math.max(16, driftFrac * 68);
      ctx.fillStyle = 'rgba(248, 113, 113, 0.14)';
      ctx.strokeStyle = 'rgba(248, 113, 113, 0.65)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(gpsX, gpsY, errR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.save();
      ctx.strokeStyle = PAL.red;
      ctx.setLineDash([5, 4]);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(carX, carY);
      ctx.lineTo(gpsX, gpsY);
      ctx.stroke();
      ctx.restore();

      const midX = (carX + gpsX) / 2;
      const midY = (carY + gpsY) / 2 - 14;
      ctx.font = '800 13px ui-monospace, SFMono-Regular, monospace';
      ctx.fillStyle = PAL.red;
      ctx.textAlign = 'center';
      ctx.fillText(`+${driftKm.toFixed(1)} km 어긋남`, midX, midY);
    }

    // 실제 차량 마커
    drawGlowOrb(carX, carY, 7.5, PAL.green);
    ctx.font = '700 12px "Pretendard", system-ui, sans-serif';
    ctx.fillStyle = PAL.green;
    ctx.textAlign = 'center';
    ctx.fillText('실제 내 차량 (도로 위)', carX, carY + 26);

    // GPS 표시 위치 마커
    if (act4.correctionOn) {
      // 정상 펄스 링
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.55)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(carX, carY, 12 + act4.pulsePhase * 14, 0, Math.PI * 2);
      ctx.stroke();
      drawGlassBubble(carX + 68, carY - 18, '상대성 보정 작동 중 · 오차 3m', PAL.green);
    } else {
      drawGlowOrb(gpsX, gpsY, 7.5, PAL.red);
      ctx.font = '700 12px "Pretendard", system-ui, sans-serif';
      ctx.fillStyle = PAL.red;
      ctx.textAlign = 'center';
      ctx.fillText('GPS 표시 위치', gpsX, gpsY + 24);

      if (driftFrac > 0.65) {
        drawGlassBubble(gpsX, gpsY - 22, '강 한가운데로 오인 안내 중!', PAL.red);
      } else if (driftFrac > 0.12) {
        drawGlassBubble(gpsX, gpsY - 22, `시계 오차 누적 중 (${act4.hours.toFixed(0)}시간 경과)`, PAL.amber);
      }
    }

    // 좌측 상단 경과 시간 배지 (텍스트 너비 동적 계산으로 잘림 방지)
    ctx.font = '700 12px ui-monospace, SFMono-Regular, monospace';
    const badgeText = act4.correctionOn
      ? '시계 동기화: 보정 완료'
      : `보정 OFF 경과: ${act4.hours.toFixed(1)}h / 24h`;
    const badgeW = Math.ceil(ctx.measureText(badgeText).width) + 22;
    ctx.fillStyle = 'rgba(5, 9, 24, 0.86)';
    ctx.strokeStyle = PAL.border;
    ctx.lineWidth = 1;
    rrect(mapLeft + 12, mapTop + 12, badgeW, 30, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = act4.correctionOn ? PAL.green : PAL.amber;
    ctx.textAlign = 'left';
    ctx.fillText(badgeText, mapLeft + 23, mapTop + 31);

    ctx.restore(); // 지도 클리핑 해제
  }

  // =========================================================================
  // 13. 리사이즈 & 메인 애니메이션 루프
  // =========================================================================
  function resizeStage() {
    const rect = stageWrap.getBoundingClientRect();
    W = Math.max(300, Math.floor(rect.width));
    H = W < 600 ? 360 : 390;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    stageCanvas.width = Math.floor(W * dpr);
    stageCanvas.height = Math.floor(H * dpr);
    stageCanvas.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(resizeStage).observe(stageWrap);
  } else {
    window.addEventListener('resize', resizeStage);
  }
  window.addEventListener('resize', initStars);

  let prevTime = performance.now();

  function tick(now) {
    const dt = Math.min(0.05, (now - prevTime) / 1000);
    prevTime = now;

    drawBgStars(now / 1000);
    ctx.clearRect(0, 0, W, H);

    if (currentAct === 1) {
      stepAct1(dt);
      drawAct1();
    } else if (currentAct === 2) {
      stepAct2(dt);
      drawAct2();
    } else if (currentAct === 3) {
      stepAct3(dt);
      drawAct3();
    } else {
      stepAct4(dt);
      drawAct4();
    }

    requestAnimationFrame(tick);
  }

  // 초기화
  initStars();
  resizeStage();
  seedAct3();
  goAct(1);
  requestAnimationFrame(tick);
})();
