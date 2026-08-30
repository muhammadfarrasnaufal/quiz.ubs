/**
 * Universitas Bani Saleh (UBS) - Gamified Quiz Application Logic
 * Controller untuk State Management, Timer, Archetype Engine, Canvas Badge, & FX
 */

class UBSQuizApp {
  constructor() {
    this.playerName = "Calon Mahasiswa UBS";
    this.currentIndex = 0;
    this.score = 0;
    this.streak = 0;
    this.maxStreak = 0;
    this.correctCount = 0;
    this.userResponses = [];
    
    this.timerInterval = null;
    this.timeRemaining = 0;
    this.currentLevelId = 1;
    this.isAnswerLocked = false;
    
    // Logo image for certificate canvas
    this.logoImg = new Image();
    this.logoImg.src = "logo.png";
    
    this.initElements();
    this.initEvents();
    this.initConfetti();
  }

  initElements() {
    // Screens
    this.welcomeScreen = document.getElementById("welcomeScreen");
    this.quizScreen = document.getElementById("quizScreen");
    this.resultScreen = document.getElementById("resultScreen");

    // Inputs & Buttons
    this.playerNameInput = document.getElementById("playerNameInput");
    this.btnStartQuiz = document.getElementById("btnStartQuiz");
    this.btnViewMode = document.getElementById("btnViewMode");
    this.btnMute = document.getElementById("btnMute");
    this.btnNextQuestion = document.getElementById("btnNextQuestion");
    this.btnRestartQuiz = document.getElementById("btnRestartQuiz");
    this.btnDownloadCert = document.getElementById("btnDownloadCert");
    this.btnShareWA = document.getElementById("btnShareWA");
    this.btnCopyShare = document.getElementById("btnCopyShare");

    // Status elements
    this.levelBadgeText = document.getElementById("levelBadgeText");
    this.scoreValueText = document.getElementById("scoreValueText");
    this.streakPill = document.getElementById("streakPill");
    this.streakCountText = document.getElementById("streakCountText");
    this.progressBarFill = document.getElementById("progressBarFill");

    // Question elements
    this.questionCounter = document.getElementById("questionCounter");
    this.questionBadgeType = document.getElementById("questionBadgeType");
    this.questionText = document.getElementById("questionText");
    this.optionsContainer = document.getElementById("optionsContainer");

    // Speed timer
    this.speedTimerContainer = document.getElementById("speedTimerContainer");
    this.speedTimerText = document.getElementById("speedTimerText");
    this.speedTimerFill = document.getElementById("speedTimerFill");

    // Reaction Drawer
    this.reactionDrawer = document.getElementById("reactionDrawer");
    this.reactionTag = document.getElementById("reactionTag");
    this.reactionPoints = document.getElementById("reactionPoints");
    this.reactionSpecificText = document.getElementById("reactionSpecificText");
    this.reactionQuoteText = document.getElementById("reactionQuoteText");

    // Level up modal
    this.levelUpModal = document.getElementById("levelUpModal");
    this.levelUpBadge = document.getElementById("levelUpBadge");
    this.levelUpTitle = document.getElementById("levelUpTitle");
    this.levelUpDesc = document.getElementById("levelUpDesc");
    this.btnContinueLevel = document.getElementById("btnContinueLevel");

    // Results elements
    this.resultPlayerName = document.getElementById("resultPlayerName");
    this.resultArchetypeTitle = document.getElementById("resultArchetypeTitle");
    this.resultArchetypeTagline = document.getElementById("resultArchetypeTagline");
    this.resultArchetypeDesc = document.getElementById("resultArchetypeDesc");
    this.resultFinalScore = document.getElementById("resultFinalScore");
    this.resultMaxStreak = document.getElementById("resultMaxStreak");
    this.resultAccuracy = document.getElementById("resultAccuracy");

    this.statKnowledgeFill = document.getElementById("statKnowledgeFill");
    this.statKnowledgeVal = document.getElementById("statKnowledgeVal");
    this.statSurvivalFill = document.getElementById("statSurvivalFill");
    this.statSurvivalVal = document.getElementById("statSurvivalVal");
    this.statSocialFill = document.getElementById("statSocialFill");
    this.statSocialVal = document.getElementById("statSocialVal");
    this.statInnovationFill = document.getElementById("statInnovationFill");
    this.statInnovationVal = document.getElementById("statInnovationVal");

    this.certificateCanvas = document.getElementById("certificateCanvas");
  }

