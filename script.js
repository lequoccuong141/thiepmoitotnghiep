/* ==========================================================================
   CẤU HÌNH THIỆP MỜI — CƯỜNG LÊ CHỈ CẦN SỬA THÔNG TIN Ở ĐÂY LÀ XONG!
   ========================================================================== */
const DEFAULT_CONFIG = {
  hostName: 'Cường Lê',
  classYear: 'Niên khóa 2026',
  quizQuestion: 'Cường Lê có đẹp trai không?',
  eventISO: '2026-12-26T14:30', // Định dạng: YYYY-MM-DDTHH:mm
  dateDisplay: 'Thứ Bảy, 26/12/2026',
  timeDisplay: '14:30 – 17:00 chiều',
  venueName: 'Hội trường A – Trường Đại học Tây Đô',
  venueAddress: 'Số 68, đường Trần Chiên, KV Thạnh Mỹ, P. Cái Răng, TP. Cần Thơ',
  mapsUrl: 'https://maps.google.com/?q=68+Tr%E1%BA%A7n+Chi%C3%AAn,+C%C3%A1i+R%C4%83ng,+C%E1%BA%A7n+Th%C6%A1,+Tr%C6%B0%E1%BB%9Dng+%C4%90%E1%BA%A1i+h%E1%BB%8Dc+T%C3%A2y+%C4%90%C3%B4',
  phoneDisplay: '0373 114 393',
  dressCode: 'Thanh lịch, tươi sáng',
  tagline:
    'Sau bao năm "mài đũng quần" trên giảng đường, ăn mì gói qua mùa thi và làm bạn với deadline, cuối cùng ngày này cũng tới! Rất mong bạn đến chụp ảnh sống ảo và chung vui cùng mình!',
  // Đường dẫn ảnh tốt nghiệp chính hiển thị trên khung Polaroid
  photoUrl: 'anhtotngiep.png',
  // Nội dung bức thư chân thành (nút "Thôi, không đùa nữa…" ở cuối trang)
  heartfeltLetter: [
    'Thật ra nãy giờ mình bày đủ trò lầy lội vậy thôi, nhưng đến phút này cho phép mình nghiêm túc một chút nha.',
    'Ngày lễ tốt nghiệp với mình không chỉ là cột mốc chia tay giảng đường, mà còn là dịp để mình được nói lời cảm ơn trực tiếp và giữ lại thật nhiều kỷ niệm đẹp cùng những người mình trân quý.',
    'Nếu hôm đó bạn rảnh, mình rất mong được thấy nụ cười của bạn giữa sân trường. Chỉ cần bạn có mặt thôi là ngày vui này trọn vẹn lắm rồi.'
  ],
  checklist: [
    'Mang theo nụ cười tươi nhất để chụp ảnh',
    'Sạc đầy pin điện thoại 100% (tránh sập nguồn giữa chừng)',
    'Lưu sẵn SĐT Cường Lê để không lạc nhau',
    'Chuẩn bị hoa, quà hoặc... chỉ cần có mặt là quý rồi!',
    'Mang khăn giấy (đề phòng cảm động quá mức 😆)'
  ],
  vouchers: [
    {
      emoji: '📸',
      title: 'Gói chụp 100 tấm không chê góc nghiêng',
      desc: 'Cường Lê cam kết đứng cạnh bạn đủ 100 kiểu, chưa ưng chưa về!',
      code: 'CL-PHOTO-100'
    },
    {
      emoji: '🧋',
      title: '01 ly trà sữa full topping',
      desc: 'Có hiệu lực ngay sau buổi lễ. Nhớ nhắc nhẹ chứ chủ thiệp hay quên 😆',
      code: 'CL-TRASUA-VIP'
    },
    {
      emoji: '👑',
      title: 'Đặc quyền hàng đầu chụp ảnh',
      desc: 'Được ưu tiên đứng cạnh nhân vật chính khỏi chen lấn!',
      code: 'CL-VIP-FRONT'
    },
    {
      emoji: '🤗',
      title: '01 cái ôm cảm ơn chân thành',
      desc: 'Độc quyền phiên bản tân kỹ sư 2026, số lượng có hạn!',
      code: 'CL-HUG-2026'
    },
    {
      emoji: '✨',
      title: 'Bùa may mắn "Sớm giàu / Sớm có người yêu"',
      desc: 'Được buff bởi năng lượng tốt nghiệp tươi mới của Cường Lê!',
      code: 'CL-LUCKY-999'
    },
    {
      emoji: '🎤',
      title: 'Quyền yêu cầu 1 dáng pose lầy lội',
      desc: 'Bạn chọn dáng (bắn tim, dab, nghiêm túc giả trân), Cường Lê chiều hết!',
      code: 'CL-POSE-FUN'
    }
  ]
};

/* ==========================================================================
   PHẢN ỨNG HÀI HƯỚC KHI CỐ BẤM NÚT "KHÔNG"
   ========================================================================== */
const DODGE_REACTIONS = [
  { btn: 'Không chắc lắm', face: '🤨', bubble: 'Ủa? Nhìn kỹ lại đi!', toast: 'Ủa alo? Chắc bạn nhìn nhầm nút rồi 👀' },
  { btn: 'Thôi đừng bấm', face: '😳', bubble: 'Nút này bị lỗi á!', toast: 'Cảnh báo: Nút "Không" đang bảo trì nha!' },
  { btn: 'Dối lòng quá nha', face: '😏', bubble: 'Đừng dối lòng nữa~', toast: 'Thôi nào, thật lòng chút xíu đi bạn ơi 😏' },
  { btn: 'Chạy tiếp nè!', face: '😜', bubble: 'Bắt tui đi nếu được!', toast: 'Bấm hụt rồi! Thử lại xem sao 🏃💨' },
  { btn: 'Cường Lê buồn á', face: '🥺', bubble: 'Đừng mà... tội tui...', toast: 'Cường Lê sắp rơi nước mắt rồi kìa 😢' },
  { btn: 'Không cho bấm!', face: '😤', bubble: 'Quyền lực thuộc về tui!', toast: 'Hệ thống phát hiện dấu hiệu ghen tị nhẹ 📈' },
  { btn: 'Vẫn cố bấm à?', face: '😂', bubble: 'Kiên trì ghê ta!', toast: 'Độ cố chấp của bạn xứng đáng nhận bằng khen!' },
  { btn: 'Bỏ cuộc đi bạn', face: '🥵', bubble: 'Tui chạy mệt rồi...', toast: 'Nút "Có" to chà bá kia kìa, bấm đại đi!' },
  { btn: 'Nhấn được mời trà sữa', face: '🧋', bubble: 'Đố bấm trúng luôn!', toast: 'Bấm trúng nút này tặng 1 ly trà sữa (nhưng không cho bấm đâu 😜)' },
  { btn: 'Đầu hàng đi~', face: '😎', bubble: 'Sự thật không đổi!', toast: 'Chân lý luôn chiến thắng! Bấm "Có" đi bạn hiền ✨' }
];

const YES_LABELS = [
  'Có! Quá đẹp trai 😍',
  'Rất đẹp trai! 😍',
  'Chuẩn không cần chỉnh! ✨',
  'Đẹp trai vô địch! 👑',
  'Bấm đây nè bạn ơi! 💚',
  'CÓ!!! CHỐT ĐƠN!!! 🔥'
];

/* ==========================================================================
   MẪU LỜI NHẮN CHÂN THÀNH THEO TỪNG ĐỐI TƯỢNG (?role=... HOẶC ?note=...)
   ========================================================================== */
const LETTER_PRESETS = {
  default: {
    title: 'Cảm ơn vì đã ở đây',
    fallbackGreeting: 'Bạn thân mến,',
    greetingSuffix: 'thân mến,',
    paragraphs: null // dùng config.heartfeltLetter
  },
  family: {
    title: 'Cảm ơn vì luôn là điểm tựa',
    fallbackGreeting: 'Gia đình thân yêu,',
    greetingSuffix: 'thân yêu,',
    paragraphs: [
      'Cảm ơn gia đình vì suốt bao năm qua đã luôn âm thầm hy sinh, tin tưởng và là điểm tựa vững chắc nhất để con/em đi trọn chặng đường đại học này.',
      'Những lúc mệt mỏi hay chùn bước nhất, chỉ cần nghĩ đến gia đình là lại có thêm động lực bước tiếp.',
      'Ngày nhận bằng kỹ sư này không chỉ là niềm vui riêng của con/em, mà còn là món quà nhỏ con/em muốn gửi tặng gia đình. Rất mong cả nhà cùng có mặt chung vui và chụp thật nhiều ảnh kỷ niệm nha!'
    ]
  },
  bestie: {
    title: 'Cảm ơn vì đã cùng nhau trưởng thành',
    fallbackGreeting: 'Chiến hữu thân mến,',
    greetingSuffix: 'thân mến,',
    paragraphs: [
      'Cảm ơn bạn vì đã xuất hiện trong quãng thanh xuân đại học đầy áp lực nhưng cũng siêu nhiều tiếng cười này.',
      'Những buổi chạy deadline thót tim, những kèo đi ăn chẳng cần lý do hay những lần than thở cùng nhau — tất cả đều là kỷ niệm mà sau này nhắc lại chắc chắn sẽ rất nhớ.',
      'Ngày 26/12 này nhớ lên đồ thật đẹp tới Hội trường A chụp 7749 tấm hình kỷ niệm với mình nha. Thiếu bạn là mất vui một nửa đó!'
    ]
  },
  sibling: {
    title: 'Cảm ơn vì đã luôn đồng hành',
    fallbackGreeting: 'Anh/Chị/Em thân mến,',
    greetingSuffix: 'thân mến,',
    paragraphs: [
      'Cảm ơn vì suốt thời gian qua đã luôn lắng nghe, hỏi han và ủng hộ mình trong từng chặng đường học tập.',
      'Dù đôi khi ít nói ra nhưng sự quan tâm của bạn luôn làm mình thấy ấm áp và vững tâm hơn rất nhiều.',
      'Hôm nhận bằng kỹ sư sắp tới, rất mong bạn sắp xếp chút thời gian ghé chung vui và lưu lại kỷ niệm đáng nhớ cùng mình nhé!'
    ]
  },
  teacher: {
    title: 'Lời tri ân trân trọng',
    fallbackGreeting: 'Kính gửi Thầy/Cô,',
    greetingSuffix: 'kính mến,',
    paragraphs: [
      'Em xin gửi lời cảm ơn chân thành nhất vì những kiến thức quý báu, sự tận tâm chỉ dẫn và những lời động viên mà Thầy/Cô đã dành cho em trong suốt quá trình học tập.',
      'Tấm bằng kỹ sư sắp nhận được là dấu mốc lớn, và trong đó luôn có sự dìu dắt tận tình của Thầy/Cô.',
      'Nếu sắp xếp được thời gian, em rất vinh dự được đón Thầy/Cô đến chung vui và chụp tấm ảnh kỷ niệm trong ngày đặc biệt này ạ.'
    ]
  },
  crush: {
    title: 'Có một lời mời đặc biệt…',
    fallbackGreeting: 'Bạn đặc biệt ơi,',
    greetingSuffix: 'thân mến,',
    paragraphs: [
      'Nãy giờ mình bày đủ trò vui vậy thôi, nhưng thật sự có một điều mình rất nghiêm túc: ngày nhận bằng kỹ sư này, mình rất mong có sự xuất hiện của bạn.',
      'Chỉ cần bạn ghé qua, cười tươi một cái và chụp chung với mình vài tấm ảnh thôi là đủ khiến ngày hôm đó đáng nhớ hơn rất nhiều rồi.',
      'Nếu hôm đó bạn rảnh, hẹn gặp bạn ở sân trường Đại học Tây Đô nha 🤍'
    ]
  }
};

