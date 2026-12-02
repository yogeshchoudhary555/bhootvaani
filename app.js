// BhootVaani engine: story state machine + Web Speech voice in/out + WebAudio ambience.
// Implements .kiro/specs/story-engine (see requirements.md / design.md).
(function () {
  "use strict";
  const S = window.BHOOTVAANI_STORY;
  const $ = (id) => document.getElementById(id);
  const state = {
    powered: false, tuned: false, started: false,
    lang: "en", node: S.start,
    haunting: 0, trust: 0, items: new Set(), callerName: ""
  };
  const TARGET = 1313; // 13.13 on the dial scale (value/100)
  const itemNames = {
    torn_photo: { en: "torn photo", hi: "phati photo" },
    brass_key: { en: "brass key", hi: "peetal ki chaabi" }
  };
  const endings = {
    dawn: { en: "Ending — The Sign-Off", hi: "Ant — Sign-Off" },
    host: { en: "Ending — The New Host", hi: "Ant — Naya Host" },
    trapped: { en: "Ending — The Audience", hi: "Ant — Sunne Wala" }
  };

  // ---------- WebAudio ambience: generated static, hum, distant bell ----------
  let actx = null, staticGain = null, humOsc = null;
  function initAudio() {
    if (actx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    actx = new AC();
    const len = actx.sampleRate * 2;
    const buf = actx.createBuffer(1, len, actx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const src = actx.createBufferSource(); src.buffer = buf; src.loop = true;
    const bp = actx.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 1800; bp.Q.value = 0.6;
    staticGain = actx.createGain(); staticGain.gain.value = 0.0;
    src.connect(bp); bp.connect(staticGain); staticGain.connect(actx.destination); src.start();
    humOsc = actx.createOscillator(); humOsc.type = "sine"; humOsc.frequency.value = 50;
    const hg = actx.createGain(); hg.gain.value = 0.008;
    humOsc.connect(hg); hg.connect(actx.destination); humOsc.start();
  }
  function bell() {
    if (!actx) return;
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = "sine"; o.frequency.value = 660;
    g.gain.setValueAtTime(0.0001, actx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.06, actx.currentTime + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + 1.6);
    o.connect(g); g.connect(actx.destination); o.start(); o.stop(actx.currentTime + 1.7);
  }
  function setStatic(level) { if (staticGain) staticGain.gain.setTargetAtTime(level, actx.currentTime, 0.2); }

  // ---------- Speech out ----------
  function speak(text) {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/…/g, ", "));
    u.lang = state.lang === "hi" ? "hi-IN" : "en-IN";
    u.rate = 0.92; u.pitch = 0.85;
    const v = speechSynthesis.getVoices().find((x) => x.lang && x.lang.startsWith(u.lang.slice(0, 2)));
    if (v) u.voice = v;
    speechSynthesis.speak(u);
  }

  // ---------- UI helpers ----------
  function log(who, text, cls) {
    const div = document.createElement("div");
    div.className = "entry " + (cls || "");
    div.innerHTML = '<div class="who"></div><div class="text"></div>';
    div.querySelector(".who").textContent = who;
    div.querySelector(".text").textContent = text;
    $("log").appendChild(div);
    $("log").scrollTop = $("log").scrollHeight;
  }
  function renderMeters() {
    $("hauntingBar").style.width = state.haunting + "%";
    $("trustBar").style.width = state.trust + "%";
    $("hauntingVal").textContent = state.haunting;
    $("trustVal").textContent = state.trust;
    $("inventory").textContent = state.items.size
      ? [...state.items].map((i) => itemNames[i][state.lang]).join(", ")
      : (state.lang === "hi" ? "abhi kuch nahi" : "nothing yet");
  }
  function availableChoices(node) {
    return (node.choices || []).filter((c) => !c.requires || state.items.has(c.requires));
  }
  function renderChoices(node) {
    const wrap = $("choices"); wrap.innerHTML = "";
    availableChoices(node).forEach((c) => {
      const b = document.createElement("button");
      b.type = "button"; b.textContent = c[state.lang];
      b.addEventListener("click", () => choose(c, c[state.lang]));
      wrap.appendChild(b);
    });
  }

  // State-constrained narration flavour: the radio reacts to your haunting level.
  function flavour() {
    if (state.haunting >= 60) return state.lang === "hi" ? " Static ab aapki saans ke saath uthta-girta hai." : " The static now rises and falls with your breathing.";
    if (state.haunting >= 30) return state.lang === "hi" ? " Kahin door ek ghanti bajti hai." : " Somewhere far off, a bell tolls once.";
    return "";
  }

  function showNode(id) {
    state.node = id;
    const node = S.nodes[id];
    const text = node[state.lang] + (node.ending ? "" : flavour());
    log(node.speaker === "ghost" ? "Meera · 13.13 MHz" : "The Radio", text, "ghost");
    speak(node[state.lang]);
    if (state.haunting >= 30) bell();
    renderChoices(node);
    renderMeters();
    if (node.ending) {
      $("onair").textContent = "SIGN-OFF";
      $("endingCard").classList.remove("hidden");
      $("endingTitle").textContent = endings[node.endingId][state.lang];
      $("endingText").textContent = node[state.lang];
      setStatic(0.01);
    }
  }

  function choose(choice, spokenText) {
    log(state.lang === "hi" ? "Aap" : "You", spokenText, "you");
    const e = choice.effect || {};
    state.haunting = Math.max(0, Math.min(100, state.haunting + (e.haunting || 0)));
    state.trust = Math.max(0, Math.min(100, state.trust + (e.trust || 0)));
    if (e.item && !state.items.has(e.item)) {
      state.items.add(e.item);
      log("Radio Logbook", (state.lang === "hi" ? "Uthaya: " : "Picked up: ") + itemNames[e.item][state.lang], "");
    }
    setStatic(0.02 + state.haunting / 400);
    showNode(choice.goto);
  }

  function matchChoice(text) {
    const node = S.nodes[state.node];
    const t = text.toLowerCase();
    return availableChoices(node).find((c) => c.keywords.some((k) => t.includes(k)));
  }

  // ---------- Speech in ----------
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let recog = null;
  if (SR) {
    recog = new SR();
    recog.interimResults = false;
    recog.onresult = (ev) => {
      const text = ev.results[0][0].transcript;
      $("voiceStatus").textContent = "Heard: “" + text + "”";
      handleUtterance(text);
    };
    recog.onerror = () => { $("voiceStatus").textContent = "The station could not hear that — type your answer instead."; };
  }
  function handleUtterance(text) {
    if (!state.started) return;
    const c = matchChoice(text);
    if (c) { choose(c, text); return; }
    if (state.node === "static" && text.trim().length > 1) {
      state.callerName = text.trim();
      choose(S.nodes.static.choices[0], text); return;
    }
    log(state.lang === "hi" ? "Aap" : "You", text, "you");
    log("The Radio", state.lang === "hi" ? "…static… station ne ye nahi samjha. Highlighted shabd boliye." : "…static… the station did not catch that. Try a highlighted word.", "ghost");
  }

  // ---------- Wiring ----------
  $("powerBtn").addEventListener("click", () => {
    initAudio(); if (actx && actx.state === "suspended") actx.resume();
    state.powered = true;
    $("onair").textContent = "ON AIR"; $("onair").classList.add("live");
    $("voiceBtn").disabled = !recog;
    setStatic(0.05);
    $("voiceStatus").textContent = state.lang === "hi" ? "Radio on hai. Dial ko 13.13 par le jaiye." : "Radio is on. Tune the dial to 13.13.";
    log("The Radio", state.lang === "hi" ? "Power on. Kahin static me ek purani awaaz saans le rahi hai." : "Power on. Somewhere in the static, an old voice is breathing.", "ghost");
    checkTuned();
  });
  $("tune").addEventListener("input", (ev) => {
    const v = Number(ev.target.value);
    $("freqLabel").textContent = (v / 100).toFixed(2).replace(/\.00$/, ".0");
    $("needle").style.left = ((v - 880) / 520 * 92 + 4) + "%";
    if (state.powered) setStatic(0.01 + Math.abs(v - TARGET) / 520 * 0.08);
    checkTuned();
  });
  function checkTuned() {
    const v = Number($("tune").value);
    if (state.powered && Math.abs(v - TARGET) <= 12 && !state.started) {
      state.started = true; state.tuned = true;
      setStatic(0.02); bell();
      $("voiceStatus").textContent = state.lang === "hi" ? "Frequency mil gayi. Meera sun rahi hai — boliye ya type kijiye." : "Frequency found. Meera is listening — speak or type.";
      showNode(S.start);
    }
  }
  $("voiceBtn").addEventListener("click", () => {
    if (!recog) return;
    recog.lang = state.lang === "hi" ? "hi-IN" : "en-IN";
    $("voiceStatus").textContent = "Listening…";
    try { recog.start(); } catch (e) { /* already listening */ }
  });
  $("typeForm").addEventListener("submit", (ev) => {
    ev.preventDefault();
    const t = $("typeInput").value.trim();
    if (!t) return;
    $("typeInput").value = "";
    handleUtterance(t);
  });
  $("langBtn").addEventListener("click", () => {
    state.lang = state.lang === "en" ? "hi" : "en";
    renderMeters();
    if (state.started) { renderChoices(S.nodes[state.node]); }
  });
  function restart() {
    state.haunting = 0; state.trust = 0; state.items = new Set();
    state.started = false; state.node = S.start;
    $("log").innerHTML = ""; $("choices").innerHTML = "";
    $("endingCard").classList.add("hidden");
    $("tune").value = 880; $("freqLabel").textContent = "88.0"; $("needle").style.left = "4%";
    if (state.powered) { $("onair").textContent = "ON AIR"; }
    renderMeters();
  }
  $("restartBtn").addEventListener("click", restart);
  $("againBtn").addEventListener("click", restart);
  renderMeters();
})();
