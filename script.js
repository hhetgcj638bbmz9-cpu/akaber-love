// =========================================================
// إعداد الاسم: تقدر تغير "حبيبك" لاسمك مباشرة هنا أو من زر "اكتب اسمك" في الموقع
// =========================================================
const DEFAULT_MY_NAME = "محمد";
const STORAGE_KEY_NAME = "akaber_love_partner_name";
const STORAGE_KEY_COUPONS = "akaber_claimed_coupons";

// تاريخ بداية الكلام بينا: الأحد 27 / 11 / 2026
const LOVE_START_DATE = new Date(2026, 10, 27, 0, 0, 0);

// =========================================================
// إدارة الاسم وتحديثه في كل الموقع
// =========================================================
function getPartnerName() {
  const params = new URLSearchParams(window.location.search);
  const urlName = params.get("name")?.trim();
  if (urlName) {
    localStorage.setItem(STORAGE_KEY_NAME, urlName);
    return urlName;
  }
  return localStorage.getItem(STORAGE_KEY_NAME) || DEFAULT_MY_NAME;
}

function applyPartnerName(name) {
  const cleanName = (name || "").trim() || DEFAULT_MY_NAME;
  document.querySelectorAll(".my-name-text").forEach((el) => {
    el.textContent = cleanName;
  });
  const myBdayEl = document.getElementById("my-bday-countdown");
  if (myBdayEl) {
    myBdayEl.textContent = getNextBirthdayInfo(3, 3, `${cleanName} (٣/٣)`);
  }
  return cleanName;
}

// =========================================================
// جمل متغيرة بتأثير الآلة الكاتبة
// =========================================================
const HERO_PHRASES = [
  "من يوم الأحد ٢٧ / ١١ / ٢٠٢٦ وأنتِ نبض قلبي…",
  "قمر اتولد يوم ٢٥ / ٧ / ٢٠٠٩ عشان ينوّر عمري…",
  "ضحكتك وحدها بتخلّي الدنيا كلها جنة…",
  "أكابر… اسم محفور بالدهب جوه روحي ♥"
];

function initTypewriter() {
  const el = document.getElementById("hero-typewriter");
  if (!el) return;
  let phraseIdx = 0;
  let charIdx = 0;
  let deleting = false;

  function tick() {
    const current = HERO_PHRASES[phraseIdx];
    if (!deleting) {
      charIdx++;
      el.textContent = current.slice(0, charIdx);
      if (charIdx >= current.length) {
        deleting = true;
        setTimeout(tick, 2200);
        return;
      }
      setTimeout(tick, 55);
    } else {
      charIdx--;
      el.textContent = current.slice(0, charIdx);
      if (charIdx <= 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % HERO_PHRASES.length;
        setTimeout(tick, 380);
        return;
      }
      setTimeout(tick, 28);
    }
  }
  tick();
}

// =========================================================
// رسايل الحب الطويلة لـ أكابر
// =========================================================
const LOVE_LETTERS = [
  {
    title: "من يوم الأحد ٢٧ / ١١ / ٢٠٢٦… وحياتي اتغيرت",
    paragraphs: [
      "حبيبتي الغالية أكابر،",
      "عارفة؟ قبل يوم الأحد ٢٧ نوفمبر ٢٠٢٦، الأيام كانت شبه بعضها… لحد ما دخلتي حياتي ومن أول كلمة بينا وأنا حاسس إن الدنيا كلها بتضحكلي.",
      "فيكي طيبة وهدوء وجمال بيخلي الواحد ينسى أي تعب بمجرد ما يقرأ كلمة منك أو يطمن عليكي. وجودك في يومي مش مجرد صدفة حلوة، ده أحلى قدر كتبهولي ربنا.",
      "كل اللي بتمناه إني أفضل دايمًا سبب ضحكتك، وأقرب حد لقلبك، وأمانك في كل وقت."
    ]
  },
  {
    title: "ضحكتك يا أكابر… دنيتي التانية",
    paragraphs: [
      "أكابر يا ست البنات،",
      "لو حد سألني إيه أكتر حاجة بتخطف قلبي فيكي، هقوله ضحكتك وطريقتك في الكلام، وتفاصيلك الصغيرة اللي يمكن أنتِ نفسك مش واخدة بالك قد إيه هي ساحرة.",
      "لما بتفرحي الدنيا بتنوّر، ولما بتسكتي بحس إني عايز أعمل أي حاجة في الدنيا عشان أرجّع البسمة لوشك تاني.",
      "أنتِ مش بنت عادية… أنتِ القمر اللي اتولد يوم ٢٥ / ٧ / ٢٠٠٩ عشان ييجي ينور عمري كله."
    ]
  },
  {
    title: "أمان قلبي وروحي",
    paragraphs: [
      "يا أجمل أكابر في الكون،",
      "يمكن نكون اتولدنا في نفس السنة ٢٠٠٩ — أنا في ٣ مارس وأنتِ في ٢٥ يوليو — بس قلبي كان مستنيكي طول السنين دي عشان يكتمل بيكي.",
      "معاكي بحس إني على طبيعتي، مبسوط من غير سبب، ومطمن لمجرد وجود اسمك في يومي. أنتِ راحتي لما الدنيا تضيق، وأول شخص ييجي على بالي في كل لحظة حلوة.",
      "ربنا يخليكي ليا وما يحرمنيش منك ولا من حلاوة روحك أبدًا."
    ]
  },
  {
    title: "وعد العمر كله ليكي",
    paragraphs: [
      "أميرتي أكابر،",
      "أوعدك قدام قلبي وقدام كل حرف كتبته هنا إني هفضل أصونك وأحترمك وأحبك كل يوم أكتر من اللي قبله.",
      "أوعدك أسمعك لما تحكي، وأطمنك لما تقلقي، وأفضل ماسك في إيدك ومكمل معاكي مهما عدى الوقت.",
      "من يوم الأحد ٢٧ / ١١ / ٢٠٢٦ لآخر العمر… أنتِ اختياري الأول والأخير."
    ]
  }
];