/* ==========================================================================
   STORAGE KEYS & STATE
   ========================================================================== */
const KEYS = {
  config: 'cl_grad_config_v5',
  checklist: 'cl_grad_checklist_v1',
  likes: 'cl_grad_likes_v1',
  gameBest: 'cl_grad_game_best_v1'
};

let config = loadConfig();
let soundEnabled = true;
let audioCtx = null;
let dodgeAttempts = 0;
let miniNoClicks = 0;
let toastTimer = null;
let countdownTimer = null;
let guestNameFromUrl = '';
let guestRoleFromUrl = 'default';
let guestNoteFromUrl = '';
let lastVoucher = null;
let prankInterval = null;
let prankRevealTimer = null;
let scratchRevealed = false;
let scratchInitialized = false;
let currentScratchVoucher = null;
let gameBestScore = loadGameBest();
let gameRunning = false;
let gameRafId = null;
let sigHasInk = false;
let sigInitialized = false;

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  guestNameFromUrl = getGuestNameFromUrl();
  guestRoleFromUrl = getGuestRoleFromUrl();
  guestNoteFromUrl = getGuestNoteFromUrl();
  applyConfig();
  initAudioUnlock();
  bindStage1();
  bindPrankStage();
  bindStage2();
  bindStage3();
  bindInvitationInteractions();
  initScratchCard();
  initDeadlineGame();
  initVipTicket();
  initHeartfeltModal();
  bindEditor();
  renderChecklist();
  startCountdown();

  // Optional shortcut: ?stage=invite (handy for previewing)
  const stageParam = new URLSearchParams(window.location.search).get('stage');
  if (stageParam === 'invite') {
    showStage('stage-invite', false);
  }
});

function loadConfig() {
  try {
    const saved = localStorage.getItem(KEYS.config);
    if (saved) {
      return { ...DEFAULT_CONFIG, ...JSON.parse(saved) };
    }
  } catch (_) {}
  return { ...DEFAULT_CONFIG };
}

function getGuestNameFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const to = (params.get('to') || '').trim();
  return to ? to.slice(0, 50) : '';
}

function getGuestRoleFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const role = (params.get('role') || '').trim().toLowerCase();
  return role && Object.prototype.hasOwnProperty.call(LETTER_PRESETS, role) ? role : 'default';
}

function getGuestNoteFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const note = (params.get('note') || '').trim();
  return note ? note.slice(0, 600) : '';
}

function applyConfig() {
  document.title = `Thiệp Mời Tốt Nghiệp • ${config.hostName} 🎓`;

  document.querySelectorAll('[data-bind]').forEach((el) => {
    const key = el.getAttribute('data-bind');
    if (key in config) {
      el.textContent = config[key];
    }
  });

  // Update main quiz question (supports custom question)
  const quizTitle = document.getElementById('quiz-title');
  if (quizTitle) {
    quizTitle.textContent = config.quizQuestion || `${config.hostName} có đẹp trai không?`;
  }

  // Personalize greetings
  const introGreeting = document.getElementById('intro-greeting');
  const inviteGreeting = document.getElementById('invite-greeting');
  if (guestNameFromUrl) {
    introGreeting.textContent = `Thân gửi ${guestNameFromUrl},`;
    inviteGreeting.textContent = `Thân mời ${guestNameFromUrl},`;
  } else {
    introGreeting.textContent = 'Thân gửi Bạn thân mến,';
    inviteGreeting.textContent = 'Thân mời Bạn,';
  }

  // Maps & phone links
  const mapsLink = document.getElementById('maps-link');
  if (mapsLink) mapsLink.href = config.mapsUrl || '#';

  const cleanPhone = (config.phoneDisplay || '').replace(/[^\d+]/g, '');
  const telLink = document.getElementById('tel-link');
  if (telLink) telLink.href = `tel:${cleanPhone}`;

  // Photo or SVG fallback (hero polaroid)
  const img = document.getElementById('graduate-photo');
  const svg = document.getElementById('graduate-svg');
  if (config.photoUrl) {
    img.onload = () => {
      img.classList.remove('hidden');
      svg.classList.add('hidden');
    };
    img.onerror = () => {
      img.classList.add('hidden');
      svg.classList.remove('hidden');
    };
    img.src = config.photoUrl;
  } else {
    img.classList.add('hidden');
    svg.classList.remove('hidden');
  }

  // VIP ticket default name
  const vipNameInput = document.getElementById('vip-name-input');
  if (vipNameInput && guestNameFromUrl && !vipNameInput.value) {
    vipNameInput.value = guestNameFromUrl;
  }

  // Heartfelt letter body & greeting
  renderHeartfeltLetter();

  // Likes
  const likeCount = document.getElementById('like-count');
  if (likeCount) {
    likeCount.textContent = String(getLikes());
  }

  // Restart countdown with possibly updated date
  startCountdown();
}

/* ==========================================================================
   STAGE NAVIGATION
   ========================================================================== */
function showStage(stageId, scrollTop = true) {
  document.querySelectorAll('.stage').forEach((s) => s.classList.remove('active'));
  const target = document.getElementById(stageId);
  if (target) target.classList.add('active');

  const replayTop = document.getElementById('btn-replay-top');
  if (replayTop) {
    replayTop.classList.toggle('hidden', stageId === 'stage-intro');
  }

  if (scrollTop) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Re-measure canvases once stage-invite becomes visible
  if (stageId === 'stage-invite') {
    requestAnimationFrame(() => {
      refreshInviteCanvases();
    });
  }
}

function resetFlow() {
  dodgeAttempts = 0;
  miniNoClicks = 0;
  clearPrankTimers();
  stopDeadlineGame();

  // Reset quiz UI
  const btnNo = document.getElementById('btn-no');
  const btnYes = document.getElementById('btn-yes');
  btnNo.classList.remove('escaping', 'shake');
  btnNo.style.left = '';
  btnNo.style.top = '';
  btnNo.style.transform = '';
  btnNo.textContent = 'Không';

  btnYes.style.transform = '';
  btnYes.classList.remove('glow');
  btnYes.querySelector('.btn-yes-text').textContent = YES_LABELS[0];

  document.getElementById('attempt-count').textContent = '0';
  document.getElementById('meter-fill').style.width = '0%';
  document.getElementById('mascot-face').textContent = '😎';
  document.getElementById('mascot-bubble').textContent = 'Trả lời cẩn thận nha!';
  document.getElementById('quiz-hint').textContent = 'Mẹo nhỏ: Hãy lắng nghe con tim (và nút màu xanh) 💚';

  // Reset Stage 3 UI
  document.getElementById('btn-go-no').textContent = 'Để tui coi lịch đã...';
  document.getElementById('mini-note').textContent = '';

  // Reset envelope
  document.getElementById('envelope-trigger').classList.remove('opening');

  showStage('stage-intro');
}

/* ==========================================================================
   STAGE 1: ENVELOPE INTRO
   ========================================================================== */
function bindStage1() {
  const trigger = document.getElementById('envelope-trigger');
  const openBtn = document.getElementById('btn-open-envelope');
  const replayTop = document.getElementById('btn-replay-top');
  const replayFooter = document.getElementById('btn-replay-footer');

  const openEnvelope = () => {
    playSfx('pop');
    trigger.classList.add('opening');
    setTimeout(() => {
      showStage('stage-prank');
      startPrankSequence();
    }, 420);
  };

  openBtn.addEventListener('click', openEnvelope);
  trigger.addEventListener('click', openEnvelope);
  trigger.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openEnvelope();
    }
  });

  replayTop.addEventListener('click', () => {
    playSfx('pop');
    resetFlow();
  });
  replayFooter.addEventListener('click', () => {
    playSfx('pop');
    resetFlow();
  });
}

/* ==========================================================================
   STAGE 2: "CƯỜNG LÊ CÓ ĐẸP TRAI KHÔNG?" — DODGING BUTTON ENGINE
   ========================================================================== */
function bindStage2() {
  const btnNo = document.getElementById('btn-no');
  const btnYes = document.getElementById('btn-yes');

  // Desktop hover escape
  btnNo.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse') {
      escapeNoButton();
    }
  });

  // Mobile / touch / stubborn click escape
  btnNo.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    escapeNoButton();
  });

  btnNo.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    escapeNoButton();
  });

  // Even keyboard users can't easily click "Không" 😈
  btnNo.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      escapeNoButton();
    }
  });

  // YES button -> celebrate & go to Stage 3
  btnYes.addEventListener('click', () => {
    playSfx('fanfare');
    launchConfetti(110);

    const msgEl = document.getElementById('confirm-result-msg');
    const emojiEl = document.getElementById('confirm-emoji');
    const titleEl = document.getElementById('confirm-title');

    if (dodgeAttempts === 0) {
      emojiEl.textContent = '👑';
      titleEl.textContent = 'Tri kỷ đích thực là đây!';
      msgEl.textContent = 'Bấm "Có" ngay lần đầu không do dự! Bạn xứng đáng có 10 người yêu! Giờ cho hỏi nhẹ một câu nữa:';
    } else if (dodgeAttempts <= 3) {
      emojiEl.textContent = '🏆';
      titleEl.textContent = 'Bạn có mắt thẩm mỹ xuất sắc!';
      msgEl.textContent = `Dù hơi ngập ngừng (${dodgeAttempts} lần định bấm "Không"), cuối cùng bạn cũng chọn đúng sự thật!`;
    } else {
      emojiEl.textContent = '😂';
      titleEl.textContent = 'Chân lý cuối cùng cũng chiến thắng!';
      msgEl.textContent = `Nể bạn luôn! Cố rượt nút "Không" tận ${dodgeAttempts} lần nhưng vẫn thua trước nhan sắc của ${config.hostName}!`;
    }

    updateVerifiedStamp();
    showStage('stage-confirm');
  });
}