  initEvents() {
    this.btnStartQuiz.addEventListener("click", () => this.startQuiz());
    this.playerNameInput.addEventListener("keyup", (e) => {
      if (e.key === "Enter") this.startQuiz();
    });

    this.btnMute.addEventListener("click", () => this.toggleAudio());
    if (this.btnViewMode) {
      this.btnViewMode.addEventListener("click", () => this.toggleViewMode());
    }
    this.btnNextQuestion.addEventListener("click", () => this.goToNextQuestion());
    this.btnContinueLevel.addEventListener("click", () => this.dismissLevelUpModal());
    this.btnRestartQuiz.addEventListener("click", () => this.restartQuiz());

    this.btnDownloadCert.addEventListener("click", () => this.downloadCertificate());
    this.btnShareWA.addEventListener("click", () => this.shareToWhatsApp());
    this.btnCopyShare.addEventListener("click", () => this.copyShareText());

    // Keyboard support: 1,2,3,4 or A,B,C,D, and Enter for Next
    window.addEventListener("keydown", (e) => {
      if (!this.quizScreen.classList.contains("active")) return;

      if (this.reactionDrawer.classList.contains("active") && e.key === "Enter") {
        this.goToNextQuestion();
        return;
      }

      if (this.isAnswerLocked) return;

      const key = e.key.toUpperCase();
      const keyMap = { "1": "A", "2": "B", "3": "C", "4": "D", "A": "A", "B": "B", "C": "C", "D": "D" };
      if (keyMap[key]) {
        const optionBtn = this.optionsContainer.querySelector(`[data-key="${keyMap[key]}"]`);
        if (optionBtn) optionBtn.click();
      }
    });
  }

  toggleViewMode() {
    window.soundEngine.playClick();
    const isMobileSim = document.body.classList.toggle("mobile-simulator-mode");
    if (this.btnViewMode) {
      if (isMobileSim) {
        this.btnViewMode.innerHTML = "💻";
        this.btnViewMode.title = "Kembali ke Mode Desktop Widescreen";
        this.btnViewMode.setAttribute("aria-label", "Mode Desktop");
      } else {
        this.btnViewMode.innerHTML = "📱";
        this.btnViewMode.title = "Preview Mode Mobile Smartphone";
        this.btnViewMode.setAttribute("aria-label", "Mode Mobile");
      }
    }
  }

  toggleAudio() {
    const isMuted = window.soundEngine.toggleMute();
    this.btnMute.innerHTML = isMuted ? "🔇" : "🔊";
    this.btnMute.title = isMuted ? "Unmute Audio" : "Mute Audio";
  }

  startQuiz() {
    const rawName = this.playerNameInput.value.trim();
    this.playerName = rawName || "Calon Mahasiswa UBS";
    window.soundEngine.playClick();

    this.currentIndex = 0;
    this.score = 0;
    this.streak = 0;
    this.maxStreak = 0;
    this.correctCount = 0;
    this.userResponses = [];
    this.currentLevelId = 1;

    this.showScreen("quizScreen");
    this.renderQuestion();
  }