// =========================================================
// برطمان الكلام الحلو (٢٤ رسالة)
// =========================================================
const JAR_MESSAGES = [
  "أنتِ مش بس حبيبتي يا أكابر… أنتِ دعوة حلوة استجابت ليّ من السما.",
  "من يوم الأحد ٢٧/١١/٢٠٢٦ وأنا كل يوم بكتشف سبب جديد يخليني أحبك أكتر.",
  "اسمك لوحده لما بيتقال قلبي بيدق بسرعة ووشي بيبتسم لوحده.",
  "كل بنات الدنيا كوم… وأنتِ يا أكابر كوم تاني لوحدك في قلبي.",
  "لو كان بإيدي أهديكي السما والنجوم، كنت حطيتهم تحت رجليكي وبرضو قليل عليكي.",
  "٢٥ / ٧ / ٢٠٠٩ مكنش مجرد يوم ميلادك، ده اليوم اللي اتولدت فيه فرحتي.",
  "وجودك في حياتي خلّى كل حاجة بسيطة ليها معنى وطعم تاني.",
  "أنا بحبك مش عشان حاجة، أنا بحبك عشان أنتِ أكابر… وبس!",
  "لما بتكلميني بحس إن الوقت بيجري وببقى نفسي اليوم يقف عند كلامنا.",
  "أنتِ أحلى صدفة، وأجمل اختيار، وأغلى نعمة في حياتي كلها.",
  "ضحكتك هي الموسيقى المفضلة عندي في الدنيا كلها.",
  "في عيونك أمان ملقتهوش في أي مكان تاني في العالم.",
  "ربنا يجمعني بيكي دايمًا على خير ويكتب لنا أحلى أيام سوا.",
  "حتى لو يومي كان صعب، رسالة واحدة منك بتصلّح كل حاجة.",
  "أنتِ في قلبي مكانك ثابت، لا بيتغيّر ولا حد يقدر يقرّب منه.",
  "بحب اهتمامك، وبحب طيبتك، وبحب كل تفصيلة بتخليكي مختلفة عن الكل.",
  "اتولدنا في ٢٠٠٩، واتقابلنا في ٢٠٢٦، وهنفضل مع بعض طول العمر إن شاء الله.",
  "كل ما تبتسمي يا أكابر، افتكري إن في واحد بيعشق البسمة دي.",
  "قلبي اللي اتولد في ٣ / ٣ / ٢٠٠٩ بقى بيتك ومكانك للأبد.",
  "أنتِ أول واحدة في بالي أول ما أصحى، وآخر دعوة بدعيها قبل ما أنام.",
  "جمالك مش بس في ملامحك… جمالك في روحك النقية اللي تخطف أي قلب.",
  "مهما قلت كلام حلو، عمره ما هيوصف ربع اللي جوايا ليكي.",
  "أوعدك أكون دايمًا السند والضهر اللي عمرك ما تخافي وأنتِ معاه.",
  "بحبك يا أكابر… حب يكفي الدنيا ويزيد ♥"
];