function escapeNoButton() {
  const arena = document.getElementById('choice-arena');
  const btnNo = document.getElementById('btn-no');
  const btnYes = document.getElementById('btn-yes');

  dodgeAttempts++;
  playSfx('boing');

  // Switch button to absolute positioning inside arena on first escape
  const wasStatic = !btnNo.classList.contains('escaping');
  const arenaRect = arena.getBoundingClientRect();
  const prevNoRect = btnNo.getBoundingClientRect();

  if (wasStatic) {
    btnNo.classList.add('escaping');
    btnNo.style.left = `${prevNoRect.left - arenaRect.left}px`;
    btnNo.style.top = `${prevNoRect.top - arenaRect.top}px`;
    // Force reflow so transition kicks in smoothly
    void btnNo.offsetWidth;
  }

  // Re-measure YES button AFTER btnNo leaves flex flow so overlap avoidance is exact
  const yesRect = btnYes.getBoundingClientRect();

  // Update hilarious reaction copy BEFORE measuring new width
  const reaction = DODGE_REACTIONS[Math.min(dodgeAttempts - 1, DODGE_REACTIONS.length - 1)];
  btnNo.textContent = reaction.btn;

  // Slightly shrink & tilt "Không" button (keeps it readable & clickable-looking)
  const scaleNo = Math.max(0.76, 1 - dodgeAttempts * 0.025);
  const tilt = (dodgeAttempts % 2 === 0 ? 1 : -1) * Math.min(12, 3 + dodgeAttempts);
  btnNo.style.transform = `scale(${scaleNo}) rotate(${tilt}deg)`;

  // Grow "Có" button progressively
  const scaleYes = Math.min(1.38, 1 + dodgeAttempts * 0.045);
  btnYes.style.transform = `scale(${scaleYes})`;
  btnYes.classList.add('glow');
  const yesLabel = YES_LABELS[Math.min(Math.floor(dodgeAttempts / 2), YES_LABELS.length - 1)];
  btnYes.querySelector('.btn-yes-text').textContent = yesLabel;

  // Measure button after text update
  const btnW = btnNo.offsetWidth * scaleNo;
  const btnH = btnNo.offsetHeight * scaleNo;
  const pad = 12;
  const maxX = Math.max(pad, arena.clientWidth - btnW - pad);
  const maxY = Math.max(pad, arena.clientHeight - btnH - pad);

  // Relative YES rect inside arena
  const yesBox = {
    left: yesRect.left - arenaRect.left - 14,
    top: yesRect.top - arenaRect.top - 14,
    right: yesRect.right - arenaRect.left + 14,
    bottom: yesRect.bottom - arenaRect.top + 14
  };

  // Current NO position (to ensure a noticeable jump)
  const curX = parseFloat(btnNo.style.left) || 0;
  const curY = parseFloat(btnNo.style.top) || 0;

  let nextX = pad;
  let nextY = pad;
  let bestScore = -Infinity;

  for (let i = 0; i < 35; i++) {
    const candX = pad + Math.random() * Math.max(0, maxX - pad);
    const candY = pad + Math.random() * Math.max(0, maxY - pad);

    const candBox = { left: candX, top: candY, right: candX + btnW, bottom: candY + btnH };
    const overlapsYes =
      candBox.left < yesBox.right &&
      candBox.right > yesBox.left &&
      candBox.top < yesBox.bottom &&
      candBox.bottom > yesBox.top;

    const distFromCur = Math.hypot(candX - curX, candY - curY);
    const score = (overlapsYes ? -1000 : 0) + distFromCur;

    if (score > bestScore) {
      bestScore = score;
      nextX = candX;
      nextY = candY;
    }
    if (!overlapsYes && distFromCur > 95) break;
  }

  btnNo.style.left = `${Math.round(nextX)}px`;
  btnNo.style.top = `${Math.round(nextY)}px`;

  // Update mascot, counter & toast
  const mascotBox = document.getElementById('mascot-box');
  document.getElementById('mascot-face').textContent = reaction.face;
  document.getElementById('mascot-bubble').textContent = reaction.bubble;
  mascotBox.classList.remove('bounce');
  void mascotBox.offsetWidth;
  mascotBox.classList.add('bounce');

  document.getElementById('attempt-count').textContent = String(dodgeAttempts);
  document.getElementById('meter-fill').style.width = `${Math.min(100, dodgeAttempts * 12)}%`;
  document.getElementById('quiz-hint').textContent = reaction.toast;
  showToast(reaction.toast);
}

function updateVerifiedStamp() {
  const el = document.getElementById('verified-text');
  if (!el) return;
  if (dodgeAttempts === 0) {
    el.textContent = `Đã xác nhận: ${config.hostName} đẹp trai (chốt đơn ngay lần đầu 👑)`;
  } else {
    el.textContent = `Đã xác nhận: ${config.hostName} đẹp trai (sau ${dodgeAttempts} lần cố chấp bất thành 😄)`;
  }
}

/* ==========================================================================
   STAGE 3: SECOND QUICK MINI-QUESTION
   ========================================================================== */
function bindStage3() {
  const goYes = document.getElementById('btn-go-yes');
  const goNo = document.getElementById('btn-go-no');
  const note = document.getElementById('mini-note');

  goYes.addEventListener('click', () => {
    playSfx('fanfare');
    launchConfetti(160);
    showStage('stage-invite');
    showToast('Chào mừng bạn đến với thiệp mời chính thức 🎉');
  });

  goNo.addEventListener('click', () => {
    miniNoClicks++;
    playSfx('pop');
    if (miniNoClicks === 1) {
      note.textContent = 'Ơ kìa, chưa xem ngày giờ mà! Có chụp ảnh đẹp miễn phí đó 📸';
      goNo.textContent = 'Vẫn đang bận chút...';
    } else if (miniNoClicks === 2) {
      note.textContent = 'Thôi vô xem thiệp trước đi rồi tính sau, ở dưới có Vé VIP & thẻ cào đó! 🎁';
      goNo.textContent = 'Ok, mở thiệp xem thử!';
    } else {
      playSfx('chime');
      launchConfetti(90);
      showStage('stage-invite');
      showToast('Đã mở thiệp! Nếu bận thì nhớ lưu Vé VIP kỷ niệm nha 💛');
    }
  });
}

/* ==========================================================================
   STAGE 4: INVITATION INTERACTIONS
   ========================================================================== */
function bindInvitationInteractions() {
  // Polaroid heart like
  const likeBtn = document.getElementById('btn-like-photo');
  const polaroid = document.getElementById('polaroid-card');
  const addLike = (e) => {
    if (e) e.stopPropagation();
    const likes = getLikes() + 1;
    try { localStorage.setItem(KEYS.likes, String(likes)); } catch (_) {}
    document.getElementById('like-count').textContent = String(likes);
    playSfx('pop');
    spawnFlyingHearts();
  };
  likeBtn.addEventListener('click', addLike);
  polaroid.addEventListener('click', addLike);

  // Calendar .ics download
  document.getElementById('btn-add-calendar').addEventListener('click', downloadICS);

  // Copy helpers
  document.getElementById('btn-copy-address').addEventListener('click', () => {
    copyText(`${config.venueName}, ${config.venueAddress}`, 'Đã copy địa chỉ buổi lễ 📍');
  });
  document.getElementById('btn-copy-phone').addEventListener('click', () => {
    copyText(config.phoneDisplay, 'Đã copy số điện thoại liên hệ 📱');
  });
  document.getElementById('btn-share-link').addEventListener('click', () => {
    copyText(window.location.href, 'Đã copy link thiệp mời! Gửi bạn bè ngay 🔗');
  });

  // Scratch Card: new secret card button
  document.getElementById('btn-draw-voucher').addEventListener('click', () => {
    setupNewScratchCard(true);
  });
}

function getLikes() {
  try {
    const val = parseInt(localStorage.getItem(KEYS.likes) || '', 10);
    if (!Number.isNaN(val) && val >= 99) return val;
  } catch (_) {}
  return 99;
}

function spawnFlyingHearts() {
  const layer = document.getElementById('heart-burst-layer');
  const icons = ['❤️', '💖', '✨', '😍', '🎓'];
  for (let i = 0; i < 6; i++) {
    const span = document.createElement('span');
    span.className = 'flying-heart';
    span.textContent = icons[Math.floor(Math.random() * icons.length)];
    span.style.left = `${15 + Math.random() * 70}%`;
    span.style.setProperty('--rot', `${(Math.random() - 0.5) * 40}deg`);
    span.style.animationDelay = `${i * 0.05}s`;
    layer.appendChild(span);
    setTimeout(() => span.remove(), 1250);
  }
}

/* Live Countdown */
function startCountdown() {
  if (countdownTimer) clearInterval(countdownTimer);

  const update = () => {
    const target = new Date(config.eventISO).getTime();
    const now = Date.now();
    const diff = target - now;

    const dEl = document.getElementById('cd-days');
    const hEl = document.getElementById('cd-hours');
    const mEl = document.getElementById('cd-minutes');
    const sEl = document.getElementById('cd-seconds');
    const stEl = document.getElementById('cd-status');

    if (Number.isNaN(target)) {
      stEl.textContent = 'Đang cập nhật thời gian sự kiện...';
      return;
    }

    if (diff <= 0) {
      dEl.textContent = '00';
      hEl.textContent = '00';
      mEl.textContent = '00';
      sEl.textContent = '00';
      stEl.textContent = '🎉 Ngày trọng đại đã diễn ra / đang diễn ra! Nhớ chụp thật nhiều ảnh nha!';
      return;
    }

    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);

    dEl.textContent = String(days).padStart(2, '0');
    hEl.textContent = String(hours).padStart(2, '0');
    mEl.textContent = String(minutes).padStart(2, '0');
    sEl.textContent = String(seconds).padStart(2, '0');

    if (days === 0) {
      stEl.textContent = '🔥 Hôm nay là ngày tốt nghiệp rồi!! Chuẩn bị lên đồ thôi!';
    } else if (days <= 7) {
      stEl.textContent = `Chỉ còn ${days} ngày nữa thôi! Hồi hộp quá đi! ✨`;
    } else {
      stEl.textContent = 'Lưu ngay vào lịch để không lỡ buổi chụp ảnh đẹp cùng Cường Lê nha!';
    }
  };

  update();
  countdownTimer = setInterval(update, 1000);
}