  showScreen(screenId) {
    [this.welcomeScreen, this.quizScreen, this.resultScreen].forEach(s => s.classList.remove("active"));
    document.getElementById(screenId).classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  renderQuestion() {
    this.isAnswerLocked = false;
    this.clearIntervalTimer();
    this.reactionDrawer.classList.remove("active");

    const q = QUESTIONS_DATA[this.currentIndex];
    const level = QUIZ_LEVELS.find(l => l.id === q.levelId);

    // Update Status Bar
    this.levelBadgeText.innerHTML = `${level.badge} ${level.name}`;
    this.scoreValueText.textContent = this.score;
    this.streakCountText.textContent = `${this.streak}x`;
    if (this.streak >= 2) {
      this.streakPill.classList.add("active");
    } else {
      this.streakPill.classList.remove("active");
    }

    const progressPct = ((this.currentIndex + 1) / QUESTIONS_DATA.length) * 100;
    this.progressBarFill.style.width = `${progressPct}%`;

    // Update Question Card
    this.questionCounter.textContent = `SOAL ${this.currentIndex + 1} / ${QUESTIONS_DATA.length}`;
    this.questionBadgeType.textContent = q.category || "UBS Quiz";
    this.questionBadgeType.style.borderColor = level.color;
    this.questionBadgeType.style.color = level.color;
    this.questionText.textContent = q.question;

    // Render Options
    this.optionsContainer.innerHTML = "";
    q.options.forEach(opt => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.dataset.key = opt.key;
      btn.innerHTML = `
        <span class="option-pill">${opt.key}</span>
        <span class="option-label">${opt.text}</span>
      `;
      btn.addEventListener("click", () => this.handleAnswer(opt, q, btn));
      this.optionsContainer.appendChild(btn);
    });

    // Speed Challenge Timer
    if (q.isTimed) {
      this.startSpeedTimer(q.timeLimit || 10, q);
    } else {
      this.speedTimerContainer.classList.remove("active");
    }
  }