// =========================================================
// رسائل كارت الكشط السرية
// =========================================================
const SCRATCH_SECRETS = [
  "يا أكابر… لو الدنيا كلها اتغيرت، إنتي الحاجة الوحيدة اللي عمري ما أفرط فيها أبدًا، بحبك فوق كل كلام وفوق كل وصف! ♥",
  "سر صغير ليكي: كل مرة بسمع صوتك أو أشوف اسمك، قلبي بيفرح كأنه أول يوم اتكلمنا فيه في ٢٧ / ١١ / ٢٠٢٦ ✨",
  "أنتِ أجمل هدية اتولدت في ٢٥ / ٧ / ٢٠٠٩ عشان تكون نور حياتي كلها 👑💖",
  "وعد من قلبي: هفضل سندك وضحكتك وأمانك العمر كله يا أحلى أكابر في الكون 💍♥"
];

// =========================================================
// أسباب حبي ليكي (كروت ٣D تتقلب)
// =========================================================
const LOVE_REASONS = [
  { emoji: "🌸", title: "رقتك وجمالك", text: "جمالك هادي وراقي يأسر العين والقلب من أول نظرة يا أكابر." },
  { emoji: "✨", title: "ضحكتك الساحرة", text: "أجمل صوت وأحلى طاقة إيجابية في الدنيا بتطلع مع ضحكتك." },
  { emoji: "🤍", title: "طيبة قلبك", text: "قلبك أبيض وحنين، وبيخاف على اللي بيحبهم بصدق ونقاء." },
  { emoji: "🌙", title: "راحتي معاكي", text: "معاكي الكلام مبيخلصش، والسكوت نفسه بيكون مريح ومليان دفء." },
  { emoji: "🎀", title: "تفاصيلك الصغيرة", text: "طريقتك، أسلوبك، وكلامك التلقائي بيخلوني أعشقك أكتر كل ساعة." },
  { emoji: "💍", title: "إنك اختياري الوحيد", text: "من يوم ٢٧ / ١١ / ٢٠٢٦ وأنا متأكد إن مفيش غيرك يملى قلبي." }
];

// =========================================================
// كوبونات الدلع
// =========================================================
const LOVE_COUPONS = [
  { id: "call", icon: "📞", title: "مكالمة مفتوحة وقت ما تحبي", desc: "أسيب أي حاجة في إيدي وأسمعك مهما كانت الساعة كام." },
  { id: "flirt", icon: "🌹", title: "جرعة كلام حلو ودلع", desc: "تطلبي الكوبون ده وأكتبلك أحلى غزل يخلّي خدودك تحمرّ." },
  { id: "listen", icon: "🫂", title: "طبطبة وأمان وقت الزعل", desc: "ممنوع تنامي زعلانة أبدًا، أنا هنا عشان أراضيكي." },
  { id: "gift", icon: "🎁", title: "مفاجأة على ذوقك", desc: "كوبون مفتوح لمفاجأة حلوة تفرح قلبك يا أجمل أكابر." }
];

// =========================================================
// أمنيات السماء والفوانيس
// =========================================================
const SKY_WISHES = [
  "ضحكة ما تفارقش وشك أبدًا يا أكابر",
  "نفضل سوا طول العمر",
  "كل أحلامك تتحقق قدام عينيك",
  "ربنا يحميكي ويبعد عنك أي زعل",
  "نحتفل بذكرى ٢٧/١١ كل سنة سوا",
  "قلبي وقلبك دايمًا على نفس النبضة",
  "أيامنا الجاية كلها سعادة وفرح",
  "تفضلي دايمًا أميرتي وأغلى الناس"
];

// =========================================================
// ألعاب نارية للقلوب والشرر الذهبي
// =========================================================
const fxParticles = [];
let fxCtx = null;

function initFxCanvas() {
  const canvas = document.getElementById("fx-canvas");
  fxCtx = canvas.getContext("2d");
  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener("resize", resize);

  function loop() {
    fxCtx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = fxParticles.length - 1; i >= 0; i--) {
      const p = fxParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.08;
      p.alpha -= 0.015;
      if (p.alpha <= 0) {
        fxParticles.splice(i, 1);
        continue;
      }
      fxCtx.save();
      fxCtx.globalAlpha = p.alpha;
      fxCtx.font = `${p.size}px serif`;
      fxCtx.fillStyle = p.color;
      fxCtx.fillText(p.char, p.x, p.y);
      fxCtx.restore();
    }
    requestAnimationFrame(loop);
  }
  loop();
}

function launchFireworks(x, y, count = 28) {
  const chars = ["♥", "💖", "✨", "❀", "✦"];
  const colors = ["#ff7597", "#ebd089", "#ffb3c6", "#ffffff", "#e86f8c"];
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
    const speed = 2.5 + Math.random() * 5.8;
    fxParticles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2.3,
      size: 14 + Math.random() * 14,
      char: chars[Math.floor(Math.random() * chars.length)],
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1
    });
  }
}