/* Survival Checklist */
function renderChecklist() {
  const list = document.getElementById('checklist');
  const saved = loadChecklistState();
  list.innerHTML = '';

  (config.checklist || []).forEach((label, idx) => {
    const li = document.createElement('li');
    const lbl = document.createElement('label');
    lbl.className = `check-item${saved[idx] ? ' checked' : ''}`;

    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = Boolean(saved[idx]);
    cb.addEventListener('change', () => {
      saved[idx] = cb.checked;
      lbl.classList.toggle('checked', cb.checked);
      try { localStorage.setItem(KEYS.checklist, JSON.stringify(saved)); } catch (_) {}
      updateChecklistStatus(saved);
      playSfx('pop');
      if (Object.values(saved).filter(Boolean).length === config.checklist.length) {
        launchConfetti(80);
        showToast('⭐ Xuất sắc! Bạn đạt danh hiệu "Khách Mời Chuẩn 5 Sao"!');
      }
    });

    const span = document.createElement('span');
    span.textContent = label;
    lbl.appendChild(cb);
    lbl.appendChild(span);
    li.appendChild(lbl);
    list.appendChild(li);
  });

  updateChecklistStatus(saved);
}

function loadChecklistState() {
  try {
    return JSON.parse(localStorage.getItem(KEYS.checklist) || '{}');
  } catch (_) {
    return {};
  }
}

function updateChecklistStatus(saved) {
  const total = (config.checklist || []).length;
  const done = Object.values(saved).filter(Boolean).length;
  const statusEl = document.getElementById('checklist-status');
  statusEl.textContent = done === total
    ? `✅ Hoàn tất ${done}/${total} — Khách Mời Chuẩn 5 Sao!`
    : `Đã chuẩn bị: ${done}/${total} mục`;
}

/* Voucher Gacha */
function drawVoucher() {
  const btn = document.getElementById('btn-draw-voucher');
  const box = document.getElementById('voucher-box');
  const emojiEl = document.getElementById('voucher-emoji');
  const titleEl = document.getElementById('voucher-title');
  const descEl = document.getElementById('voucher-desc');
  const codeEl = document.getElementById('voucher-code');

  const pool = config.vouchers || [];
  if (!pool.length) return;

  btn.disabled = true;
  box.classList.add('rolling');
  codeEl.classList.add('hidden');
  playSfx('pop');

  let ticks = 0;
  const maxTicks = 12;
  const interval = setInterval(() => {
    const temp = pool[Math.floor(Math.random() * pool.length)];
    emojiEl.textContent = temp.emoji;
    titleEl.textContent = temp.title;
    descEl.textContent = 'Đang quay nhân phẩm...';
    ticks++;
    if (ticks >= maxTicks) {
      clearInterval(interval);
      box.classList.remove('rolling');
      const winner = pool[Math.floor(Math.random() * pool.length)];
      lastVoucher = winner;
      emojiEl.textContent = winner.emoji;
      titleEl.textContent = winner.title;
      descEl.textContent = winner.desc;
      codeEl.textContent = `CODE: ${winner.code}`;
      codeEl.classList.remove('hidden');
      btn.disabled = false;
      btn.textContent = '🔁 Bốc lại thử xem có xịn hơn không!';
      playSfx('chime');
      launchConfetti(60);
      showToast(`Trúng đặc quyền: ${winner.title}!`);
    }
  }, 85);
}

/* Calendar .ics Generator */
function downloadICS() {
  const start = new Date(config.eventISO);
  if (Number.isNaN(start.getTime())) {
    showToast('Chưa có ngày giờ hợp lệ để xuất lịch!');
    return;
  }
  const end = new Date(start.getTime() + 2.5 * 3600 * 1000);
  const fmt = (d) =>
    d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');

  const summary = `Lễ Trao Bằng Kỹ Sư của ${config.hostName}`;
  const location = `${config.venueName}, ${config.venueAddress}`;
  const desc = `Đi chung vui và chụp ảnh sống ảo cùng ${config.hostName}! Đừng quên dress code: ${config.dressCode}. Liên hệ: ${config.phoneDisplay}`;

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//CuongLe//GraduationInvite//VI',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:cl-grad-${Date.now()}@invite.local`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:${summary}`,
    `LOCATION:${location}`,
    `DESCRIPTION:${desc}`,
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'le-tot-nghiep-cuong-le.ics';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  playSfx('chime');
  showToast('Đã tải file lịch (.ics)! Mở lên để thêm vào lịch nha 📅');
}

/* ==========================================================================
   QUICK EDITOR MODAL (FOR CƯỜNG LÊ)
   ========================================================================== */
function bindEditor() {
  const modal = document.getElementById('editor-modal');
  const openBtn = document.getElementById('btn-open-editor');
  const closeBtn = document.getElementById('btn-close-editor');
  const backdrop = document.getElementById('editor-backdrop');
  const form = document.getElementById('editor-form');
  const copyCfgBtn = document.getElementById('btn-copy-config');
  const resetCfgBtn = document.getElementById('btn-reset-config');
  const genNameInput = document.getElementById('gen-guest-name');
  const genRoleSelect = document.getElementById('gen-guest-role');
  const genNoteInput = document.getElementById('gen-guest-note');
  const genNoteHint = document.getElementById('gen-note-hint');
  const genUrlOutput = document.getElementById('gen-guest-url');
  const genCopyUrlBtn = document.getElementById('btn-gen-copy-url');
  const genCopyMsgBtn = document.getElementById('btn-gen-copy-msg');
  const genPreviewLetterBtn = document.getElementById('btn-gen-preview-letter');
  const genOpenLink = document.getElementById('btn-gen-open');

  const buildGuestUrl = () => {
    const rawName = (genNameInput ? genNameInput.value : '').trim().slice(0, 50);
    const rawRole = (genRoleSelect ? genRoleSelect.value : 'default') || 'default';
    const rawNote = (genNoteInput ? genNoteInput.value : '').trim().slice(0, 600);
    const url = new URL(window.location.href);
    url.search = '';
    url.hash = '';
    if (rawName) {
      url.searchParams.set('to', rawName);
    }
    if (rawRole && rawRole !== 'default') {
      url.searchParams.set('role', rawRole);
    }
    if (rawNote) {
      url.searchParams.set('note', rawNote);
    }
    return { name: rawName, role: rawRole, note: rawNote, href: url.toString() };
  };

  const updateGenPreview = () => {
    if (!genUrlOutput) return;
    const { role, note, href } = buildGuestUrl();
    genUrlOutput.value = href;
    if (genOpenLink) genOpenLink.href = href;
    if (genNoteHint) {
      if (note) {
        genNoteHint.textContent = `Đã nhập lời nhắn riêng (${note.length}/600 ký tự) • Độ dài link: ${href.length} ký tự.`;
      } else if (role !== 'default') {
        genNoteHint.textContent = `Đang dùng mẫu "${genRoleSelect.options[genRoleSelect.selectedIndex].text}" • Link siêu gọn (${href.length} ký tự)!`;
      } else {
        genNoteHint.textContent = 'Mẹo: Chọn mẫu có sẵn link sẽ siêu ngắn gọn. Nếu tự viết lời nhắn, nên giữ khoảng 100–350 ký tự để link đẹp nhất!';
      }
    }
  };

  if (genNameInput) genNameInput.addEventListener('input', updateGenPreview);
  if (genRoleSelect) genRoleSelect.addEventListener('change', updateGenPreview);
  if (genNoteInput) genNoteInput.addEventListener('input', updateGenPreview);
  if (genUrlOutput) {
    genUrlOutput.addEventListener('focus', () => genUrlOutput.select());
  }
  if (genCopyUrlBtn) {
    genCopyUrlBtn.addEventListener('click', () => {
      const { name, href } = buildGuestUrl();
      const label = name ? `Đã copy link riêng cho "${name}"! 📋` : 'Đã copy link thiệp chung! 📋';
      copyText(href, label);
    });
  }
  if (genCopyMsgBtn) {
    genCopyMsgBtn.addEventListener('click', () => {
      const { name, href } = buildGuestUrl();
      const greeting = name ? `Chào ${name} nha! ` : 'Chào bạn nha! ';
      const msg = `${greeting}${config.hostName} thân mời bạn đến dự Lễ Trao Bằng Kỹ Sư vào ${config.dateDisplay} (${config.timeDisplay}) tại ${config.venueName} 🎓\nMở thiệp mời bí mật ở đây nè: ${href}`;
      copyText(msg, 'Đã copy lời mời kèm link! Dán gửi Zalo ngay nha 💬');
    });
  }
  if (genPreviewLetterBtn) {
    genPreviewLetterBtn.addEventListener('click', () => {
      const { name, role, note } = buildGuestUrl();
      renderHeartfeltLetter({ name, role, note });
      const heartfeltModal = document.getElementById('heartfelt-modal');
      if (heartfeltModal) {
        heartfeltModal.classList.remove('hidden');
        playSfx('chime');
      }
    });
  }

  const fillForm = () => {
    document.getElementById('ed-hostName').value = config.hostName || '';
    document.getElementById('ed-eventISO').value = (config.eventISO || '').slice(0, 16);
    document.getElementById('ed-classYear').value = config.classYear || '';
    document.getElementById('ed-dateDisplay').value = config.dateDisplay || '';
    document.getElementById('ed-timeDisplay').value = config.timeDisplay || '';
    document.getElementById('ed-venueName').value = config.venueName || '';
    document.getElementById('ed-venueAddress').value = config.venueAddress || '';
    document.getElementById('ed-mapsUrl').value = config.mapsUrl || '';
    document.getElementById('ed-phoneDisplay').value = config.phoneDisplay || '';
    document.getElementById('ed-dressCode').value = config.dressCode || '';
    document.getElementById('ed-quizQuestion').value = config.quizQuestion || '';
  };

  const open = () => {
    fillForm();
    updateGenPreview();
    modal.classList.remove('hidden');
  };
  const close = () => modal.classList.add('hidden');

  openBtn.addEventListener('click', open);
  closeBtn.addEventListener('click', close);
  backdrop.addEventListener('click', close);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    config = {
      ...config,
      hostName: document.getElementById('ed-hostName').value.trim() || DEFAULT_CONFIG.hostName,
      eventISO: document.getElementById('ed-eventISO').value || DEFAULT_CONFIG.eventISO,
      classYear: document.getElementById('ed-classYear').value.trim(),
      dateDisplay: document.getElementById('ed-dateDisplay').value.trim(),
      timeDisplay: document.getElementById('ed-timeDisplay').value.trim(),
      venueName: document.getElementById('ed-venueName').value.trim(),
      venueAddress: document.getElementById('ed-venueAddress').value.trim(),
      mapsUrl: document.getElementById('ed-mapsUrl').value.trim(),
      phoneDisplay: document.getElementById('ed-phoneDisplay').value.trim(),
      dressCode: document.getElementById('ed-dressCode').value.trim(),
      quizQuestion: document.getElementById('ed-quizQuestion').value.trim()
    };
    try { localStorage.setItem(KEYS.config, JSON.stringify(config)); } catch (_) {}
    applyConfig();
    updateVerifiedStamp();
    close();
    showToast('Đã lưu & cập nhật thiệp mời thành công! ✅');
  });

  copyCfgBtn.addEventListener('click', () => {
    const code = `const DEFAULT_CONFIG = ${JSON.stringify(config, null, 2)};`;
    copyText(code, 'Đã copy DEFAULT_CONFIG! Dán đè vào đầu file script.js nha 📋');
  });

  resetCfgBtn.addEventListener('click', () => {
    config = { ...DEFAULT_CONFIG };
    try { localStorage.removeItem(KEYS.config); } catch (_) {}
    applyConfig();
    fillForm();
    showToast('Đã khôi phục thông tin mặc định!');
  });
}