  startSpeedTimer(seconds, q) {
    this.speedTimerContainer.classList.add("active");
    this.timeRemaining = seconds;
    this.speedTimerText.textContent = `${this.timeRemaining}s`;
    this.speedTimerFill.style.width = "100%";

    const totalMs = seconds * 1000;
    const startTime = Date.now();

    this.timerInterval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const remainingMs = Math.max(0, totalMs - elapsed);
      const remainingSec = Math.ceil(remainingMs / 1000);
      const pct = (remainingMs / totalMs) * 100;

      this.speedTimerFill.style.width = `${pct}%`;
      this.speedTimerText.textContent = `${remainingSec}s`;

      if (remainingSec <= 3 && remainingSec > 0 && remainingSec !== this.timeRemaining) {
        window.soundEngine.playTick();
      }
      this.timeRemaining = remainingSec;

      if (remainingMs <= 0) {
        this.clearIntervalTimer();
        if (!this.isAnswerLocked) {
          this.handleTimeout(q);
        }
      }
    }, 100);
  }

  clearIntervalTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }

  handleTimeout(q) {
    this.isAnswerLocked = true;
    this.streak = 0;
    this.streakPill.classList.remove("active");
    window.soundEngine.playWrong();

    // Auto select last option or show timeout
    const btns = this.optionsContainer.querySelectorAll(".option-btn");
    btns.forEach(b => b.disabled = true);

    this.reactionTag.className = "reaction-tag wrong";
    this.reactionTag.innerHTML = "⏰ WAKTU HABIS!";
    this.reactionPoints.textContent = "+0 XP";
    this.reactionSpecificText.textContent = "Waktu berpikir habis! Kecepatan refleks mahasiswa sedang diuji.";
    this.reactionQuoteText.textContent = q.quote || "“Tenang, di dunia nyata selalu ada kesempatan kedua!”";
    this.reactionDrawer.classList.add("active");
  }

  handleAnswer(selectedOption, question, btnElement) {
    if (this.isAnswerLocked) return;
    this.isAnswerLocked = true;
    this.clearIntervalTimer();

    const isCorrect = question.correct === "any" || question.correct === selectedOption.key;
    const isPersonality = question.type === "personality" || question.type === "meme" || question.type === "final" || question.isFreeform;

    // Disable all options
    const allBtns = this.optionsContainer.querySelectorAll(".option-btn");
    allBtns.forEach(b => b.disabled = true);

    let earnedPoints = question.points || 100;

    // Record response for archetype engine
    this.userResponses.push({
      questionId: question.id,
      levelId: question.levelId,
      trait: selectedOption.trait,
      key: selectedOption.key,
      isCorrect: isCorrect
    });

    if (isPersonality) {
      // Fun personality / meme choice: no penalty
      btnElement.classList.add("selected-fun");
      window.soundEngine.playFunSelect();
      this.streak++;
      if (this.streak > this.maxStreak) this.maxStreak = this.streak;

      // Bonus points for streak
      const streakMultiplier = 1 + Math.min(this.streak * 0.1, 0.5);
      earnedPoints = Math.round(earnedPoints * streakMultiplier);
      this.score += earnedPoints;

      this.reactionTag.className = "reaction-tag fun";
      this.reactionTag.innerHTML = "✨ GEN Z VIBES";
      this.reactionPoints.textContent = `+${earnedPoints} XP`;
    } else if (isCorrect) {
      // Correct knowledge answer
      btnElement.classList.add("selected-correct");
      window.soundEngine.playCorrect();
      this.correctCount++;
      this.streak++;
      if (this.streak > this.maxStreak) this.maxStreak = this.streak;

      const streakMultiplier = 1 + Math.min(this.streak * 0.15, 0.6);
      earnedPoints = Math.round(earnedPoints * streakMultiplier);
      this.score += earnedPoints;

      this.reactionTag.className = "reaction-tag correct";
      this.reactionTag.innerHTML = "🎯 JAWABAN TEPAT!";
      this.reactionPoints.textContent = `+${earnedPoints} XP ${this.streak > 1 ? `(${this.streak}x Streak!)` : ''}`;
    } else {
      // Wrong knowledge answer
      btnElement.classList.add("selected-wrong");
      window.soundEngine.playWrong();
      this.streak = 0;
      earnedPoints = 20; // Consolation XP
      this.score += earnedPoints;

      // Highlight the correct option
      const correctBtn = this.optionsContainer.querySelector(`[data-key="${question.correct}"]`);
      if (correctBtn) correctBtn.classList.add("selected-correct");

      this.reactionTag.className = "reaction-tag wrong";
      this.reactionTag.innerHTML = "💡 KNOWLEDGE CHECK";
      this.reactionPoints.textContent = `+${earnedPoints} XP`;
    }

    // Reaction Drawer text
    this.scoreValueText.textContent = this.score;
    this.reactionSpecificText.textContent = selectedOption.reaction || "Pilihan yang menarik!";
    this.reactionQuoteText.textContent = question.quote || "“Masa depan cerah menantimu di Universitas Bani Saleh!”";
    this.reactionDrawer.classList.add("active");
  }

  goToNextQuestion() {
    this.currentIndex++;

    if (this.currentIndex >= QUESTIONS_DATA.length) {
      this.showFinalResults();
      return;
    }

    const nextQ = QUESTIONS_DATA[this.currentIndex];
    // Check if entering a new level
    if (nextQ.levelId !== this.currentLevelId) {
      this.currentLevelId = nextQ.levelId;
      this.showLevelUpModal(this.currentLevelId);
    } else {
      this.renderQuestion();
    }
  }

  showLevelUpModal(levelId) {
    const level = QUIZ_LEVELS.find(l => l.id === levelId);
    if (!level) {
      this.renderQuestion();
      return;
    }

    window.soundEngine.playLevelUp();
    this.triggerConfetti(30);

    this.levelUpBadge.textContent = level.badge;
    this.levelUpTitle.textContent = level.name;
    this.levelUpDesc.textContent = level.description;
    this.levelUpModal.classList.add("active");
  }

  dismissLevelUpModal() {
    this.levelUpModal.classList.remove("active");
    window.soundEngine.playClick();
    this.renderQuestion();
  }

  calculateArchetype() {
    // Trait counting
    const traitScores = {
      tech: 0,
      social: 0,
      deadliner: 0,
      strategist: 0,
      knowledge: 0,
      survival: 0,
      innovator: 0,
      leader: 0
    };

    this.userResponses.forEach(r => {
      if (r.trait && traitScores[r.trait] !== undefined) {
        traitScores[r.trait] += 2;
      }
      if (r.levelId === 2 && r.isCorrect) traitScores.knowledge += 3;
      if (r.levelId === 5) traitScores.innovator += 2;
      if (r.trait === "deadliner" || r.trait === "survival" || r.trait === "adrenaline") traitScores.deadliner += 3;
      if (r.trait === "social" || r.trait === "presenter" || r.trait === "communication") traitScores.social += 3;
      if (r.trait === "tech" || r.trait === "innovator" || r.trait === "solution_maker") traitScores.tech += 3;
      if (r.trait === "strategist" || r.trait === "disciplined" || r.trait === "growth") traitScores.strategist += 3;
    });

    // Determine highest trait affinity
    const maxScore = Math.max(
      traitScores.tech,
      traitScores.social,
      traitScores.deadliner,
      traitScores.strategist,
      traitScores.knowledge
    );

    let archetypeKey = "maestro";
    if (traitScores.tech === maxScore || traitScores.innovator > 8) {
      archetypeKey = "tech_visionary";
    } else if (traitScores.deadliner === maxScore || traitScores.deadliner > 8) {
      archetypeKey = "deadline_master";
    } else if (traitScores.social === maxScore || traitScores.social > 8) {
      archetypeKey = "social_influencer";
    } else if (traitScores.knowledge === maxScore || traitScores.strategist > 8) {
      archetypeKey = "strategic_scholar";
    } else {
      archetypeKey = "maestro";
    }

    const archetype = STUDENT_ARCHETYPES[archetypeKey] || STUDENT_ARCHETYPES.maestro;
    return archetype;
  }

  showFinalResults() {
    this.showScreen("resultScreen");
    window.soundEngine.playVictory();
    this.triggerConfetti(120);

    const archetype = this.calculateArchetype();

    // Populate result details
    this.resultPlayerName.textContent = `Halo, ${this.playerName}!`;
    this.resultArchetypeTitle.textContent = archetype.title;
    this.resultArchetypeTagline.textContent = archetype.tagline;
    this.resultArchetypeDesc.textContent = archetype.desc;

    // Score & accuracy stats
    this.resultFinalScore.textContent = this.score.toLocaleString();
    this.resultMaxStreak.textContent = `${this.maxStreak}x`;

    const knowledgeQuestionsTotal = QUESTIONS_DATA.filter(q => q.type === "knowledge").length;
    const accuracyPct = Math.round((this.correctCount / Math.max(1, knowledgeQuestionsTotal)) * 100);
    this.resultAccuracy.textContent = `${accuracyPct}%`;

    // Dynamic stats breakdown
    const stats = archetype.stats;
    this.statKnowledgeVal.textContent = `${stats.knowledge}%`;
    this.statKnowledgeFill.style.width = `${stats.knowledge}%`;
    this.statKnowledgeFill.style.background = "linear-gradient(90deg, #0284c7, #38bdf8)";

    this.statSurvivalVal.textContent = `${stats.survival}%`;
    this.statSurvivalFill.style.width = `${stats.survival}%`;
    this.statSurvivalFill.style.background = "linear-gradient(90deg, #ec4899, #f43f5e)";

    this.statSocialVal.textContent = `${stats.social}%`;
    this.statSocialFill.style.width = `${stats.social}%`;
    this.statSocialFill.style.background = "linear-gradient(90deg, #10b981, #34d399)";

    this.statInnovationVal.textContent = `${stats.innovation}%`;
    this.statInnovationFill.style.width = `${stats.innovation}%`;
    this.statInnovationFill.style.background = "linear-gradient(90deg, #8b5cf6, #a855f7)";

    // Generate Certificate on Canvas
    this.drawCertificate(archetype);
  }

  drawCertificate(archetype) {
    const canvas = this.certificateCanvas;
    const ctx = canvas.getContext("2d");
    
    // Canvas Dimensions (Hi-DPI standard)
    canvas.width = 1200;
    canvas.height = 700;

    // Background Dark Slate Gradient
    const bgGrad = ctx.createLinearGradient(0, 0, 1200, 700);
    bgGrad.addColorStop(0, "#080c16");
    bgGrad.addColorStop(0.5, "#0f172a");
    bgGrad.addColorStop(1, "#080c16");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1200, 700);

    // Subtle decorative grid or lines
    ctx.strokeStyle = "rgba(56, 189, 248, 0.08)";
    ctx.lineWidth = 1;
    for (let x = 40; x < 1200; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 700);
      ctx.stroke();
    }
    for (let y = 40; y < 700; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(1200, y);
      ctx.stroke();
    }

    // Outer Glowing Border
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 4;
    ctx.strokeRect(30, 30, 1140, 640);

    ctx.strokeStyle = "rgba(255, 255, 255, 0.15)";
    ctx.lineWidth = 1;
    ctx.strokeRect(40, 40, 1120, 620);

    // Header Logo & University Name
    if (this.logoImg && this.logoImg.complete && this.logoImg.naturalWidth > 0) {
      // Left Logo Badge
      ctx.save();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.roundRect(70, 58, 74, 74, 12);
      ctx.fill();
      ctx.drawImage(this.logoImg, 75, 63, 64, 64);

      // Right Logo Badge
      ctx.beginPath();
      ctx.roundRect(1056, 58, 74, 74, 12);
      ctx.fill();
      ctx.drawImage(this.logoImg, 1061, 63, 64, 64);
      ctx.restore();
    }

    ctx.fillStyle = "#38bdf8";
    ctx.font = "bold 28px 'Plus Jakarta Sans', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("UNIVERSITAS BANI SALEH (UBS) — BEKASI", 600, 92);

    ctx.fillStyle = "#94a3b8";
    ctx.font = "600 16px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("SERTIFIKAT KESIAPAN & PROFIL CALON MAHASISWA BARU", 600, 122);

    // Divider Line
    ctx.strokeStyle = "rgba(56, 189, 248, 0.3)";
    ctx.beginPath();
    ctx.moveTo(250, 142);
    ctx.lineTo(950, 142);
    ctx.stroke();

    // Student Name
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 44px 'Outfit', sans-serif";
    ctx.fillText(this.playerName, 600, 215);

    ctx.fillStyle = "#94a3b8";
    ctx.font = "18px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("Telah menyelesaikan 30 Tantangan Quiz Maestro UBS dengan hasil:", 600, 255);

    // Archetype Badge Box
    ctx.fillStyle = "rgba(14, 21, 38, 0.9)";
    ctx.strokeStyle = archetype.color || "#38bdf8";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(250, 285, 700, 165, 16);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = archetype.color || "#f59e0b";
    ctx.font = "bold 34px 'Outfit', sans-serif";
    ctx.fillText(archetype.title, 600, 345);

    ctx.fillStyle = "#cbd5e1";
    ctx.font = "italic 20px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(`“${archetype.tagline}”`, 600, 385);

    ctx.fillStyle = "#94a3b8";
    ctx.font = "16px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(`Total Skor: ${this.score.toLocaleString()} XP  •  Max Streak: ${this.maxStreak}x`, 600, 422);

    // Stats Mini Bar Row
    const statKeys = [
      { label: "UBS Knowledge", val: archetype.stats.knowledge },
      { label: "Survival Instinct", val: archetype.stats.survival },
      { label: "Social & Networking", val: archetype.stats.social },
      { label: "Innovation Drive", val: archetype.stats.innovation }
    ];

    statKeys.forEach((s, idx) => {
      const bx = 160 + idx * 230;
      const by = 485;

      ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
      ctx.beginPath();
      ctx.roundRect(bx, by, 200, 75, 10);
      ctx.fill();

      ctx.fillStyle = "#38bdf8";
      ctx.font = "bold 24px 'Space Grotesk', monospace";
      ctx.textAlign = "center";
      ctx.fillText(`${s.val}%`, bx + 100, by + 40);

      ctx.fillStyle = "#94a3b8";
      ctx.font = "600 13px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText(s.label, bx + 100, by + 62);
    });

    // Footer Verified Stamp & Date
    const today = new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
    ctx.fillStyle = "#64748b";
    ctx.font = "14px 'Plus Jakarta Sans', sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(`Diterbitkan: ${today} • PMB Universitas Bani Saleh`, 60, 630);

    ctx.textAlign = "right";
    ctx.fillText("Official PMB UBS: pmb.ubs.ac.id", 1140, 630);
  }

  downloadCertificate() {
    window.soundEngine.playClick();
    const link = document.createElement("a");
    link.download = `Sertifikat_UBS_${this.playerName.replace(/\s+/g, "_")}.png`;
    link.href = this.certificateCanvas.toDataURL("image/png");
    link.click();
  }

  shareToWhatsApp() {
    window.soundEngine.playClick();
    const archetype = this.calculateArchetype();
    const text = `🎉 Aku baru saja menyelesaikan Quiz Calon Mahasiswa Baru Universitas Bani Saleh (UBS)!\n\n👑 Profil Aku: *${archetype.title}*\n⚡ Skor: *${this.score.toLocaleString()} XP*\n💬 “${archetype.tagline}”\n\nYuk ikutan quiz seru dan cek prodi impianmu di Universitas Bani Saleh! 🚀`;
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  }

  copyShareText() {
    window.soundEngine.playClick();
    const archetype = this.calculateArchetype();
    const text = `🎉 Aku dapet profil: ${archetype.title} (${archetype.tagline}) dengan skor ${this.score} XP di Quiz Calon Mahasiswa Baru Universitas Bani Saleh!`;
    navigator.clipboard.writeText(text).then(() => {
      const originalText = this.btnCopyShare.innerHTML;
      this.btnCopyShare.innerHTML = "✅ Tersalin!";
      setTimeout(() => {
        this.btnCopyShare.innerHTML = originalText;
      }, 2000);
    });
  }

  restartQuiz() {
    window.soundEngine.playClick();
    this.playerNameInput.value = "";
    this.showScreen("welcomeScreen");
  }

  // ==================== Lightweight Confetti Engine ====================
  initConfetti() {
    this.confettiCanvas = document.getElementById("confettiCanvas");
    if (!this.confettiCanvas) return;
    this.confettiCtx = this.confettiCanvas.getContext("2d");
    this.confettiParticles = [];
    this.isConfettiActive = false;

    window.addEventListener("resize", () => {
      if (this.confettiCanvas) {
        this.confettiCanvas.width = window.innerWidth;
        this.confettiCanvas.height = window.innerHeight;
      }
    });
    this.confettiCanvas.width = window.innerWidth;
    this.confettiCanvas.height = window.innerHeight;
  }

  triggerConfetti(count = 60) {
    if (!this.confettiCanvas) return;
    const colors = ["#38bdf8", "#10b981", "#f59e0b", "#ec4899", "#8b5cf6", "#ffffff"];
    for (let i = 0; i < count; i++) {
      this.confettiParticles.push({
        x: window.innerWidth / 2 + (Math.random() - 0.5) * 300,
        y: window.innerHeight / 2 - 100,
        vx: (Math.random() - 0.5) * 16,
        vy: (Math.random() - 0.8) * 18,
        size: Math.random() * 8 + 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 10,
        opacity: 1,
        life: 1
      });
    }

    if (!this.isConfettiActive) {
      this.isConfettiActive = true;
      this.animateConfetti();
    }
  }

  animateConfetti() {
    if (!this.isConfettiActive) return;
    this.confettiCtx.clearRect(0, 0, this.confettiCanvas.width, this.confettiCanvas.height);

    for (let i = this.confettiParticles.length - 1; i >= 0; i--) {
      const p = this.confettiParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.4; // gravity
      p.rotation += p.rotationSpeed;
      p.life -= 0.012;
      p.opacity = Math.max(0, p.life);

      this.confettiCtx.save();
      this.confettiCtx.translate(p.x, p.y);
      this.confettiCtx.rotate((p.rotation * Math.PI) / 180);
      this.confettiCtx.fillStyle = p.color;
      this.confettiCtx.globalAlpha = p.opacity;
      this.confettiCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
      this.confettiCtx.restore();

      if (p.life <= 0 || p.y > window.innerHeight + 50) {
        this.confettiParticles.splice(i, 1);
      }
    }

    if (this.confettiParticles.length > 0) {
      requestAnimationFrame(() => this.animateConfetti());
    } else {
      this.isConfettiActive = false;
      this.confettiCtx.clearRect(0, 0, this.confettiCanvas.width, this.confettiCanvas.height);
    }
  }
}

// Initialize on DOM ready
document.addEventListener("DOMContentLoaded", () => {
  window.ubsQuizApp = new UBSQuizApp();
});