// =========================================================
// مكعب الذكريات ٣D التفاعلي
// =========================================================
function initLoveCube() {
  const cube = document.getElementById("love-cube");
  const btns = document.querySelectorAll(".cube-btn");
  if (!cube) return;

  let rotX = -12;
  let rotY = 20;
  let autoSpin = true;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;

  function applyRotation() {
    cube.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
  }

  function autoLoop() {
    if (autoSpin && !dragging) {
      rotY += 0.35;
      applyRotation();
    }
    requestAnimationFrame(autoLoop);
  }
  autoLoop();

  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      autoSpin = false;
      const [x, y] = btn.dataset.rot.split(",").map(Number);
      rotX = x;
      rotY = y;
      applyRotation();
      btns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  cube.addEventListener("pointerdown", (e) => {
    dragging = true;
    autoSpin = false;
    lastX = e.clientX;
    lastY = e.clientY;
    cube.setPointerCapture(e.pointerId);
  });

  cube.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    rotY += dx * 0.6;
    rotX -= dy * 0.6;
    lastX = e.clientX;
    lastY = e.clientY;
    applyRotation();
  });

  cube.addEventListener("pointerup", () => {
    dragging = false;
  });
}

// =========================================================
// بطاقة اكشطي المفاجأة بالكانفاس
// =========================================================
function initScratchCard() {
  const card = document.getElementById("scratch-card");
  const canvas = document.getElementById("scratch-canvas");
  const secretEl = document.getElementById("scratch-secret-text");
  const resetBtn = document.getElementById("reset-scratch-btn");
  if (!canvas || !card) return;

  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  let isDrawing = false;
  let revealed = false;
  let secretIdx = 0;

  function paintFoil() {
    revealed = false;
    canvas.classList.remove("done");
    const rect = card.getBoundingClientRect();
    canvas.width = Math.max(300, Math.floor(rect.width));
    canvas.height = Math.max(200, Math.floor(rect.height));

    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, "#d4a64c");
    grad.addColorStop(0.35, "#f7dc96");
    grad.addColorStop(0.7, "#d9829d");
    grad.addColorStop(1, "#b8822c");
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // زخرفة نجوم خفيفة على الكارت
    ctx.fillStyle = "rgba(255, 255, 255, 0.25)";
    for (let i = 0; i < 24; i++) {
      ctx.font = "16px serif";
      ctx.fillText("✦", Math.random() * canvas.width, Math.random() * canvas.height);
    }

    ctx.fillStyle = "#4a0e25";
    ctx.font = "bold 22px Cairo, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("🎁 امسحي هنا واكشفي مفاجأة أكابر ✨", canvas.width / 2, canvas.height / 2);
  }

  function scratchAt(clientX, clientY) {
    if (revealed) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.fill();
  }

  function checkProgress() {
    if (revealed) return;
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let transparent = 0;
    const step = 16;
    for (let i = 3; i < data.length; i += 4 * step) {
      if (data[i] < 128) transparent++;
    }
    const totalSampled = data.length / (4 * step);
    if (transparent / totalSampled > 0.48) {
      revealed = true;
      canvas.classList.add("done");
      const rect = card.getBoundingClientRect();
      launchFireworks(rect.left + rect.width / 2, rect.top + rect.height / 2, 34);
    }
  }

  canvas.addEventListener("pointerdown", (e) => {
    isDrawing = true;
    scratchAt(e.clientX, e.clientY);
  });
  window.addEventListener("pointermove", (e) => {
    if (!isDrawing) return;
    scratchAt(e.clientX, e.clientY);
  });
  window.addEventListener("pointerup", () => {
    if (!isDrawing) return;
    isDrawing = false;
    checkProgress();
  });

  resetBtn.addEventListener("click", () => {
    secretIdx = (secretIdx + 1) % SCRATCH_SECRETS.length;
    secretEl.textContent = SCRATCH_SECRETS[secretIdx];
    paintFoil();
  });

  paintFoil();
  window.addEventListener("resize", () => {
    if (!revealed) paintFoil();
  });
}

// =========================================================
// عدّاد قصة الحب وأعياد الميلاد
// =========================================================
function updateLoveCounter() {
  const now = new Date();
  let diffMs = now.getTime() - LOVE_START_DATE.getTime();
  if (diffMs < 0) diffMs = 0;

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  document.getElementById("days").textContent = days.toLocaleString("ar-EG");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");

  const approxHeartbeats = Math.floor(totalSeconds * 1.25);
  document.getElementById("heartbeats-caption").textContent =
    `تقريبًا ${approxHeartbeats.toLocaleString("ar-EG")} نبضة قلب ليكي من يوم الأحد ٢٧ / ١١ / ٢٠٢٦ لحد دلوقتي ♥`;
}