/* ==========================================================================
   WEB AUDIO API — FUN SYNTH SOUND EFFECTS (ZERO EXTERNAL FILES)
   ========================================================================== */
function initAudioUnlock() {
  const btn = document.getElementById('btn-sound');
  btn.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    document.getElementById('sound-icon').textContent = soundEnabled ? '🔊' : '🔇';
    document.getElementById('sound-label').textContent = soundEnabled ? 'Âm thanh: Bật' : 'Âm thanh: Tắt';
    if (soundEnabled) playSfx('pop');
  });
}

function getAudioCtx() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playSfx(type) {
  if (!soundEnabled) return;
  const ctx = getAudioCtx();
  if (!ctx) return;

  const now = ctx.currentTime;

  const tone = (freq, endFreq, duration, oscType = 'sine', vol = 0.08, delay = 0) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = oscType;
    osc.frequency.setValueAtTime(freq, now + delay);
    if (endFreq !== freq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + delay + duration);
    }
    gain.gain.setValueAtTime(0.001, now + delay);
    gain.gain.linearRampToValueAtTime(vol, now + delay + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + delay + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + delay);
    osc.stop(now + delay + duration + 0.02);
  };

  if (type === 'pop') {
    tone(520, 780, 0.09, 'triangle', 0.08);
  } else if (type === 'boing') {
    tone(240, 520, 0.12, 'sine', 0.09);
    tone(520, 190, 0.14, 'triangle', 0.06, 0.07);
  } else if (type === 'alert') {
    tone(320, 220, 0.14, 'sawtooth', 0.055, 0);
    tone(260, 170, 0.2, 'sawtooth', 0.055, 0.16);
  } else if (type === 'chime') {
    tone(523.25, 523.25, 0.18, 'triangle', 0.08, 0);
    tone(659.25, 659.25, 0.22, 'triangle', 0.08, 0.08);
    tone(783.99, 783.99, 0.28, 'triangle', 0.08, 0.16);
  } else if (type === 'fanfare') {
    tone(523.25, 523.25, 0.14, 'triangle', 0.09, 0);
    tone(659.25, 659.25, 0.14, 'triangle', 0.09, 0.09);
    tone(783.99, 783.99, 0.14, 'triangle', 0.09, 0.18);
    tone(1046.5, 1046.5, 0.42, 'triangle', 0.1, 0.28);
  }
}

/* ==========================================================================
   CONFETTI CANVAS ENGINE (VANILLA JS)
   ========================================================================== */
const confettiParticles = [];
let confettiRunning = false;

function launchConfetti(count = 100) {
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const colors = ['#F5B700', '#FF5A5F', '#2EC4B6', '#182238', '#B8B5FF', '#16A34A', '#FF9F1C'];
  const w = window.innerWidth;
  const h = window.innerHeight;

  for (let i = 0; i < count; i++) {
    confettiParticles.push({
      x: w * 0.2 + Math.random() * w * 0.6,
      y: h * 0.25 + Math.random() * 80,
      vx: (Math.random() - 0.5) * 14,
      vy: -6 - Math.random() * 11,
      size: 6 + Math.random() * 7,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * 360,
      vRot: (Math.random() - 0.5) * 12,
      gravity: 0.26 + Math.random() * 0.12,
      alpha: 1,
      shape: Math.random() > 0.45 ? 'rect' : 'circle'
    });
  }

  if (!confettiRunning) {
    confettiRunning = true;
    const step = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (let i = confettiParticles.length - 1; i >= 0; i--) {
        const p = confettiParticles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.99;
        p.rot += p.vRot;
        p.alpha -= 0.008;

        if (p.alpha <= 0 || p.y > window.innerHeight + 40) {
          confettiParticles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.fillStyle = p.color;
        if (p.shape === 'rect') {
          ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.66);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (confettiParticles.length > 0) {
        requestAnimationFrame(step);
      } else {
        confettiRunning = false;
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    };
    requestAnimationFrame(step);
  }
}

/* ==========================================================================
   HELPERS
   ========================================================================== */
function showToast(message) {
  const el = document.getElementById('toast');
  el.textContent = message;
  el.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

function copyText(text, successMessage) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text)
      .then(() => {
        playSfx('pop');
        showToast(successMessage);
      })
      .catch(() => fallbackCopy(text, successMessage));
  } else {
    fallbackCopy(text, successMessage);
  }
}

function fallbackCopy(text, successMessage) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.left = '-9999px';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    playSfx('pop');
    showToast(successMessage);
  } catch (_) {
    showToast('Không thể copy tự động, bạn vui lòng chọn và copy tay nha.');
  }
  ta.remove();
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* ==========================================================================
   CANVAS REFRESH WHEN STAGE 4 BECOMES VISIBLE
   ========================================================================== */
function refreshInviteCanvases() {
  if (!scratchInitialized) {
    setupNewScratchCard(false);
    scratchInitialized = true;
  } else if (!scratchRevealed) {
    drawScratchFoil();
  }
  resizeGameCanvas();
  resizeSignatureCanvas();
  renderVipTicketPreview();
}

/* ==========================================================================
   STAGE 1.5: FAKE 99% LOADING -> "HOÃN TỐT NGHIỆP" PRANK -> "ĐẬU RỒI!"
   ========================================================================== */
function bindPrankStage() {
  const revealBtn = document.getElementById('btn-prank-reveal');
  const nextBtn = document.getElementById('btn-prank-next');

  if (revealBtn) {
    revealBtn.addEventListener('click', () => {
      revealPrankTwist();
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      playSfx('chime');
      showStage('stage-quiz');
    });
  }
}

function clearPrankTimers() {
  if (prankInterval) {
    clearInterval(prankInterval);
    prankInterval = null;
  }
  if (prankRevealTimer) {
    clearTimeout(prankRevealTimer);
    prankRevealTimer = null;
  }
}

function startPrankSequence() {
  clearPrankTimers();

  const card = document.getElementById('prank-card');
  const loadingPhase = document.getElementById('prank-loading-phase');
  const twistPhase = document.getElementById('prank-twist-phase');
  const badge = document.getElementById('prank-badge');
  const spinner = document.getElementById('prank-spinner');
  const title = document.getElementById('prank-title');
  const sub = document.getElementById('prank-sub');
  const bar = document.getElementById('prank-bar-fill');
  const pct = document.getElementById('prank-percent');
  const alertBox = document.getElementById('prank-alert');
  const revealBtn = document.getElementById('btn-prank-reveal');

  loadingPhase.classList.remove('hidden');
  twistPhase.classList.add('hidden');
  alertBox.classList.add('hidden');
  revealBtn.classList.add('hidden');
  card.classList.remove('prank-shake');
  bar.classList.remove('danger');
  spinner.classList.remove('stopped');
  spinner.textContent = '🎓';
  badge.textContent = '⏳ HỆ THỐNG ĐANG XỬ LÝ';
  title.textContent = 'Đang xác thực bằng kỹ sư…';
  sub.textContent = `Đang kiểm tra điểm rèn luyện và tín chỉ của ${config.hostName}…`;
  bar.style.width = '0%';
  pct.textContent = '0%';

  let progress = 0;
  prankInterval = setInterval(() => {
    if (progress < 72) {
      progress += Math.floor(Math.random() * 14) + 8;
    } else if (progress < 99) {
      progress += Math.floor(Math.random() * 6) + 2;
    }
    if (progress >= 99) {
      progress = 99;
      clearInterval(prankInterval);
      prankInterval = null;
      bar.style.width = '99%';
      pct.textContent = '99% — Đang kiểm tra lần cuối…';

      // Dramatic fake alert at 99%
      prankRevealTimer = setTimeout(() => {
        playSfx('alert');
        bar.classList.add('danger');
        spinner.classList.add('stopped');
        spinner.textContent = '😱';
        badge.textContent = '⚠️ CẢNH BÁO ĐỎ';
        title.textContent = 'Ơ… khoan đã! Có biến rồi!';
        sub.textContent = 'Hệ thống phát hiện một sự cố nhỏ…';
        alertBox.classList.remove('hidden');
        card.classList.remove('prank-shake');
        void card.offsetWidth;
        card.classList.add('prank-shake');

        // Let user click immediately OR auto-twist after 2.4s
        revealBtn.classList.remove('hidden');
        prankRevealTimer = setTimeout(() => {
          revealPrankTwist();
        }, 2600);
      }, 650);
      return;
    }
    bar.style.width = `${progress}%`;
    pct.textContent = `${progress}%`;
  }, 115);
}

