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
    document.getElementById('act-btn-5'),
    document.getElementById('act-btn-6'),
    document.getElementById('act-btn-7'),
    document.getElementById('act-btn-8'),
  ];
  const ctrlPanels = [
    document.getElementById('ctrl-1'),
    document.getElementById('ctrl-2'),
    document.getElementById('ctrl-3'),
    document.getElementById('ctrl-4'),
    document.getElementById('ctrl-5'),
    document.getElementById('ctrl-6'),
    document.getElementById('ctrl-7'),
    document.getElementById('ctrl-8'),
  ];

  const actKicker = document.getElementById('act-kicker');
  const actTitle = document.getElementById('act-title');
  const actSubtitle = document.getElementById('act-subtitle');
  const insightText = document.getElementById('insight-text');
  const proofStrip = document.getElementById('proof-strip');
  const lifeStrip = document.getElementById('life-strip');
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');

  const btnSound = document.getElementById('btn-sound');
  const soundLabel = document.getElementById('sound-label');
  const btnLang = document.getElementById('btn-lang');
  const langLabel = document.getElementById('lang-label');

  // =========================================================================
  // 1B. 한영 전환 (기본: 영어 'en', 선택: 한국어 'ko')
  // =========================================================================
  let currentLang = 'en';
  try {
    const saved = window.localStorage && localStorage.getItem('einstein_lang');
    if (saved === 'ko' || saved === 'en') currentLang = saved;
  } catch (_) {}

  const L = (en, ko) => (currentLang === 'ko' ? ko : en);

  const I18N_STATIC = {
    en: {
      pageTitle: 'Universe Born from Light — Einstein Physics Interactive Exhibit',
      tab1: '1. Time',
      tab2: '2. Now',
      tab3: '3. E=mc²',
      tab4: '4. Gravity',
      tab5: '5. Photons',
      tab6: '6. Atoms',
      tab7: '7. Proof',
      tab8: '8. Daily Life',
      s1Label: 'Ship Speed',
      s1Stop: 'Stop',
      s1Half: 'Half Time (87%)',
      s1Max: 'Extreme (92%)',
      reset: 'Reset',
      s2Label: 'Space Train',
      s2Stop: 'Stopped',
      s2Move: 'Moving',
      s2Fast: 'Hyper-speed',
      s2Replay: 'Fire Both Lights Again',
      emcLabel: 'Conversion Mode',
      emcChem: 'Coal Burning (Chem)',
      emcFusion: 'Solar Fusion (0.7%)',
      emcAnn: 'Matter–Antimatter (100%)',
      emcTrigger: 'Trigger Reaction',
      s3Label: 'Place on Spacetime',
      s3Empty: 'Empty Space',
      s3Sun: 'Sun',
      s3BH: 'Black Hole',
      s3Merger: 'Binary Merger (Waves)',
      s3Hint: 'Click stage to launch planets',
      peLabel: 'Light Color (Energy)',
      peRed: 'Red (Fail)',
      peBlue: 'Blue (Eject!)',
      peUV: 'UV',
      peDim: 'Dim',
      peBright: 'Bright',
      bmLabel: 'Water Temp',
      bmHide: 'Microscope View',
      bmXray: 'Water Molecules (Atoms!)',
      bmReset: 'Reset Trail',
      gpsLabel: 'Satellite Clock Correction (+38μs/day)',
      gpsOn: 'Correction ON (Real)',
      gpsOff: 'Correction OFF (Test!)',
      gpsReset: 'Reset Time',
      lifeLabel: 'Inspect Device',
      lifeChipGps: 'GPS & Phone',
      lifeChipSolar: 'Solar & Camera',
      lifeChipLaser: 'Fiber & Laser',
      lifeChipPet: 'PET Scan',
      lifeChipGold: 'Gold & Battery',
      lifeChipDiff: 'Air & Finance',
      lifeTourOff: 'Auto Tour: OFF',
      p1t: 'Photoelectric Effect (Nobel)',
      p1d: 'Core principle behind solar panels and smartphone camera sensors',
      p2t: 'Atoms Proven Real',
      p2d: "Jean Perrin's experiments confirmed Einstein's Brownian motion formula",
      p3t: 'Stimulated Emission → Laser',
      p3d: 'Predicted light amplification that powers lasers & fiber optics',
      p4t: 'Eclipse Starlight Bending',
      p4d: 'First observation of starlight curving as it passed the Sun',
      p5t: 'E = mc² & Nuclear Energy',
      p5d: 'Explained solar fusion and enabled PET cancer scans & nuclear power',
      p6t: 'GPS Satellite Correction',
      p6d: 'Daily 38μs relativistic offset makes modern navigation accurate',
      p7t: 'Gravitational Waves (LIGO)',
      p7d: 'Captured spacetime ripples from black holes colliding 1.3B ly away',
      p8t: 'Black Hole Shadow Imaged',
      p8d: "Humanity's first direct image of the glowing ring around an event horizon",
      l1Tag: 'Special + General Relativity',
      l1Title: 'Smartphone GPS & Ride-Hailing',
      l1Desc: 'Corrects +38μs/day satellite clock drift so maps stay within 3 meters.',
      l2Tag: 'Photoelectric Effect · 1905',
      l2Title: 'Solar Panels, Cameras & Auto Doors',
      l2Desc: 'Photons knock electrons free in silicon chips, cameras, and door sensors.',
      l3Tag: 'Stimulated Emission · 1917',
      l3Title: 'Fiber Internet, Barcodes & Face ID',
      l3Desc: 'Amplified coherent laser light carries global internet and scans 3D faces.',
      l4Tag: 'E = mc² · 1905',
      l4Title: 'Hospital PET Cancer Scans',
      l4Desc: 'Antimatter tracers annihilate into twin gamma rays to map tumors in 3D.',
      l5Tag: 'Relativistic Electrons',
      l5Title: 'Yellow Gold & Car Batteries',
      l5Desc: 'Near-light-speed electrons make gold shine yellow and give car batteries 80% of their voltage.',
      l6Tag: 'Brownian Motion · 1905',
      l6Title: 'HEPA Air Filters, Drug Delivery & Finance',
      l6Desc: 'Random-walk math traps ultrafine dust, guides nanomedicine, and prices options.',
      prev: '← Prev Act',
    },
    ko: {
      pageTitle: '빛에서 시작된 우주 — 아인슈타인 물리학 인터랙티브 전시',
      tab1: '1. 시간',
      tab2: '2. 동시',
      tab3: '3. E=mc²',
      tab4: '4. 중력',
      tab5: '5. 광전효과',
      tab6: '6. 브라운운동',
      tab7: '7. 증명',
      tab8: '8. 생활적용',
      s1Label: '탐사선 속도',
      s1Stop: '멈춤 비교',
      s1Half: '시간 절반 (87%)',
      s1Max: '극한 (92%)',
      reset: '리셋',
      s2Label: '우주 열차 상태',
      s2Stop: '멈춘 열차',
      s2Move: '달리는 열차',
      s2Fast: '초고속 열차',
      s2Replay: '양쪽 빛 다시 켜기',
      emcLabel: '에너지 변환 방식',
      emcChem: '석탄 연소 (화학)',
      emcFusion: '태양 핵융합 (0.7%)',
      emcAnn: '물질·반물질 (100%)',
      emcTrigger: '반응 다시 일으키기',
      s3Label: '시공간 위에 올리기',
      s3Empty: '텅 빈 우주',
      s3Sun: '태양',
      s3BH: '블랙홀',
      s3Merger: '블랙홀 2개 충돌 (중력파)',
      s3Hint: '화면을 클릭해 행성을 굴려보세요',
      peLabel: '빛의 색상 (에너지)',
      peRed: '빨강 (실패)',
      peBlue: '파랑 (방출!)',
      peUV: '자외선',
      peDim: '약한 빛',
      peBright: '강한 빛',
      bmLabel: '물 온도',
      bmHide: '현미경 시야',
      bmXray: '물 분자 투시 (원자!)',
      bmReset: '궤적 리셋',
      gpsLabel: '위성 시계 상대성 보정 (+38μs/일)',
      gpsOn: '보정 켜짐 (현실)',
      gpsOff: '보정 끄기 (실험!)',
      gpsReset: '시간 리셋',
      lifeLabel: '생활 사례 선택',
      lifeChipGps: 'GPS·스마트폰',
      lifeChipSolar: '태양광·카메라',
      lifeChipLaser: '광인터넷·레이저',
      lifeChipPet: '병원 PET 촬영',
      lifeChipGold: '황금·차 배터리',
      lifeChipDiff: '공기청정·금융',
      lifeTourOff: '자동 투어: 꺼짐',
      p1t: '광전 효과 (노벨상)',
      p1d: '태양광 패널과 스마트폰 카메라 이미지 센서의 핵심 원리',
      p2t: '원자의 실재 확정',
      p2d: '장 페랭이 브라운 운동 예측을 실험으로 입증해 원자론 확립',
      p3t: '유도 방출 → 레이저',
      p3d: '아인슈타인이 예언한 빛의 증폭이 광통신·레이저 기술로 탄생',
      p4t: '개기일식 별빛 굴절',
      p4d: '태양 옆을 지난 별빛이 실제로 휘는 현상을 최초 관측',
      p5t: 'E = mc² & 핵에너지',
      p5d: '태양의 핵융합 원리 해명 및 PET 암 진단·원자력에 응용',
      p6t: 'GPS 위성 보정',
      p6d: '매일 38μs 시간 지연을 보정해 오늘의 내비게이션 구현',
      p7t: '중력파(LIGO) 수신',
      p7d: '13억 광년 밖 블랙홀 충돌이 만든 시공간의 잔물결 포착',
      p8t: '블랙홀 그림자 촬영',
      p8d: '인류 최초로 사건의 지평선 주변 빛의 고리를 직접 촬영',
      l1Tag: '특수 + 일반 상대성 이론',
      l1Title: '스마트폰 GPS · 내비게이션',
      l1Desc: '위성 시계의 하루 +38μs 오차를 보정해 3m 정밀도로 길을 안내합니다.',
      l2Tag: '광전 효과 · 1905',
      l2Title: '태양광 패널 · 폰 카메라 · 자동문',
      l2Desc: '빛 알갱이(광자)가 전자를 튕겨내 전기를 만들고 사진을 찍습니다.',
      l3Tag: '유도 방출 · 1917',
      l3Title: '광통신 인터넷 · 바코드 · 페이스ID',
      l3Desc: '아인슈타인이 예언한 레이저 빛이 전 세계 초고속 인터넷을 실어 나릅니다.',
      l4Tag: '질량-에너지 등가 · E=mc²',
      l4Title: '병원 PET 암 정밀 진단',
      l4Desc: '반물질 추적자가 소멸하며 내는 감마선 쌍으로 암세포를 3D로 찾습니다.',
      l5Tag: '상대론적 전자 속도',
      l5Title: '금이 노란 이유 & 자동차 배터리',
      l5Desc: '광속에 가까운 전자가 금을 노랗게 빛내고 납축전지 전압의 80%를 만듭니다.',
      l6Tag: '브라운 운동 · 1905',
      l6Title: 'HEPA 공기청정기 · 신약 · 금융공학',
      l6Desc: '무작위 확산 수학이 초미세먼지 포집, 약물 전달, 옵션 가격 모델에 쓰입니다.',
      prev: '← 이전 막',
    },
  };

  // 제1막 컨트롤 (시간 지연)
  const s1Speed = document.getElementById('s1-speed');
  const s1Badge = document.getElementById('s1-badge');
  const s1Stop = document.getElementById('s1-stop');
  const s1Half = document.getElementById('s1-half');
  const s1Max = document.getElementById('s1-max');
  const s1Reset = document.getElementById('s1-reset');

  // 제2막 컨트롤 (동시성)
  const s2Btns = document.querySelectorAll('.s2-v-btn');
  const s2Replay = document.getElementById('s2-replay');

  // 제3막 컨트롤 (E=mc²)
  const emcBtns = document.querySelectorAll('.emc-m-btn');
  const emcTrigger = document.getElementById('emc-trigger');

  // 제4막 컨트롤 (중력 & 중력파)
  const s3Btns = document.querySelectorAll('.s3-m-btn');
  const s3Reset = document.getElementById('s3-reset');

  // 제5막 컨트롤 (광전 효과)
  const peFreq = document.getElementById('pe-freq');
  const peBadge = document.getElementById('pe-badge');
  const pePresetBtns = document.querySelectorAll('.pe-p-btn');
  const peDimBtn = document.getElementById('pe-dim');
  const peBrightBtn = document.getElementById('pe-bright');

  // 제6막 컨트롤 (브라운 운동)
  const bmTemp = document.getElementById('bm-temp');
  const bmBadge = document.getElementById('bm-badge');
  const bmHideBtn = document.getElementById('bm-hide');
  const bmXrayBtn = document.getElementById('bm-xray');
  const bmResetBtn = document.getElementById('bm-reset');

  // 제7막 컨트롤 (GPS)
  const gpsOnBtn = document.getElementById('gps-on');
  const gpsOffBtn = document.getElementById('gps-off');
  const gpsDriftBadge = document.getElementById('gps-drift-badge');
  const gpsResetBtn = document.getElementById('gps-reset');

  // 제8막 컨트롤 (생활 속 적용 사례)
  const lifeBtns = document.querySelectorAll('.life-m-btn');
  const lifeCards = document.querySelectorAll('.life-card');
  const lifeTourBtn = document.getElementById('life-tour');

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
      soundLabel.textContent = this.enabled ? L('Sound On', '소리 켜짐') : L('Sound Off', '소리 꺼짐');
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
    playBurst(high = false) {
      if (!this.enabled || !this.ctx) return;
      try {
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(high ? 520 : 280, now);
        osc.frequency.exponentialRampToValueAtTime(high ? 1180 : 620, now + 0.14);
        osc.frequency.exponentialRampToValueAtTime(160, now + 0.42);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.09, now + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.46);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.5);
      } catch (_) {}
    },
    lastPopAt: 0,
    playPop(freq = 760, vol = 0.035) {
      if (!this.enabled || !this.ctx) return;
      const nowMs = performance.now();
      if (nowMs - this.lastPopAt < 85) return;
      this.lastPopAt = nowMs;
      this.playTick(freq, vol);
    },
  };

  btnSound.addEventListener('click', () => sound.toggle());

  // =========================================================================
  // 4. 배경 천문관 별빛 레이어 (색온도 + 유성)
  // =========================================================================
  const stars = [];
  const starTints = ['226, 232, 240', '186, 230, 253', '254, 240, 138', '196, 181, 253'];
  function initStars() {
    const bw = window.innerWidth;
    const bh = window.innerHeight;
    const bdpr = Math.min(window.devicePixelRatio || 1, 2);
    bgCanvas.width = Math.floor(bw * bdpr);
    bgCanvas.height = Math.floor(bh * bdpr);
    bgCtx.setTransform(bdpr, 0, 0, bdpr, 0, 0);

    stars.length = 0;
    const count = Math.min(130, Math.max(60, Math.floor((bw * bh) / 11500)));
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * bw,
        y: Math.random() * bh,
        r: 0.55 + Math.random() * 1.45,
        phase: Math.random() * Math.PI * 2,
        speed: 0.35 + Math.random() * 1.2,
        baseAlpha: 0.20 + Math.random() * 0.55,
        tint: starTints[i % starTints.length],
        bright: i % 11 === 0,
      });
    }
  }

  function drawBgStars(timeSec) {
    const bw = window.innerWidth;
    const bh = window.innerHeight;
    bgCtx.clearRect(0, 0, bw, bh);

    // 천천히 호흡하는 우주 성운 구름 레이어
    bgCtx.save();
    bgCtx.globalCompositeOperation = 'lighter';
    const nx1 = bw * (0.24 + 0.05 * Math.sin(timeSec * 0.14));
    const ny1 = bh * (0.22 + 0.04 * Math.cos(timeSec * 0.11));
    const n1 = bgCtx.createRadialGradient(nx1, ny1, 10, nx1, ny1, Math.max(bw, bh) * 0.42);
    n1.addColorStop(0, 'rgba(56, 189, 248, 0.055)');
    n1.addColorStop(0.45, 'rgba(99, 102, 241, 0.032)');
    n1.addColorStop(1, 'rgba(0, 0, 0, 0)');
    bgCtx.fillStyle = n1;
    bgCtx.fillRect(0, 0, bw, bh);

    const nx2 = bw * (0.78 + 0.05 * Math.cos(timeSec * 0.12));
    const ny2 = bh * (0.72 + 0.05 * Math.sin(timeSec * 0.09));
    const n2 = bgCtx.createRadialGradient(nx2, ny2, 10, nx2, ny2, Math.max(bw, bh) * 0.38);
    n2.addColorStop(0, 'rgba(246, 196, 83, 0.042)');
    n2.addColorStop(0.5, 'rgba(167, 139, 250, 0.025)');
    n2.addColorStop(1, 'rgba(0, 0, 0, 0)');
    bgCtx.fillStyle = n2;
    bgCtx.fillRect(0, 0, bw, bh);
    bgCtx.restore();

    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const tw = 0.5 + 0.5 * Math.sin(timeSec * s.speed + s.phase);
      const a = s.baseAlpha * (0.45 + 0.55 * tw);
      bgCtx.fillStyle = `rgba(${s.tint}, ${a.toFixed(3)})`;
      bgCtx.beginPath();
      bgCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      bgCtx.fill();

      // 밝은 1등성 미세 십자 광망
      if (s.bright && tw > 0.72) {
        bgCtx.strokeStyle = `rgba(${s.tint}, ${(a * 0.42).toFixed(3)})`;
        bgCtx.lineWidth = 0.8;
        const arm = s.r * 3.6;
        bgCtx.beginPath();
        bgCtx.moveTo(s.x - arm, s.y); bgCtx.lineTo(s.x + arm, s.y);
        bgCtx.moveTo(s.x, s.y - arm); bgCtx.lineTo(s.x, s.y + arm);
        bgCtx.stroke();
      }
    }

    // 11초마다 은은하게 스쳐 지나가는 유성
    const cycle = timeSec % 11;
    if (cycle < 1.1) {
      const p = cycle / 1.1;
      const sx = bw * 0.78 - p * bw * 0.34;
      const sy = bh * 0.08 + p * bh * 0.20;
      const tailX = sx + 88;
      const tailY = sy - 50;
      const alpha = Math.sin(p * Math.PI) * 0.52;
      const grad = bgCtx.createLinearGradient(sx, sy, tailX, tailY);
      grad.addColorStop(0, `rgba(255, 255, 255, ${alpha.toFixed(3)})`);
      grad.addColorStop(0.35, `rgba(125, 211, 252, ${(alpha * 0.65).toFixed(3)})`);
      grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
      bgCtx.strokeStyle = grad;
      bgCtx.lineWidth = 1.7;
      bgCtx.lineCap = 'round';
      bgCtx.beginPath();
      bgCtx.moveTo(sx, sy);
      bgCtx.lineTo(tailX, tailY);
      bgCtx.stroke();
    }
  }

  // =========================================================================
  // 5. 공용 그리기 헬퍼
  // =========================================================================
  const stageDust = Array.from({ length: 28 }, (_, i) => ({
    u: ((i * 73 + 17) % 100) / 100,
    v: ((i * 41 + 29) % 100) / 100,
    r: 0.6 + (i % 3) * 0.45,
    ph: i * 1.37,
  }));

  function drawStageAura(formula, accentColor, timeSec) {
    ctx.save();
    // 스테이지 내부 미세 별먼지
    for (let i = 0; i < stageDust.length; i++) {
      const d = stageDust[i];
      const a = 0.10 + 0.14 * Math.sin(timeSec * 1.1 + d.ph);
      ctx.fillStyle = `rgba(226, 232, 240, ${a.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(d.u * W, d.v * H, d.r, 0, Math.PI * 2);
      ctx.fill();
    }
    // 은은한 천문대 비네팅 광채
    const aura = ctx.createRadialGradient(W * 0.5, H * 0.46, 24, W * 0.5, H * 0.46, Math.max(W, H) * 0.62);
    aura.addColorStop(0, accentColor + '16');
    aura.addColorStop(0.55, accentColor + '05');
    aura.addColorStop(1, 'rgba(3, 6, 18, 0.36)');
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, W, H);

    // 미술관 벽면 각인 느낌의 은은한 세리프 공식 워터마크
    if (formula && W > 520) {
      ctx.font = 'italic 600 28px "Cormorant Garamond", Georgia, serif';
      ctx.fillStyle = 'rgba(246, 196, 83, 0.085)';
      ctx.textAlign = 'right';
      ctx.fillText(formula, W - 22, H - 16);
    }
    ctx.restore();
  }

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
    // 외곽 대기 블룸 (additive glow)
    ctx.globalCompositeOperation = 'lighter';
    const outer = ctx.createRadialGradient(x, y, r * 0.15, x, y, r * 3.1);
    outer.addColorStop(0, color + 'aa');
    outer.addColorStop(0.38, color + '44');
    outer.addColorStop(1, color + '00');
    ctx.fillStyle = outer;
    ctx.beginPath();
    ctx.arc(x, y, r * 3.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';

    // 코어 구체 (입체 그라데이션)
    const core = ctx.createRadialGradient(x - r * 0.25, y - r * 0.25, r * 0.1, x, y, r);
    core.addColorStop(0, '#ffffff');
    core.addColorStop(0.35, color);
    core.addColorStop(1, color);
    ctx.fillStyle = core;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawCelestialClock(cx, cy, r, ticks, color, pop) {
    ctx.save();
    const sc = 1 + pop * 0.09;
    ctx.translate(cx, cy);
    ctx.scale(sc, sc);

    // 외곽 은은한 글로우
    const halo = ctx.createRadialGradient(0, 0, r * 0.7, 0, 0, r * 1.45);
    halo.addColorStop(0, color + '38');
    halo.addColorStop(1, color + '00');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.45, 0, Math.PI * 2);
    ctx.fill();

    // 시계 다이얼
    const dial = ctx.createRadialGradient(-r * 0.25, -r * 0.25, 1, 0, 0, r);
    dial.addColorStop(0, 'rgba(20, 32, 66, 0.96)');
    dial.addColorStop(1, 'rgba(6, 11, 26, 0.96)');
    ctx.fillStyle = dial;
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 12개 정밀 눈금
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      const major = i % 3 === 0;
      ctx.strokeStyle = major ? 'rgba(226, 232, 240, 0.72)' : 'rgba(148, 163, 184, 0.30)';
      ctx.lineWidth = major ? 1.5 : 1;
      const inner = major ? r - 5.2 : r - 3.4;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * inner, Math.sin(a) * inner);
      ctx.lineTo(Math.cos(a) * (r - 1.8), Math.sin(a) * (r - 1.8));
      ctx.stroke();
    }

    const ang = -Math.PI / 2 + (ticks / 12) * Math.PI * 2;
    ctx.strokeStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 8;
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(ang) * (r - 6.2), Math.sin(ang) * (r - 6.2));
    ctx.stroke();
    ctx.shadowBlur = 0;

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(0, 0, 2.4, 0, Math.PI * 2);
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
  // 6. 7막 상태 정의
  // =========================================================================
  let currentAct = 1; // 1 | 2 | 3 | 4 | 5 | 6 | 7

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

  // 제3막: 질량-에너지 등가 (E = mc²)
  const actEmc = {
    mode: 'fusion', // 'chemical' | 'fusion' | 'annihilation'
    phaseT: 0,      // 0 ~ 1.4 접근, 1.4 충돌, 1.4 ~ 3.6 방출 후 자동 반복
    collided: false,
    flash: 0,
    photons: [],
    reactions: 0,
  };

  // 제4막: 시공간 직물 & 블랙홀 충돌 중력파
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

  // 제5막: 광전 효과 (1905 · 노벨 물리학상)
  const actPe = {
    freqVal: 18,       // 0 (700nm 적색) ~ 100 (320nm 자외선)
    bright: true,      // false: 약한 빛, true: 강한 빛
    thresholdEv: 2.3,  // 금속 탈출 문턱 에너지 (eV)
    photons: [],
    electrons: [],
    sparks: [],
    spawnT: 0,
    currentMa: 0,
    ejectedCount: 0,
    time: 0,
  };

  // 제6막: 브라운 운동 (1905 · 원자의 증명)
  const actBm = {
    tempC: 35,         // 5 ~ 95 °C
    showAtoms: false,  // false: 현미경 시야, true: 물 분자 투시
    pollen: { x: 0, y: 0, vx: 0, vy: 0, r: 22 },
    startX: 0,
    startY: 0,
    trail: [],
    atoms: [],
    impacts: [],
    hits: 0,
    initialized: false,
  };

  // 제7막: GPS 11km 오차 실험
  const act4 = {
    correctionOn: true,
    hours: 0,          // 경과 시간 (0 ~ 24시간)
    satAngle: 0,
    pulsePhase: 0,
  };

  // 제8막: 생활 속 아인슈타인 사례 시각화
  const LIFE_ORDER = ['gps', 'solar', 'laser', 'pet', 'gold', 'diffusion'];
  const actLife = {
    activeId: 'gps',
    hoverId: null,
    time: 0,
    autoTour: false,
    tourTimer: 0,
  };

  // =========================================================================
  // 7. 언어 전환 & 막 전환 & 서사 카피 업데이트
  // =========================================================================
  function updateNextBtnLabel(n) {
    if (n === 1) btnNext.textContent = L("Act 2: Relativity of 'Now' →", "제2막: 사라진 '동시' →");
    else if (n === 2) btnNext.textContent = L('Act 3: Mass & Energy (E=mc²) →', '제3막: 질량과 에너지 (E=mc²) →');
    else if (n === 3) btnNext.textContent = L('Act 4: Curved Spacetime & Waves →', '제4막: 휘어진 우주와 중력파 →');
    else if (n === 4) btnNext.textContent = L('Act 5: Light Quanta (Photoelectric) →', '제5막: 빛의 알갱이 (광전효과) →');
    else if (n === 5) btnNext.textContent = L('Act 6: Proof of Atoms (Brownian) →', '제6막: 원자의 증명 (브라운운동) →');
    else if (n === 6) btnNext.textContent = L('Act 7: GPS in Your Pocket →', '제7막: 내 손안의 GPS 증명 →');
    else if (n === 7) btnNext.textContent = L('Act 8: Einstein in Daily Life →', '제8막: 우리 생활 속 아인슈타인 →');
    else btnNext.textContent = L('Replay from Act 1 ↺', '제1막부터 다시 체험 ↺');
  }

  function applyLanguage(lang) {
    currentLang = lang === 'ko' ? 'ko' : 'en';
    try {
      if (window.localStorage) localStorage.setItem('einstein_lang', currentLang);
    } catch (_) {}

    const dict = I18N_STATIC[currentLang];
    document.documentElement.lang = currentLang;
    document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    langLabel.textContent = currentLang === 'en' ? '한국어' : 'EN';
    btnLang.title = currentLang === 'en' ? '한국어로 전환' : 'Switch to English';
    soundLabel.textContent = sound.enabled ? L('Sound On', '소리 켜짐') : L('Sound Off', '소리 꺼짐');
    updateLifeTourBtn();
    updateNextBtnLabel(currentAct);

    updateAct1Copy();
    updateAct2Copy();
    updateEmcCopy();
    updateAct3Copy();
    updatePeCopy();
    updateBmCopy();
    updateAct4Copy();
    updateLifeCopy();
  }

  btnLang.addEventListener('click', () => {
    applyLanguage(currentLang === 'en' ? 'ko' : 'en');
    sound.playTick(600, 0.04);
  });

  function goAct(n) {
    currentAct = n;
    document.body.dataset.act = String(n);
    const heroCopy = document.querySelector('.hero-copy');
    if (heroCopy) {
      heroCopy.classList.remove('is-entering');
      void heroCopy.offsetWidth;
      heroCopy.classList.add('is-entering');
    }
    actBtns.forEach((b, idx) => {
      const on = idx + 1 === n;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', String(on));
      if (on && typeof b.scrollIntoView === 'function') {
        b.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    });
    ctrlPanels.forEach((p, idx) => p.classList.toggle('is-hidden', idx + 1 !== n));
    proofStrip.classList.toggle('is-hidden', n !== 7);
    lifeStrip.classList.toggle('is-hidden', n !== 8);

    btnPrev.disabled = n === 1;
    stageCanvas.style.cursor = (n === 4 || n === 8) ? 'pointer' : 'default';
    updateNextBtnLabel(n);
    if (W > 0 && W < 600) resizeStage();

    if (n === 1) {
      updateAct1Copy();
    } else if (n === 2) {
      resetAct2();
      updateAct2Copy();
    } else if (n === 3) {
      resetEmc(false);
      updateEmcCopy();
    } else if (n === 4) {
      if (act3.marbles.length === 0) seedAct3();
      updateAct3Copy();
    } else if (n === 5) {
      updatePeCopy();
    } else if (n === 6) {
      if (!actBm.initialized) initBm();
      updateBmCopy();
    } else if (n === 7) {
      updateAct4Copy();
    } else {
      updateLifeCopy();
    }
  }

  function updateAct1Copy() {
    const pct = Math.round(act1.beta * 100);
    const rate = Math.sqrt(Math.max(0.01, 1 - act1.beta * act1.beta));
    const ratePct = Math.round(rate * 100);
    s1Badge.textContent = pct === 0
      ? L('Stopped (0%)', '정지 (0%)')
      : L(`${pct}% of light speed`, `빛 속도의 ${pct}%`);

    if (currentAct !== 1) return;
    actKicker.textContent = L(
      'Act 1 · Special Relativity (1905) · Time Dilation',
      '제1막 · 특수 상대성 이론 (1905) · 시간 지연'
    );
    actTitle.textContent = pct === 0
      ? L(
          'At rest, time flows identically on Earth and on the ship',
          '멈춰 있을 때는 지구와 탐사선의 시간이 똑같이 흐릅니다'
        )
      : L(
          `At ${pct}% of light speed, ship time slows to ${ratePct}%`,
          `빛 속도의 ${pct}%로 날면 탐사선 시간은 ${ratePct}% 속도로 느려집니다`
        );
    actSubtitle.innerHTML = L(
      'The one absolute constant in the universe is not time, but the <strong>speed of light</strong>. Toggle <strong>Sound On</strong> above to hear the two clocks drift apart.',
      '우주에서 유일하게 절대적인 기준은 시간이 아니라 <strong>빛의 속도</strong>입니다. 우측 상단 <strong>소리 켜기</strong>로 두 시계의 박자 차이도 들어보세요.'
    );
    insightText.innerHTML = pct === 0
      ? L(
          'Since the ship is stopped, both light pulses bounce along the <strong>same short vertical path</strong>. Drag the slider to accelerate toward light speed.',
          '탐사선이 멈춰 있어 두 빛 공 모두 <strong>똑같은 짧은 직선</strong>을 오갑니다. 슬라이더를 밀어 아광속으로 가속해 보세요.'
        )
      : L(
          `As the ship flies forward, its light pulse must travel a <strong>longer diagonal path</strong>. Because light speed never changes, each bounce takes longer — so <strong>time itself slows to ${ratePct}%.</strong>`,
          `탐사선이 앞으로 날면 빛 공이 <strong>대각선으로 더 긴 거리</strong>를 뛰어야 합니다. 빛의 속도는 늘 같으므로 한 번 왕복하는 데 더 오래 걸려 <strong>시간 자체가 ${ratePct}%로 느려집니다.</strong>`
        );
  }

  function resetAct2() {
    act2.t = -0.25;
    act2.playedFront = false;
    act2.playedPlat = false;
  }

  function updateAct2Copy() {
    if (currentAct !== 2) return;
    const moving = act2.beta > 0.01;
    actKicker.textContent = L(
      'Act 2 · Special Relativity (1905) · Relativity of Simultaneity',
      '제2막 · 특수 상대성 이론 (1905) · 동시성의 상대성'
    );
    actTitle.textContent = moving
      ? L(
          'Two flashes fired together — why does the front flash reach the train first?',
          '동시에 켜진 두 빛 — 왜 열차 안에서는 앞쪽 빛이 먼저 도착할까?'
        )
      : L(
          'When the train is stopped, both observers see the flashes simultaneously',
          '열차가 멈춰 있을 때는 두 관찰자 모두 양쪽 빛을 동시에 봅니다'
        );
    actSubtitle.innerHTML = moving
      ? L(
          'Because the train is <strong>rushing toward the right (amber) flash</strong>. Watch the speech bubbles appear for each observer.',
          '열차가 <strong>오른쪽(주황 빛)을 향해 달려가고 있기</strong> 때문입니다. 두 관찰자의 말풍선이 뜨는 순간을 비교해 보세요.'
        )
      : L(
          'Click <strong>Moving</strong> below to launch the space train.',
          '아래 <strong>달리는 열차</strong>를 눌러 우주 열차를 출발시켜 보세요.'
        );
    insightText.innerHTML = moving
      ? L(
          'Neither observer is mistaken. Because light speed is identical for everyone, inside the train <strong>"the front flash truly happened first"</strong> is physical reality. There is <strong>no single universal "now"</strong> shared by the cosmos.',
          '누가 착각한 것이 아닙니다. 빛의 속도는 누구에게나 똑같으므로 열차 안에서는 <strong>"앞쪽 빛이 실제로 먼저 켜졌다"</strong>가 물리적 진실입니다. 즉 우주에 모두에게 공통된 <strong>단 하나의 "지금"은 존재하지 않습니다.</strong>'
        )
      : L(
          'At rest, both the passenger on the train and the observer on the platform receive the two light waves at the exact same instant.',
          '정지 상태에서는 열차 승객과 정거장 관찰자 모두 양쪽 빛을 정확히 동시에 받습니다.'
        );
  }

  function resetEmc(keepCount = true) {
    actEmc.phaseT = 0;
    actEmc.collided = false;
    actEmc.flash = 0;
    actEmc.photons = [];
    if (!keepCount) actEmc.reactions = 0;
  }

  function updateEmcCopy() {
    if (currentAct !== 3) return;
    actKicker.textContent = L(
      'Act 3 · Mass–Energy Equivalence (1905) · E = mc²',
      '제3막 · 질량-에너지 등가 원리 (1905) · E = mc²'
    );
    if (actEmc.mode === 'chemical') {
      actTitle.textContent = L(
        'Burning coal only rearranges atomic bonds — almost zero mass disappears',
        '석탄 연소는 원자의 결합만 바꿀 뿐, 질량은 거의 사라지지 않습니다'
      );
      actSubtitle.innerHTML = L(
        'Chemical combustion converts only <strong>0.00000003%</strong> of mass into energy. Compare it with <strong>Solar Fusion</strong> or <strong>100% Annihilation</strong> below.',
        '화학 반응에서 에너지로 바뀌는 질량은 겨우 <strong>0.00000003%</strong>. 아래에서 <strong>태양 핵융합</strong>이나 <strong>100% 질량 변환</strong>과 비교해 보세요.'
      );
      insightText.innerHTML = L(
        'Everyday fire only reshuffles outer electrons between atoms. The fraction of actual mass converted into energy is vanishingly small.',
        '우리가 일상에서 불을 피워 얻는 화학 에너지는 원자 껍질(전자)의 재배치일 뿐입니다. 질량 자체가 에너지로 바뀌는 비율은 극도로 미미합니다.'
      );
    } else if (actEmc.mode === 'fusion') {
      actTitle.textContent = L(
        'Why the Sun has shone for 4.6 billion years — 0.7% missing mass becomes sunlight',
        '태양이 46억 년째 타오르는 비밀 — 사라진 0.7%의 질량이 빛이 됩니다'
      );
      actSubtitle.innerHTML = L(
        'When 4 hydrogen nuclei fuse into 1 helium nucleus, <strong>0.7% of their mass vanishes</strong> — multiplied by c² into blazing solar energy.',
        '수소 원자핵 4개가 헬륨 1개로 합쳐질 때 <strong>사라진 0.7%의 질량</strong>이 빛의 속도 제곱(c²)만큼 증폭되어 태양빛으로 쏟아집니다.'
      );
      insightText.innerHTML = L(
        'Every second, the Sun converts <strong>4 million tons of mass</strong> into pure light. <strong>E = mc²</strong> was the first equation to explain why stars shine.',
        '태양은 매초 약 <strong>400만 톤의 질량</strong>을 순수한 빛 에너지로 바꾸어 우주에 뿌리고 있습니다. <strong>E = mc²</strong>는 별이 빛나는 이유를 인류 최초로 밝혀낸 공식입니다.'
      );
    } else {
      actTitle.textContent = L(
        'Converting just 1 gram of mass into pure energy equals burning 3,000 tons of coal',
        '질량 1g이 100% 에너지로 바뀌면 석탄 3,000톤과 맞먹습니다'
      );
      actSubtitle.innerHTML = L(
        'When matter meets antimatter, <strong>100% of the mass</strong> transforms into pure light (gamma rays). Mass is <strong>frozen energy</strong>.',
        '물질과 반물질이 만나면 질량이 남김없이 <strong>100% 순수 빛(감마선)</strong>으로 바뀝니다. 질량은 곧 <strong>얼어붙은 거대한 에너지</strong>입니다.'
      );
      insightText.innerHTML = L(
        'A single paperclip (1 g) locks away <strong>90 trillion joules</strong> — equal to 3,000 tons of coal. Hospital <strong>PET cancer scanners</strong> directly use this matter–antimatter light.',
        '종이 클립 1개(약 1g) 속에 잠든 에너지는 <strong>90조 줄(J)</strong> — 석탄 3,000톤을 태우는 것과 같습니다. 병원의 <strong>PET 암 진단 촬영</strong>도 바로 이 물질-반물질 소멸 빛을 이용합니다.'
      );
    }
  }

  function updateAct3Copy() {
    if (currentAct !== 4) return;
    actKicker.textContent = L(
      'Act 4 · General Relativity (1915) · Curved Spacetime & Gravitational Waves',
      '제4막 · 일반 상대성 이론 (1915) · 휘어진 시공간과 중력파'
    );

    if (act3.mode === 'empty') {
      actTitle.textContent = L(
        'Empty space without mass is a flat fabric of spacetime',
        '질량이 없는 빈 우주는 평평한 시공간 직물입니다'
      );
      actSubtitle.innerHTML = L(
        'With nothing to curve it, starlight and planets travel in <strong>perfect straight lines</strong> and time ticks at the same rate everywhere.',
        '아무것도 없으므로 별빛도 행성도 <strong>완벽한 직선</strong>으로 나아가며, 어디서나 시간이 같습니다.'
      );
      insightText.innerHTML = L(
        'Select <strong>Sun</strong>, <strong>Black Hole</strong>, or <strong>Binary Merger</strong> below to watch mass bend the geometry of space and time.',
        '아래에서 <strong>태양</strong>이나 <strong>블랙홀</strong>, 또는 <strong>블랙홀 2개 충돌</strong>을 눌러 시공간의 모양이 어떻게 바뀌는지 확인해 보세요.'
      );
    } else if (act3.mode === 'sun') {
      actTitle.textContent = L(
        'Mass curves spacetime like a bowl — planets and light simply follow the slope',
        '질량이 시공간을 오목하게 휘게 만들면, 행성과 빛이 그 경사를 따릅니다'
      );
      actSubtitle.innerHTML = L(
        'Click anywhere on the stage to launch new planets. <strong>No invisible tether — they orbit by following spacetime curvature.</strong>',
        '화면을 클릭해 새 행성을 올려놓아 보세요. <strong>보이지 않는 줄 없이 시공간의 기울기를 따라 공전합니다.</strong>'
      );
      insightText.innerHTML = L(
        'General Relativity redefined gravity as <strong>the curvature of spacetime caused by mass</strong>. That is why even massless starlight bends as it grazes a star.',
        '아인슈타인의 일반 상대성 이론은 중력을 <strong>"질량이 휘어 놓은 시공간의 곡률"</strong>로 재정의했습니다. 그래서 질량이 없는 빛조차 별 옆을 지날 때 휘어집니다.'
      );
    } else if (act3.mode === 'blackhole') {
      const rate = Math.sqrt(Math.max(0.02, 1 - act3.mass));
      const extH = 1 / rate;
      const hh = Math.floor(extH);
      const mm = Math.round((extH - hh) * 60);
      actTitle.textContent = L(
        `1 hour near a black hole = ${hh}h ${mm}m on Earth`,
        `블랙홀 곁 1시간 = 지구에서 ${hh}시간 ${mm}분`
      );
      actSubtitle.innerHTML = L(
        'Spacetime dips so steeply that <strong>even light cannot escape, and clocks tick dramatically slower.</strong>',
        '시공간이 극한으로 깊어져 <strong>빛조차 탈출하지 못하고, 중력장 속 시간은 눈에 띄게 느려집니다.</strong>'
      );
      insightText.innerHTML = L(
        `Gravitational time dilation in <em>Interstellar</em> is exact physics, not fiction: while 1 hour passes near the black hole, <strong>${hh}h ${mm}m</strong> pass in deep space.`,
        `영화 &lt;인터스텔라&gt;의 시간 지연은 상상이 아니라 정확한 방정식의 예측입니다. 블랙홀 근처의 1시간 동안 먼 우주에서는 <strong>${hh}시간 ${mm}분</strong>이 흐릅니다.`
      );
    } else {
      actTitle.textContent = L(
        'When two black holes collide, spacetime itself ripples outward like water',
        '두 블랙홀이 충돌하면 시공간 자체가 잔물결처럼 출렁입니다'
      );
      actSubtitle.innerHTML = L(
        'In 2015, LIGO detected the first <strong>gravitational waves</strong> from colliding black holes 1.3 billion light-years away.',
        '2015년 인류는 13억 광년 밖 블랙홀 충돌이 보낸 <strong>중력파(Gravitational Wave)</strong>를 LIGO로 최초 수신했습니다.'
      );
      insightText.innerHTML = L(
        'Predicted by Einstein in 1916 and heard 100 years later, <strong>gravitational waves</strong> proved that empty space is not a passive backdrop — it is a real, vibrating physical fabric.',
        '아인슈타인이 1916년 예언하고 꼭 100년 만에 인류가 직접 포착한 <strong>중력파</strong>는, 우주의 빈 공간이 텅 빈 무대가 아니라 실제로 떨리는 물리적 직물임을 증명했습니다.'
      );
    }
  }

  function getPeSpec(val) {
    // val: 0 (700nm, 1.77eV) ~ 100 (310nm, 4.00eV)
    const nm = Math.round(700 - (val / 100) * 390);
    const ev = 1240 / nm;
    let name = L('Red', '빨강');
    let color = '#ef4444';
    if (val >= 85) { name = L('UV', '자외선'); color = '#a855f7'; }
    else if (val >= 66) { name = L('Blue', '파랑'); color = '#38bdf8'; }
    else if (val >= 48) { name = L('Green', '초록'); color = '#22c55e'; }
    else if (val >= 32) { name = L('Yellow', '노랑'); color = '#eab308'; }
    else if (val >= 18) { name = L('Orange', '주황'); color = '#f97316'; }
    return { nm, ev, name, color, ejects: ev >= actPe.thresholdEv };
  }

  function updatePeCopy() {
    const spec = getPeSpec(actPe.freqVal);
    peBadge.textContent = `${spec.name} · ${spec.ev.toFixed(2)} eV`;
    peBadge.style.color = spec.color;
    peBadge.style.borderColor = spec.color + '66';
    peBadge.style.background = spec.color + '20';

    if (currentAct !== 5) return;
    actKicker.textContent = L(
      'Act 5 · Photoelectric Effect (1905) · 1921 Nobel Prize in Physics',
      '제5막 · 광전 효과 (1905) · 1921 노벨 물리학상 수상 업적'
    );
    if (!spec.ejects) {
      actTitle.textContent = actPe.bright
        ? L(
            `No matter how bright the ${spec.name.toLowerCase()} light is, zero electrons escape`,
            `아무리 강한 ${spec.name} 빛을 쏘아도 전자는 단 하나도 튀어나오지 않습니다`
          )
        : L(
            `${spec.name} photons lack the energy to free electrons from the metal`,
            `${spec.name} 빛은 에너지가 부족해 금속 속 전자를 떼어내지 못합니다`
          );
      actSubtitle.innerHTML = L(
        'If light were a continuous wave, brighter light should knock electrons loose. Slide toward <strong>Blue or UV</strong> to see what happens!',
        '빛이 연속된 파동이라면 밝기를 높일 때 전자가 나와야 합니다. 슬라이더를 <strong>파랑·자외선</strong> 쪽으로 올려보세요!'
      );
      insightText.innerHTML = L(
        `Each single photon needs at least <strong>${actPe.thresholdEv.toFixed(1)} eV</strong> to knock an electron free. Current ${spec.name.toLowerCase()} photons carry only <strong>${spec.ev.toFixed(2)} eV</strong>, so current stays 0 even at max brightness.`,
        `금속에서 전자를 떼어내려면 광자 1개가 최소 <strong>${actPe.thresholdEv.toFixed(1)} eV</strong> 이상의 에너지를 가져야 합니다. 현재 ${spec.name} 광자는 <strong>${spec.ev.toFixed(2)} eV</strong>뿐이라 아무리 밝게 비춰도 전류는 0입니다.`
      );
    } else {
      const ke = spec.ev - actPe.thresholdEv;
      actTitle.textContent = L(
        `${spec.name} photon packets knock electrons loose and power the circuit!`,
        `${spec.name} 광자 알갱이가 금속 속 전자를 튕겨내 전류가 흐릅니다!`
      );
      actSubtitle.innerHTML = actPe.bright
        ? L(
            '<strong>Bright light</strong> sends more photons per second, freeing more electrons. Try switching to <strong>Dim</strong> — electrons still eject immediately!',
            '<strong>강한 빛</strong>은 광자 개수를 늘려 더 많은 전자를 튕겨냅니다. <strong>약한 빛</strong>으로 바꿔도 전자가 즉시 튀어나오는지 확인해 보세요.'
          )
        : L(
            'Even with <strong>Dim light</strong>, each individual photon has enough energy to eject electrons instantaneously!',
            '빛을 <strong>약하게</strong> 줄여도 광자 1개의 에너지가 충분하므로 전자는 여전히 즉시 튀어나옵니다!'
          );
      insightText.innerHTML = L(
        `Einstein won the <strong>1921 Nobel Prize</strong> for proposing that light travels in discrete <strong>energy packets (photons)</strong>. The leftover <strong>${ke.toFixed(2)} eV</strong> becomes electron speed — the very principle powering <strong>solar panels and smartphone cameras</strong>.`,
        `아인슈타인은 빛이 <strong>에너지 알갱이(광자)</strong>라는 혁명적 가설로 <strong>1921년 노벨 물리학상</strong>을 받았습니다. 현재 남은 에너지 <strong>${ke.toFixed(2)} eV</strong>가 전자의 속도가 되며, 이 원리가 오늘의 <strong>태양광 패널과 스마트폰 카메라</strong>를 작동시킵니다.`
      );
    }
  }

  function updateBmCopy() {
    const t = actBm.tempC;
    const label = t < 20
      ? L('Cold', '차가움')
      : t < 50
      ? L('Room Temp', '상온')
      : t < 75
      ? L('Warm', '따뜻함')
      : L('Hot', '뜨거움');
    bmBadge.textContent = `${t}°C · ${label}`;

    if (currentAct !== 6) return;
    actKicker.textContent = L(
      'Act 6 · Brownian Motion (1905) · Proof of Invisible Atoms',
      '제6막 · 브라운 운동 (1905) · 보이지 않는 원자의 증명'
    );
    if (!actBm.showAtoms) {
      actTitle.textContent = L(
        'Why does a pollen grain in still water jitter nonstop on its own?',
        '잔잔한 물 위의 꽃가루는 왜 멈추지 않고 제멋대로 떨릴까?'
      );
      actSubtitle.innerHTML = L(
        'Before 1905, many leading scientists still doubted atoms existed. Click <strong>Water Molecules (Atoms!)</strong> below to reveal the hidden cause.',
        '1905년 이전까지 많은 과학자들이 원자의 존재를 의심했습니다. 아래 <strong>물 분자 투시 (원자!)</strong>를 눌러 비밀을 확인해 보세요.'
      );
      insightText.innerHTML = L(
        'Inside seemingly calm water, pollen jitters in an endless random walk. Einstein solved this motion mathematically and <strong>proved that atoms are real and measurable.</strong>',
        '아무것도 보이지 않는 물속에서 꽃가루가 끊임없이 지그재그로 움직입니다. 아인슈타인은 이 무작위 떨림을 수학으로 풀어내어 <strong>원자의 크기와 존재를 최초로 증명</strong>했습니다.'
      );
    } else {
      actTitle.textContent = L(
        `Invisible water molecules at ${t}°C are bombarding the pollen from all sides!`,
        `보이지 않는 물 분자들이 ${t}°C의 열에너지로 꽃가루를 사방에서 두드립니다!`
      );
      actSubtitle.innerHTML = L(
        'Raise the <strong>Water Temp</strong> slider — faster molecular collisions make the pollen diffuse much farther.',
        '<strong>물 온도</strong>를 높여 보세요. 분자들이 더 빠르게 충돌할수록 꽃가루가 훨씬 넓게 퍼져나갑니다(확산).'
      );
      insightText.innerHTML = L(
        'Individual atoms are too small for optical microscopes, yet billions of uneven molecular kicks push the giant pollen grain around. Three years later Jean Perrin verified Einstein’s formula, <strong>settling the atomic debate forever.</strong>',
        '원자 하나는 현미경으로도 보이지 않지만, 수억 개의 분자가 불균형하게 부딪히는 충격이 거대한 꽃가루를 흔듭니다. 3년 뒤 장 페랭이 아인슈타인의 공식을 실험으로 입증하며 <strong>인류의 원자 논쟁이 끝났습니다.</strong>'
      );
    }
  }

  function updateAct4Copy() {
    if (currentAct !== 7) return;
    actKicker.textContent = L(
      'Act 7 · Einstein’s Laws Running in Your Pocket Right Now',
      '제7막 · 지금 이 순간, 내 손안에서 작동하는 아인슈타인의 법칙'
    );
    if (act4.correctionOn) {
      actTitle.textContent = L(
        'Without Relativity, your smartphone GPS would fail within hours',
        '상대성 이론이 없다면 오늘의 스마트폰 내비게이션도 작동하지 않습니다'
      );
      actSubtitle.innerHTML = L(
        'GPS clocks orbiting at 20,200 km run <strong>+38 microseconds/day</strong> faster than Earth clocks — and satellites continuously compensate for it.',
        '고도 20,200km GPS 위성의 시계는 지구보다 매일 <strong>+38마이크로초</strong> 빨라지며, 시스템이 이를 자동 보정하고 있습니다.'
      );
      insightText.innerHTML = L(
        'Combining Special Relativity (<strong>-7μs/day slower</strong> from speed) and General Relativity (<strong>+45μs/day faster</strong> from weaker gravity) yields <strong>+38μs/day</strong>. Toggle <strong>Correction OFF</strong> to see what happens!',
        '특수 상대성(위성 속도 때문에 <strong>-7μs/일 느려짐</strong>)과 일반 상대성(지구 중력이 약해 <strong>+45μs/일 빨라짐</strong>)을 합한 <strong>+38μs/일</strong>을 매초 보정합니다. 지금 <strong>보정 끄기</strong>를 눌러 무슨 일이 생기는지 확인해 보세요!'
      );
      gpsDriftBadge.textContent = L('Error 3m · Normal', '오차 3m · 정상 주행');
      gpsDriftBadge.className = 'pill-metric pill-ok';
    } else {
      const driftKm = (act4.hours / 24) * 11.4;
      actTitle.textContent = L(
        `With correction OFF, your location drifts ${driftKm.toFixed(1)} km off in one day!`,
        `보정을 끄자 하루 만에 내 위치가 ${driftKm.toFixed(1)} km 빗나갔습니다!`
      );
      actSubtitle.innerHTML = L(
        'Light travels 300 m per microsecond, so a 38μs/day clock drift immediately accumulates into an <strong>11.4 km navigation error</strong>.',
        '빛은 1마이크로초에 300m를 날아가므로, 하루 38μs의 시계 오차가 곧바로 <strong>11.4 km의 위치 오차</strong>로 쌓입니다.'
      );
      insightText.innerHTML = L(
        'From the Photoelectric Effect (cameras & solar), Stimulated Emission (lasers), Brownian Motion (atoms), and E=mc² to Relativity (GPS) — Einstein’s theories <strong>quietly power modern civilization.</strong>',
        '광전 효과(카메라·태양광), 유도 방출(레이저), 브라운 운동(원자), E=mc², 그리고 상대성 이론(GPS)까지 — 아인슈타인의 이론은 지금 이 순간에도 <strong>현대 문명 전체를 지탱</strong>하고 있습니다.'
      );
      gpsDriftBadge.textContent = L(
        `${act4.hours.toFixed(1)}h elapsed · Drift ${driftKm.toFixed(1)} km`,
        `${act4.hours.toFixed(1)}시간 경과 · 오차 ${driftKm.toFixed(1)} km`
      );
      gpsDriftBadge.className = 'pill-metric pill-danger';
    }
  }

  function updateLifeTourBtn() {
    lifeTourBtn.classList.toggle('is-selected', actLife.autoTour);
    lifeTourBtn.setAttribute('aria-pressed', String(actLife.autoTour));
    lifeTourBtn.textContent = actLife.autoTour
      ? L('Auto Tour: ON', '자동 투어: 켜짐')
      : L('Auto Tour: OFF', '자동 투어: 꺼짐');
  }

  function selectLifeCase(id, fromUser = true) {
    if (!LIFE_ORDER.includes(id)) return;
    actLife.activeId = id;
    if (fromUser) {
      actLife.autoTour = false;
      actLife.tourTimer = 0;
      updateLifeTourBtn();
      sound.playTick(620, 0.04);
    }
    lifeBtns.forEach((b) => b.classList.toggle('is-selected', b.getAttribute('data-life-id') === id));
    lifeCards.forEach((c) => c.classList.toggle('is-selected', c.getAttribute('data-life-id') === id));
    updateLifeCopy();
  }

  function updateLifeCopy() {
    if (currentAct !== 8) return;
    actKicker.textContent = L(
      'Act 8 · Einstein’s Physics in Everyday Life',
      '제8막 · 우리 일상 곳곳에 살아 숨 쉬는 아인슈타인의 이론'
    );
    const id = actLife.activeId;
    if (id === 'gps') {
      actTitle.textContent = L(
        'Every time you open Maps or hail a ride, Relativity keeps you on the road',
        '지도를 열고 택시를 부를 때마다 상대성 이론이 내 위치를 지켜줍니다'
      );
      actSubtitle.innerHTML = L(
        'Click any glowing landmark on the city map or cards below to inspect the hidden Einstein physics inside.',
        '도시 지도 위의 빛나는 아이콘이나 아래 카드를 클릭해 우리 생활 속 숨겨진 아인슈타인의 원리를 확인해 보세요.'
      );
      insightText.innerHTML = L(
        'GPS satellites must adjust atomic clocks by <strong>+38 microseconds daily</strong> for Special &amp; General Relativity — without it, navigation, aviation, and financial timestamps would fail within hours.',
        'GPS 위성 원자시계는 특수·일반 상대성 이론에 따라 매일 <strong>+38마이크로초</strong>를 보정합니다. 이 보정이 없다면 내비게이션·항공 관제·금융 거래 시각 동기화가 하루 만에 무너집니다.'
      );
    } else if (id === 'solar') {
      actTitle.textContent = L(
        'Solar panels, smartphone cameras & automatic doors all run on the Photoelectric Effect',
        '태양광 패널, 스마트폰 카메라, 자동문 센서 — 모두 광전 효과로 작동합니다'
      );
      actSubtitle.innerHTML = L(
        'Einstein’s 1905 Nobel-winning photon theory explains how light turns directly into electric signals.',
        '아인슈타인에게 1921년 노벨상을 안긴 광전 효과가 빛을 곧바로 전기와 디지털 사진으로 바꿉니다.'
      );
      insightText.innerHTML = L(
        'Every pixel in your phone’s CMOS camera and every cell on a rooftop solar panel counts individual <strong>photons knocking electrons loose</strong> — turning sunlight into power and scenes into photos.',
        '스마트폰 카메라의 수천만 화소(CMOS)와 지붕 위 태양광 패널은 모두 <strong>광자 알갱이가 전자를 튕겨내는 원리</strong>로 햇빛을 전기로, 풍경을 사진으로 바꿉니다.'
      );
    } else if (id === 'laser') {
      actTitle.textContent = L(
        'Fiber-optic internet, checkout barcodes & Face ID exist thanks to Einstein’s 1917 Laser theory',
        '초고속 광인터넷, 마트 바코드, 스마트폰 페이스ID — 1917년 유도 방출 이론의 산물'
      );
      actSubtitle.innerHTML = L(
        'In 1917 Einstein discovered <strong>stimulated emission</strong> — how one photon clones itself into an aligned laser beam.',
        '1917년 아인슈타인이 발견한 <strong>유도 방출</strong>이 40여 년 뒤 레이저로 탄생해 현대 정보 사회를 열었습니다.'
      );
      insightText.innerHTML = L(
        'Undersea fiber-optic cables shoot billions of <strong>laser light pulses per second</strong> across oceans. Supermarket scanners, LASIK eye surgery, and Face ID 3D dot projectors all rely on Einstein’s laser equations.',
        '해저 광케이블 속 초당 수십억 번의 <strong>레이저 펄스</strong>가 전 세계 인터넷을 연결합니다. 마트 바코드 리더, 라식 수술, 페이스ID 적외선 스캐너도 모두 아인슈타인의 레이저 원리입니다.'
      );
    } else if (id === 'pet') {
      actTitle.textContent = L(
        'Hospital PET scanners use E = mc² and antimatter to spot cancer early',
        '병원의 PET 암 정밀 검사는 E = mc²와 반물질 소멸 빛을 이용합니다'
      );
      actSubtitle.innerHTML = L(
        'Inside the scanner ring, harmless positron tracers meet electrons and turn 100% into twin gamma rays.',
        '몸속에 주입한 안전한 양전자 추적자가 전자와 만나 100% 순수 감마선 두 줄기로 바뀌며 암세포 위치를 비춥니다.'
      );
      insightText.innerHTML = L(
        'When a positron (e⁺) meets an electron (e⁻), <strong>E = mc²</strong> turns their mass into two 511 keV gamma photons flying in exact opposite directions (180°), letting doctors pinpoint tumors in 3D.',
        '양전자(e⁺)와 전자(e⁻)가 만나면 <strong>E = mc²</strong>에 따라 질량이 정확히 반대 방향(180°)으로 날아가는 511 keV 감마선 쌍으로 바뀌고, 원형 검출기가 이를 포착해 암세포를 3D로 찾아냅니다.'
      );
    } else if (id === 'gold') {
      actTitle.textContent = L(
        'Why gold shines yellow — and why your car battery starts the engine',
        '금이 은빛이 아니라 황금빛인 이유, 그리고 자동차 배터리의 비밀'
      );
      actSubtitle.innerHTML = L(
        'Heavy atoms like gold and lead accelerate inner electrons to <strong>~58% of light speed</strong>, changing their color and voltage!',
        '금(Au)과 납(Pb) 같은 무거운 원자 속 전자는 <strong>빛 속도의 약 58%</strong>로 돌며 색깔과 전압 자체를 바꿉니다.'
      );
      insightText.innerHTML = L(
        'Without Special Relativity, gold’s electrons would reflect all visible light and <strong>gold would look silvery like aluminum</strong>. Even a 12V lead-acid car battery gets roughly <strong>80% of its voltage</strong> from relativistic electrons!',
        '특수 상대성 이론이 없다면 금은 파란빛을 흡수하지 못해 <strong>알루미늄이나 은처럼 회백색</strong>으로 보였을 것입니다. 심지어 자동차 12V 납축전지 전압의 <strong>약 80%</strong>도 납 원자의 상대론적 전자 효과 덕분입니다!'
      );
    } else {
      actTitle.textContent = L(
        'HEPA air purifiers, targeted medicine & stock markets run on Brownian Motion math',
        '공기청정기 HEPA 필터, 신약 전달, 그리고 주식 시장 모델까지 — 브라운 운동의 수학'
      );
      actSubtitle.innerHTML = L(
        'Einstein’s 1905 diffusion equation predicts how microscopic particles zig-zag through air, blood, and markets.',
        '1905년 아인슈타인이 세운 확산 방정식은 공기·혈액 속 초미세 입자부터 금융 시장 변동성까지 예측합니다.'
      );
      insightText.innerHTML = L(
        'Ultrafine dust particles (PM0.1) are trapped by <strong>HEPA air purifiers</strong> precisely because Brownian jitter makes them slam into filter fibers. The same random-walk equation underpins <strong>modern financial pricing (Black–Scholes)</strong>.',
        '초미세먼지(0.1μm 이하)가 <strong>HEPA 공기청정기</strong> 섬유에 촘촘히 걸리는 이유는 바로 브라운 운동의 지그재그 충돌 때문입니다. 같은 무작위 보행 수학이 현대 <strong>금융공학(블랙-숄즈 모델)</strong>의 기초가 되었습니다.'
      );
    }
  }

  // =========================================================================
  // 8. 이벤트 바인딩
  // =========================================================================
  actBtns.forEach((b, i) => b.addEventListener('click', () => goAct(i + 1)));
  btnPrev.addEventListener('click', () => { if (currentAct > 1) goAct(currentAct - 1); });
  btnNext.addEventListener('click', () => { goAct(currentAct < 8 ? currentAct + 1 : 1); });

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

  // 제3막 이벤트 (E=mc²)
  emcBtns.forEach((b) => {
    b.addEventListener('click', () => {
      emcBtns.forEach((x) => x.classList.remove('is-selected'));
      b.classList.add('is-selected');
      actEmc.mode = b.getAttribute('data-emc-mode');
      resetEmc(false);
      updateEmcCopy();
      sound.playTick(540, 0.04);
    });
  });
  emcTrigger.addEventListener('click', () => {
    resetEmc(true);
    sound.playTick(620, 0.04);
  });

  // 제4막 이벤트 (중력 & 중력파)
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

  // 제4막(행성 굴리기) & 제8막(생활 속 핫스팟 클릭) 캔버스 인터랙션
  stageCanvas.addEventListener('pointerdown', (e) => {
    const rect = stageCanvas.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;

    if (currentAct === 8) {
      const hit = findLifeHotspot(sx, sy);
      if (hit) selectLifeCase(hit.id, true);
      return;
    }

    if (currentAct !== 4) return;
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

  stageCanvas.addEventListener('pointermove', (e) => {
    if (currentAct !== 8) return;
    const rect = stageCanvas.getBoundingClientRect();
    const hit = findLifeHotspot(e.clientX - rect.left, e.clientY - rect.top);
    actLife.hoverId = hit ? hit.id : null;
    stageCanvas.style.cursor = hit ? 'pointer' : 'default';
  });

  // 제5막 이벤트 (광전 효과)
  peFreq.addEventListener('input', () => {
    actPe.freqVal = Number(peFreq.value);
    updatePeCopy();
  });
  pePresetBtns.forEach((b) => {
    b.addEventListener('click', () => {
      const val = Number(b.getAttribute('data-pe-preset'));
      actPe.freqVal = val;
      peFreq.value = String(val);
      updatePeCopy();
      sound.playTick(val > 50 ? 780 : 340, 0.04);
    });
  });
  peDimBtn.addEventListener('click', () => {
    actPe.bright = false;
    peDimBtn.classList.add('is-selected');
    peBrightBtn.classList.remove('is-selected');
    updatePeCopy();
  });
  peBrightBtn.addEventListener('click', () => {
    actPe.bright = true;
    peBrightBtn.classList.add('is-selected');
    peDimBtn.classList.remove('is-selected');
    updatePeCopy();
  });

  // 제6막 이벤트 (브라운 운동)
  bmTemp.addEventListener('input', () => {
    actBm.tempC = Number(bmTemp.value);
    updateBmCopy();
  });
  bmHideBtn.addEventListener('click', () => {
    actBm.showAtoms = false;
    bmHideBtn.classList.add('is-selected');
    bmXrayBtn.classList.remove('is-selected');
    updateBmCopy();
    sound.playTick(420, 0.04);
  });
  bmXrayBtn.addEventListener('click', () => {
    actBm.showAtoms = true;
    bmXrayBtn.classList.add('is-selected');
    bmHideBtn.classList.remove('is-selected');
    updateBmCopy();
    sound.playTick(720, 0.05);
  });
  bmResetBtn.addEventListener('click', () => {
    initBm();
    sound.playTick(520, 0.04);
  });

  // 제7막 GPS 이벤트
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

  // 제8막 생활 속 적용 사례 이벤트
  lifeBtns.forEach((b) => {
    b.addEventListener('click', () => selectLifeCase(b.getAttribute('data-life-id'), true));
  });
  lifeCards.forEach((c) => {
    c.addEventListener('click', () => selectLifeCase(c.getAttribute('data-life-id'), true));
  });
  lifeTourBtn.addEventListener('click', () => {
    actLife.autoTour = !actLife.autoTour;
    actLife.tourTimer = 0;
    updateLifeTourBtn();
    sound.playTick(actLife.autoTour ? 680 : 420, 0.04);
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
    const nowSec = performance.now() / 1000;
    drawStageAura('Δt′ = γ Δt', PAL.cyan, nowSec);

    const leftW = W < 480 ? Math.max(122, W * 0.34) : Math.min(210, W * 0.28);
    const topY = 100;
    const botY = H - 58;
    const midY = (topY + botY) / 2;
    const yFromTicks = (tk) => {
      const f = tk % 2;
      const tri = f <= 1 ? f : 2 - f;
      return topY + (botY - topY) * (1 - tri);
    };

    // 상대론적 도플러 성운 유선 (속도가 빠를수록 더 길고 빛나는 별빛 스트릭)
    if (act1.beta > 0.04) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const len = 14 + act1.beta * 42;
      for (let i = 0; i < 14; i++) {
        const ly = 86 + ((i * 29) % (H - 134));
        const lx = W - (((i * 89 + act1.starOffset * (3.2 + (i % 3))) % (W - leftW - 22)) + 10);
        const sGrad = ctx.createLinearGradient(lx, ly, lx + len, ly);
        const tint = i % 3 === 0 ? '125, 211, 252' : i % 3 === 1 ? '253, 230, 138' : '196, 181, 253';
        sGrad.addColorStop(0, `rgba(${tint}, 0.26)`);
        sGrad.addColorStop(1, `rgba(${tint}, 0)`);
        ctx.strokeStyle = sGrad;
        ctx.lineWidth = i % 4 === 0 ? 1.5 : 1;
        ctx.beginPath();
        ctx.moveTo(lx, ly);
        ctx.lineTo(lx + len, ly);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 세련된 그라데이션 중앙 구분선
    const divGrad = ctx.createLinearGradient(leftW, 20, leftW, H - 20);
    divGrad.addColorStop(0, 'rgba(148, 163, 184, 0)');
    divGrad.addColorStop(0.5, 'rgba(148, 163, 184, 0.24)');
    divGrad.addColorStop(1, 'rgba(148, 163, 184, 0)');
    ctx.strokeStyle = divGrad;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(leftW, 20);
    ctx.lineTo(leftW, H - 20);
    ctx.stroke();

    // ---------- 좌측: 지구 관측소 ----------
    const ex = leftW / 2;
    const ey = yFromTicks(act1.earthTicks);
    const isNarrow = W < 480;
    const eClockR = isNarrow ? 15 : 21;
    const eClockX = isNarrow ? 24 : ex - 38;
    const eTextX = eClockX + eClockR + (isNarrow ? 8 : 10);

    // 지구 배경 미세 천체 아스트롤라베 링
    ctx.save();
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.10)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(ex, midY, isNarrow ? 44 : 54, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([2, 6]);
    ctx.beginPath();
    ctx.arc(ex, midY, isNarrow ? 58 : 72, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    drawCelestialClock(eClockX, 46, eClockR, act1.earthTicks, PAL.cyan, act1.earthPop);
    ctx.textAlign = 'left';
    ctx.font = isNarrow ? '600 11px "Pretendard", system-ui, sans-serif' : '600 12px "Pretendard", system-ui, sans-serif';
    ctx.fillStyle = PAL.muted;
    ctx.fillText(isNarrow ? L('Earth', '지구 시계') : L('Earth Clock', '지구 시계'), eTextX, 40);
    ctx.font = isNarrow ? '800 16px ui-monospace, SFMono-Regular, monospace' : '800 18px ui-monospace, SFMono-Regular, monospace';
    ctx.fillStyle = PAL.cyan;
    ctx.fillText(`${Math.floor(act1.earthTicks)}${L('s', '초')}`, eTextX, 59);

    // 지구 크리스탈 유리 챔버 + 광택 하이라이트
    const eChamberGrad = ctx.createLinearGradient(ex - 32, topY, ex + 32, botY);
    eChamberGrad.addColorStop(0, 'rgba(56, 189, 248, 0.13)');
    eChamberGrad.addColorStop(0.5, 'rgba(10, 20, 48, 0.42)');
    eChamberGrad.addColorStop(1, 'rgba(56, 189, 248, 0.10)');
    ctx.fillStyle = eChamberGrad;
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.56)';
    ctx.lineWidth = 1.6;
    rrect(ex - 32, topY - 6, 64, botY - topY + 12, 13);
    ctx.fill();
    ctx.stroke();

    // 챔버 내부 수직 광선 경로
    ctx.save();
    ctx.setLineDash([4, 5]);
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.42)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(ex, topY);
    ctx.lineTo(ex, botY);
    ctx.stroke();
    ctx.restore();

    // 지구 거울 반사 충격파 링
    if (act1.earthPop > 0.04) {
      const hitY = (Math.floor(act1.earthTicks) % 2 === 1) ? topY : botY;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = PAL.cyan;
      ctx.globalAlpha = act1.earthPop * 0.72;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(ex, hitY, 18 + (1 - act1.earthPop) * 26, 4 + (1 - act1.earthPop) * 8, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 발광 거울
    ctx.save();
    ctx.strokeStyle = '#bae6fd';
    ctx.shadowColor = PAL.cyan;
    ctx.shadowBlur = 10;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(ex - 18, topY); ctx.lineTo(ex + 18, topY);
    ctx.moveTo(ex - 18, botY); ctx.lineTo(ex + 18, botY);
    ctx.stroke();
    ctx.restore();

    drawGlowOrb(ex, ey, 7, PAL.gold);

    ctx.textAlign = 'center';
    ctx.font = isNarrow ? '600 11px "Pretendard", system-ui, sans-serif' : '600 12px "Pretendard", system-ui, sans-serif';
    ctx.fillStyle = PAL.cyan;
    ctx.fillText(isNarrow ? L('Short path', '짧은 직선') : L('Short vertical path', '짧은 직선 거리'), ex, H - 20);

    // ---------- 우측: 아광속 탐사선 ----------
    const rightCx = leftW + (W - leftW) / 2;
    const rClockX = isNarrow ? leftW + 26 : rightCx - 58;
    const rTextX = rClockX + eClockR + (isNarrow ? 8 : 10);
    drawCelestialClock(rClockX, 46, eClockR, act1.shipTicks, PAL.amber, act1.shipPop);
    ctx.textAlign = 'left';
    ctx.font = isNarrow ? '600 11px "Pretendard", system-ui, sans-serif' : '600 12px "Pretendard", system-ui, sans-serif';
    ctx.fillStyle = PAL.muted;
    ctx.fillText(isNarrow ? L('Ship', '탐사선 시계') : L('Ship Clock', '탐사선 시계'), rTextX, 40);
    ctx.font = isNarrow ? '800 16px ui-monospace, SFMono-Regular, monospace' : '800 18px ui-monospace, SFMono-Regular, monospace';
    ctx.fillStyle = PAL.amber;
    ctx.fillText(`${Math.floor(act1.shipTicks)}${L('s', '초')}`, rTextX, 59);

    const diff = Math.floor(act1.earthTicks) - Math.floor(act1.shipTicks);
    if (diff > 0 && W > 500) {
      ctx.font = '700 12px "Pretendard", system-ui, sans-serif';
      ctx.fillStyle = PAL.gold;
      ctx.textAlign = 'right';
      ctx.fillText(L(`${diff}s slower than Earth`, `지구보다 ${diff}초 느려짐`), W - 20, 52);
    }

    const trackStart = leftW + 44;
    const sx = trackStart + act1.shipX;
    const sy = yFromTicks(act1.shipTicks);

    // 은은한 기준 궤도 가이드선 (상하 거울 높이)
    ctx.save();
    ctx.strokeStyle = 'rgba(251, 146, 60, 0.08)';
    ctx.setLineDash([3, 8]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(leftW + 20, topY); ctx.lineTo(W - 20, topY);
    ctx.moveTo(leftW + 20, botY); ctx.lineTo(W - 20, botY);
    ctx.stroke();
    ctx.restore();

    // 페이드 리본 형태의 대각선 황금 빛 궤적 (Additive bloom)
    if (act1.trail.length > 2 && act1.beta > 0.01) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      const n = act1.trail.length;
      const tGrad = ctx.createLinearGradient(act1.trail[0].x, act1.trail[0].y, sx, sy);
      tGrad.addColorStop(0, 'rgba(246, 196, 83, 0.06)');
      tGrad.addColorStop(0.55, 'rgba(251, 146, 60, 0.52)');
      tGrad.addColorStop(1, 'rgba(254, 240, 138, 0.96)');

      // 외곽 소프트 글로우 리본
      ctx.strokeStyle = tGrad;
      ctx.lineWidth = 7.5;
      ctx.globalAlpha = 0.28;
      ctx.beginPath();
      ctx.moveTo(act1.trail[0].x, act1.trail[0].y);
      for (let i = 1; i < n; i++) ctx.lineTo(act1.trail[i].x, act1.trail[i].y);
      ctx.stroke();

      // 선명한 중심 광선 리본
      ctx.globalAlpha = 1;
      ctx.lineWidth = 2.8;
      ctx.shadowColor = 'rgba(246, 196, 83, 0.72)';
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.moveTo(act1.trail[0].x, act1.trail[0].y);
      for (let i = 1; i < n; i++) ctx.lineTo(act1.trail[i].x, act1.trail[i].y);
      ctx.stroke();
      ctx.restore();
    }

    // 로렌츠 수축이 반영된 유선형 크리스탈 탐사선 + 듀얼 플라즈마 플룸
    const rate = Math.sqrt(Math.max(0.08, 1 - act1.beta * act1.beta));
    const rw = Math.max(24, 64 * rate);

    if (act1.beta > 0.04) {
      const plumeLen = 22 + act1.beta * 56 + Math.sin(nowSec * 24) * 5;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (const offsetY of [-26, 26]) {
        const py = midY + offsetY;
        const pGrad = ctx.createLinearGradient(sx - rw / 2, py, sx - rw / 2 - plumeLen, py);
        pGrad.addColorStop(0, 'rgba(255, 237, 179, 0.92)');
        pGrad.addColorStop(0.32, 'rgba(251, 146, 60, 0.65)');
        pGrad.addColorStop(0.68, 'rgba(56, 189, 248, 0.32)');
        pGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = pGrad;
        ctx.beginPath();
        ctx.moveTo(sx - rw / 2, py - 8);
        ctx.lineTo(sx - rw / 2 - plumeLen, py);
        ctx.lineTo(sx - rw / 2, py + 8);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    // 탐사선 유리 선체
    const hullGrad = ctx.createLinearGradient(sx - rw / 2, topY, sx + rw / 2, botY);
    hullGrad.addColorStop(0, 'rgba(251, 146, 60, 0.20)');
    hullGrad.addColorStop(0.5, 'rgba(13, 22, 48, 0.45)');
    hullGrad.addColorStop(1, 'rgba(246, 196, 83, 0.16)');
    ctx.fillStyle = hullGrad;
    ctx.strokeStyle = 'rgba(251, 146, 60, 0.88)';
    ctx.lineWidth = 1.8;
    rrect(sx - rw / 2, topY - 6, rw, botY - topY + 12, 12);
    ctx.fill();
    ctx.stroke();

    // 유선형 황금 노즈콘
    if (act1.beta > 0.01) {
      const noseGrad = ctx.createLinearGradient(sx + rw / 2, midY, sx + rw / 2 + 16, midY);
      noseGrad.addColorStop(0, PAL.amber);
      noseGrad.addColorStop(1, '#fef08a');
      ctx.fillStyle = noseGrad;
      ctx.beginPath();
      ctx.moveTo(sx + rw / 2 + 15, midY);
      ctx.quadraticCurveTo(sx + rw / 2 + 6, midY - 14, sx + rw / 2, midY - 16);
      ctx.lineTo(sx + rw / 2, midY + 16);
      ctx.quadraticCurveTo(sx + rw / 2 + 6, midY + 14, sx + rw / 2 + 15, midY);
      ctx.closePath();
      ctx.fill();
    }

    // 탐사선 거울 반사 충격파 링
    if (act1.shipPop > 0.04) {
      const hitY = (Math.floor(act1.shipTicks) % 2 === 1) ? topY : botY;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = PAL.gold;
      ctx.globalAlpha = act1.shipPop * 0.78;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(sx, hitY, 14 + (1 - act1.shipPop) * 24, 4 + (1 - act1.shipPop) * 8, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    const mw = Math.max(10, rw * 0.56);
    ctx.save();
    ctx.strokeStyle = '#fde68a';
    ctx.shadowColor = PAL.amber;
    ctx.shadowBlur = 10;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(sx - mw / 2, topY); ctx.lineTo(sx + mw / 2, topY);
    ctx.moveTo(sx - mw / 2, botY); ctx.lineTo(sx + mw / 2, botY);
    ctx.stroke();
    ctx.restore();

    drawGlowOrb(sx, sy, 7.2, PAL.gold);

    ctx.textAlign = 'center';
    ctx.font = isNarrow ? '600 11px "Pretendard", system-ui, sans-serif' : '600 12px "Pretendard", system-ui, sans-serif';
    ctx.fillStyle = act1.beta > 0.01 ? PAL.amber : PAL.muted;
    ctx.fillText(
      act1.beta > 0.01
        ? (isNarrow
            ? L('Diagonal path (slower)', '긴 대각선 (시간 지연)')
            : L('Longer diagonal path (same light speed → each tick takes longer)', '긴 대각선 거리 (같은 빛 속도 → 한 틱이 더 오래 걸림)'))
        : (isNarrow
            ? L('Stopped (same as Earth)', '정지 (지구와 동일)')
            : L('Stopped (same vertical path as Earth)', '정지 상태 (지구와 같은 직선 거리)')),
      rightCx,
      H - 20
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
    drawStageAura('c = const', PAL.amber, performance.now() / 1000);

    const b = act2.beta;
    const cx = W * 0.5;
    const halfL = Math.min(W * 0.32, 230);
    const railY = H * 0.52;

    // 발광 자기부상 에너지 레일 + 하단 반사광
    ctx.save();
    const railGrad = ctx.createLinearGradient(24, railY + 26, W - 24, railY + 26);
    railGrad.addColorStop(0, 'rgba(56, 189, 248, 0.04)');
    railGrad.addColorStop(0.5, 'rgba(125, 211, 252, 0.48)');
    railGrad.addColorStop(1, 'rgba(251, 146, 60, 0.08)');
    ctx.strokeStyle = railGrad;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(24, railY + 26);
    ctx.lineTo(W - 24, railY + 26);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(56, 189, 248, 0.14)';
    ctx.setLineDash([10, 14]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(24, railY + 32);
    ctx.lineTo(W - 24, railY + 32);
    ctx.stroke();
    ctx.restore();

    const moveT = Math.max(0, act2.t);
    const trainX = cx + b * moveT * halfL;
    const trainW = halfL * 1.88;
    const trainH = 82;
    const trainTop = railY - trainH + 20;
    const passY = trainTop + 34;

    // 우주 열차 속도 광채 오라
    if (b > 0.02) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const tailW = 48 + b * 70;
      const auraGrad = ctx.createLinearGradient(trainX - trainW / 2, passY, trainX - trainW / 2 - tailW, passY);
      auraGrad.addColorStop(0, 'rgba(56, 189, 248, 0.35)');
      auraGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = auraGrad;
      rrect(trainX - trainW / 2 - tailW, trainTop + 12, tailW + 14, trainH - 24, 14);
      ctx.fill();
      ctx.restore();
    }

    // 미래형 크리스탈 우주 열차 캡슐
    ctx.save();
    const tGrad = ctx.createLinearGradient(trainX, trainTop, trainX, trainTop + trainH);
    tGrad.addColorStop(0, 'rgba(30, 52, 102, 0.78)');
    tGrad.addColorStop(0.55, 'rgba(13, 24, 54, 0.82)');
    tGrad.addColorStop(1, 'rgba(8, 16, 38, 0.88)');
    ctx.fillStyle = tGrad;
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.78)';
    ctx.lineWidth = 1.9;
    rrect(trainX - trainW / 2, trainTop, trainW, trainH, 22);
    ctx.fill();
    ctx.stroke();

    // 상단 유리 광택선 & 파노라마 창문 라인
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(trainX - trainW / 2 + 24, trainTop + 7);
    ctx.lineTo(trainX + trainW / 2 - 24, trainTop + 7);
    ctx.stroke();

    // 열차 아래 자기부상 반사광
    ctx.globalCompositeOperation = 'lighter';
    const under = ctx.createRadialGradient(trainX, railY + 26, 8, trainX, railY + 26, trainW * 0.48);
    under.addColorStop(0, 'rgba(56, 189, 248, 0.28)');
    under.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = under;
    ctx.fillRect(trainX - trainW * 0.5, railY + 18, trainW, 18);
    ctx.restore();

    const tFront = 1 / (1 + b);
    const tRear = 1 / Math.max(0.08, 1 - b);

    if (b > 0.01 && act2.t < tFront) {
      ctx.font = '600 12px "Pretendard", system-ui, sans-serif';
      ctx.fillStyle = PAL.cyan;
      ctx.textAlign = 'center';
      ctx.fillText(L('Space Train Direction →→', '우주 열차 이동 방향 →→'), trainX, trainTop - 12);
    }

    // 두 관찰자 (천문관 미니멀 발광 노드)
    drawObserverNode(trainX, passY, PAL.cyan, L('Train Passenger', '열차 승객'));

    const platY = railY + 94;
    drawObserverNode(cx, platY, PAL.green, L('Platform Observer', '정거장 관찰자'));

    // 양쪽 광원
    const leftSrcX = cx - halfL;
    const rightSrcX = cx + halfL;
    drawGlowOrb(leftSrcX, passY, 6, PAL.cyan);
    drawGlowOrb(rightSrcX, passY, 6, PAL.amber);

    ctx.font = '700 12px "Pretendard", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = PAL.cyan;
    ctx.fillText(L('Left Flash', '왼쪽 빛'), leftSrcX, 34);
    ctx.fillStyle = PAL.amber;
    ctx.fillText(L('Right Flash', '오른쪽 빛'), rightSrcX, 34);

    // 팽창하는 3중 간섭 빛 파동 (양쪽 완전 동일 속력)
    const waveR = Math.max(0, act2.t) * halfL;
    if (act2.t >= 0) {
      drawLightWave(leftSrcX, passY, waveR, PAL.cyan, 1);
      drawLightWave(rightSrcX, passY, waveR, PAL.amber, -1);
    }

    // 말풍선 (겹침 없는 검증된 여백)
    if (act2.t >= tFront) {
      if (b < 0.02) {
        drawGlassBubble(trainX, trainTop - 14, L('Both flashes arrived at the exact same instant!', '양쪽 빛이 정확히 동시에 도착했다!'), PAL.green);
      } else if (act2.t < tRear) {
        drawGlassBubble(trainX, trainTop - 14, L('The front (right) flash reached me first!', '앞쪽(오른쪽) 빛이 먼저 도착했다!'), PAL.amber);
      } else {
        drawGlassBubble(trainX, trainTop - 14, L('Right came first → Left arrived much later!', '오른쪽이 먼저 → 왼쪽은 한참 뒤에!'), PAL.cyan);
      }
    }

    if (act2.t >= 1.0) {
      drawGlassBubble(cx, platY - 24, L('No — to me, both flashes arrived together!', '아니, 내 눈엔 양쪽이 딱 동시에 왔어!'), PAL.green);
    } else if (act2.t < 0) {
      drawGlassBubble(cx, 68, L('Firing both lights simultaneously...', '양쪽 끝에서 동시에 빛을 발사합니다...'), PAL.muted);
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
    const baseA = Math.max(0.18, 1 - r / (W * 0.78));
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    // 외곽 부드러운 코로나 파면
    ctx.strokeStyle = color;
    ctx.lineWidth = 7;
    ctx.globalAlpha = baseA * 0.22;
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, Math.PI * 2);
    ctx.stroke();

    // 주 파면 링
    ctx.lineWidth = 2.4;
    ctx.globalAlpha = baseA * 0.92;
    ctx.shadowColor = color;
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.shadowBlur = 0;

    // 내측 메아리 잔파
    if (r > 18) {
      ctx.lineWidth = 1.2;
      ctx.globalAlpha = baseA * 0.35;
      ctx.beginPath();
      ctx.arc(sx, sy, r - 12, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.globalCompositeOperation = 'source-over';
    const fx = sx + dir * r;
    if (fx > 12 && fx < W - 12) drawGlowOrb(fx, sy, 5.4, color);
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
    const nowSec = performance.now() / 1000;
    drawStageAura('Gμν = 8πTμν', act3.mode === 'merger' ? PAL.gold : PAL.amber, nowSec);

    const m = act3.mass;
    const rx = 3.0;
    const ry = 1.9;
    const cols = 18;
    const rows = 11;

    // 0) 중력 우물 중심 성운 심연 광채 (질량이 클수록 깊은 인디고-골드 오라)
    if (m > 0.05) {
      const wellPt = proj3(0, 0, act3Depth(0, 0) * 0.52);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const wGrad = ctx.createRadialGradient(wellPt.x, wellPt.y, 12, wellPt.x, wellPt.y, Math.min(W, H) * 0.46);
      wGrad.addColorStop(0, m > 0.7 ? 'rgba(251, 146, 60, 0.24)' : 'rgba(246, 196, 83, 0.22)');
      wGrad.addColorStop(0.45, 'rgba(99, 102, 241, 0.14)');
      wGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = wGrad;
      ctx.beginPath();
      ctx.arc(wellPt.x, wellPt.y, Math.min(W, H) * 0.46, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 1) 깊이 기반 발광 3D 시공간 직물 (사파이어 → 바이올렛 → 황금 중력파)
    const isRippling = act3.mode === 'merger' && act3.merged && (act3.mergerT - act3.waveOriginT) < 2.5;
    const centerPt = proj3(0, 0, act3Depth(0, 0) * 0.4);
    const meshGrad = ctx.createRadialGradient(centerPt.x, centerPt.y, 18, centerPt.x, centerPt.y, W * 0.44);
    if (isRippling) {
      meshGrad.addColorStop(0, 'rgba(254, 240, 138, 0.92)');
      meshGrad.addColorStop(0.45, 'rgba(246, 196, 83, 0.65)');
      meshGrad.addColorStop(1, 'rgba(56, 189, 248, 0.22)');
    } else if (m > 0.7) {
      meshGrad.addColorStop(0, 'rgba(251, 146, 60, 0.80)');
      meshGrad.addColorStop(0.35, 'rgba(167, 139, 250, 0.56)');
      meshGrad.addColorStop(0.7, 'rgba(56, 189, 248, 0.34)');
      meshGrad.addColorStop(1, 'rgba(56, 189, 248, 0.14)');
    } else if (m > 0.1) {
      meshGrad.addColorStop(0, 'rgba(246, 196, 83, 0.72)');
      meshGrad.addColorStop(0.45, 'rgba(96, 165, 250, 0.48)');
      meshGrad.addColorStop(1, 'rgba(56, 189, 248, 0.16)');
    } else {
      meshGrad.addColorStop(0, 'rgba(56, 189, 248, 0.34)');
      meshGrad.addColorStop(1, 'rgba(56, 189, 248, 0.14)');
    }

    ctx.save();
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
      ctx.lineWidth = near ? 1.35 : 0.95;
      ctx.strokeStyle = near ? meshGrad : PAL.meshOuter;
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
      ctx.lineWidth = near ? 1.35 : 0.95;
      ctx.strokeStyle = near ? meshGrad : PAL.meshOuter;
      ctx.stroke();
    }
    ctx.restore();

    // 2) 행성 궤적 & 본체 (발광 리본)
    for (const mb of act3.marbles) {
      if (mb.trail.length > 1) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.strokeStyle = mb.color;
        ctx.shadowColor = mb.color;
        ctx.shadowBlur = 8;
        ctx.lineWidth = 2.2;
        ctx.globalAlpha = mb.captured ? 0.22 : 0.82;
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

    // 3) 휘어지는 황금 별빛
    for (const l of act3.lights) {
      if (l.trail.length < 2) continue;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = PAL.gold;
      ctx.shadowColor = PAL.gold;
      ctx.shadowBlur = 9;
      ctx.lineWidth = 2.1;
      ctx.globalAlpha = l.captured ? 0.25 : 0.92;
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
        drawGlowOrb(pt.x, pt.y, 4.2, PAL.gold);
      }
    }

    // 4) 중심 천체 (태양 코로나 / 단일 블랙홀 / 충돌하는 쌍성 블랙홀)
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
      ctx.fillText(L('Two black holes spiraling inward...', '두 블랙홀 나선형 접근 중...'), W * 0.5, 32);
    } else if (m > 0.05) {
      const cPt = proj3(0, 0, act3Depth(0, 0) * 0.44);
      if (m > 0.7) {
        // 중력파 폭발 다중 링
        if (act3.mode === 'merger' && act3.merged) {
          const dtW = act3.mergerT - act3.waveOriginT;
          if (dtW < 2.2) {
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            for (const delay of [0, 0.25]) {
              const d = dtW - delay;
              if (d <= 0) continue;
              ctx.strokeStyle = PAL.gold;
              ctx.lineWidth = 3.2 * (1 - d / 2.2);
              ctx.globalAlpha = Math.max(0, 1 - d / 2.2);
              ctx.beginPath();
              ctx.ellipse(cPt.x, cPt.y, 26 + d * 155, 13 + d * 74, 0, 0, Math.PI * 2);
              ctx.stroke();
            }
            ctx.restore();
          }
          ctx.font = '700 12px "Pretendard", system-ui, sans-serif';
          ctx.fillStyle = PAL.gold;
          ctx.textAlign = 'center';
          ctx.fillText(L('Merged! Gravitational waves ripple across the cosmos', '충돌 완료! 시공간 중력파가 우주 끝으로 퍼져나갑니다'), W * 0.5, 32);
        }
        drawBlackHoleBody(cPt.x, cPt.y, 22);
        ctx.save();
        ctx.font = W < 480 ? '700 11.5px "Pretendard", system-ui, sans-serif' : '700 12px "Pretendard", system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.lineJoin = 'round';
        ctx.lineWidth = 4;
        ctx.strokeStyle = 'rgba(4, 7, 18, 0.86)';
        const bhLbl = L('Black Hole (even light trapped)', '블랙홀 (빛도 탈출 불가)');
        ctx.strokeText(bhLbl, cPt.x, cPt.y - 38);
        ctx.fillStyle = PAL.amber;
        ctx.fillText(bhLbl, cPt.x, cPt.y - 38);
        ctx.restore();
      } else {
        // 태양 코로나 플레어 광망
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        for (let i = 0; i < 8; i++) {
          const a = nowSec * 0.28 + (i * Math.PI) / 4;
          const rLen = 28 + Math.sin(nowSec * 2.4 + i) * 5;
          ctx.strokeStyle = 'rgba(254, 240, 138, 0.32)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(cPt.x + Math.cos(a) * 16, cPt.y + Math.sin(a) * 16);
          ctx.lineTo(cPt.x + Math.cos(a) * rLen, cPt.y + Math.sin(a) * rLen);
          ctx.stroke();
        }
        ctx.restore();
        drawGlowOrb(cPt.x, cPt.y, 17, PAL.amber);
        ctx.font = '700 12px "Pretendard", system-ui, sans-serif';
        ctx.fillStyle = PAL.amber;
        ctx.textAlign = 'center';
        ctx.fillText(L('Sun', '태양'), cPt.x, cPt.y - 32);
      }
    }

    // 5) 두 개의 시계 (좌우 충분한 여백으로 텍스트 잘림 완벽 방지)
    const isNarrow4 = W < 480;
    const farX = isNarrow4 ? 56 : 76;
    drawCelestialClock(farX, 42, isNarrow4 ? 17 : 19, act3.farTime, PAL.cyan, 0);
    ctx.font = isNarrow4 ? '700 11px "Pretendard", system-ui, sans-serif' : '700 12px "Pretendard", system-ui, sans-serif';
    ctx.fillStyle = PAL.fg;
    ctx.textAlign = 'center';
    ctx.fillText(isNarrow4 ? L('Deep Space', '먼 우주') : L('Deep Space Clock', '먼 우주 시계'), farX, 74);
    ctx.fillStyle = PAL.cyan;
    ctx.fillText(L('Rate 100%', '속도 100%'), farX, 89);

    const rate = Math.sqrt(Math.max(0.02, 1 - m));
    const nearX = W - (isNarrow4 ? 56 : 76);
    const nearY = H - (isNarrow4 ? 68 : 72);
    const anchor = proj3(0.85, 0.35, act3Depth(0.85, 0.35));

    ctx.save();
    ctx.setLineDash([3, 3]);
    ctx.strokeStyle = m > 0.3 ? PAL.red : PAL.cyan;
    ctx.globalAlpha = 0.65;
    ctx.beginPath();
    ctx.moveTo(anchor.x, anchor.y);
    ctx.lineTo(nearX - 22, nearY);
    ctx.stroke();
    ctx.restore();
    drawGlowOrb(anchor.x, anchor.y, 3.8, m > 0.3 ? PAL.red : PAL.cyan);

    drawCelestialClock(nearX, nearY, isNarrow4 ? 17 : 19, act3.nearTime, m > 0.3 ? PAL.red : PAL.cyan, 0);
    ctx.font = isNarrow4 ? '700 11px "Pretendard", system-ui, sans-serif' : '700 12px "Pretendard", system-ui, sans-serif';
    ctx.fillStyle = PAL.fg;
    ctx.textAlign = 'center';
    ctx.fillText(
      m > 0.7
        ? (isNarrow4 ? L('Near Hole', '블랙홀 곁') : L('Near Black Hole', '블랙홀 곁 시계'))
        : (isNarrow4 ? L('Near Star', '별 곁') : L('Near Star', '별 곁 시계')),
      nearX,
      nearY + 34
    );
    ctx.fillStyle = m > 0.3 ? PAL.red : PAL.cyan;
    ctx.fillText(m < 0.05 ? L('Rate 100%', '속도 100%') : L(`Rate ${Math.round(rate * 100)}%`, `속도 ${Math.round(rate * 100)}%`), nearX, nearY + 49);
  }

  function drawBlackHoleBody(x, y, r) {
    ctx.save();
    // 외곽 중력 렌즈 코로나 글로우
    ctx.globalCompositeOperation = 'lighter';
    const glow = ctx.createRadialGradient(x, y, r * 0.75, x, y, r * 2.5);
    glow.addColorStop(0, 'rgba(255, 224, 150, 0.78)');
    glow.addColorStop(0.32, 'rgba(251, 146, 60, 0.42)');
    glow.addColorStop(0.65, 'rgba(139, 92, 246, 0.14)');
    glow.addColorStop(1, 'rgba(251, 146, 60, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, r * 2.5, 0, Math.PI * 2);
    ctx.fill();

    // 기울어진 강착 원반 (뒤쪽 절반)
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-0.22);
    ctx.strokeStyle = 'rgba(251, 146, 60, 0.72)';
    ctx.lineWidth = Math.max(3, r * 0.24);
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 2.15, r * 0.56, 0, Math.PI, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(254, 240, 138, 0.85)';
    ctx.lineWidth = Math.max(1.4, r * 0.1);
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 1.65, r * 0.42, 0, Math.PI, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    ctx.globalCompositeOperation = 'source-over';

    // 사건의 지평선 (완전한 어둠) + 광자 고리
    ctx.fillStyle = '#02040a';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#fef08a';
    ctx.shadowColor = PAL.amber;
    ctx.shadowBlur = 12;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(x, y, r + 1.2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.shadowBlur = 0;

    // 기울어진 강착 원반 (앞쪽 절반 — 블랙홀 앞을 가로지르는 빛)
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.translate(x, y);
    ctx.rotate(-0.22);
    ctx.strokeStyle = 'rgba(251, 146, 60, 0.82)';
    ctx.lineWidth = Math.max(3.2, r * 0.26);
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 2.15, r * 0.56, 0, 0.08, Math.PI - 0.08);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 250, 220, 0.92)';
    ctx.lineWidth = Math.max(1.5, r * 0.11);
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 1.65, r * 0.42, 0, 0.12, Math.PI - 0.12);
    ctx.stroke();
    ctx.restore();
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
    const nowSec = performance.now() / 1000;
    drawStageAura('+38 μs/day', PAL.green, nowSec);

    const mapTop = 104;
    const mapH = H - mapTop - 16;
    const mapLeft = 18;
    const mapW = W - 36;

    // ---------- 상단 우주 궤도 영역: 지구 대기권 광채 + GPS 위성 + 전파 빔 ----------
    const satCenterX = W > 520 ? W * 0.38 : W * 0.5;
    const satSwing = W > 520 ? Math.min(130, W * 0.16) : Math.min(100, W * 0.22);
    const satX = satCenterX + Math.sin(act4.satAngle) * satSwing;
    const satY = 38;

    // 은은한 지구 대기권 수평선 광채 호
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const atm = ctx.createRadialGradient(W * 0.5, mapTop + 260, 210, W * 0.5, mapTop + 260, 290);
    atm.addColorStop(0, 'rgba(56, 189, 248, 0)');
    atm.addColorStop(0.84, 'rgba(56, 189, 248, 0.16)');
    atm.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = atm;
    ctx.fillRect(0, 0, W, mapTop + 10);
    ctx.restore();

    // 궤도 곡선
    ctx.save();
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.28)';
    ctx.setLineDash([4, 5]);
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(satCenterX, 118, Math.min(220, W * 0.30), 80, 0, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
    ctx.restore();

    // 위성 본체 (태양전지판 + 발광 코어)
    ctx.save();
    ctx.fillStyle = 'rgba(56, 189, 248, 0.42)';
    ctx.strokeStyle = PAL.cyan;
    ctx.lineWidth = 1.4;
    ctx.fillRect(satX - 24, satY - 4, 16, 8);
    ctx.strokeRect(satX - 24, satY - 4, 16, 8);
    ctx.fillRect(satX + 8, satY - 4, 16, 8);
    ctx.strokeRect(satX + 8, satY - 4, 16, 8);
    ctx.fillStyle = PAL.gold;
    ctx.shadowColor = PAL.gold;
    ctx.shadowBlur = 10;
    ctx.fillRect(satX - 6, satY - 6, 12, 12);
    ctx.restore();

    const satLbl = W < 480
      ? L('GPS Satellite (20,200 km)', 'GPS 위성 (20,200 km)')
      : L('GPS Satellite (Alt. 20,200 km)', 'GPS 위성 (고도 20,200 km)');
    ctx.font = W < 480 ? '600 11px "Pretendard", system-ui, sans-serif' : '600 12px "Pretendard", system-ui, sans-serif';
    ctx.fillStyle = PAL.cyan;
    ctx.textAlign = 'center';
    const satLblX = Math.max(88, Math.min(W - 88, satX));
    ctx.fillText(satLbl, satLblX, satY + 24);

    // 우측 상단 텔레메트리 요약
    if (W > 520) {
      ctx.textAlign = 'right';
      ctx.font = '600 12px ui-monospace, SFMono-Regular, monospace';
      ctx.fillStyle = PAL.muted;
      ctx.fillText(L('SR (-7μs) + GR (+45μs) = +38μs/day', '특수(-7μs) + 일반(+45μs) = +38μs/일'), W - 20, 28);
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

    // 한강 스타일의 우측 굽이치는 강 (발광 수면 그라데이션)
    const riverGrad = ctx.createLinearGradient(mapLeft + mapW * 0.62, mapTop, mapLeft + mapW * 0.82, mapTop + mapH);
    riverGrad.addColorStop(0, 'rgba(14, 116, 144, 0.52)');
    riverGrad.addColorStop(0.5, 'rgba(56, 189, 248, 0.34)');
    riverGrad.addColorStop(1, 'rgba(14, 116, 144, 0.52)');
    ctx.strokeStyle = riverGrad;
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
    ctx.fillStyle = 'rgba(125, 211, 252, 0.75)';
    ctx.textAlign = 'center';
    ctx.fillText(L('River (Water)', '강 (수면)'), mapLeft + mapW * 0.73, mapTop + mapH - 18);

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

    // 위성 -> 실제 차량 전파 신호선 + 흐르는 전파 펄스 점
    ctx.save();
    ctx.strokeStyle = act4.correctionOn ? 'rgba(52, 211, 153, 0.32)' : 'rgba(248, 113, 113, 0.32)';
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(satX, satY + 8);
    ctx.lineTo(carX, carY);
    ctx.stroke();
    ctx.setLineDash([]);
    const sigColor = act4.correctionOn ? PAL.green : PAL.red;
    for (let k = 0; k < 2; k++) {
      const ph = (act4.pulsePhase + k * 0.5) % 1;
      const px = satX + (carX - satX) * ph;
      const py = (satY + 8) + (carY - (satY + 8)) * ph;
      drawGlowOrb(px, py, 3.2, sigColor);
    }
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

      const isNarrow7 = W < 520;
      const midX = (carX + gpsX) / 2;
      const midY = (carY + gpsY) / 2 - 14;
      ctx.save();
      ctx.font = isNarrow7 ? '800 11.5px ui-monospace, SFMono-Regular, monospace' : '800 13px ui-monospace, SFMono-Regular, monospace';
      ctx.textAlign = 'center';
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = 'rgba(8, 15, 34, 0.9)';
      const offTxt = L(`+${driftKm.toFixed(1)} km off`, `+${driftKm.toFixed(1)} km 어긋남`);
      ctx.strokeText(offTxt, midX, midY);
      ctx.fillStyle = PAL.red;
      ctx.fillText(offTxt, midX, midY);
      ctx.restore();
    }

    const isNarrow7 = W < 520;
    // 실제 차량 마커
    drawGlowOrb(carX, carY, 7.5, PAL.green);
    ctx.font = isNarrow7 ? '700 11px "Pretendard", system-ui, sans-serif' : '700 12px "Pretendard", system-ui, sans-serif';
    ctx.fillStyle = PAL.green;
    ctx.textAlign = 'center';
    ctx.fillText(isNarrow7 ? L('Actual Car', '실제 차량') : L('Actual Car (On Road)', '실제 내 차량 (도로 위)'), carX, carY + 24);

    // GPS 표시 위치 마커
    if (act4.correctionOn) {
      // 정상 펄스 링
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.55)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(carX, carY, 12 + act4.pulsePhase * 14, 0, Math.PI * 2);
      ctx.stroke();
      drawGlassBubble(
        isNarrow7 ? mapLeft + mapW * 0.54 : carX + 68,
        isNarrow7 ? mapTop + 72 : carY - 18,
        isNarrow7 ? L('Correction ON · 3m error', '상대성 보정 ON · 오차 3m') : L('Relativity correction ON · 3m error', '상대성 보정 작동 중 · 오차 3m'),
        PAL.green
      );
    } else {
      drawGlowOrb(gpsX, gpsY, 7.5, PAL.red);
      const closeToCar = Math.abs(gpsX - carX) < (isNarrow7 ? 84 : 118);
      ctx.font = isNarrow7 ? '700 11px "Pretendard", system-ui, sans-serif' : '700 12px "Pretendard", system-ui, sans-serif';
      ctx.fillStyle = PAL.red;
      ctx.textAlign = 'center';
      ctx.fillText(
        isNarrow7 ? L('GPS Pos', 'GPS 위치') : L('GPS Reported Pos', 'GPS 표시 위치'),
        gpsX,
        gpsY + (closeToCar ? 40 : 24)
      );

      const bubX = isNarrow7 ? mapLeft + mapW * 0.52 : gpsX;
      const bubY = isNarrow7 ? mapTop + 68 : gpsY - 34;
      if (driftFrac > 0.65) {
        drawGlassBubble(
          bubX,
          bubY,
          isNarrow7 ? L('Misplaced into the river!', '강 한가운데로 이탈!') : L('Misplaced into the middle of the river!', '강 한가운데로 오인 안내 중!'),
          PAL.red
        );
      } else if (driftFrac > 0.12) {
        drawGlassBubble(
          bubX,
          bubY,
          L(`Clock drift accumulating (${act4.hours.toFixed(0)}h)`, `시계 오차 누적 중 (${act4.hours.toFixed(0)}시간 경과)`),
          PAL.amber
        );
      }
    }

    // 좌측 상단 경과 시간 배지 (텍스트 너비 동적 계산으로 잘림 방지)
    ctx.font = '700 12px ui-monospace, SFMono-Regular, monospace';
    const badgeText = act4.correctionOn
      ? L('Clock Sync: Corrected', '시계 동기화: 보정 완료')
      : L(`Correction OFF: ${act4.hours.toFixed(1)}h / 24h`, `보정 OFF 경과: ${act4.hours.toFixed(1)}h / 24h`);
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
  // 12B. 제3막 렌더링: 질량-에너지 등가 (E = mc²)
  // =========================================================================
  function stepEmc(dt) {
    actEmc.phaseT += dt;
    actEmc.flash = Math.max(0, actEmc.flash - dt * 2.2);

    if (!actEmc.collided && actEmc.phaseT >= 1.35) {
      actEmc.collided = true;
      actEmc.reactions++;
      actEmc.flash = actEmc.mode === 'chemical' ? 0.35 : (actEmc.mode === 'fusion' ? 0.85 : 1.0);
      sound.playBurst(actEmc.mode === 'annihilation');

      const count = actEmc.mode === 'chemical' ? 4 : (actEmc.mode === 'fusion' ? 16 : 30);
      const baseSpeed = actEmc.mode === 'chemical' ? 75 : (actEmc.mode === 'fusion' ? 165 : 230);
      for (let i = 0; i < count; i++) {
        const ang = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
        const spd = baseSpeed * (0.75 + Math.random() * 0.5);
        actEmc.photons.push({
          x: 0,
          y: 0,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          life: 1,
          size: actEmc.mode === 'chemical' ? 3 : (actEmc.mode === 'fusion' ? 4.5 : 5.5),
          color: actEmc.mode === 'annihilation' && i % 3 === 0 ? '#ffffff' : PAL.gold,
        });
      }
    }

    for (let i = actEmc.photons.length - 1; i >= 0; i--) {
      const p = actEmc.photons[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt * 0.42;
      if (p.life <= 0) actEmc.photons.splice(i, 1);
    }

    if (actEmc.phaseT >= 4.2) {
      resetEmc(true);
    }
  }

  function drawEmc() {
    const nowSec = performance.now() / 1000;
    drawStageAura('E = mc²', PAL.gold, nowSec);

    const wide = W >= 620;
    const cx = wide ? W * 0.30 : W * 0.5;
    const cy = wide ? H * 0.47 : H * 0.35;
    const chamberR = wide ? Math.min(130, W * 0.20) : Math.min(90, H * 0.27);

    // 천문관 아스트롤라베 에너지 격납 링 (천천히 회전)
    ctx.save();
    ctx.translate(cx, cy);
    const chGlow = ctx.createRadialGradient(0, 0, 8, 0, 0, chamberR * 1.15);
    chGlow.addColorStop(0, actEmc.mode === 'annihilation' ? 'rgba(167, 139, 250, 0.16)' : 'rgba(246, 196, 83, 0.14)');
    chGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = chGlow;
    ctx.beginPath();
    ctx.arc(0, 0, chamberR * 1.15, 0, Math.PI * 2);
    ctx.fill();

    ctx.rotate(nowSec * 0.16);
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.22)';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.arc(0, 0, chamberR, 0, Math.PI * 2);
    ctx.stroke();

    // 외곽 12개 정밀 눈금
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      ctx.strokeStyle = i % 3 === 0 ? 'rgba(246, 196, 83, 0.5)' : 'rgba(148, 163, 184, 0.22)';
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * (chamberR - 5), Math.sin(a) * (chamberR - 5));
      ctx.lineTo(Math.cos(a) * (chamberR + 5), Math.sin(a) * (chamberR + 5));
      ctx.stroke();
    }

    ctx.rotate(-nowSec * 0.38);
    ctx.strokeStyle = 'rgba(246, 196, 83, 0.24)';
    ctx.setLineDash([5, 8]);
    ctx.beginPath();
    ctx.arc(0, 0, chamberR * 0.64, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // 충돌 순간 눈부신 스타버스트 & 렌즈 플레어
    if (actEmc.flash > 0.01) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const fr = chamberR * (0.45 + (1 - actEmc.flash) * 0.95);
      const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, fr);
      grad.addColorStop(0, `rgba(255, 252, 230, ${(actEmc.flash * 0.95).toFixed(3)})`);
      grad.addColorStop(0.42, `rgba(246, 196, 83, ${(actEmc.flash * 0.52).toFixed(3)})`);
      grad.addColorStop(1, 'rgba(246, 196, 83, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, fr, 0, Math.PI * 2);
      ctx.fill();

      // 별빛 회절 십자 광망
      if (actEmc.mode !== 'chemical') {
        const spikeLen = chamberR * (0.7 + actEmc.flash * 0.55);
        ctx.strokeStyle = `rgba(255, 250, 220, ${(actEmc.flash * 0.85).toFixed(3)})`;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(cx - spikeLen, cy); ctx.lineTo(cx + spikeLen, cy);
        ctx.moveTo(cx, cy - spikeLen * 0.72); ctx.lineTo(cx, cy + spikeLen * 0.72);
        ctx.stroke();
      }
      ctx.restore();
    }

    const prog = Math.min(1, actEmc.phaseT / 1.35);
    const ease = 1 - Math.pow(1 - prog, 2.2);
    const statusY = wide ? Math.min(H - 22, cy + chamberR + 28) : cy + chamberR + 14;

    if (!actEmc.collided) {
      if (actEmc.mode === 'chemical') {
        const d = chamberR * 0.72 * (1 - ease * 0.82);
        drawGlowOrb(cx - d, cy, 11, '#94a3b8');
        drawGlowOrb(cx + d, cy - 10, 9, PAL.cyan);
        drawGlowOrb(cx + d, cy + 10, 9, PAL.cyan);
        ctx.font = '700 11px "Pretendard", system-ui, sans-serif';
        ctx.fillStyle = PAL.fg;
        ctx.textAlign = 'center';
        ctx.fillText(L('C (Carbon)', 'C (탄소)'), cx - d, cy + 25);
        ctx.fillText(L('O₂ (Oxygen)', 'O₂ (산소)'), cx + d, cy + 28);
      } else if (actEmc.mode === 'fusion') {
        const d = chamberR * 0.82 * (1 - ease * 0.9);
        const rot = prog * 1.6;
        for (let i = 0; i < 4; i++) {
          const ang = rot + (i * Math.PI) / 2;
          const px = cx + Math.cos(ang) * d;
          const py = cy + Math.sin(ang) * d;
          drawGlowOrb(px, py, 9.5, PAL.cyan);
          ctx.font = '700 11px ui-monospace, SFMono-Regular, monospace';
          ctx.fillStyle = '#04111f';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('H', px, py + 0.5);
        }
        ctx.textBaseline = 'alphabetic';
        ctx.font = '600 12px "Pretendard", system-ui, sans-serif';
        ctx.fillStyle = PAL.cyan;
        ctx.textAlign = 'center';
        ctx.fillText(L('4 Hydrogen nuclei colliding...', '수소 원자핵 4개 가속 충돌 중...'), cx, statusY);
      } else {
        const d = chamberR * 0.85 * (1 - ease * 0.92);
        drawGlowOrb(cx - d, cy, 11, PAL.cyan);
        drawGlowOrb(cx + d, cy, 11, PAL.violet);
        ctx.font = '700 12px "Pretendard", system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = PAL.cyan;
        ctx.fillText(L('Matter (e⁻)', '물질 (e⁻)'), cx - d, cy + 28);
        ctx.fillStyle = PAL.violet;
        ctx.fillText(L('Antimatter (e⁺)', '반물질 (e⁺)'), cx + d, cy + 28);
      }
    } else {
      // 충돌 후 방출된 빛(광자) 그리기 (가산 발광 광선)
      for (const p of actEmc.photons) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = Math.max(0, p.life);
        const tailGrad = ctx.createLinearGradient(cx + p.x, cy + p.y, cx + p.x - p.vx * 0.14, cy + p.y - p.vy * 0.14);
        tailGrad.addColorStop(0, p.color);
        tailGrad.addColorStop(1, p.color + '00');
        ctx.strokeStyle = tailGrad;
        ctx.lineWidth = 2.4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx + p.x - p.vx * 0.14, cy + p.y - p.vy * 0.14);
        ctx.lineTo(cx + p.x, cy + p.y);
        ctx.stroke();
        ctx.restore();
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        drawGlowOrb(cx + p.x, cy + p.y, p.size, p.color);
        ctx.restore();
      }

      const afterT = actEmc.phaseT - 1.35;
      if (actEmc.mode === 'chemical') {
        drawGlowOrb(cx, cy, 11, '#94a3b8');
        drawGlowOrb(cx - 15, cy, 8, PAL.cyan);
        drawGlowOrb(cx + 15, cy, 8, PAL.cyan);
        ctx.font = '700 12px "Pretendard", system-ui, sans-serif';
        ctx.fillStyle = PAL.muted;
        ctx.textAlign = 'center';
        ctx.fillText(L('CO₂ formed · Almost zero mass lost', 'CO₂ 생성 · 질량 변화 거의 없음'), cx, statusY);
      } else if (actEmc.mode === 'fusion') {
        // 헬륨-4 원자핵 클러스터 + 코로나
        drawGlowOrb(cx - 7, cy - 5, 8.5, PAL.amber);
        drawGlowOrb(cx + 7, cy - 5, 8.5, PAL.gold);
        drawGlowOrb(cx - 5, cy + 7, 8.5, PAL.gold);
        drawGlowOrb(cx + 7, cy + 6, 8.5, PAL.amber);
        ctx.font = '700 12px "Pretendard", system-ui, sans-serif';
        ctx.fillStyle = PAL.gold;
        ctx.textAlign = 'center';
        ctx.fillText(L('1 Helium (He) + 0.7% lost mass → Sunlight!', '헬륨(He) 1개 + 사라진 0.7% 질량 → 태양빛!'), cx, statusY);
      } else {
        // 100% 소멸 이중 충격파 링
        if (afterT < 1.8) {
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          for (const delay of [0, 0.22]) {
            const d = afterT - delay;
            if (d <= 0) continue;
            ctx.strokeStyle = delay === 0 ? PAL.gold : '#ffffff';
            ctx.lineWidth = 3 * (1 - d / 1.8);
            ctx.globalAlpha = Math.max(0, 1 - d / 1.8);
            ctx.beginPath();
            ctx.arc(cx, cy, 12 + d * chamberR * 0.92, 0, Math.PI * 2);
            ctx.stroke();
          }
          ctx.restore();
        }
        ctx.font = '700 12.5px "Pretendard", system-ui, sans-serif';
        ctx.fillStyle = PAL.gold;
        ctx.textAlign = 'center';
        ctx.fillText(L('0 g mass left → 100% pure gamma-ray light!', '질량 0g 남음 → 100% 순수 빛(감마선)으로 변환!'), cx, statusY);
      }
    }

    // ---------- 우측(또는 하단) 에너지 환산 비교 카드 ----------
    const info = actEmc.mode === 'chemical'
      ? {
          title: L('Coal Burning (Chemical)', '석탄 연소 (화학 반응)'),
          eff: '0.00000003%',
          effBar: 0.02,
          energy1g: L('0.00003 GJ (1 bulb for 3 hrs)', '0.00003 GJ (전구 1개 3시간)'),
          coalEq: L('Just 1 g of coal', '석탄 1 g 그대로'),
          color: PAL.muted,
        }
      : actEmc.mode === 'fusion'
      ? {
          title: L('Solar Core Fusion', '태양 중심 핵융합'),
          eff: L('0.7% mass → energy', '0.7% 질량 → 에너지'),
          effBar: 0.48,
          energy1g: L('630 GJ (100 homes / year)', '630 GJ (100가구 1년 전력)'),
          coalEq: L('Equal to 21 tons of coal', '석탄 21톤과 맞먹음'),
          color: PAL.amber,
        }
      : {
          title: L('Matter–Antimatter Annihilation', '물질·반물질 완전 소멸'),
          eff: L('100% mass → energy', '100% 질량 → 에너지'),
          effBar: 1.0,
          energy1g: L('90,000 GJ (90 trillion J)', '90,000 GJ (90조 줄)'),
          coalEq: L('3,000 tons of coal · Major city 1 hr', '석탄 3,000톤 · 서울 1시간 전력'),
          color: PAL.gold,
        };

    if (wide) {
      const px = W * 0.57;
      const py = 44;
      const pw = W - px - 22;
      const ph = H - 88;
      ctx.save();
      ctx.fillStyle = 'rgba(10, 18, 40, 0.88)';
      ctx.strokeStyle = PAL.border;
      ctx.lineWidth = 1.4;
      rrect(px, py, pw, ph, 16);
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.font = '700 12px ui-monospace, SFMono-Regular, monospace';
      ctx.fillStyle = PAL.cyan;
      ctx.fillText('E = m × c²  (c = 300,000 km/s)', px + 18, py + 30);

      ctx.font = '800 17px "Pretendard", system-ui, sans-serif';
      ctx.fillStyle = '#ffffff';
      ctx.fillText(info.title, px + 18, py + 58);

      // 질량 변환 효율 게이지
      ctx.font = '600 12px "Pretendard", system-ui, sans-serif';
      ctx.fillStyle = PAL.muted;
      ctx.fillText(L('Mass → Energy Efficiency', '질량 → 에너지 변환 비율'), px + 18, py + 94);
      ctx.font = '800 13px ui-monospace, SFMono-Regular, monospace';
      ctx.fillStyle = info.color;
      ctx.textAlign = 'right';
      ctx.fillText(info.eff, px + pw - 18, py + 94);

      const barX = px + 18;
      const barY = py + 106;
      const barW = pw - 36;
      ctx.fillStyle = 'rgba(148, 163, 184, 0.16)';
      rrect(barX, barY, barW, 12, 6);
      ctx.fill();
      ctx.fillStyle = info.color;
      rrect(barX, barY, Math.max(8, barW * info.effBar), 12, 6);
      ctx.fill();

      // 1g 기준 에너지 비교
      ctx.textAlign = 'left';
      ctx.font = '600 12px "Pretendard", system-ui, sans-serif';
      ctx.fillStyle = PAL.muted;
      ctx.fillText(L('Energy released from 1 g (1 paperclip)', '클립 1개(1g) 반응 시 방출 에너지'), px + 18, py + 150);
      ctx.font = '800 15px "Pretendard", system-ui, sans-serif';
      ctx.fillStyle = info.color;
      ctx.fillText(info.energy1g, px + 18, py + 174);

      ctx.font = '600 12px "Pretendard", system-ui, sans-serif';
      ctx.fillStyle = PAL.muted;
      ctx.fillText(L('Coal equivalent', '석탄으로 환산하면'), px + 18, py + 210);
      ctx.font = '800 15px "Pretendard", system-ui, sans-serif';
      ctx.fillStyle = '#ffffff';
      ctx.fillText(info.coalEq, px + 18, py + 234);

      // 하단 힌트
      ctx.font = '600 11.5px "Pretendard", system-ui, sans-serif';
      ctx.fillStyle = PAL.muted;
      ctx.fillText(
        L('c² (9×10¹⁶) unlocks vast energy from tiny mass.', '빛의 속도 제곱(c² = 9경)이 곱해져 작은 질량도 막대한 에너지가 됩니다.'),
        px + 18,
        py + ph - 20
      );
      ctx.restore();
    } else {
      const py = H - 102;
      ctx.save();
      ctx.fillStyle = 'rgba(10, 18, 40, 0.90)';
      ctx.strokeStyle = PAL.border;
      ctx.lineWidth = 1.2;
      rrect(14, py, W - 28, 86, 12);
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.font = '700 12px "Pretendard", system-ui, sans-serif';
      ctx.fillStyle = info.color;
      ctx.fillText(`${info.title} · ${info.eff}`, 26, py + 25);
      ctx.font = '700 13px "Pretendard", system-ui, sans-serif';
      ctx.fillStyle = '#ffffff';
      ctx.fillText(`1g = ${info.energy1g}`, 26, py + 48);
      ctx.font = '600 12px "Pretendard", system-ui, sans-serif';
      ctx.fillStyle = PAL.muted;
      ctx.fillText(info.coalEq, 26, py + 70);
      ctx.restore();
    }
  }

  // =========================================================================
  // 12C. 제5막 렌더링: 광전 효과 (1905 · 1921 노벨 물리학상)
  // =========================================================================
  function getPeGeom() {
    const wide = W >= 600;
    const plateX = wide ? W * 0.34 : W * 0.39;
    const anodeX = wide ? W * 0.65 : W * 0.81;
    const plateTop = wide ? 92 : 114;
    const plateBot = wide ? H - 56 : H - 48;
    const lampX = wide ? W * 0.10 : Math.max(44, W * 0.13);
    const lampY = wide ? 86 : 112;
    return { wide, plateX, anodeX, plateTop, plateBot, lampX, lampY };
  }

  function stepPe(dt) {
    actPe.time += dt;
    const spec = getPeSpec(actPe.freqVal);
    const g = getPeGeom();

    // 광자 생성 (강한 빛은 더 많은 광자 알갱이를 쏨)
    const interval = actPe.bright ? 0.11 : 0.34;
    actPe.spawnT += dt;
    if (actPe.spawnT >= interval) {
      actPe.spawnT = 0;
      const targetY = g.plateTop + 26 + Math.random() * (g.plateBot - g.plateTop - 52);
      const dx = g.plateX - g.lampX;
      const dy = targetY - g.lampY;
      const len = Math.hypot(dx, dy) || 1;
      const spd = 250;
      actPe.photons.push({
        x: g.lampX + (dx / len) * 24,
        y: g.lampY + (dy / len) * 24,
        vx: (dx / len) * spd,
        vy: (dy / len) * spd,
        color: spec.color,
        ev: spec.ev,
        ejects: spec.ejects,
        phase: Math.random() * Math.PI * 2,
      });
    }

    // 광자 이동 및 금속판 충돌 판정
    for (let i = actPe.photons.length - 1; i >= 0; i--) {
      const p = actPe.photons[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.x >= g.plateX - 6) {
        if (p.ejects) {
          const ke = Math.max(0.15, p.ev - actPe.thresholdEv);
          const eSpd = 125 + Math.sqrt(ke) * 145;
          actPe.electrons.push({
            x: g.plateX + 8,
            y: p.y,
            vx: eSpd,
            vy: (Math.random() - 0.5) * 24,
            trail: [],
          });
          actPe.ejectedCount++;
          actPe.sparks.push({ x: g.plateX + 4, y: p.y, r: 4, life: 1, color: PAL.cyan });
          sound.playPop(640 + ke * 190, 0.035);
        } else {
          // 에너지 부족: 반사/소멸 스파크
          actPe.sparks.push({ x: g.plateX - 4, y: p.y, r: 3, life: 0.7, color: p.color });
        }
        actPe.photons.splice(i, 1);
      }
    }

    // 방출된 전자 이동
    let hitsNow = 0;
    for (let i = actPe.electrons.length - 1; i >= 0; i--) {
      const e = actPe.electrons[i];
      e.trail.push({ x: e.x, y: e.y });
      if (e.trail.length > 10) e.trail.shift();
      e.x += e.vx * dt;
      e.y += e.vy * dt;
      if (e.x >= g.anodeX - 6) {
        hitsNow++;
        actPe.sparks.push({ x: g.anodeX - 4, y: e.y, r: 5, life: 0.85, color: PAL.gold });
        actPe.electrons.splice(i, 1);
      }
    }

    // 스파크 업데이트
    for (let i = actPe.sparks.length - 1; i >= 0; i--) {
      const sp = actPe.sparks[i];
      sp.r += dt * 32;
      sp.life -= dt * 2.4;
      if (sp.life <= 0) actPe.sparks.splice(i, 1);
    }

    // 광전류 부드러운 보간
    const targetMa = spec.ejects ? (actPe.bright ? 8.4 : 2.8) : 0;
    actPe.currentMa += (targetMa - actPe.currentMa) * Math.min(1, dt * 4.5);
    if (!spec.ejects && actPe.electrons.length === 0 && actPe.currentMa < 0.05) actPe.currentMa = 0;
  }

  function drawPe() {
    const spec = getPeSpec(actPe.freqVal);
    const g = getPeGeom();
    const lit = Math.min(1, actPe.currentMa / 5);

    drawStageAura('E = hν − φ', spec.color, actPe.time);

    // 진공관 유리 챔버 (광택 유리 하이라이트 + 광전류 내광)
    ctx.save();
    const tubeX = g.plateX - 24;
    const tubeY = g.plateTop - 16;
    const tubeW = g.anodeX - g.plateX + 48;
    const tubeH = g.plateBot - g.plateTop + 32;
    const tubeGrad = ctx.createLinearGradient(tubeX, tubeY, tubeX, tubeY + tubeH);
    tubeGrad.addColorStop(0, 'rgba(18, 32, 68, 0.66)');
    tubeGrad.addColorStop(0.5, 'rgba(9, 17, 42, 0.56)');
    tubeGrad.addColorStop(1, 'rgba(13, 25, 56, 0.64)');
    ctx.fillStyle = tubeGrad;
    ctx.strokeStyle = lit > 0.08 ? 'rgba(125, 211, 252, 0.34)' : 'rgba(148, 163, 184, 0.24)';
    ctx.lineWidth = 1.6;
    rrect(tubeX, tubeY, tubeW, tubeH, 22);
    ctx.fill();
    ctx.stroke();

    // 진공관 상단 유리 반사광
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(tubeX + 26, tubeY + 6);
    ctx.lineTo(tubeX + tubeW - 26, tubeY + 6);
    ctx.stroke();
    ctx.restore();

    // 광원 램프 & 볼류메트릭 프리즘 빛 원뿔
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const beamGrad = ctx.createLinearGradient(g.lampX, g.lampY, g.plateX, (g.plateTop + g.plateBot) / 2);
    beamGrad.addColorStop(0, spec.color + (actPe.bright ? '5c' : '32'));
    beamGrad.addColorStop(0.65, spec.color + (actPe.bright ? '1e' : '10'));
    beamGrad.addColorStop(1, spec.color + '04');
    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(g.lampX, g.lampY);
    ctx.lineTo(g.plateX, g.plateTop + 8);
    ctx.lineTo(g.plateX, g.plateBot - 8);
    ctx.closePath();
    ctx.fill();

    // 미세한 광학 샤프트(쉬머 광선)
    const nRays = actPe.bright ? 7 : 4;
    for (let i = 0; i < nRays; i++) {
      const frac = (i + 0.5) / nRays;
      const ty = g.plateTop + 14 + frac * (g.plateBot - g.plateTop - 28);
      const shimmer = 0.08 + 0.08 * Math.sin(actPe.time * 4.2 + i * 1.4);
      ctx.strokeStyle = spec.color;
      ctx.globalAlpha = actPe.bright ? shimmer * 1.4 : shimmer;
      ctx.lineWidth = actPe.bright ? 2.2 : 1.3;
      ctx.beginPath();
      ctx.moveTo(g.lampX + 8, g.lampY);
      ctx.lineTo(g.plateX - 4, ty);
      ctx.stroke();
    }
    ctx.restore();

    ctx.save();
    // 광원 렌즈 링
    ctx.strokeStyle = spec.color + '66';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(g.lampX, g.lampY, 19, 0, Math.PI * 2);
    ctx.stroke();

    drawGlowOrb(g.lampX, g.lampY, 13, spec.color);
    ctx.font = g.wide ? '700 12px "Pretendard", system-ui, sans-serif' : '700 11px "Pretendard", system-ui, sans-serif';
    ctx.fillStyle = spec.color;
    ctx.textAlign = g.wide ? 'center' : 'left';
    ctx.fillText(L('Light Source', '광원'), g.wide ? g.lampX : 14, g.lampY - 25);
    ctx.fillStyle = PAL.muted;
    ctx.textAlign = 'center';
    ctx.font = '600 11px ui-monospace, SFMono-Regular, monospace';
    ctx.fillText(`${spec.nm}nm`, g.lampX, g.lampY + 30);
    ctx.restore();

    // 금속판 (음극 — 브러시드 메탈 광택)
    ctx.save();
    const metalGrad = ctx.createLinearGradient(g.plateX - 8, g.plateTop, g.plateX + 6, g.plateBot);
    metalGrad.addColorStop(0, '#94a3b8');
    metalGrad.addColorStop(0.35, '#e2e8f0');
    metalGrad.addColorStop(0.55, '#64748b');
    metalGrad.addColorStop(1, '#cbd5e1');
    ctx.fillStyle = metalGrad;
    ctx.globalAlpha = 0.36;
    rrect(g.plateX - 8, g.plateTop, 14, g.plateBot - g.plateTop, 5);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.8;
    rrect(g.plateX - 8, g.plateTop, 14, g.plateBot - g.plateTop, 5);
    ctx.stroke();

    // 금속판 내부 속박 전자들 (양자 궤도 광채 + 미세 진동)
    const nBound = 6;
    for (let i = 0; i < nBound; i++) {
      const by = g.plateTop + 20 + (i / (nBound - 1)) * (g.plateBot - g.plateTop - 40);
      const jitter = Math.sin(actPe.time * 7 + i * 1.9) * 1.8;
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.32)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(g.plateX - 1 + jitter, by, 5.8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = PAL.cyan;
      ctx.beginPath();
      ctx.arc(g.plateX - 1 + jitter, by, 3.1, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.font = g.wide ? '700 12px "Pretendard", system-ui, sans-serif' : '700 11px "Pretendard", system-ui, sans-serif';
    ctx.fillStyle = PAL.fg;
    ctx.textAlign = 'center';
    ctx.fillText(g.wide ? L('Metal Plate (Electrons)', '금속판 (전자 대기)') : L('Metal Plate', '금속판'), g.plateX, g.plateBot + 30);

    // 양극 집진판
    const anodeGrad = ctx.createLinearGradient(g.anodeX - 5, g.plateTop + 10, g.anodeX + 5, g.plateBot - 10);
    anodeGrad.addColorStop(0, actPe.currentMa > 0.3 ? 'rgba(254, 240, 138, 0.55)' : 'rgba(148, 163, 184, 0.25)');
    anodeGrad.addColorStop(1, actPe.currentMa > 0.3 ? 'rgba(246, 196, 83, 0.28)' : 'rgba(100, 116, 139, 0.16)');
    ctx.fillStyle = anodeGrad;
    ctx.strokeStyle = actPe.currentMa > 0.3 ? PAL.gold : '#64748b';
    ctx.lineWidth = 2;
    rrect(g.anodeX - 5, g.plateTop + 10, 10, g.plateBot - g.plateTop - 20, 4);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = actPe.currentMa > 0.3 ? PAL.gold : PAL.muted;
    ctx.fillText(g.wide ? L('Collector (Anode)', '양극 (전류 수신)') : L('Collector', '양극 (전류)'), g.anodeX, g.plateBot + 30);
    ctx.restore();

    // 광자 파동 다발(Wave-packet) 그리기 — 진동수가 높을수록 파장이 촘촘함
    for (const p of actPe.photons) {
      const ang = Math.atan2(p.vy, p.vx);
      const cycles = 1.6 + ((p.ev - 1.7) / 2.3) * 2.4;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(ang);
      ctx.strokeStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 10;
      ctx.lineWidth = 2.1;
      ctx.lineCap = 'round';
      ctx.beginPath();
      const len = 18;
      for (let s = 0; s <= 14; s++) {
        const u = s / 14;
        const wx = -len + u * len;
        const env = Math.sin(u * Math.PI);
        const wy = Math.sin(u * Math.PI * 2 * cycles - actPe.time * 18 + p.phase) * 4.5 * env;
        if (s === 0) ctx.moveTo(wx, wy);
        else ctx.lineTo(wx, wy);
      }
      ctx.stroke();
      ctx.restore();
      drawGlowOrb(p.x, p.y, 3.6, p.color);
    }

    // 스파크 그리기
    for (const sp of actPe.sparks) {
      ctx.save();
      ctx.strokeStyle = sp.color;
      ctx.globalAlpha = Math.max(0, sp.life);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 방출된 전자 그리기 (가산 발광 궤적)
    for (const e of actPe.electrons) {
      if (e.trail.length > 1) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
        ctx.lineWidth = 2.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(e.trail[0].x, e.trail[0].y);
        for (let i = 1; i < e.trail.length; i++) ctx.lineTo(e.trail[i].x, e.trail[i].y);
        ctx.stroke();
        ctx.restore();
      }
      drawGlowOrb(e.x, e.y, 5, PAL.cyan);
    }

    // 상태 말풍선 (모바일에서는 진공관 위쪽에 깔끔히 배치해 전자 궤적을 가리지 않음)
    const midX = g.wide ? (g.plateX + g.anodeX) / 2 : W * 0.56;
    const bubY = g.wide ? g.plateTop + 32 : 76;
    if (!spec.ejects) {
      drawGlassBubble(
        midX,
        bubY,
        g.wide
          ? L(`Photon energy too low (${spec.ev.toFixed(2)} < 2.30 eV) · 0 electrons`, `광자 에너지 부족 (${spec.ev.toFixed(2)} < 2.30 eV) · 전자 0개`)
          : L(`Too low (${spec.ev.toFixed(2)} < 2.30 eV) · 0 e⁻`, `에너지 부족 (${spec.ev.toFixed(2)} < 2.30 eV) · 0개`),
        PAL.red
      );
    } else {
      drawGlassBubble(
        midX,
        bubY,
        g.wide
          ? L('1 Photon → Ejects 1 Electron! Current flows', '광자 1개 → 전자 1개 튕겨냄! 전류 흐름')
          : L('1 Photon → 1 Electron! Current ON', '광자 1개 → 전자 1개 방출! 전류 ON'),
        PAL.green
      );
    }

    // ---------- 우측 전류계 & 전구 패널 (데스크톱) / 상단 요약 (모바일) ----------
    if (g.wide) {
      const px = W * 0.72;
      const py = 54;
      const pw = W - px - 20;
      const ph = H - 108;

      // 양극 집진판 → 우측 전구 패널로 이어지는 광전류 도선 + 전류 펄스
      const wireY1 = (g.plateTop + g.plateBot) / 2;
      const wireY2 = py + 58;
      const wireStartX = g.anodeX + 5;
      const wireMidX = (wireStartX + px) / 2;
      ctx.save();
      ctx.strokeStyle = lit > 0.08 ? 'rgba(246, 196, 83, 0.52)' : 'rgba(148, 163, 184, 0.22)';
      ctx.lineWidth = lit > 0.08 ? 2.4 : 1.5;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(wireStartX, wireY1);
      ctx.lineTo(wireMidX, wireY1);
      ctx.lineTo(wireMidX, wireY2);
      ctx.lineTo(px, wireY2);
      ctx.stroke();

      if (lit > 0.08) {
        const seg1 = Math.abs(wireMidX - wireStartX);
        const seg2 = Math.abs(wireY2 - wireY1);
        const seg3 = Math.abs(px - wireMidX);
        const totalL = seg1 + seg2 + seg3 || 1;
        for (let k = 0; k < 3; k++) {
          const u = ((actPe.time * (0.9 + lit * 0.8) + k / 3) % 1) * totalL;
          let cxW, cyW;
          if (u < seg1) {
            cxW = wireStartX + u;
            cyW = wireY1;
          } else if (u < seg1 + seg2) {
            cxW = wireMidX;
            cyW = wireY1 + Math.sign(wireY2 - wireY1) * (u - seg1);
          } else {
            cxW = wireMidX + (u - seg1 - seg2);
            cyW = wireY2;
          }
          drawGlowOrb(cxW, cyW, 3.2, PAL.gold);
        }
      }
      ctx.restore();

      ctx.save();
      ctx.fillStyle = 'rgba(10, 18, 40, 0.88)';
      ctx.strokeStyle = lit > 0.1 ? 'rgba(246, 196, 83, 0.36)' : PAL.border;
      ctx.lineWidth = 1.4;
      rrect(px, py, pw, ph, 16);
      ctx.fill();
      ctx.stroke();

      // 에디슨 전구 아이콘 (점등 시 발광 코일 텅스텐 필라멘트 + 다층 황금 헤일로)
      const bx = px + pw / 2;
      const by = py + 58;
      if (lit > 0.05) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const glow = ctx.createRadialGradient(bx, by, 3, bx, by, 52);
        glow.addColorStop(0, `rgba(255, 251, 214, ${(lit * 0.88).toFixed(3)})`);
        glow.addColorStop(0.35, `rgba(246, 196, 83, ${(lit * 0.58).toFixed(3)})`);
        glow.addColorStop(1, 'rgba(246, 196, 83, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(bx, by, 52, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      // 유리 전구 껍질
      const bulbGrad = ctx.createRadialGradient(bx - 5, by - 6, 2, bx, by, 21);
      if (lit > 0.1) {
        bulbGrad.addColorStop(0, 'rgba(255, 253, 232, 0.92)');
        bulbGrad.addColorStop(0.55, 'rgba(246, 196, 83, 0.56)');
        bulbGrad.addColorStop(1, 'rgba(245, 158, 11, 0.24)');
      } else {
        bulbGrad.addColorStop(0, 'rgba(226, 232, 240, 0.14)');
        bulbGrad.addColorStop(1, 'rgba(100, 116, 139, 0.10)');
      }
      ctx.fillStyle = bulbGrad;
      ctx.strokeStyle = lit > 0.1 ? '#fef08a' : '#64748b';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(bx, by, 19, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // 내부 텅스텐 코일 필라멘트
      ctx.save();
      ctx.strokeStyle = lit > 0.1 ? '#fffbeb' : '#64748b';
      ctx.lineWidth = lit > 0.1 ? 2 : 1.3;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      if (lit > 0.1) {
        ctx.shadowColor = '#facc15';
        ctx.shadowBlur = 10;
      }
      ctx.beginPath();
      ctx.moveTo(bx - 5, by + 16);
      ctx.lineTo(bx - 6, by + 2);
      ctx.lineTo(bx - 3, by - 4);
      ctx.lineTo(bx, by + 2);
      ctx.lineTo(bx + 3, by - 4);
      ctx.lineTo(bx + 6, by + 2);
      ctx.lineTo(bx + 5, by + 16);
      ctx.stroke();
      ctx.restore();

      // 나사형 소켓 베이스
      ctx.fillStyle = '#475569';
      rrect(bx - 8, by + 17, 16, 9, 3);
      ctx.fill();
      ctx.strokeStyle = 'rgba(203, 213, 225, 0.45)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(bx - 7, by + 20); ctx.lineTo(bx + 7, by + 20);
      ctx.moveTo(bx - 7, by + 23); ctx.lineTo(bx + 7, by + 23);
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.font = '700 13px "Pretendard", system-ui, sans-serif';
      ctx.fillStyle = lit > 0.1 ? PAL.gold : PAL.muted;
      ctx.fillText(
        lit > 0.1 ? L('Bulb ON (Photocurrent)', '전구 켜짐 (광전류 ON)') : L('Bulb OFF (0 mA)', '전구 꺼짐 (전류 0 mA)'),
        bx,
        by + 46
      );

      // 에너지 바 (광자 에너지 vs 문턱 2.3eV)
      const barX = px + 16;
      const barW = pw - 32;
      const barY = py + 150;
      ctx.textAlign = 'left';
      ctx.font = '600 11.5px "Pretendard", system-ui, sans-serif';
      ctx.fillStyle = PAL.muted;
      ctx.fillText(L('Single Photon Energy', '광자 1개 에너지'), barX, barY - 8);
      ctx.textAlign = 'right';
      ctx.font = '800 12px ui-monospace, SFMono-Regular, monospace';
      ctx.fillStyle = spec.color;
      ctx.fillText(`${spec.ev.toFixed(2)} eV`, barX + barW, barY - 8);

      ctx.fillStyle = 'rgba(148, 163, 184, 0.16)';
      rrect(barX, barY, barW, 12, 6);
      ctx.fill();
      const fillFrac = Math.min(1, spec.ev / 4.0);
      ctx.fillStyle = spec.color;
      rrect(barX, barY, Math.max(6, barW * fillFrac), 12, 6);
      ctx.fill();

      // 문턱선 표시 (2.3 / 4.0)
      const thX = barX + barW * (actPe.thresholdEv / 4.0);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(thX, barY - 4);
      ctx.lineTo(thX, barY + 16);
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.font = '600 10.5px "Pretendard", system-ui, sans-serif';
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(L('Threshold 2.3eV', '문턱 2.3eV'), thX, barY + 29);

      // 전류 수치
      ctx.textAlign = 'left';
      ctx.font = '600 11.5px "Pretendard", system-ui, sans-serif';
      ctx.fillStyle = PAL.muted;
      ctx.fillText(L('Measured Current', '측정 광전류'), barX, py + ph - 44);
      ctx.font = '800 20px ui-monospace, SFMono-Regular, monospace';
      ctx.fillStyle = actPe.currentMa > 0.2 ? PAL.green : PAL.muted;
      ctx.fillText(`${actPe.currentMa.toFixed(1)} mA`, barX, py + ph - 18);
      ctx.restore();
    } else {
      // 모바일 상단 텔레메트리 (좌측 미니 전구 상태 + 우측 광전류 수치, 코너 레티클 간섭 없음)
      ctx.save();
      if (lit > 0.1) drawGlowOrb(24, 26, 4.5, PAL.gold);
      else {
        ctx.fillStyle = '#475569';
        ctx.beginPath();
        ctx.arc(24, 26, 4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.font = '700 11px "Pretendard", system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillStyle = lit > 0.1 ? PAL.gold : PAL.muted;
      ctx.fillText(lit > 0.1 ? L('Bulb ON', '전구 ON') : L('Bulb OFF', '전구 OFF'), 34, 30);

      ctx.font = '700 11px ui-monospace, SFMono-Regular, monospace';
      ctx.textAlign = 'right';
      ctx.fillStyle = actPe.currentMa > 0.2 ? PAL.green : PAL.muted;
      ctx.fillText(
        L(`${actPe.currentMa.toFixed(1)} mA · Threshold 2.3eV`, `광전류 ${actPe.currentMa.toFixed(1)} mA · 문턱 2.3eV`),
        W - 20,
        30
      );
      ctx.restore();
    }
  }

  // =========================================================================
  // 12D. 제6막 렌더링: 브라운 운동 (1905 · 보이지 않는 원자의 증명)
  // =========================================================================
  function getBmGeom() {
    const wide = W >= 620;
    const mx = wide ? W * 0.36 : W * 0.5;
    const my = wide ? H * 0.50 : H * 0.48;
    const mr = wide ? Math.min(H * 0.43, W * 0.26) : Math.min(H * 0.38, W * 0.42);
    return { wide, mx, my, mr };
  }

  function initBm() {
    const g = getBmGeom();
    actBm.pollen = { x: g.mx, y: g.my, vx: 0, vy: 0, r: 20 };
    actBm.startX = g.mx;
    actBm.startY = g.my;
    actBm.trail = [{ x: g.mx, y: g.my }];
    actBm.impacts = [];
    actBm.hits = 0;
    actBm.atoms = [];

    const count = 108;
    for (let i = 0; i < count; i++) {
      let ax, ay;
      for (let tries = 0; tries < 20; tries++) {
        const rr = Math.sqrt(Math.random()) * (g.mr - 8);
        const aa = Math.random() * Math.PI * 2;
        ax = g.mx + Math.cos(aa) * rr;
        ay = g.my + Math.sin(aa) * rr;
        if (Math.hypot(ax - g.mx, ay - g.my) > actBm.pollen.r + 8) break;
      }
      const dir = Math.random() * Math.PI * 2;
      const spd = 0.65 + Math.random() * 0.75;
      actBm.atoms.push({
        x: ax,
        y: ay,
        vx: Math.cos(dir) * spd,
        vy: Math.sin(dir) * spd,
        r: 2.8,
      });
    }
    actBm.initialized = true;
  }

  function stepBm(dt) {
    if (!actBm.initialized) initBm();
    const g = getBmGeom();
    const p = actBm.pollen;

    // 온도에 비례한 분자 평균 속력 스케일 (5°C ~ 95°C)
    const speedScale = 58 + (actBm.tempC - 5) * 2.15;

    for (let i = 0; i < actBm.atoms.length; i++) {
      const a = actBm.atoms[i];
      a.x += a.vx * speedScale * dt;
      a.y += a.vy * speedScale * dt;

      // 현미경 원형 경계 반사
      const dxC = a.x - g.mx;
      const dyC = a.y - g.my;
      const distC = Math.hypot(dxC, dyC);
      if (distC > g.mr - a.r) {
        const nx = dxC / (distC || 1);
        const ny = dyC / (distC || 1);
        a.x = g.mx + nx * (g.mr - a.r);
        a.y = g.my + ny * (g.mr - a.r);
        const dot = a.vx * nx + a.vy * ny;
        if (dot > 0) {
          a.vx -= 2 * dot * nx;
          a.vy -= 2 * dot * ny;
        }
      }

      // 물 분자 <-> 꽃가루 탄성 충돌
      const dx = a.x - p.x;
      const dy = a.y - p.y;
      const dist = Math.hypot(dx, dy);
      const minD = p.r + a.r;
      if (dist < minD && dist > 0.001) {
        const nx = dx / dist;
        const ny = dy / dist;
        // 겹침 해소
        a.x = p.x + nx * minD;
        a.y = p.y + ny * minD;

        const rvx = a.vx * speedScale - p.vx;
        const rvy = a.vy * speedScale - p.vy;
        const relDot = rvx * nx + rvy * ny;
        if (relDot < 0) {
          // 반사 & 꽃가루에 운동량 전달
          const impulse = -relDot * 0.14;
          p.vx -= nx * impulse;
          p.vy -= ny * impulse;
          a.vx -= (2 * (a.vx * nx + a.vy * ny)) * nx;
          a.vy -= (2 * (a.vx * nx + a.vy * ny)) * ny;

          actBm.hits++;
          actBm.impacts.push({
            x: p.x + nx * p.r,
            y: p.y + ny * p.r,
            life: 1,
          });
          if (actBm.impacts.length > 20) actBm.impacts.shift();
          if (impulse > 16) sound.playPop(360 + Math.random() * 180, 0.025);
        }
      }
    }

    // 꽃가루 이동 & 물의 점성 저항
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    const damp = Math.exp(-3.4 * dt);
    p.vx *= damp;
    p.vy *= damp;

    // 꽃가루 원형 경계 안쪽 유지
    const pdx = p.x - g.mx;
    const pdy = p.y - g.my;
    const pDist = Math.hypot(pdx, pdy);
    if (pDist > g.mr - p.r - 4) {
      const nx = pdx / (pDist || 1);
      const ny = pdy / (pDist || 1);
      p.x = g.mx + nx * (g.mr - p.r - 4);
      p.y = g.my + ny * (g.mr - p.r - 4);
      p.vx = -p.vx * 0.6;
      p.vy = -p.vy * 0.6;
    }

    // 무작위 보행 궤적 기록
    const last = actBm.trail[actBm.trail.length - 1];
    if (!last || Math.hypot(p.x - last.x, p.y - last.y) > 1.6) {
      actBm.trail.push({ x: p.x, y: p.y });
      if (actBm.trail.length > 360) actBm.trail.shift();
    }

    for (let i = actBm.impacts.length - 1; i >= 0; i--) {
      actBm.impacts[i].life -= dt * 3.2;
      if (actBm.impacts[i].life <= 0) actBm.impacts.splice(i, 1);
    }
  }

  function drawBm() {
    if (!actBm.initialized) initBm();
    const g = getBmGeom();
    const p = actBm.pollen;
    const nowSec = performance.now() / 1000;
    const tempFrac = Math.max(0, Math.min(1, (actBm.tempC - 5) / 90));

    drawStageAura('⟨x²⟩ = 2Dt', actBm.showAtoms ? PAL.cyan : PAL.gold, nowSec);

    // 현미경 렌즈 원형 시야 (다크필드 광학 배경)
    ctx.save();
    const lensGrad = ctx.createRadialGradient(g.mx - g.mr * 0.18, g.my - g.mr * 0.22, g.mr * 0.08, g.mx, g.my, g.mr);
    lensGrad.addColorStop(0, actBm.showAtoms ? 'rgba(18, 46, 88, 0.94)' : 'rgba(13, 29, 60, 0.94)');
    lensGrad.addColorStop(0.68, actBm.showAtoms ? 'rgba(9, 24, 52, 0.95)' : 'rgba(7, 15, 36, 0.96)');
    lensGrad.addColorStop(1, 'rgba(3, 7, 19, 0.99)');
    ctx.fillStyle = lensGrad;
    ctx.beginPath();
    ctx.arc(g.mx, g.my, g.mr, 0, Math.PI * 2);
    ctx.fill();

    // 원형 클리핑
    ctx.save();
    ctx.beginPath();
    ctx.arc(g.mx, g.my, g.mr - 1, 0, Math.PI * 2);
    ctx.clip();

    // 암시야 광학 유체 커스틱(수면 빛 굴절) 쉬머
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let k = 0; k < 2; k++) {
      const cxC = g.mx + Math.cos(nowSec * (0.35 + k * 0.18) + k * 2.4) * g.mr * 0.34;
      const cyC = g.my + Math.sin(nowSec * (0.28 + k * 0.21) + k * 1.6) * g.mr * 0.34;
      const cg = ctx.createRadialGradient(cxC, cyC, 4, cxC, cyC, g.mr * 0.62);
      const ca = actBm.showAtoms ? 0.10 : 0.06;
      cg.addColorStop(0, k === 0
        ? `rgba(56, 189, 248, ${ca.toFixed(3)})`
        : `rgba(${Math.round(120 + tempFrac * 126)}, ${Math.round(190 + tempFrac * 15)}, ${Math.round(248 - tempFrac * 130)}, ${(ca * 0.85).toFixed(3)})`);
      cg.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = cg;
      ctx.fillRect(g.mx - g.mr, g.my - g.mr, g.mr * 2, g.mr * 2);
    }
    ctx.restore();

    // 현미경 십자 눈금선
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.13)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(g.mx - g.mr, g.my); ctx.lineTo(g.mx + g.mr, g.my);
    ctx.moveTo(g.mx, g.my - g.mr); ctx.lineTo(g.mx, g.my + g.mr);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(g.mx, g.my, g.mr * 0.5, 0, Math.PI * 2);
    ctx.stroke();

    // 시작점 마커
    ctx.strokeStyle = 'rgba(246, 196, 83, 0.52)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(actBm.startX, actBm.startY, 4.8, 0, Math.PI * 2);
    ctx.stroke();

    // 물 분자 (투시 모드 ON: 온도 반응형 보케 광채 + 미세 속도 꼬리)
    if (actBm.showAtoms) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const tailLen = 3.2 + tempFrac * 5.8;
      const rCol = Math.round(56 + tempFrac * 135);
      const gCol = Math.round(189 + tempFrac * 35);
      const bCol = Math.round(248 - tempFrac * 55);
      ctx.lineCap = 'round';
      for (let i = 0; i < actBm.atoms.length; i++) {
        const a = actBm.atoms[i];
        // 미세 속도 궤적
        ctx.strokeStyle = `rgba(${rCol}, ${gCol}, ${bCol}, ${(0.24 + tempFrac * 0.22).toFixed(2)})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(a.x - a.vx * tailLen, a.y - a.vy * tailLen);
        ctx.lineTo(a.x, a.y);
        ctx.stroke();

        // 소프트 보케 헤일로
        ctx.fillStyle = `rgba(${rCol}, ${gCol}, ${bCol}, 0.22)`;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r * 1.9, 0, Math.PI * 2);
        ctx.fill();

        // 선명한 분자 코어
        ctx.fillStyle = `rgba(${Math.min(255, rCol + 55)}, ${Math.min(255, gCol + 35)}, 255, 0.85)`;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r * 0.88, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // 무작위 보행 궤적 (시안 → 골드 가산 발광 그라데이션)
    if (actBm.trail.length > 1) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const tGrad = ctx.createLinearGradient(actBm.startX, actBm.startY, p.x, p.y);
      tGrad.addColorStop(0, 'rgba(56, 189, 248, 0.38)');
      tGrad.addColorStop(0.55, 'rgba(167, 139, 250, 0.65)');
      tGrad.addColorStop(1, 'rgba(246, 196, 83, 0.96)');
      ctx.strokeStyle = tGrad;
      ctx.shadowColor = 'rgba(246, 196, 83, 0.55)';
      ctx.shadowBlur = 8;
      ctx.lineWidth = 2.4;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(actBm.trail[0].x, actBm.trail[0].y);
      for (let i = 1; i < actBm.trail.length; i++) ctx.lineTo(actBm.trail[i].x, actBm.trail[i].y);
      ctx.stroke();
      ctx.restore();
    }

    // 분자 충돌 스파크 (투시 ON: 아쿠아 충격 파문, 투시 OFF: 미세한 황금 물결)
    for (const imp of actBm.impacts) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = Math.max(0, imp.life * (actBm.showAtoms ? 0.92 : 0.42));
      ctx.strokeStyle = actBm.showAtoms ? PAL.cyan : 'rgba(246, 196, 83, 0.68)';
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.arc(imp.x, imp.y, 4 + (1 - imp.life) * 11, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 유기적 꽃가루 입자 본체 (회전하는 미세 돌기 + 세포 발광 오라)
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(nowSec * 0.22);
    const spikes = 16;
    ctx.fillStyle = 'rgba(246, 196, 83, 0.48)';
    ctx.beginPath();
    for (let i = 0; i < spikes * 2; i++) {
      const ang = (i * Math.PI) / spikes;
      const rad = i % 2 === 0 ? p.r + 3.8 : p.r - 0.6;
      const sx = Math.cos(ang) * rad;
      const sy = Math.sin(ang) * rad;
      if (i === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    drawGlowOrb(p.x, p.y, p.r, PAL.gold);
    // 꽃가루 세포 내곽 링
    ctx.strokeStyle = 'rgba(255, 251, 235, 0.55)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r - 3, 0, Math.PI * 2);
    ctx.stroke();

    ctx.font = '700 11px "Pretendard", system-ui, sans-serif';
    ctx.fillStyle = '#1c1102';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(L('Pollen', '꽃가루'), p.x, p.y + 0.5);
    ctx.textBaseline = 'alphabetic';

    // 렌즈 좌상단 유리 곡면 반사광
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(g.mx, g.my, g.mr - 7, Math.PI * 1.14, Math.PI * 1.44);
    ctx.stroke();

    ctx.restore(); // 원형 클리핑 해제

    // 정밀 현미경 베젤 링 + 외곽 광학 눈금
    ctx.strokeStyle = actBm.showAtoms ? 'rgba(56, 189, 248, 0.78)' : 'rgba(148, 163, 184, 0.42)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(g.mx, g.my, g.mr, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = actBm.showAtoms ? 'rgba(56, 189, 248, 0.22)' : 'rgba(246, 196, 83, 0.16)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(g.mx, g.my, g.mr + 11, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = actBm.showAtoms ? 'rgba(56, 189, 248, 0.42)' : 'rgba(148, 163, 184, 0.24)';
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 24; i++) {
      const a = (i * Math.PI) / 12;
      const len = i % 6 === 0 ? 7.5 : 3.5;
      ctx.beginPath();
      ctx.moveTo(g.mx + Math.cos(a) * (g.mr + 2), g.my + Math.sin(a) * (g.mr + 2));
      ctx.lineTo(g.mx + Math.cos(a) * (g.mr + 2 + len), g.my + Math.sin(a) * (g.mr + 2 + len));
      ctx.stroke();
    }
    ctx.restore();

    const distUm = (Math.hypot(p.x - actBm.startX, p.y - actBm.startY) * 0.12).toFixed(1);

    // 우측 현미경 계측 패널 (데스크톱)
    if (g.wide) {
      const px = W * 0.64;
      const py = 54;
      const pw = W - px - 22;
      const ph = H - 108;
      ctx.save();
      ctx.fillStyle = 'rgba(10, 18, 40, 0.88)';
      ctx.strokeStyle = PAL.border;
      ctx.lineWidth = 1.4;
      rrect(px, py, pw, ph, 16);
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.font = '700 12px ui-monospace, SFMono-Regular, monospace';
      ctx.fillStyle = actBm.showAtoms ? PAL.cyan : PAL.gold;
      ctx.fillText(actBm.showAtoms ? 'MODE: WATER MOLECULES X-RAY' : 'MODE: OPTICAL MICROSCOPE', px + 18, py + 30);

      ctx.font = '800 16px "Pretendard", system-ui, sans-serif';
      ctx.fillStyle = '#ffffff';
      ctx.fillText(
        actBm.showAtoms ? L('Water Molecules X-Ray', '보이지 않는 물 분자 투시 중') : L('Optical Microscope View', '일반 광학 현미경 시야'),
        px + 18,
        py + 58
      );

      ctx.font = '600 12px "Pretendard", system-ui, sans-serif';
      ctx.fillStyle = PAL.muted;
      ctx.fillText(L('Cumulative Molecular Collisions', '물 분자 누적 충돌 횟수'), px + 18, py + 102);
      ctx.font = '800 22px ui-monospace, SFMono-Regular, monospace';
      ctx.fillStyle = PAL.cyan;
      ctx.fillText(`${actBm.hits.toLocaleString()}${L('', ' 회')}`, px + 18, py + 128);

      ctx.font = '600 12px "Pretendard", system-ui, sans-serif';
      ctx.fillStyle = PAL.muted;
      ctx.fillText(L('Diffusion Distance from Origin', '시작점으로부터 확산 거리'), px + 18, py + 168);
      ctx.font = '800 20px ui-monospace, SFMono-Regular, monospace';
      ctx.fillStyle = PAL.gold;
      ctx.fillText(`${distUm} μm`, px + 18, py + 194);

      ctx.font = '600 11.5px "Pretendard", system-ui, sans-serif';
      ctx.fillStyle = PAL.muted;
      ctx.fillText(
        actBm.showAtoms
          ? L('Higher temp → faster kicks & diffusion.', '온도가 높을수록 분자 충격이 강해져 더 빨리 확산됩니다.')
          : L('Toggle Water Molecules to see the cause.', '물 분자 투시를 켜면 떨림의 진짜 원인이 드러납니다.'),
        px + 18,
        py + ph - 20
      );
      ctx.restore();
    } else {
      ctx.font = '700 11.5px ui-monospace, SFMono-Regular, monospace';
      ctx.fillStyle = PAL.cyan;
      ctx.textAlign = 'left';
      ctx.fillText(L(`Hits ${actBm.hits}`, `충돌 ${actBm.hits}회`), 20, 30);
      ctx.fillStyle = PAL.gold;
      ctx.textAlign = 'right';
      ctx.fillText(L(`Drift ${distUm} μm`, `확산 ${distUm} μm`), W - 20, 30);
    }
  }

  // =========================================================================
  // 12E. 제8막 렌더링: 우리 생활 속 아인슈타인 (인터랙티브 도시 맵 + 원리 줌인)
  // =========================================================================
  function getLifeGeom() {
    const wide = W >= 640;
    const mapX = wide ? 16 : 12;
    const mapY = wide ? 16 : 12;
    const mapW = wide ? Math.floor(W * 0.565) - 16 : W - 24;
    const mapH = wide ? H - 32 : H - 116;
    const panelX = wide ? mapX + mapW + 14 : 12;
    const panelY = wide ? 16 : mapY + mapH + 10;
    const panelW = wide ? W - panelX - 16 : W - 24;
    const panelH = wide ? H - 32 : H - panelY - 12;
    return { wide, mapX, mapY, mapW, mapH, panelX, panelY, panelW, panelH };
  }

  function getLifeHotspots() {
    const g = getLifeGeom();
    const { wide, mapX, mapY, mapW, mapH } = g;
    const topY = wide ? 0.30 : 0.31;
    const topMidY = wide ? 0.28 : 0.29;
    const botY = wide ? 0.72 : 0.67;
    const botMidY = wide ? 0.74 : 0.69;
    return [
      { id: 'gps',       x: mapX + mapW * 0.20, y: mapY + mapH * topY,    color: PAL.cyan,   shortEn: 'GPS · Phone', shortKo: 'GPS · 폰' },
      { id: 'solar',     x: mapX + mapW * 0.50, y: mapY + mapH * topMidY, color: PAL.gold,   shortEn: 'Solar · Cam', shortKo: '태양광·카메라' },
      { id: 'laser',     x: mapX + mapW * 0.81, y: mapY + mapH * topY,    color: PAL.violet, shortEn: 'Laser · Net', shortKo: '광통신·레이저' },
      { id: 'pet',       x: mapX + mapW * 0.20, y: mapY + mapH * botY,    color: PAL.amber,  shortEn: 'PET Scan',    shortKo: '병원 PET' },
      { id: 'gold',      x: mapX + mapW * 0.50, y: mapY + mapH * botMidY, color: PAL.gold,   shortEn: 'Gold · Car',  shortKo: '황금·배터리' },
      { id: 'diffusion', x: mapX + mapW * 0.81, y: mapY + mapH * botY,    color: PAL.green,  shortEn: 'HEPA · Fin',  shortKo: '공기청정·금융' },
    ];
  }

  function findLifeHotspot(sx, sy) {
    const spots = getLifeHotspots();
    for (const s of spots) {
      if (Math.hypot(sx - s.x, sy - s.y) <= 38) return s;
    }
    return null;
  }

  function getLifeMeta(id) {
    const map = {
      gps: {
        color: PAL.cyan,
        theory: L('SPECIAL + GENERAL RELATIVITY', '특수 + 일반 상대성 이론'),
        title: L('Smartphone GPS & Maps', '스마트폰 GPS · 내비게이션'),
        how: L('Compensates +38μs/day clock speed-up', '위성 시계 하루 +38μs 오차 실시간 보정'),
        without: L('Without it: Maps drift 11.4 km/day', '없다면: 내비 위치가 하루 11.4km 이탈'),
      },
      solar: {
        color: PAL.gold,
        theory: L('PHOTOELECTRIC EFFECT · 1905', '광전 효과 · 1905 노벨상'),
        title: L('Solar Roofs & Phone Cameras', '태양광 패널 · 스마트폰 카메라'),
        how: L('Photons knock electrons free in silicon', '빛 알갱이(광자)가 실리콘 전자를 방출'),
        without: L('Without it: No solar cells or CMOS cams', '없다면: 태양광 발전·디지털 카메라 불가'),
      },
      laser: {
        color: PAL.violet,
        theory: L('STIMULATED EMISSION · 1917', '유도 방출 · 1917 레이저 이론'),
        title: L('Fiber Internet, Barcodes & Face ID', '광인터넷 · 바코드 · 페이스ID'),
        how: L('1 photon clones into coherent laser beam', '광자 1개가 정렬된 레이저 빛으로 증폭'),
        without: L('Without it: No fiber web or barcode scan', '없다면: 초고속 광인터넷·바코드 스캔 불가'),
      },
      pet: {
        color: PAL.amber,
        theory: L('MASS–ENERGY · E = mc²', '질량-에너지 등가 · E = mc²'),
        title: L('Hospital PET Cancer Imaging', '병원 PET 암 정밀 진단'),
        how: L('e⁺ + e⁻ annihilate into twin 180° γ-rays', '양전자+전자 소멸 → 180° 감마선 쌍 방출'),
        without: L('Without it: No 3D metabolic tumor scans', '없다면: 초기 암세포 3D 대사 촬영 불가'),
      },
      gold: {
        color: PAL.gold,
        theory: L('RELATIVISTIC ELECTRONS · 0.58c', '상대론적 전자 속도 · 광속 58%'),
        title: L('Yellow Gold & 12V Car Battery', '금이 노란 이유 · 자동차 배터리'),
        how: L('Heavy gold atoms absorb blue, reflect gold', '무거운 금 원자가 파란빛 흡수 → 황금빛 반사'),
        without: L('Without it: Gold turns silver; battery 2.4V', '없다면: 금은 은빛·차 배터리는 2.4V로 급감'),
      },
      diffusion: {
        color: PAL.green,
        theory: L('BROWNIAN MOTION · 1905', '브라운 운동 · 1905 확산 이론'),
        title: L('HEPA Air Filters & Finance Math', 'HEPA 공기청정기 · 금융공학'),
        how: L('Random kicks trap PM0.1 dust & model risk', '무작위 충돌로 초미세먼지 포집·시장 예측'),
        without: L('Without it: Ultrafine dust slips past filters', '없다면: 초미세먼지 포집·옵션 모델 부재'),
      },
    };
    return map[id] || map.gps;
  }

  function stepLife(dt) {
    actLife.time += dt;
    if (actLife.autoTour) {
      actLife.tourTimer += dt;
      if (actLife.tourTimer >= 4.2) {
        actLife.tourTimer = 0;
        const idx = (LIFE_ORDER.indexOf(actLife.activeId) + 1) % LIFE_ORDER.length;
        selectLifeCase(LIFE_ORDER[idx], false);
      }
    }
  }

  function drawLifeIcon(id, cx, cy, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (id === 'gps') {
      // 위성 아이콘
      ctx.strokeRect(cx - 11, cy - 3, 6, 6);
      ctx.strokeRect(cx + 5, cy - 3, 6, 6);
      ctx.fillRect(cx - 3, cy - 4, 6, 8);
      ctx.beginPath();
      ctx.arc(cx, cy + 7, 4, 0.2 * Math.PI, 0.8 * Math.PI);
      ctx.stroke();
    } else if (id === 'solar') {
      // 태양 + 패널 격자
      ctx.beginPath();
      ctx.arc(cx - 5, cy - 5, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeRect(cx - 5, cy + 1, 13, 8);
      ctx.beginPath();
      ctx.moveTo(cx + 1.5, cy + 1); ctx.lineTo(cx + 1.5, cy + 9);
      ctx.moveTo(cx - 5, cy + 5); ctx.lineTo(cx + 8, cy + 5);
      ctx.stroke();
    } else if (id === 'laser') {
      // 레이저 빔 + 광섬유
      ctx.beginPath();
      ctx.moveTo(cx - 10, cy + 4); ctx.lineTo(cx + 9, cy - 5);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx + 9, cy - 5, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(cx - 9, cy - 5); ctx.lineTo(cx + 9, cy + 5);
      ctx.globalAlpha = 0.55;
      ctx.stroke();
    } else if (id === 'pet') {
      // PET 원형 스캐너 + 의료 십자
      ctx.beginPath();
      ctx.arc(cx, cy, 9.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - 4, cy); ctx.lineTo(cx + 4, cy);
      ctx.moveTo(cx, cy - 4); ctx.lineTo(cx, cy + 4);
      ctx.stroke();
    } else if (id === 'gold') {
      // 반지/원자 궤도
      ctx.beginPath();
      ctx.ellipse(cx, cy, 10, 4.5, -0.45, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(cx, cy, 10, 4.5, 0.45, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, 3, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // 공기 파동 / 확산 경로
      ctx.beginPath();
      ctx.moveTo(cx - 9, cy + 4);
      ctx.lineTo(cx - 4, cy - 3);
      ctx.lineTo(cx + 1, cy + 2);
      ctx.lineTo(cx + 6, cy - 5);
      ctx.lineTo(cx + 10, cy - 1);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx + 10, cy - 1, 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawLifeMiniSim(id, bx, by, bw, bh, color) {
    const t = actLife.time;
    ctx.save();
    ctx.fillStyle = 'rgba(4, 9, 22, 0.90)';
    ctx.strokeStyle = color + '44';
    ctx.lineWidth = 1.2;
    rrect(bx, by, bw, bh, 12);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    rrect(bx + 1, by + 1, bw - 2, bh - 2, 11);
    ctx.clip();

    const cx = bx + bw / 2;
    const cy = by + bh / 2;

    if (id === 'gps') {
      // 상단 위성 -> 하단 차량/스마트폰으로 전파 파동 + "+38μs/day"
      const satX = cx + Math.sin(t * 1.1) * (bw * 0.24);
      const satY = by + 24;
      const carY = by + bh - 24;
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(bx + 20, carY); ctx.lineTo(bx + bw - 20, carY);
      ctx.stroke();
      ctx.setLineDash([]);

      for (let i = 0; i < 3; i++) {
        const ph = (t * 0.9 + i / 3) % 1;
        const px = satX + (cx - satX) * ph;
        const py = satY + (carY - satY) * ph;
        ctx.strokeStyle = PAL.cyan;
        ctx.globalAlpha = 1 - ph;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(px, py, 6 + ph * 12, 0.15 * Math.PI, 0.85 * Math.PI);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = PAL.gold;
      ctx.fillRect(satX - 6, satY - 4, 12, 8);
      ctx.fillStyle = PAL.cyan;
      ctx.fillRect(satX - 18, satY - 3, 10, 6);
      ctx.fillRect(satX + 8, satY - 3, 10, 6);

      drawGlowOrb(cx, carY, 6, PAL.green);
      ctx.font = '700 11px ui-monospace, SFMono-Regular, monospace';
      ctx.fillStyle = PAL.green;
      ctx.textAlign = 'right';
      ctx.fillText('+38 μs/day → 3m', bx + bw - 12, by + bh - 10);
    } else if (id === 'solar') {
      // 광자 알갱이 -> 실리콘 패널 -> 전자 흐름 -> 충전 배터리
      const panX = cx - 10;
      ctx.strokeStyle = '#94a3b8';
      ctx.fillStyle = 'rgba(56, 189, 248, 0.16)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(panX - 18, by + 26);
      ctx.lineTo(panX + 12, by + bh - 20);
      ctx.lineTo(panX + 24, by + bh - 24);
      ctx.lineTo(panX - 6, by + 22);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      for (let i = 0; i < 4; i++) {
        const ph = (t * 0.85 + i * 0.25) % 1;
        const sx = bx + 18 + ph * (panX - bx - 22);
        const sy = by + 18 + i * 16 + ph * 22;
        drawGlowOrb(sx, sy, 3.6, PAL.gold);

        const ex = panX + 16 + ph * (bw - (panX - bx) - 60);
        const ey = cy + (i - 1.5) * 14;
        drawGlowOrb(ex, ey, 3.2, PAL.cyan);
      }

      // 배터리 아이콘
      const batX = bx + bw - 38;
      const batY = cy - 18;
      ctx.strokeStyle = PAL.green;
      ctx.lineWidth = 1.8;
      rrect(batX, batY, 22, 36, 4);
      ctx.stroke();
      const chg = 0.35 + 0.6 * ((Math.sin(t * 2.2) + 1) * 0.5);
      ctx.fillStyle = PAL.green;
      rrect(batX + 3, batY + 3 + (1 - chg) * 30, 16, chg * 30, 2);
      ctx.fill();
    } else if (id === 'laser') {
      // 1 광자 -> 들뜬 원자 충돌 -> 2 -> 4 정렬된 레이저 빔
      const atomsX = [bx + bw * 0.26, bx + bw * 0.48, bx + bw * 0.70];
      for (const ax of atomsX) {
        ctx.strokeStyle = 'rgba(167, 139, 250, 0.45)';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.arc(ax, cy, 12, 0, Math.PI * 2);
        ctx.stroke();
        drawGlowOrb(ax, cy, 4, PAL.violet);
      }
      // 증폭되는 일관성 빔
      const beamPh = (t * 1.1) % 1;
      const headX = bx + 14 + beamPh * (bw - 24);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const offsets = headX > atomsX[2] ? [-14, -7, 0, 7, 14] : headX > atomsX[1] ? [-8, 0, 8] : headX > atomsX[0] ? [-4, 4] : [0];
      for (const dy of offsets) {
        ctx.strokeStyle = PAL.cyan;
        ctx.shadowColor = PAL.violet;
        ctx.shadowBlur = 10;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(Math.max(bx + 12, headX - 58), cy + dy);
        ctx.lineTo(headX, cy + dy);
        ctx.stroke();
      }
      ctx.restore();
      ctx.font = '700 11px ui-monospace, SFMono-Regular, monospace';
      ctx.fillStyle = PAL.violet;
      ctx.textAlign = 'center';
      ctx.fillText('1 → 2 → 4 → Laser Beam', cx, by + bh - 10);
    } else if (id === 'pet') {
      // 원형 PET 검출기 링 + 중심 소멸 -> 180도 반대 감마선 2줄기
      const ringR = Math.min(bw, bh) * 0.38;
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
      ctx.stroke();

      const cyc = (t * 0.85) % 1;
      const ang = Math.floor(t * 0.85) * 0.9 + 0.35;
      if (cyc < 0.35) {
        const d = (1 - cyc / 0.35) * 26;
        drawGlowOrb(cx - d, cy, 4.5, PAL.cyan);
        drawGlowOrb(cx + d, cy, 4.5, PAL.violet);
      } else {
        const p = (cyc - 0.35) / 0.65;
        const rRay = Math.min(1, p * 1.25) * ringR;
        const dx = Math.cos(ang) * rRay;
        const dy = Math.sin(ang) * rRay;
        ctx.strokeStyle = PAL.gold;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(cx - dx, cy - dy);
        ctx.lineTo(cx + dx, cy + dy);
        ctx.stroke();
        drawGlowOrb(cx + dx, cy + dy, 4.5, PAL.amber);
        drawGlowOrb(cx - dx, cy - dy, 4.5, PAL.amber);
        if (p > 0.72) {
          drawGlowOrb(cx + Math.cos(ang) * ringR, cy + Math.sin(ang) * ringR, 7, PAL.gold);
          drawGlowOrb(cx - Math.cos(ang) * ringR, cy - Math.sin(ang) * ringR, 7, PAL.gold);
        }
      }
      ctx.font = '700 11px ui-monospace, SFMono-Regular, monospace';
      ctx.fillStyle = PAL.amber;
      ctx.textAlign = 'right';
      ctx.fillText('e⁺+e⁻ → 2γ (180°)', bx + bw - 10, by + bh - 10);
    } else if (id === 'gold') {
      // 금 원자핵 + 상대론적 전자 궤도(0.58c) + 파란빛 흡수 / 황금빛 반사
      const ax = cx + 10;
      const ay = cy + 6;
      drawGlowOrb(ax, ay, 8, PAL.gold);
      ctx.strokeStyle = 'rgba(246, 196, 83, 0.55)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(ax, ay, 30, 13, 0.35, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(ax, ay, 30, 13, -0.35, 0, Math.PI * 2);
      ctx.stroke();
      const ex = ax + Math.cos(t * 5.5) * 30;
      const ey = ay + Math.sin(t * 5.5) * 13;
      drawGlowOrb(ex, ey, 3.6, PAL.cyan);

      // 좌측에서 들어오는 파란빛 (흡수됨) & 반사되는 황금빛
      const inPh = (t * 1.1) % 1;
      const bx1 = bx + 16 + inPh * (ax - bx - 34);
      const by1 = by + 22 + inPh * (ay - by - 26);
      drawGlowOrb(bx1, by1, 4, '#38bdf8');

      const outX = ax + 14 + inPh * (bx + bw - ax - 28);
      const outY = ay - 4 - inPh * 28;
      drawGlowOrb(outX, outY, 4.5, PAL.gold);

      ctx.font = '700 10.5px ui-monospace, SFMono-Regular, monospace';
      ctx.textAlign = 'left';
      ctx.fillStyle = PAL.cyan;
      ctx.fillText(L('Blue absorbed', '파란빛 흡수'), bx + 10, by + 18);
      ctx.textAlign = 'right';
      ctx.fillStyle = PAL.gold;
      ctx.fillText(L('Gold reflected!', '황금빛 반사!'), bx + bw - 10, by + 18);
    } else {
      // HEPA 섬유에 포집되는 초미세 입자 + 우측 랜덤워크 금융 그래프
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
      ctx.lineWidth = 2;
      for (let f = 0; f < 3; f++) {
        const fx = bx + 34 + f * 32;
        ctx.beginPath();
        ctx.moveTo(fx, by + 12);
        ctx.lineTo(fx - 12, by + bh - 12);
        ctx.stroke();
      }
      for (let p = 0; p < 7; p++) {
        const px = bx + 20 + ((p * 29 + t * 22) % 90);
        const py = cy + Math.sin(t * 4.5 + p * 2.1) * 30 + Math.cos(t * 7 + p) * 6;
        drawGlowOrb(px, py, 3, PAL.green);
      }
      // 우측 미니 랜덤 워크 차트
      const gx = cx + 12;
      const gw = bw / 2 - 24;
      ctx.strokeStyle = PAL.gold;
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i <= 24; i++) {
        const u = i / 24;
        const x = gx + u * gw;
        const y = cy + Math.sin(u * 12 + t * 1.4) * 14 + Math.cos(u * 27 + t * 2.1) * 9 - u * 12;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.font = '700 10.5px ui-monospace, SFMono-Regular, monospace';
      ctx.fillStyle = PAL.green;
      ctx.textAlign = 'left';
      ctx.fillText('HEPA Filter', bx + 10, by + bh - 10);
      ctx.fillStyle = PAL.gold;
      ctx.textAlign = 'right';
      ctx.fillText('Random Walk', bx + bw - 10, by + bh - 10);
    }

    ctx.restore();
  }

  function drawLife() {
    const g = getLifeGeom();
    const spots = getLifeHotspots();
    const active = spots.find((s) => s.id === actLife.activeId) || spots[0];
    const meta = getLifeMeta(active.id);
    const t = actLife.time;

    drawStageAura('1905–1917', meta.color, t);

    // ---------- 좌측: 아인슈타인 생활 도시 인터랙티브 맵 ----------
    ctx.save();
    const skyGrad = ctx.createLinearGradient(g.mapX, g.mapY, g.mapX, g.mapY + g.mapH);
    skyGrad.addColorStop(0, 'rgba(13, 24, 58, 0.92)');
    skyGrad.addColorStop(0.58, 'rgba(9, 17, 40, 0.92)');
    skyGrad.addColorStop(1, 'rgba(6, 11, 26, 0.96)');
    ctx.fillStyle = skyGrad;
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
    ctx.lineWidth = 1.4;
    rrect(g.mapX, g.mapY, g.mapW, g.mapH, 16);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    rrect(g.mapX + 1, g.mapY + 1, g.mapW - 2, g.mapH - 2, 15);
    ctx.clip();

    // 도시 지평선 여명 광채
    const baseY = g.mapY + g.mapH - 18;
    const horGlow = ctx.createRadialGradient(
      g.mapX + g.mapW * 0.5, baseY, 16,
      g.mapX + g.mapW * 0.5, baseY, g.mapW * 0.65
    );
    horGlow.addColorStop(0, meta.color + '22');
    horGlow.addColorStop(0.55, 'rgba(56, 189, 248, 0.08)');
    horGlow.addColorStop(1, 'rgba(6, 11, 26, 0)');
    ctx.fillStyle = horGlow;
    ctx.fillRect(g.mapX, g.mapY, g.mapW, g.mapH);

    // 은은한 하늘 궤도 호선 & 태양 빛
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.16)';
    ctx.setLineDash([4, 6]);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(g.mapX + g.mapW * 0.5, g.mapY + g.mapH * 0.85, g.mapW * 0.55, g.mapH * 0.72, 0, Math.PI * 1.12, Math.PI * 1.88);
    ctx.stroke();
    ctx.setLineDash([]);

    // 도시 실루엣 스카이라인 + 따뜻한 야경 창문 불빛
    const bldgs = [
      [0.05, 0.14, 0.24], [0.22, 0.16, 0.34], [0.42, 0.17, 0.28],
      [0.62, 0.14, 0.38], [0.79, 0.16, 0.26],
    ];
    for (let bi = 0; bi < bldgs.length; bi++) {
      const [bxF, bwF, bhF] = bldgs[bi];
      const bx = g.mapX + g.mapW * bxF;
      const bw = g.mapW * bwF;
      const bh = g.mapH * bhF;
      ctx.fillStyle = 'rgba(13, 24, 54, 0.72)';
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.09)';
      ctx.lineWidth = 1;
      rrect(bx, baseY - bh, bw, bh + 18, 6);
      ctx.fill();
      ctx.stroke();

      // 미세 야경 창문 격자
      const cols = Math.max(2, Math.floor((bw - 14) / 11));
      const rows = Math.max(2, Math.floor((bh - 14) / 13));
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const seed = (bi * 31 + r * 13 + c * 7) % 11;
          if (seed < 4) continue;
          const wx = bx + 8 + c * ((bw - 16) / Math.max(1, cols));
          const wy = baseY - bh + 10 + r * ((bh - 18) / Math.max(1, rows));
          const tw = 0.22 + 0.18 * Math.sin(t * 1.4 + seed * 1.7);
          ctx.fillStyle = seed % 3 === 0
            ? `rgba(125, 211, 252, ${tw.toFixed(2)})`
            : `rgba(246, 196, 83, ${tw.toFixed(2)})`;
          ctx.fillRect(wx, wy, 4.2, 2.4);
        }
      }
    }

    // 수평 도시 빛의 도로선
    const roadGrad = ctx.createLinearGradient(g.mapX, baseY, g.mapX + g.mapW, baseY);
    roadGrad.addColorStop(0, 'rgba(56, 189, 248, 0.04)');
    roadGrad.addColorStop(0.5, 'rgba(56, 189, 248, 0.28)');
    roadGrad.addColorStop(1, 'rgba(56, 189, 248, 0.04)');
    ctx.strokeStyle = roadGrad;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(g.mapX, baseY);
    ctx.lineTo(g.mapX + g.mapW, baseY);
    ctx.stroke();

    // 노드 간 별자리 연결선 + 활성 핫스팟으로 흐르는 빛 에너지 펄스
    const edges = [[0, 1], [1, 2], [3, 4], [4, 5], [0, 3], [1, 4], [2, 5]];
    for (let ei = 0; ei < edges.length; ei++) {
      const [a, b] = edges[ei];
      const sa = spots[a];
      const sb = spots[b];
      const touchesActive = sa.id === active.id || sb.id === active.id;

      ctx.strokeStyle = touchesActive ? meta.color + '44' : 'rgba(148, 163, 184, 0.14)';
      ctx.lineWidth = touchesActive ? 1.6 : 1.1;
      ctx.beginPath();
      ctx.moveTo(sa.x, sa.y);
      ctx.lineTo(sb.x, sb.y);
      ctx.stroke();

      if (touchesActive) {
        const from = sa.id === active.id ? sb : sa;
        const to = sa.id === active.id ? sa : sb;
        const u = (t * 0.55 + ei * 0.27) % 1;
        const pxP = from.x + (to.x - from.x) * u;
        const pyP = from.y + (to.y - from.y) * u;
        drawGlowOrb(pxP, pyP, 2.8, meta.color);
      }
    }

    // 6개 인터랙티브 핫스팟 렌더링
    for (const s of spots) {
      const isAct = s.id === actLife.activeId;
      const isHov = s.id === actLife.hoverId;
      const rNode = isAct ? 25 : isHov ? 23 : 20;

      // 활성 이중 파동 링
      if (isAct) {
        for (let w = 0; w < 2; w++) {
          const pulse = (t * 0.65 + w * 0.5) % 1;
          ctx.save();
          ctx.strokeStyle = s.color;
          ctx.globalAlpha = (1 - pulse) * 0.58;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.arc(s.x, s.y, rNode + 4 + pulse * 20, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
      }

      // 노드 외곽 블룸
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const ng = ctx.createRadialGradient(s.x, s.y, 4, s.x, s.y, rNode * (isAct ? 2.2 : 1.5));
      ng.addColorStop(0, s.color + (isAct ? '66' : '2a'));
      ng.addColorStop(1, s.color + '00');
      ctx.fillStyle = ng;
      ctx.beginPath();
      ctx.arc(s.x, s.y, rNode * (isAct ? 2.2 : 1.5), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 원형 노드 배지
      ctx.fillStyle = isAct ? 'rgba(16, 31, 68, 0.96)' : 'rgba(10, 18, 42, 0.88)';
      ctx.strokeStyle = isAct ? s.color : (isHov ? s.color + 'bb' : 'rgba(148, 163, 184, 0.36)');
      ctx.lineWidth = isAct ? 2.4 : 1.5;
      ctx.beginPath();
      ctx.arc(s.x, s.y, rNode, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      drawLifeIcon(s.id, s.x, s.y, isAct || isHov ? s.color : '#cbd5e1');

      // 하단 컴팩트 라벨 필
      const lbl = L(s.shortEn, s.shortKo);
      ctx.font = isAct ? '700 11.5px "Pretendard", system-ui, sans-serif' : '600 11px "Pretendard", system-ui, sans-serif';
      const lw = ctx.measureText(lbl).width + 14;
      const ly = s.y + rNode + 8;
      ctx.fillStyle = isAct ? 'rgba(8, 16, 38, 0.95)' : 'rgba(6, 11, 26, 0.78)';
      ctx.strokeStyle = isAct ? s.color : 'rgba(148, 163, 184, 0.22)';
      ctx.lineWidth = 1;
      rrect(s.x - lw / 2, ly, lw, 22, 999);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isAct ? '#ffffff' : PAL.muted;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(lbl, s.x, ly + 11.5);
      ctx.textBaseline = 'alphabetic';
    }

    // 상단 좌측 안내 문구
    ctx.font = '600 11px "Pretendard", system-ui, sans-serif';
    ctx.fillStyle = 'rgba(148, 163, 184, 0.82)';
    ctx.textAlign = 'left';
    ctx.fillText(
      g.wide
        ? L('EINSTEIN EVERYDAY MAP · CLICK ANY ICON', '생활 속 아인슈타인 지도 · 아이콘을 클릭하세요')
        : L('EINSTEIN EVERYDAY MAP · TAP ANY ICON', '생활 속 아인슈타인 지도 · 아이콘을 터치하세요'),
      g.mapX + 14,
      g.mapY + 22
    );
    ctx.restore();

    // ---------- 우측(또는 하단): 실시간 작동 원리 줌인 패널 ----------
    ctx.save();
    ctx.fillStyle = 'rgba(10, 18, 40, 0.90)';
    ctx.strokeStyle = meta.color + '55';
    ctx.lineWidth = 1.4;
    rrect(g.panelX, g.panelY, g.panelW, g.panelH, 16);
    ctx.fill();
    ctx.stroke();

    if (g.wide) {
      // 이론 배지
      ctx.font = '700 11px ui-monospace, SFMono-Regular, monospace';
      ctx.fillStyle = meta.color;
      ctx.textAlign = 'left';
      ctx.fillText(meta.theory, g.panelX + 18, g.panelY + 28);

      // 사례 제목
      ctx.font = '800 16px "Pretendard", system-ui, sans-serif';
      ctx.fillStyle = '#ffffff';
      ctx.fillText(meta.title, g.panelX + 18, g.panelY + 54);

      // 실시간 미니 물리 시뮬레이션 박스
      const simX = g.panelX + 16;
      const simY = g.panelY + 70;
      const simW = g.panelW - 32;
      const simH = 148;
      drawLifeMiniSim(active.id, simX, simY, simW, simH, meta.color);

      // 작동 원리 요약
      ctx.font = '600 11.5px "Pretendard", system-ui, sans-serif';
      ctx.fillStyle = PAL.muted;
      ctx.fillText(L('HOW EINSTEIN POWERS IT', '적용된 물리 원리'), g.panelX + 18, simY + simH + 26);
      ctx.font = '700 13px "Pretendard", system-ui, sans-serif';
      ctx.fillStyle = '#f8fafc';
      ctx.fillText(meta.how, g.panelX + 18, simY + simH + 46);

      // "이 이론이 없다면" 강조 박스
      const boxY = g.panelY + g.panelH - 56;
      ctx.fillStyle = 'rgba(248, 113, 113, 0.11)';
      ctx.strokeStyle = 'rgba(248, 113, 113, 0.35)';
      ctx.lineWidth = 1;
      rrect(g.panelX + 16, boxY, g.panelW - 32, 38, 10);
      ctx.fill();
      ctx.stroke();

      ctx.font = '700 12px "Pretendard", system-ui, sans-serif';
      ctx.fillStyle = '#fca5a5';
      ctx.textBaseline = 'middle';
      ctx.fillText(meta.without, g.panelX + 28, boxY + 19.5);
      ctx.textBaseline = 'alphabetic';
    } else {
      ctx.textAlign = 'left';
      ctx.font = '700 11px ui-monospace, SFMono-Regular, monospace';
      ctx.fillStyle = meta.color;
      ctx.fillText(meta.theory, g.panelX + 14, g.panelY + 22);
      ctx.font = '800 13.5px "Pretendard", system-ui, sans-serif';
      ctx.fillStyle = '#ffffff';
      ctx.fillText(meta.title, g.panelX + 14, g.panelY + 44);
      ctx.font = '600 11.5px "Pretendard", system-ui, sans-serif';
      ctx.fillStyle = '#fca5a5';
      ctx.fillText(meta.without, g.panelX + 14, g.panelY + 68);
    }
    ctx.restore();
  }

  // =========================================================================
  // 13. 리사이즈 & 메인 애니메이션 루프
  // =========================================================================
  function resizeStage() {
    const rect = stageWrap.getBoundingClientRect();
    W = Math.max(300, Math.floor(rect.width));
    H = W < 600 ? (currentAct === 8 ? 376 : 336) : 390;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    stageCanvas.width = Math.floor(W * dpr);
    stageCanvas.height = Math.floor(H * dpr);
    stageCanvas.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (actBm.initialized) initBm();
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
      stepEmc(dt);
      drawEmc();
    } else if (currentAct === 4) {
      stepAct3(dt);
      drawAct3();
    } else if (currentAct === 5) {
      stepPe(dt);
      drawPe();
    } else if (currentAct === 6) {
      stepBm(dt);
      drawBm();
    } else if (currentAct === 7) {
      stepAct4(dt);
      drawAct4();
    } else {
      stepLife(dt);
      drawLife();
    }

    requestAnimationFrame(tick);
  }

  // 초기화
  initStars();
  resizeStage();
  seedAct3();
  initBm();
  goAct(1);
  applyLanguage(currentLang);
  requestAnimationFrame(tick);
})();