function getNextBirthdayInfo(month, day, label) {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let next = new Date(now.getFullYear(), month - 1, day);
  if (next < today) {
    next = new Date(now.getFullYear() + 1, month - 1, day);
  }
  const diffDays = Math.round((next - today) / (1000 * 60 * 60 * 24));
  if (diffDays === 0) {
    return `🎉 النهارده عيد ميلاد ${label}! كل سنة وأنت بخير ♥`;
  }
  return `باقي ${diffDays.toLocaleString("ar-EG")} يوم على عيد ميلاد ${label} الجاي ✨`;
}

function updateBirthdayCountdowns() {
  const partnerName = getPartnerName();
  document.getElementById("akaber-bday-countdown").textContent =
    getNextBirthdayInfo(7, 25, "أكابر (٢٥/٧)");
  document.getElementById("my-bday-countdown").textContent =
    getNextBirthdayInfo(3, 3, `${partnerName} (٣/٣)`);
}

// =========================================================
// الرسائل الطويلة وبرطمان الحب
// =========================================================
function renderLetter(index) {
  const letter = LOVE_LETTERS[index];
  document.getElementById("letter-title").textContent = letter.title;
  document.getElementById("letter-body").innerHTML =
    letter.paragraphs.map((p) => `<p>${p}</p>`).join("");

  document.querySelectorAll(".letter-tab").forEach((btn, idx) => {
    btn.classList.toggle("active", idx === index);
  });
}

let currentJarIndex = 0;
function showNextJarMessage() {
  currentJarIndex = (currentJarIndex + 1) % JAR_MESSAGES.length;
  const msgEl = document.getElementById("jar-message");
  const countEl = document.getElementById("jar-counter");

  msgEl.style.opacity = "0";
  msgEl.style.transform = "translateY(8px)";

  setTimeout(() => {
    msgEl.textContent = JAR_MESSAGES[currentJarIndex];
    countEl.textContent = `رسالة ${(currentJarIndex + 1).toLocaleString("ar-EG")} من ${JAR_MESSAGES.length.toLocaleString("ar-EG")}`;
    msgEl.style.opacity = "1";
    msgEl.style.transform = "translateY(0)";
  }, 180);
}

// =========================================================
// كروت ٣D أسباب الحب
// =========================================================
function renderReasons() {
  const grid = document.getElementById("reasons-grid");
  grid.innerHTML = LOVE_REASONS.map(
    (item, i) => `
      <div class="flip-card reveal ${i === 0 ? "flipped" : ""}" tabindex="0" role="button">
        <div class="flip-card-inner">
          <div class="flip-front glass-sheen">
            <span class="reason-emoji">${item.emoji}</span>
            <div class="reason-title">${item.title}</div>
            <span class="reason-hint">اضغطي لقلب الكارت ✨</span>
          </div>
          <div class="flip-back">
            <span class="reason-emoji">${item.emoji}</span>
            <p class="reason-text">${item.text}</p>
          </div>
        </div>
      </div>
    `
  ).join("");

  grid.querySelectorAll(".flip-card").forEach((card) => {
    const flip = () => {
      card.classList.toggle("flipped");
      const rect = card.getBoundingClientRect();
      launchFireworks(rect.left + rect.width / 2, rect.top + rect.height / 2, 12);
    };
    card.addEventListener("click", flip);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        flip();
      }
    });
  });
}

// =========================================================
// كوبونات الدلع
// =========================================================
function renderCoupons() {
  const grid = document.getElementById("coupons-grid");
  let claimed = [];
  try {
    claimed = JSON.parse(localStorage.getItem(STORAGE_KEY_COUPONS) || "[]");
  } catch {
    claimed = [];
  }

  const draw = () => {
    grid.innerHTML = LOVE_COUPONS.map((c) => {
      const isClaimed = claimed.includes(c.id);
      return `
        <div class="coupon-card glass-sheen reveal visible ${isClaimed ? "claimed" : ""}" data-id="${c.id}" role="button" tabindex="0">
          <div class="coupon-icon">${c.icon}</div>
          <div class="coupon-info">
            <h3>${c.title}</h3>
            <p>${c.desc}</p>
          </div>
          <span class="coupon-badge">${isClaimed ? "محجوز لـ أكابر ✓" : "احجزيه ♥"}</span>
        </div>
      `;
    }).join("");

    grid.querySelectorAll(".coupon-card").forEach((el) => {
      const toggleClaim = (e) => {
        const id = el.dataset.id;
        if (claimed.includes(id)) {
          claimed = claimed.filter((x) => x !== id);
        } else {
          claimed.push(id);
          const rect = el.getBoundingClientRect();
          const x = e.clientX || rect.left + rect.width / 2;
          const y = e.clientY || rect.top + rect.height / 2;
          launchFireworks(x, y, 22);
        }
        localStorage.setItem(STORAGE_KEY_COUPONS, JSON.stringify(claimed));
        draw();
      };
      el.addEventListener("click", toggleClaim);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleClaim(e);
        }
      });
    });
  };
  draw();
}