function revealPrankTwist() {
  clearPrankTimers();
  const loadingPhase = document.getElementById('prank-loading-phase');
  const twistPhase = document.getElementById('prank-twist-phase');
  if (!twistPhase.classList.contains('hidden')) return;

  loadingPhase.classList.add('hidden');
  twistPhase.classList.remove('hidden');
  playSfx('fanfare');
  launchConfetti(130);
}

/* ==========================================================================
   SCRATCH CARD (THẺ CÀO BÍ MẬT)
   ========================================================================== */
function initScratchCard() {
  const canvas = document.getElementById('scratch-canvas');
  if (!canvas) return;

  let isScratching = false;
  let lastPt = null;
  let movesSinceCheck = 0;

  const getPoint = (e) => {
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  };

  const scratchAt = (pt) => {
    if (scratchRevealed) return;
    const ctx = canvas.getContext('2d');
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.lineWidth = 34;
    ctx.beginPath();
    if (lastPt) {
      ctx.moveTo(lastPt.x, lastPt.y);
    } else {
      ctx.moveTo(pt.x - 0.1, pt.y);
    }
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
    ctx.restore();
    lastPt = pt;

    movesSinceCheck++;
    if (movesSinceCheck >= 6) {
      movesSinceCheck = 0;
      checkScratchProgress();
    }
  };

  canvas.addEventListener('pointerdown', (e) => {
    if (scratchRevealed) return;
    e.preventDefault();
    isScratching = true;
    lastPt = null;
    try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
    scratchAt(getPoint(e));
    playSfx('pop');
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!isScratching || scratchRevealed) return;
    e.preventDefault();
    scratchAt(getPoint(e));
  });

  const endScratch = () => {
    if (!isScratching) return;
    isScratching = false;
    lastPt = null;
    checkScratchProgress();
  };

  canvas.addEventListener('pointerup', endScratch);
  canvas.addEventListener('pointercancel', endScratch);
  canvas.addEventListener('pointerleave', endScratch);

  window.addEventListener('resize', () => {
    if (document.getElementById('stage-invite').classList.contains('active') && !scratchRevealed) {
      drawScratchFoil();
    }
  });
}

function setupNewScratchCard(showNotice = false) {
  const pool = config.vouchers || [];
  if (!pool.length) return;

  // Pick a different voucher than current if possible
  let next = pool[Math.floor(Math.random() * pool.length)];
  if (pool.length > 1 && currentScratchVoucher && next.code === currentScratchVoucher.code) {
    next = pool[(pool.indexOf(currentScratchVoucher) + 1) % pool.length];
  }
  currentScratchVoucher = next;
  scratchRevealed = false;

  document.getElementById('voucher-emoji').textContent = next.emoji;
  document.getElementById('voucher-title').textContent = next.title;
  document.getElementById('voucher-desc').textContent = next.desc;
  const codeEl = document.getElementById('voucher-code');
  codeEl.textContent = `CODE: ${next.code}`;
  codeEl.classList.add('hidden');

  const canvas = document.getElementById('scratch-canvas');
  canvas.classList.remove('revealed');
  document.getElementById('scratch-progress').textContent = 'Đã cào: 0%';

  drawScratchFoil();
  if (showNotice) {
    playSfx('pop');
    showToast('Đã phát thẻ cào mới! Cào lớp bạc để xem bí mật nha 🪙');
  }
}

function drawScratchFoil() {
  const canvas = document.getElementById('scratch-canvas');
  const box = document.getElementById('voucher-box');
  if (!canvas || !box) return;

  const w = box.clientWidth;
  const h = box.clientHeight;
  if (!w || !h) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  canvas.style.width = `${w}px`;
  canvas.style.height = `${h}px`;

  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.globalCompositeOperation = 'source-over';

  // Metallic silver foil gradient
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#CBD5E1');
  grad.addColorStop(0.28, '#E2E8F0');
  grad.addColorStop(0.55, '#94A3B8');
  grad.addColorStop(0.8, '#E2E8F0');
  grad.addColorStop(1, '#94A3B8');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Subtle diagonal sparkle stripes
  ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
  for (let x = -h; x < w + h; x += 28) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 12, 0);
    ctx.lineTo(x - h * 0.4 + 12, h);
    ctx.lineTo(x - h * 0.4, h);
    ctx.closePath();
    ctx.fill();
  }

  // Label text
  ctx.fillStyle = '#182238';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '800 18px "Be Vietnam Pro", sans-serif';
  ctx.fillText('🪙 CÀO ĐỂ MỞ BÍ MẬT ✨', w / 2, h / 2 - 12);
  ctx.font = '700 13px "Be Vietnam Pro", sans-serif';
  ctx.fillStyle = '#334155';
  ctx.fillText('Kéo ngón tay / chuột qua đây nha', w / 2, h / 2 + 16);
}

function checkScratchProgress() {
  const canvas = document.getElementById('scratch-canvas');
  if (!canvas || scratchRevealed || !canvas.width || !canvas.height) return;

  const ctx = canvas.getContext('2d');
  const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
  const step = 16; // Sample every 4th pixel for speed
  let cleared = 0;
  let total = 0;

  for (let i = 3; i < data.length; i += 4 * step) {
    total++;
    if (data[i] < 128) cleared++;
  }

  const pct = total ? Math.round((cleared / total) * 100) : 0;
  document.getElementById('scratch-progress').textContent = `Đã cào: ${Math.min(100, pct)}%`;

  if (pct >= 58) {
    scratchRevealed = true;
    canvas.classList.add('revealed');
    document.getElementById('scratch-progress').textContent = '✅ Đã mở khóa bí mật!';
    document.getElementById('voucher-code').classList.remove('hidden');
    if (currentScratchVoucher) {
      lastVoucher = currentScratchVoucher;
      renderVipTicketPreview();
      playSfx('chime');
      launchConfetti(95);
      showToast(`🎉 Trúng đặc quyền: ${currentScratchVoucher.title}!`);
    }
  }
}

/* ==========================================================================
   MINI-GAME 10S: "NÉ DEADLINE, HỨNG BẰNG ĐỎ"
   ========================================================================== */
function loadGameBest() {
  try {
    const n = parseInt(localStorage.getItem(KEYS.gameBest) || '0', 10);
    return Number.isNaN(n) ? 0 : n;
  } catch (_) {
    return 0;
  }
}

function saveGameBest(val) {
  try {
    localStorage.setItem(KEYS.gameBest, String(val));
  } catch (_) {}
}

let gameState = {
  w: 600,
  h: 300,
  playerX: 300,
  targetX: 300,
  score: 0,
  timeLeft: 10,
  items: [],
  popups: [],
  spawnTimer: 0,
  lastTs: 0,
  keys: { left: false, right: false }
};

function initDeadlineGame() {
  const canvas = document.getElementById('game-canvas');
  const startBtn = document.getElementById('btn-game-start');
  const bestEl = document.getElementById('game-best');
  if (!canvas || !startBtn) return;

  bestEl.textContent = String(gameBestScore);

  startBtn.addEventListener('click', startDeadlineGame);

  // Pointer drag control (mobile & desktop)
  let dragging = false;
  const moveToPointer = (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    gameState.targetX = Math.max(28, Math.min(gameState.w - 28, x));
  };

  canvas.addEventListener('pointerdown', (e) => {
    if (!gameRunning) return;
    dragging = true;
    moveToPointer(e);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!gameRunning) return;
    if (dragging || e.pointerType === 'mouse') {
      moveToPointer(e);
    }
  });
  window.addEventListener('pointerup', () => { dragging = false; });

  // Keyboard arrow keys
  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') gameState.keys.left = true;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') gameState.keys.right = true;
  });
  window.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') gameState.keys.left = false;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') gameState.keys.right = false;
  });

  window.addEventListener('resize', () => {
    if (document.getElementById('stage-invite').classList.contains('active')) {
      resizeGameCanvas();
    }
  });
}

function resizeGameCanvas() {
  const canvas = document.getElementById('game-canvas');
  const wrap = canvas ? canvas.parentElement : null;
  if (!canvas || !wrap) return;
  const w = wrap.clientWidth;
  const h = wrap.clientHeight;
  if (!w || !h) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  gameState.w = w;
  gameState.h = h;
  gameState.playerX = Math.max(28, Math.min(w - 28, gameState.playerX || w / 2));
  gameState.targetX = Math.max(28, Math.min(w - 28, gameState.targetX || w / 2));

  if (!gameRunning) drawGameFrame();
}

function stopDeadlineGame() {
  gameRunning = false;
  if (gameRafId) {
    cancelAnimationFrame(gameRafId);
    gameRafId = null;
  }
}

function startDeadlineGame() {
  stopDeadlineGame();
  resizeGameCanvas();

  const overlay = document.getElementById('game-overlay');
  overlay.classList.add('hidden');

  gameState.score = 0;
  gameState.timeLeft = 10;
  gameState.items = [];
  gameState.popups = [];
  gameState.spawnTimer = 0.05;
  gameState.playerX = gameState.w / 2;
  gameState.targetX = gameState.w / 2;
  gameState.lastTs = performance.now();
  gameRunning = true;

  document.getElementById('game-score').textContent = '0';
  document.getElementById('game-time').textContent = '10.0';
  playSfx('pop');

  const loop = (ts) => {
    if (!gameRunning) return;
    const dt = Math.min(0.05, Math.max(0.001, (ts - gameState.lastTs) / 1000));
    gameState.lastTs = ts;

    updateGame(dt);
    drawGameFrame();

    if (gameState.timeLeft <= 0) {
      finishDeadlineGame();
      return;
    }
    gameRafId = requestAnimationFrame(loop);
  };

  gameRafId = requestAnimationFrame(loop);
}

