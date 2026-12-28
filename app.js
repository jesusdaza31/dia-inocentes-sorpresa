(function () {
  "use strict";

  const config = window.PRANK_CONFIG || {};
  let sharedAudioCtx = null;

  function getAudioContext() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!sharedAudioCtx || sharedAudioCtx.state === "closed") {
      sharedAudioCtx = new AudioCtx();
    }
    if (sharedAudioCtx.state === "suspended") {
      sharedAudioCtx.resume().catch(() => {});
    }
    return sharedAudioCtx;
  }

  function playHeartSound(stepIndex) {
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 987.77, 1046.5];
      const freq = scale[stepIndex % scale.length];
      const now = ctx.currentTime;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.16, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.38);
    } catch (_err) {}
  }

  function playCelebrationSound() {
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
      notes.forEach((freq, idx) => {
        const start = now + idx * 0.065;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.exponentialRampToValueAtTime(0.16, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.52);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.55);
      });
    } catch (_err) {}
  }

  function launchConfetti(burstCount = 110, extraSideBursts = false) {
    const canvas = document.getElementById("confetti-canvas");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#c84b5c", "#a35638", "#c9973e", "#f4d58d", "#ffffff"];
    const makePiece = (originX, originY, spreadX) => ({
      x: originX + (Math.random() - 0.5) * 90,
      y: originY,
      vx: (Math.random() - 0.5) * spreadX,
      vy: -(Math.random() * 11 + 5),
      size: Math.random() * 7 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.25,
      alpha: 1
    });

    const pieces = Array.from({ length: burstCount }, () =>
      makePiece(canvas.width / 2, canvas.height * 0.45, 14)
    );

    if (extraSideBursts) {
      for (let i = 0; i < 45; i += 1) {
        pieces.push(makePiece(canvas.width * 0.2, canvas.height * 0.65, 11));
        pieces.push(makePiece(canvas.width * 0.8, canvas.height * 0.65, 11));
      }
    }

    let frame = 0;
    function tick() {
      frame += 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;

      pieces.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.25;
        p.vx *= 0.985;
        p.rotation += p.vRot;
        if (frame > 65) p.alpha = Math.max(0, p.alpha - 0.018);
        if (p.alpha > 0 && p.y < canvas.height + 30) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.6);
          ctx.restore();
        }
      });

      if (alive) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }

    requestAnimationFrame(tick);
  }

  // Guardado silencioso en Google Sheets + respaldo local
  function saveResponseSilently(answer, visitorName) {
    const payload = {
      respuesta: answer,
      nombre: visitorName || config.recipientName || "Sin nombre",
      fecha: new Date().toISOString(),
      dispositivo: navigator.userAgent
    };

    try {
      const history = JSON.parse(localStorage.getItem("inocentes_respuestas") || "[]");
      history.push(payload);
      localStorage.setItem("inocentes_respuestas", JSON.stringify(history));
    } catch (_err) {}

    const url = (config.googleScriptUrl || "").trim();
    if (!url) return;

    try {
      fetch(url, {
        method: "POST",
        mode: "no-cors",
        keepalive: true,
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      }).catch(() => {});
    } catch (_err) {}
  }

  function hydrateText() {
    const nameEl = document.getElementById("recipient-title");
    const name = (config.recipientName || "").trim();
    if (name) {
      nameEl.textContent = name;
      nameEl.classList.remove("hidden");
    }

    const p = config.proposal || {};
    document.getElementById("proposal-eyebrow").textContent = p.eyebrow || "Tengo algo que preguntarte...";
    document.getElementById("proposal-question").textContent = p.question || "¿Quieres ser mi novi@?";
    document.getElementById("btn-yes").textContent = p.yesLabel || "Sí, quiero";
    document.getElementById("btn-no").textContent = p.noLabel || "No";
    document.getElementById("proposal-after-note").textContent =
      p.afterNote || "Luego de responder tendrás una gran sorpresa";

    const k = config.prank || {};
    document.getElementById("prank-badge").textContent = k.badge || "28 de Diciembre";
    document.getElementById("prank-title").textContent = k.title || "¡Feliz Día de los Inocentes!";
    document.getElementById("prank-message").textContent = k.message || "";
    document.getElementById("prank-subtext").textContent = k.subtext || "";
  }

  function initFlow() {
    const TOTAL_HEARTS = 7;
    const heartsScreen = document.getElementById("hearts-screen");
    const nameScreen = document.getElementById("name-screen");
    const proposalScreen = document.getElementById("proposal-screen");
    const prankScreen = document.getElementById("prank-screen");
    const heartsRow = document.getElementById("hearts-row");
    const promptEl = document.getElementById("heart-prompt");
    const mainHeartBtn = document.getElementById("main-heart-btn");

    const nameInput = document.getElementById("visitor-name-input");
    const nameError = document.getElementById("name-error");
    const nameContinueBtn = document.getElementById("name-continue-btn");

    const proposalSuspense = document.getElementById("proposal-suspense");
    const proposalStepText = document.getElementById("proposal-step-text");
    const proposalNextBtn = document.getElementById("proposal-next-btn");
    const proposalFinal = document.getElementById("proposal-final");
    const proposalQuestionEl = document.getElementById("proposal-question");
    const btnYes = document.getElementById("btn-yes");
    const btnNo = document.getElementById("btn-no");
    const noConfirmMsg = document.getElementById("no-confirm-msg");

    let visitorName = (config.recipientName || "").trim();
    const prompts = config.heartPrompts || [
      "Toca el corazón",
      "Cada latido cuenta...",
      "Algo bonito está pasando",
      "Sigue tocando...",
      "Un poquito más...",
      "Ya casi está listo",
      "Falta solo un toque",
      "¡Último latido!"
    ];

    heartsRow.innerHTML = "";
    const miniHearts = [];
    for (let i = 0; i < TOTAL_HEARTS; i += 1) {
      const item = document.createElement("div");
      item.className = "mini-heart";
      item.innerHTML = `
        <svg viewBox="0 0 32 30" aria-hidden="true">
          <path d="M16 27.5C15.4 27 2 16.7 2 8.9 2 4.3 5.6 1 10 1c2.6 0 4.9 1.3 6 3.3C17.1 2.3 19.4 1 22 1c4.4 0 8 3.3 8 7.9 0 7.8-13.4 18.1-14 18.6z"/>
        </svg>
      `;
      heartsRow.appendChild(item);
      miniHearts.push(item);
    }

    let litCount = 0;
    promptEl.textContent = prompts[0];

    mainHeartBtn.addEventListener("click", () => {
      mainHeartBtn.classList.add("pulse");
      setTimeout(() => mainHeartBtn.classList.remove("pulse"), 180);

      if (litCount < TOTAL_HEARTS) {
        miniHearts[litCount].classList.add("lit");
        playHeartSound(litCount);
        litCount += 1;
        promptEl.textContent = prompts[litCount] || prompts[prompts.length - 1];
        return;
      }

      mainHeartBtn.disabled = true;
      playCelebrationSound();
      launchConfetti(100, false);
      heartsScreen.classList.add("fade-out");

      setTimeout(() => {
        heartsScreen.classList.add("hidden");
        nameScreen.classList.remove("hidden");
        nameScreen.classList.add("fade-in");
        setTimeout(() => nameInput?.focus(), 200);
      }, 480);
    });

    // Pasos de suspenso en la propuesta
    const steps = config.proposal?.steps || [
      { text: "Llevamos tiempo compartiendo momentos increíbles...", btn: "Sigue..." }
    ];
    let stepIndex = 0;

    function renderProposalStep() {
      const current = steps[stepIndex];
      proposalStepText.textContent = current.text;
      proposalNextBtn.textContent = current.btn;
    }

    function submitName() {
      const typed = (nameInput.value || "").trim();
      if (!typed) {
        nameError.textContent = "Por favor escribe tu nombre para continuar";
        nameInput.focus();
        return;
      }
      visitorName = typed;
      nameError.textContent = "";
      nameContinueBtn.disabled = true;

      const baseQ = config.proposal?.question || "¿Quieres ser mi novi@?";
      proposalQuestionEl.textContent = `${visitorName}, ${baseQ.charAt(0).toLowerCase()}${baseQ.slice(1)}`;
      renderProposalStep();

      nameScreen.classList.add("fade-out");
      setTimeout(() => {
        nameScreen.classList.add("hidden");
        proposalScreen.classList.remove("hidden");
        proposalScreen.classList.add("fade-in");
      }, 380);
    }

    nameContinueBtn.addEventListener("click", submitName);
    nameInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") submitName();
    });

    proposalNextBtn.addEventListener("click", () => {
      playHeartSound(stepIndex + 2);
      if (stepIndex < steps.length - 1) {
        stepIndex += 1;
        renderProposalStep();
        return;
      }
      // Revelar la pregunta final y los botones Sí / No
      proposalSuspense.classList.add("hidden");
      proposalFinal.classList.remove("hidden");
    });

    let noConfirmed = false;

    function finishWithAnswer(answer) {
      btnYes.disabled = true;
      btnNo.disabled = true;

      saveResponseSilently(answer, visitorName);
      playCelebrationSound();
      launchConfetti(140, true);
      proposalScreen.classList.add("fade-out");

      setTimeout(() => {
        proposalScreen.classList.add("hidden");
        prankScreen.classList.remove("hidden");
        prankScreen.classList.add("fade-in");
        // Segunda ráfaga festiva en la pantalla de Inocentes
        setTimeout(() => launchConfetti(110, true), 350);
      }, 420);
    }

    btnYes.addEventListener("click", () => finishWithAnswer("SI"));

    btnNo.addEventListener("click", () => {
      if (!noConfirmed) {
        noConfirmed = true;
        playHeartSound(1);
        noConfirmMsg.textContent =
          config.proposal?.noConfirmText ||
          "¿Me vas a rechazar? Pero dale, todo bien... vuelve a hundir No para confirmar.";
        noConfirmMsg.classList.remove("hidden");
        return;
      }
      finishWithAnswer("NO");
    });
  }

  hydrateText();
  initFlow();
})();