// =========================================================
// سماء الفوانيس الطائرة والشهب
// =========================================================
function initStarSky() {
  const skyBox = document.getElementById("sky-box");
  const layer = document.getElementById("sky-stars-layer");
  const banner = document.getElementById("sky-wish-banner");
  const btn = document.getElementById("light-star-btn");
  let wishIdx = 0;

  const launchLantern = (pctX, silent = false) => {
    const wish = SKY_WISHES[wishIdx % SKY_WISHES.length];
    wishIdx++;

    const lantern = document.createElement("div");
    lantern.className = "sky-lantern";
    lantern.style.left = `${pctX}%`;
    lantern.innerHTML = `
      <div class="lantern-body">♥</div>
      <span class="lantern-label">${wish}</span>
    `;
    layer.appendChild(lantern);
    if (!silent) {
      banner.textContent = `🏮 طار فانوس بأمنية: «${wish}»`;
    }
    setTimeout(() => lantern.remove(), 8600);
  };

  // إطلاق فانوس تلقائي كل فترة عشان السما تفضل حية
  launchLantern(28, true);
  setTimeout(() => launchLantern(68, true), 1800);
  setInterval(() => {
    launchLantern(15 + Math.random() * 70, true);
  }, 3600);

  skyBox.addEventListener("click", (e) => {
    const rect = skyBox.getBoundingClientRect();
    const pctX = Math.max(12, Math.min(88, ((e.clientX - rect.left) / rect.width) * 100));
    launchLantern(pctX);
    launchFireworks(e.clientX, e.clientY, 14);
  });

  btn.addEventListener("click", (e) => {
    launchLantern(18 + Math.random() * 64);
    launchFireworks(e.clientX, e.clientY, 18);
  });
}

// =========================================================
// سؤال لطيف تفاعلي (الزرار الهارب)
// =========================================================
function initCuteQuestion() {
  const yesBtn = document.getElementById("yes-love-btn");
  const noBtn = document.getElementById("no-love-btn");
  const reaction = document.getElementById("cute-reaction");

  const dodgeMsgs = [
    "مفيش اختيار اسمه لأ يا أكابر 😜",
    "الزرار مكسوف من جمالك وهرب 😂",
    "حاولي تاني… قلبك عارف الإجابة الصح ♥",
    "لا لا مستحيل، اضغطي بموت فيك يلا 🥰"
  ];
  let dodgeCount = 0;

  const dodge = () => {
    const dx = (Math.random() - 0.5) * 210;
    const dy = (Math.random() - 0.5) * 80;
    noBtn.style.transform = `translate(${dx}px, ${dy}px)`;
    reaction.textContent = dodgeMsgs[dodgeCount % dodgeMsgs.length];
    dodgeCount++;
  };

  noBtn.addEventListener("mouseenter", dodge);
  noBtn.addEventListener("click", (e) => {
    e.preventDefault();
    dodge();
  });

  yesBtn.addEventListener("click", (e) => {
    noBtn.style.transform = "translate(0, 0)";
    reaction.textContent = "وأنا كمان بعشقك وبموت فيكي يا أحلى أكابر في الدنيا كلها! 💍💖✨";
    launchFireworks(e.clientX, e.clientY, 48);
    setTimeout(() => launchFireworks(window.innerWidth * 0.25, window.innerHeight * 0.38, 30), 200);
    setTimeout(() => launchFireworks(window.innerWidth * 0.75, window.innerHeight * 0.38, 30), 420);
  });
}

// =========================================================
// مقياس الحب التفاعلي
// =========================================================
function setupLoveMeter() {
  const range = document.getElementById("love-range");
  const percentEl = document.getElementById("meter-percent");
  const textEl = document.getElementById("meter-text");

  const update = () => {
    const val = Number(range.value);
    if (val >= 95) {
      percentEl.textContent = "∞%";
      textEl.textContent = "حبي ليكي يا أكابر ملوش آخر… فوق أي رقم وفوق أي وصف! ♥";
    } else if (val >= 70) {
      percentEl.textContent = `${val * 100}%`;
      textEl.textContent = "ده قلب كامل مش مجرد نسبة… ومكملين للسما يا أكابر ✨";
    } else {
      percentEl.textContent = "1000%";
      textEl.textContent = "حتى لو حاولتي تقللي المؤشر، قلبي مش بيعرف يحبك غير ١٠٠٠٪ وأكتر ♥";
    }
  };

  range.addEventListener("input", update);
  update();
}