function updateGame(dt) {
  gameState.timeLeft = Math.max(0, gameState.timeLeft - dt);
  document.getElementById('game-time').textContent = gameState.timeLeft.toFixed(1);

  // Keyboard move
  const speed = 380;
  if (gameState.keys.left) gameState.targetX -= speed * dt;
  if (gameState.keys.right) gameState.targetX += speed * dt;
  gameState.targetX = Math.max(28, Math.min(gameState.w - 28, gameState.targetX));

  // Smooth follow
  gameState.playerX += (gameState.targetX - gameState.playerX) * Math.min(1, dt * 16);

  // Spawn items
  gameState.spawnTimer -= dt;
  if (gameState.spawnTimer <= 0) {
    gameState.spawnTimer = 0.36 + Math.random() * 0.22;
    const r = Math.random();
    let spec;
    if (r < 0.34) spec = { icon: '🎓', pts: 2, good: true, speed: 145 + Math.random() * 65 };
    else if (r < 0.62) spec = { icon: '🧋', pts: 1, good: true, speed: 130 + Math.random() * 55 };
    else if (r < 0.82) spec = { icon: '💣', pts: -2, good: false, speed: 165 + Math.random() * 85 };
    else spec = { icon: '🍜', pts: -1, good: false, speed: 140 + Math.random() * 70 };

    gameState.items.push({
      x: 24 + Math.random() * Math.max(20, gameState.w - 48),
      y: -26,
      ...spec
    });
  }

  const py = gameState.h - 42;
  const wrap = document.getElementById('game-canvas').parentElement;

  for (let i = gameState.items.length - 1; i >= 0; i--) {
    const it = gameState.items[i];
    it.y += it.speed * dt;

    // Catch check
    if (Math.abs(it.x - gameState.playerX) < 36 && Math.abs(it.y - py) < 30) {
      gameState.score += it.pts;
      document.getElementById('game-score').textContent = String(gameState.score);
      gameState.popups.push({
        x: it.x,
        y: py - 24,
        text: it.pts > 0 ? `+${it.pts}` : `${it.pts}`,
        color: it.pts > 0 ? '#16A34A' : '#DC2626',
        alpha: 1
      });
      if (it.good) {
        playSfx('pop');
      } else {
        playSfx('boing');
        wrap.classList.remove('hit-shake');
        void wrap.offsetWidth;
        wrap.classList.add('hit-shake');
      }
      gameState.items.splice(i, 1);
      continue;
    }

    if (it.y > gameState.h + 36) {
      gameState.items.splice(i, 1);
    }
  }

  for (let i = gameState.popups.length - 1; i >= 0; i--) {
    const p = gameState.popups[i];
    p.y -= 48 * dt;
    p.alpha -= 1.5 * dt;
    if (p.alpha <= 0) gameState.popups.splice(i, 1);
  }
}

function drawGameFrame() {
  const canvas = document.getElementById('game-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const { w, h, playerX, items, popups } = gameState;

  ctx.clearRect(0, 0, w, h);

  // Ground strip
  ctx.fillStyle = '#F5B700';
  ctx.fillRect(0, h - 18, w, 18);
  ctx.strokeStyle = '#182238';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, h - 18);
  ctx.lineTo(w, h - 18);
  ctx.stroke();

  // Falling items
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '30px "Apple Color Emoji", "Segoe UI Emoji", sans-serif';
  items.forEach((it) => {
    ctx.fillText(it.icon, it.x, it.y);
  });

  // Player (graduation basket / Cường Lê badge)
  const py = h - 42;
  ctx.fillStyle = '#182238';
  ctx.beginPath();
  ctx.roundRect(playerX - 30, py - 14, 60, 32, 12);
  ctx.fill();
  ctx.strokeStyle = '#F5B700';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.font = '24px "Apple Color Emoji", "Segoe UI Emoji", sans-serif';
  ctx.fillText('😎', playerX, py + 2);

  // Floating score popups
  ctx.font = '800 18px "Be Vietnam Pro", sans-serif';
  popups.forEach((p) => {
    ctx.save();
    ctx.globalAlpha = Math.max(0, p.alpha);
    ctx.fillStyle = p.color;
    ctx.fillText(p.text, p.x, p.y);
    ctx.restore();
  });
}

function finishDeadlineGame() {
  stopDeadlineGame();

  const score = gameState.score;
  let isNewBest = false;
  if (score > gameBestScore) {
    gameBestScore = score;
    saveGameBest(gameBestScore);
    document.getElementById('game-best').textContent = String(gameBestScore);
    isNewBest = true;
    renderVipTicketPreview();
  }

  let emoji = '😂';
  let rank = 'Cú Đêm Quen Thuộc';
  if (score >= 16) {
    emoji = '👑';
    rank = 'Thần Né Deadline';
  } else if (score >= 10) {
    emoji = '🔥';
    rank = 'Kẻ Gánh Team Mùa Thi';
  } else if (score >= 4) {
    emoji = '🎓';
    rank = 'Sinh Viên Vượt Khó';
  }

  document.getElementById('game-overlay-emoji').textContent = emoji;
  document.getElementById('game-overlay-title').textContent = `${score} điểm — ${rank}!`;
  document.getElementById('game-overlay-desc').textContent = isNewBest
    ? `Kỷ lục mới (${score} điểm)! Đã tự động cập nhật lên Vé VIP để bạn khoe hội bạn thân!`
    : `Kỷ lục hiện tại của bạn: ${gameBestScore} điểm. Chơi lại xem phá kỷ lục nổi không!`;
  document.getElementById('btn-game-start').textContent = '🔁 Chơi lại 10s nữa!';
  document.getElementById('game-overlay').classList.remove('hidden');

  playSfx('fanfare');
  if (score >= 8) launchConfetti(85);
}

/* ==========================================================================
   SIGNATURE PAD + PNG VIP TICKET GENERATOR
   ========================================================================== */
function initVipTicket() {
  const sigCanvas = document.getElementById('signature-canvas');
  const clearBtn = document.getElementById('btn-sig-clear');
  const genBtn = document.getElementById('btn-generate-vip');
  const dlBtn = document.getElementById('btn-download-vip');
  const nameInput = document.getElementById('vip-name-input');
  if (!sigCanvas) return;

  let drawing = false;
  let lastPt = null;

  const getPt = (e) => {
    const rect = sigCanvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  sigCanvas.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    drawing = true;
    lastPt = getPt(e);
    sigHasInk = true;
    document.getElementById('sig-placeholder').classList.add('hidden');
    try { sigCanvas.setPointerCapture(e.pointerId); } catch (_) {}
    const ctx = sigCanvas.getContext('2d');
    ctx.beginPath();
    ctx.arc(lastPt.x, lastPt.y, 1.5, 0, Math.PI * 2);
    ctx.fillStyle = '#182238';
    ctx.fill();
  });

  sigCanvas.addEventListener('pointermove', (e) => {
    if (!drawing) return;
    e.preventDefault();
    const pt = getPt(e);
    const ctx = sigCanvas.getContext('2d');
    ctx.strokeStyle = '#182238';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(lastPt.x, lastPt.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
    lastPt = pt;
  });

  const endDraw = () => {
    if (!drawing) return;
    drawing = false;
    lastPt = null;
    renderVipTicketPreview();
  };

  sigCanvas.addEventListener('pointerup', endDraw);
  sigCanvas.addEventListener('pointercancel', endDraw);

  clearBtn.addEventListener('click', () => {
    const ctx = sigCanvas.getContext('2d');
    ctx.clearRect(0, 0, sigCanvas.width, sigCanvas.height);
    sigHasInk = false;
    document.getElementById('sig-placeholder').classList.remove('hidden');
    playSfx('pop');
    renderVipTicketPreview();
  });

  nameInput.addEventListener('input', () => renderVipTicketPreview());

  genBtn.addEventListener('click', () => {
    renderVipTicketPreview();
    playSfx('chime');
    launchConfetti(70);
    showToast('Đã xuất Vé VIP mang tên bạn! Bấm tải ảnh hoặc chụp màn hình khoe Story nha 🎫');
  });

  dlBtn.addEventListener('click', downloadVipTicket);

  window.addEventListener('resize', () => {
    if (document.getElementById('stage-invite').classList.contains('active')) {
      resizeSignatureCanvas();
    }
  });
}

function resizeSignatureCanvas() {
  const sigCanvas = document.getElementById('signature-canvas');
  const wrap = sigCanvas ? sigCanvas.parentElement : null;
  if (!sigCanvas || !wrap) return;
  const w = wrap.clientWidth;
  const h = wrap.clientHeight;
  if (!w || !h) return;

  if (sigInitialized && sigCanvas.width === Math.round(w * Math.min(window.devicePixelRatio || 1, 2))) {
    return;
  }

  // Preserve ink if resizing after drawing
  let snapshot = null;
  if (sigHasInk && sigCanvas.width > 0) {
    snapshot = sigCanvas.toDataURL();
  }

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  sigCanvas.width = Math.round(w * dpr);
  sigCanvas.height = Math.round(h * dpr);
  const ctx = sigCanvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  sigInitialized = true;

  if (snapshot) {
    const img = new Image();
    img.onload = () => ctx.drawImage(img, 0, 0, w, h);
    img.src = snapshot;
  }
}

function wrapCanvasText(ctx, text, maxWidth) {
  const raw = String(text || '').trim();
  if (!raw) return [''];
  const words = raw.split(/\s+/);
  const lines = [];
  let current = '';

  const pushLongWord = (word) => {
    let chunk = '';
    for (const ch of word) {
      if (chunk && ctx.measureText(chunk + ch).width > maxWidth) {
        lines.push(chunk);
        chunk = ch;
      } else {
        chunk += ch;
      }
    }
    return chunk;
  };

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
      continue;
    }
    if (current) {
      lines.push(current);
      current = '';
    }
    if (ctx.measureText(word).width <= maxWidth) {
      current = word;
    } else {
      current = pushLongWord(word);
    }
  }
  if (current) lines.push(current);
  return lines.length ? lines : [''];
}

function renderVipTicketPreview() {
  const canvas = document.getElementById('vip-ticket-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = 900;
  const tearX = 610;
  const leftX = 56;
  const leftMaxW = tearX - leftX - 24; // 530px

  // Read live guest info (full text, no truncation)
  const nameVal = (
    (document.getElementById('vip-name-input') && document.getElementById('vip-name-input').value.trim()) ||
    guestNameFromUrl ||
    'Khách Mời Danh Dự'
  );
  const dateText = config.dateDisplay || '';
  const venueText = config.venueName || '';
  const voucherLabel = lastVoucher ? `${lastVoucher.emoji} ${lastVoucher.code}` : 'Chưa cào thẻ';
  const gameLabel = gameBestScore > 0 ? `${gameBestScore} điểm` : 'Chưa chơi';

  // Measure guest name wrapping (step font size gently for very long names)
  let nameFontSize = 38;
  ctx.font = `800 ${nameFontSize}px "Be Vietnam Pro", sans-serif`;
  let nameLines = wrapCanvasText(ctx, nameVal, leftMaxW);
  if (nameLines.length > 2) {
    nameFontSize = 30;
    ctx.font = `800 ${nameFontSize}px "Be Vietnam Pro", sans-serif`;
    nameLines = wrapCanvasText(ctx, nameVal, leftMaxW);
  }
  const nameLineH = Math.round(nameFontSize * 1.24);
  const nameStartY = 180;
  const nameBottomY = nameStartY + (nameLines.length - 1) * nameLineH + nameFontSize * 0.55;

  // Measure THỜI GIAN & ĐỊA ĐIỂM wrapping
  const dateColX = leftX;
  const dateMaxW = 212;
  const venueColX = 286;
  const venueMaxW = tearX - venueColX - 24; // 300px

  const infoLabelY = Math.max(232, nameBottomY + 26);
  const infoStartY = infoLabelY + 28;
  const infoLineH = 25;

  ctx.font = '700 18px "Be Vietnam Pro", sans-serif';
  const dateLines = wrapCanvasText(ctx, dateText, dateMaxW);
  const venueLines = wrapCanvasText(ctx, venueText, venueMaxW);
  const maxInfoLines = Math.max(dateLines.length, venueLines.length);
  const infoBottomY = infoStartY + (maxInfoLines - 1) * infoLineH + 14;

  // Dynamic Y positions for badges, footer & total canvas height
  const badgesY = Math.max(302, infoBottomY + 26);
  const footerY = badgesY + 102;
  const H = Math.max(460, footerY + 54);

  if (canvas.width !== W) canvas.width = W;
  if (canvas.height !== H) canvas.height = H;

  // Background
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#FFFBF2';
  ctx.fillRect(0, 0, W, H);

  // Outer Navy Frame
  ctx.fillStyle = '#182238';
  ctx.beginPath();
  ctx.roundRect(14, 14, W - 28, H - 28, 28);
  ctx.fill();

  // Inner Cream Boarding Pass
  ctx.fillStyle = '#FFFBF2';
  ctx.beginPath();
  ctx.roundRect(26, 26, W - 52, H - 52, 22);
  ctx.fill();

  // Top Gold Header Band
  ctx.fillStyle = '#F5B700';
  ctx.beginPath();
  ctx.roundRect(26, 26, W - 52, 78, [22, 22, 0, 0]);
  ctx.fill();

  ctx.strokeStyle = '#182238';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(26, 104);
  ctx.lineTo(W - 26, 104);
  ctx.stroke();

  // Header Text
  ctx.fillStyle = '#182238';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = '800 24px "Be Vietnam Pro", sans-serif';
  ctx.fillText(`🎓 VÉ KHÁCH MỜI VIP • LỄ TRAO BẰNG KỸ SƯ ${config.hostName.toUpperCase()}`, 52, 65);

  ctx.textAlign = 'right';
  ctx.font = '800 18px ui-monospace, Menlo, monospace';
  ctx.fillText('#CL-2026', W - 52, 65);

  // Dashed Ticket Tear Line
  ctx.save();
  ctx.setLineDash([10, 9]);
  ctx.strokeStyle = '#94A3B8';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(tearX, 118);
  ctx.lineTo(tearX, H - 40);
  ctx.stroke();
  ctx.restore();

  // Left Details: Guest Name (wrapped)
  ctx.textAlign = 'left';
  ctx.fillStyle = '#64748B';
  ctx.font = '700 15px "Be Vietnam Pro", sans-serif';
  ctx.fillText('KHÁCH MỜI', leftX, 140);

  ctx.fillStyle = '#182238';
  ctx.font = `800 ${nameFontSize}px "Be Vietnam Pro", sans-serif`;
  nameLines.forEach((line, idx) => {
    ctx.fillText(line, leftX, nameStartY + idx * nameLineH);
  });

  // Left Details: Date & Venue (wrapped)
  ctx.fillStyle = '#64748B';
  ctx.font = '700 14px "Be Vietnam Pro", sans-serif';
  ctx.fillText('THỜI GIAN', dateColX, infoLabelY);
  ctx.fillText('ĐỊA ĐIỂM', venueColX, infoLabelY);

  ctx.fillStyle = '#182238';
  ctx.font = '700 18px "Be Vietnam Pro", sans-serif';
  dateLines.forEach((line, idx) => {
    ctx.fillText(line, dateColX, infoStartY + idx * infoLineH);
  });
  venueLines.forEach((line, idx) => {
    ctx.fillText(line, venueColX, infoStartY + idx * infoLineH);
  });

  // Stat Badges Row
  const badges = [
    { label: 'CỐ BẤM KHÔNG', value: `${dodgeAttempts} lần`, bg: '#FFE4E6', fg: '#9F1239', x: leftX, w: 165 },
    { label: 'NÉ DEADLINE', value: gameLabel, bg: '#D7F7F3', fg: '#115E59', x: 235, w: 165 },
    { label: 'VOUCHER', value: voucherLabel.slice(0, 14), bg: '#FFF1B8', fg: '#92400E', x: 414, w: 172 }
  ];

  badges.forEach((b) => {
    ctx.fillStyle = b.bg;
    ctx.beginPath();
    ctx.roundRect(b.x, badgesY, b.w, 68, 14);
    ctx.fill();
    ctx.strokeStyle = '#182238';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.fillStyle = b.fg;
    ctx.font = '800 12px "Be Vietnam Pro", sans-serif';
    ctx.fillText(b.label, b.x + 14, badgesY + 21);
    ctx.fillStyle = '#182238';
    ctx.font = '800 17px "Be Vietnam Pro", sans-serif';
    ctx.fillText(b.value, b.x + 14, badgesY + 47);
  });

  // Footer note on left
  ctx.fillStyle = '#475569';
  ctx.font = '600 14px "Be Vietnam Pro", sans-serif';
  ctx.fillText(`✓ Đã xác nhận: ${config.hostName} cực kỳ đẹp trai • Hẹn gặp bạn chụp 100 tấm ảnh!`, leftX, footerY);

  // Right Side: Signature Box & Stamp vertically centered inside ticket body
  const rightContentH = 180 + 22 + 56;
  const sigBoxY = Math.round(104 + (H - 26 - 104 - rightContentH) / 2);
  const stampY = sigBoxY + 180 + 22;

  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.roundRect(tearX + 26, sigBoxY, 210, 180, 16);
  ctx.fill();
  ctx.strokeStyle = '#182238';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#64748B';
  ctx.font = '800 13px "Be Vietnam Pro", sans-serif';
  ctx.fillText('CHỮ KÝ XÁC NHẬN', tearX + 131, sigBoxY + 24);

  const sigCanvas = document.getElementById('signature-canvas');
  if (sigHasInk && sigCanvas && sigCanvas.width > 0) {
    ctx.drawImage(sigCanvas, tearX + 38, sigBoxY + 40, 186, 120);
  } else {
    ctx.fillStyle = '#CBD5E1';
    ctx.font = 'italic 16px "Be Vietnam Pro", sans-serif';
    ctx.fillText('(chưa ký tên)', tearX + 131, sigBoxY + 98);
  }

  // Stamp Seal on right bottom
  ctx.fillStyle = '#ECFDF5';
  ctx.beginPath();
  ctx.roundRect(tearX + 26, stampY, 210, 56, 14);
  ctx.fill();
  ctx.strokeStyle = '#16A34A';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = '#15803D';
  ctx.font = '800 17px "Be Vietnam Pro", sans-serif';
  ctx.fillText('✅ ĐÃ DUYỆT VIP', tearX + 131, stampY + 30);
}

function downloadVipTicket() {
  renderVipTicketPreview();
  const canvas = document.getElementById('vip-ticket-canvas');
  if (!canvas) return;
  try {
    const link = document.createElement('a');
    link.download = 've-vip-tot-nghiep-cuong-le.png';
    link.href = canvas.toDataURL('image/png');
    document.body.appendChild(link);
    link.click();
    link.remove();
    playSfx('chime');
    showToast('Đã tải ảnh Vé VIP (.png)! Gửi Zalo hoặc đăng Story ngay nha ✨');
  } catch (_) {
    showToast('Bạn có thể nhấn giữ ảnh vé để lưu hoặc chụp màn hình nhé!');
  }
}

/* ==========================================================================
   HEARTFELT LETTER MODAL ("THÔI, KHÔNG ĐÙA NỮA…")
   ========================================================================== */
function initHeartfeltModal() {
  const modal = document.getElementById('heartfelt-modal');
  const openBtn = document.getElementById('btn-open-heartfelt');
  const closeBtn = document.getElementById('btn-close-heartfelt');
  const okBtn = document.getElementById('btn-heartfelt-ok');
  const backdrop = document.getElementById('heartfelt-backdrop');
  if (!modal || !openBtn) return;

  const open = () => {
    renderHeartfeltLetter();
    modal.classList.remove('hidden');
    playSfx('chime');
  };
  const close = () => {
    modal.classList.add('hidden');
  };

  openBtn.addEventListener('click', open);
  closeBtn.addEventListener('click', close);
  okBtn.addEventListener('click', () => {
    close();
    showToast('Cảm ơn bạn thật nhiều 💛 Hẹn gặp hôm đó nha!');
  });
  backdrop.addEventListener('click', close);
}

function renderHeartfeltLetter(override = null) {
  const titleEl = document.getElementById('heartfelt-title');
  const greeting = document.getElementById('heartfelt-greeting');
  const body = document.getElementById('heartfelt-body');
  if (!greeting || !body) return;

  const activeName = override ? (override.name || '') : guestNameFromUrl;
  const activeRole = override && override.role ? override.role : guestRoleFromUrl;
  const activeNote = override ? (override.note || '') : guestNoteFromUrl;
  const preset = LETTER_PRESETS[activeRole] || LETTER_PRESETS.default;

  if (titleEl) {
    titleEl.textContent = preset.title || 'Cảm ơn vì đã ở đây';
  }

  if (activeName) {
    if (activeRole === 'teacher') {
      greeting.textContent = `Kính gửi ${activeName},`;
    } else {
      greeting.textContent = `${activeName} ${preset.greetingSuffix || 'thân mến,'}`;
    }
  } else {
    greeting.textContent = preset.fallbackGreeting || 'Bạn thân mến,';
  }

  let paragraphs;
  if (activeNote && activeNote.trim()) {
    paragraphs = activeNote
      .split(/\n+/)
      .map((line) => line.trim())
      .filter(Boolean);
  } else if (Array.isArray(preset.paragraphs) && preset.paragraphs.length) {
    paragraphs = preset.paragraphs;
  } else if (Array.isArray(config.heartfeltLetter) && config.heartfeltLetter.length) {
    paragraphs = config.heartfeltLetter;
  } else {
    paragraphs = DEFAULT_CONFIG.heartfeltLetter;
  }

  body.innerHTML = paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('');
}