// =========================================================
// تأثير ٣D Tilt + شريط التقدم + شرر الماوس + موجة النقر
// =========================================================
function initTiltCards() {
  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${-y * 7}deg) rotateY(${x * 7}deg) translateY(-4px)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

function initScrollProgress() {
  const bar = document.getElementById("scroll-progress");
  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = `${pct}%`;
  });
}

function initCursorSparklesAndRipples() {
  let lastTime = 0;
  window.addEventListener("mousemove", (e) => {
    const now = Date.now();
    if (now - lastTime < 75) return;
    lastTime = now;

    const sp = document.createElement("span");
    sp.className = "cursor-sparkle";
    sp.textContent = Math.random() > 0.4 ? "✦" : "♥";
    sp.style.left = `${e.clientX}px`;
    sp.style.top = `${e.clientY}px`;
    sp.style.color = Math.random() > 0.5 ? "#ebd089" : "#f7bfd0";
    document.body.appendChild(sp);
    setTimeout(() => sp.remove(), 850);
  });

  window.addEventListener("click", (e) => {
    const rip = document.createElement("span");
    rip.className = "click-ripple";
    rip.style.left = `${e.clientX}px`;
    rip.style.top = `${e.clientY}px`;
    document.body.appendChild(rip);
    setTimeout(() => rip.remove(), 700);
  });
}

// =========================================================
// موسيقى بيانو رومانسية هادئة (Web Audio API)
// =========================================================
class GentleRomanceAudio {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.timer = null;
    this.step = 0;
    this.notes = [
      220.0, 261.63, 329.63, 392.0,
      174.61, 220.0, 261.63, 349.23,
      261.63, 329.63, 392.0, 523.25,
      196.0, 246.94, 293.66, 392.0
    ];
  }

  playNote(freq) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    harmonic.type = "triangle";
    harmonic.frequency.setValueAtTime(freq * 2, now);

    const hGain = this.ctx.createGain();
    hGain.gain.setValueAtTime(0.15, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.042, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.5);

    osc.connect(gain);
    harmonic.connect(hGain);
    hGain.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + 1.55);
    harmonic.stop(now + 1.55);
  }

  start() {
    if (this.isPlaying) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!this.ctx) this.ctx = new AudioCtx();
    if (this.ctx.state === "suspended") this.ctx.resume();

    this.isPlaying = true;
    this.playNote(this.notes[this.step % this.notes.length]);
    this.step++;

    this.timer = setInterval(() => {
      if (!this.isPlaying) return;
      this.playNote(this.notes[this.step % this.notes.length]);
      this.step++;
    }, 680);
  }

  stop() {
    this.isPlaying = false;
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    this.start();
    return true;
  }
}

// =========================================================
// خلفية البتلات والقلوب والنجوم المتمايلة على Canvas
// =========================================================
function initRomanceCanvas() {
  const canvas = document.getElementById("romance-canvas");
  const ctx = canvas.getContext("2d");
  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  const particles = Array.from({ length: 58 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    size: 6 + Math.random() * 11,
    speedY: 0.35 + Math.random() * 0.65,
    swayPhase: Math.random() * Math.PI * 2,
    swayAmp: 0.4 + Math.random() * 0.9,
    alpha: 0.14 + Math.random() * 0.34,
    kind: Math.random() > 0.55 ? "petal" : Math.random() > 0.35 ? "heart" : "star"
  }));

  function drawHeart(x, y, size, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = `rgba(232, 111, 140, ${alpha})`;
    ctx.beginPath();
    const s = size * 0.55;
    ctx.moveTo(0, s * 0.3);
    ctx.bezierCurveTo(0, -s * 0.4, -s, -s * 0.4, -s, s * 0.25);
    ctx.bezierCurveTo(-s, s * 0.75, 0, s * 1.1, 0, s * 1.35);
    ctx.bezierCurveTo(0, s * 1.1, s, s * 0.75, s, s * 0.25);
    ctx.bezierCurveTo(s, -s * 0.4, 0, -s * 0.4, 0, s * 0.3);
    ctx.fill();
    ctx.restore();
  }

  function drawPetal(x, y, size, phase, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.sin(phase) * 0.6);
    ctx.fillStyle = `rgba(247, 168, 192, ${alpha})`;
    ctx.beginPath();
    ctx.ellipse(0, 0, size * 0.42, size * 0.78, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function animate() {
    ctx.clearRect(0, 0, w, h);
    for (const p of particles) {
      p.swayPhase += 0.025;
      p.x += Math.sin(p.swayPhase) * p.swayAmp;

      if (p.kind === "petal") {
        p.y += p.speedY;
        if (p.y > h + 30) {
          p.y = -30;
          p.x = Math.random() * w;
        }
        drawPetal(p.x, p.y, p.size, p.swayPhase, p.alpha);
      } else {
        p.y -= p.speedY;
        if (p.y < -30) {
          p.y = h + 30;
          p.x = Math.random() * w;
        }
        if (p.kind === "heart") {
          drawHeart(p.x, p.y, p.size, p.alpha);
        } else {
          ctx.fillStyle = `rgba(235, 208, 137, ${p.alpha * 0.85})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.18, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    requestAnimationFrame(animate);
  }

  animate();
}

// =========================================================
// أنيميشن الظهور عند التمرير
// =========================================================
function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

// =========================================================
// تهيئة التطبيق
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
  applyPartnerName(getPartnerName());
  initRomanceCanvas();
  initFxCanvas();
  initTypewriter();
  initScrollProgress();
  initCursorSparklesAndRipples();
  initLoveCube();
  initScratchCard();
  renderLetter(0);
  renderReasons();
  renderCoupons();
  initStarSky();
  initCuteQuestion();
  setupLoveMeter();
  updateLoveCounter();
  updateBirthdayCountdowns();
  setInterval(updateLoveCounter, 1000);
  initTiltCards();
  initScrollReveal();

  const romanceAudio = new GentleRomanceAudio();
  const musicBtn = document.getElementById("music-toggle");
  const musicIcon = document.getElementById("music-icon");

  const setMusicUI = (playing) => {
    musicBtn.classList.toggle("playing", playing);
    musicIcon.textContent = playing ? "♫" : "♪";
  };

  musicBtn.addEventListener("click", () => {
    const playing = romanceAudio.toggle();
    setMusicUI(playing);
  });

  // فتح الظرف الافتتاحي
  const introOverlay = document.getElementById("intro-overlay");
  const introEnvelope = document.getElementById("intro-envelope");
  const openBtn = document.getElementById("open-envelope-btn");
  let isOpening = false;

  const openStory = () => {
    if (isOpening) return;
    isOpening = true;
    introEnvelope.classList.add("opening");
    romanceAudio.start();
    setMusicUI(true);
    launchFireworks(window.innerWidth / 2, window.innerHeight / 2, 46);
    setTimeout(() => {
      introOverlay.classList.add("opened");
    }, 650);
  };

  openBtn.addEventListener("click", openStory);
  openBtn.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openStory();
    }
  });

  // ألسنة الرسائل
  document.querySelectorAll(".letter-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      renderLetter(Number(tab.dataset.letter));
    });
  });

  // زر برطمان الحب
  document.getElementById("next-jar-msg").addEventListener("click", (e) => {
    showNextJarMessage();
    launchFireworks(e.clientX, e.clientY, 18);
  });

  // زر الألعاب النارية
  document.getElementById("send-love-burst").addEventListener("click", (e) => {
    launchFireworks(e.clientX, e.clientY, 40);
  });

  // نافذة تعديل الاسم
  const modal = document.getElementById("name-modal");
  const editNameBtn = document.getElementById("edit-name-btn");
  const closeModalBtn = document.getElementById("close-modal-btn");
  const closeBackdrop = document.getElementById("close-modal-backdrop");
  const nameForm = document.getElementById("name-form");
  const nameInput = document.getElementById("my-name-input");
  const resetNameBtn = document.getElementById("reset-name-btn");

  const openModal = () => {
    const current = getPartnerName();
    nameInput.value = current === DEFAULT_MY_NAME ? "" : current;
    modal.classList.remove("hidden");
    setTimeout(() => nameInput.focus(), 50);
  };

  const closeModal = () => modal.classList.add("hidden");

  editNameBtn.addEventListener("click", openModal);
  closeModalBtn.addEventListener("click", closeModal);
  closeBackdrop.addEventListener("click", closeModal);

  nameForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const newName = nameInput.value.trim();
    if (!newName) return;
    localStorage.setItem(STORAGE_KEY_NAME, newName);
    applyPartnerName(newName);
    closeModal();
    launchFireworks(window.innerWidth / 2, window.innerHeight / 2, 30);
  });

  resetNameBtn.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY_NAME);
    applyPartnerName(DEFAULT_MY_NAME);
    closeModal();
  });
});
