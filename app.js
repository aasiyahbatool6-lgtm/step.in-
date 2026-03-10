/* =============================================
   STEP IN — Social Anxiety Support App
   Complete application logic
   ============================================= */

// ─── CONFIGURATION ───────────────────────────
const EXPOSURE_LADDER = {
  class: [
    { prompt: 'Make eye contact with one person', dur: 60, msg: 'A glance is a brave start.' },
    { prompt: 'Say hello to someone near you', dur: 90, msg: 'Your voice belongs here.' },
    { prompt: 'Ask one question in class', dur: 120, msg: 'Curiosity is courage in disguise.' },
    { prompt: 'Share a thought or answer out loud', dur: 120, msg: 'Your perspective adds something no one else can.' }
  ],
  call: [
    { prompt: 'Answer the call and stay on for 1 minute', dur: 60, msg: 'Picking up is the hardest part.' },
    { prompt: 'Keep your camera on for the full call', dur: 120, msg: 'Being seen takes quiet strength.' },
    { prompt: 'Ask one question during the call', dur: 120, msg: 'Your words matter, even when your voice shakes.' }
  ],
  meeting: [
    { prompt: 'Arrive on time and stay for the full meeting', dur: 120, msg: 'Showing up is a full step.' },
    { prompt: 'Sit near someone instead of the edge', dur: 120, msg: 'Closeness builds comfort, one meeting at a time.' },
    { prompt: 'Contribute one idea or response', dur: 120, msg: 'One thought. One moment. That is enough.' }
  ],
  social: [
    { prompt: 'Stay at the event for at least 5 minutes', dur: 300, msg: 'Five minutes of brave.' },
    { prompt: 'Talk to one person, even briefly', dur: 120, msg: 'One conversation is a real connection.' },
    { prompt: 'Share something small about yourself', dur: 120, msg: 'Vulnerability is quiet strength.' }
  ],
  presenting: [
    { prompt: 'Stand up in front of the group', dur: 60, msg: 'Standing up is half the battle won.' },
    { prompt: 'Look at the audience for 10 seconds', dur: 60, msg: 'Their eyes are curious, not critical.' },
    { prompt: 'Speak your first sentence clearly', dur: 90, msg: 'One sentence opens every door.' }
  ],
  other: [
    { prompt: 'Stay in the situation for 2 minutes', dur: 120, msg: 'You are here, and that is enough.' }
  ]
};

const SELF_TALK = {
  general: [
    "I can feel anxious and still stay.",
    "This feeling will rise and fall.",
    "I don't need to perform.",
    "I am allowed to take up space.",
    "Imperfection is human.",
    "I am enough, even when anxious.",
    "This moment will pass. I will still be here.",
    "My anxiety does not define me.",
    "I have survived every anxious moment so far.",
    "Bravery is not the absence of fear."
  ],
  class: [
    "Nobody watches me as closely as I think.",
    "It's okay to not have the perfect answer.",
    "I belong in this classroom.",
    "Learning means getting things wrong sometimes."
  ],
  call: [
    "My voice deserves to be heard.",
    "I can pause and breathe during the call.",
    "I don't need to fill every silence."
  ],
  meeting: [
    "I was invited here for a reason.",
    "One contribution is enough.",
    "Listening is also participating."
  ],
  social: [
    "I can leave whenever I need to.",
    "Small talk is just small — it doesn't need to be deep.",
    "Being quiet is perfectly okay."
  ],
  presenting: [
    "The audience wants me to succeed.",
    "A shaky voice is still a brave voice.",
    "One sentence at a time."
  ],
  other: [
    "I can handle this moment.",
    "I've done hard things before."
  ]
};

const EXERCISE_PROMPTS = {
  breathing: {
    class: "Breathe like you're preparing to raise your hand. Calm and steady.",
    call: "Before you pick up, breathe. In for 4. Out for 6.",
    meeting: "Breathe like no one is watching. Because they aren't.",
    social: "Your breath is your anchor in a crowded room.",
    presenting: "Speakers pause. Speakers breathe. You can too.",
    other: "Slow breaths to steady your heart."
  },
  pmr: {
    class: "Your shoulders carry classroom worry. Let's release it.",
    call: "Phone anxiety lives in your hands and jaw. Let's soften them.",
    meeting: "Meetings tense your shoulders and stomach. Time to let go.",
    social: "Social spaces make us hold our breath. Let's exhale.",
    presenting: "Stage fright grips your chest. We'll loosen that grip.",
    other: "Tense — release — breathe. Let your body guide you."
  },
  imagery: {
    class: "Imagine the classroom is empty. Just you and warm sunlight.",
    call: "Picture yourself after the call. It went better than expected.",
    meeting: "The meeting room is yours. The chair supports you.",
    social: "You're in a garden. Quiet. Safe. No one needs anything from you.",
    presenting: "The audience smiles. They're rooting for you.",
    other: "Close your eyes. Find your safe place."
  },
  grounding: {
    class: "Follow the shapes. Your desk is solid under your hands.",
    call: "Track the movement. Your feet are on the ground.",
    meeting: "Let your eyes follow gently. You are present.",
    social: "Slow shapes. Slow mind. You are here.",
    presenting: "Gentle motion. Gentle breath. You're ready.",
    other: "Follow the gentle shapes with your eyes."
  }
};

const PMR_PARTS = [
  { name: 'Hands', tense: 'Make tight fists. Squeeze hard.', release: 'Let go. Feel the warmth flow in.' },
  { name: 'Arms', tense: 'Flex your biceps tightly. Hold.', release: 'Release. Let your arms go heavy.' },
  { name: 'Shoulders', tense: 'Shrug up toward your ears. Hold it.', release: 'Drop them. Let the tension fall away.' },
  { name: 'Face', tense: 'Scrunch your entire face tight.', release: 'Smooth out. Relax your jaw.' },
  { name: 'Stomach', tense: 'Tighten your stomach. Pull in.', release: 'Release. Let your belly be soft.' },
  { name: 'Legs', tense: 'Press legs together, point toes. Hold.', release: 'Release. Feel heaviness drain away.' }
];

const IMAGERY_PROMPTS = [
  { t: 'Close Your Eyes', d: 'Take a slow breath. Let everything else fade.' },
  { t: 'Your Safe Place', d: 'Imagine somewhere you feel completely safe.' },
  { t: 'Look Around', d: 'Notice the colors, the light, the gentle shapes.' },
  { t: 'Listen', d: 'What sounds are there? Waves, leaves, soft rain...' },
  { t: 'Feel', d: 'Warmth on your skin. Ground beneath you. You are safe.' },
  { t: 'Breathe Here', d: 'Slow deep breaths. No rush. No pressure.' },
  { t: 'You Are Safe', d: 'This place is always here. You can return anytime.' },
  { t: 'Slowly Return', d: 'Notice the room around you. Wiggle your fingers.' }
];

const ENCOURAGEMENTS = [
  "You're doing great. Stay present.",
  "It's okay to feel this way.",
  "You're still here. You're safe.",
  "Anxiety rises, then it falls. Just wait.",
  "You are braver than you think.",
  "Each second here makes you stronger.",
  "This feeling is temporary. You are not.",
  "Almost there. Keep going."
];

// Situation-specific technique sets
const SITUATION_TECHNIQUES = {
  class: [
    { id: 'breathing', name: 'Quick Calm', icon: '🫁', desc: 'Quiet breathing you can do at your desk' },
    { id: 'grounding', name: 'Desk Ground', icon: '✋', desc: 'Feel the desk, chair, your feet — anchor here' },
    { id: 'pmr', name: 'Silent Release', icon: '🧊', desc: 'Subtle tension release no one notices' }
  ],
  call: [
    { id: 'pmr', name: 'Hand Release', icon: '🤲', desc: 'Release the tension from your phone grip' },
    { id: 'breathing', name: 'Pre-Call Breath', icon: '🌬️', desc: 'Calm your voice before answering' },
    { id: 'imagery', name: 'After the Call', icon: '☁️', desc: 'Picture how relieved you\'ll feel after' }
  ],
  meeting: [
    { id: 'breathing', name: 'Centering', icon: '🫧', desc: 'Center yourself in this room, right now' },
    { id: 'pmr', name: 'Seated Release', icon: '🪑', desc: 'Relax while sitting — no one will notice' },
    { id: 'grounding', name: 'Room Anchor', icon: '🔲', desc: 'Ground yourself to the space around you' }
  ],
  social: [
    { id: 'imagery', name: 'Safe Garden', icon: '🌿', desc: 'Find your calm in a quiet inner garden' },
    { id: 'breathing', name: 'Crowd Breath', icon: '🌊', desc: 'Breathe through the noise around you' },
    { id: 'grounding', name: 'Gentle Focus', icon: '👁️', desc: 'Softly focus to slow your racing mind' },
    { id: 'pmr', name: 'Shoulder Drop', icon: '🧘', desc: 'Let go of the weight of being watched' }
  ],
  presenting: [
    { id: 'pmr', name: 'Stage Warm-up', icon: '💪', desc: 'Release tension before you speak' },
    { id: 'breathing', name: 'Speaker Breath', icon: '🎙️', desc: 'Breathe to steady your voice' },
    { id: 'imagery', name: 'Friendly Crowd', icon: '😊', desc: 'Imagine them all rooting for you' }
  ],
  other: [
    { id: 'breathing', name: 'Breathing', icon: '🌬️', desc: 'Slow breaths to steady your heart' },
    { id: 'pmr', name: 'Muscle Relaxation', icon: '✋', desc: 'Tense — release — breathe' },
    { id: 'imagery', name: 'Guided Imagery', icon: '☁️', desc: 'A safe place for your mind' },
    { id: 'grounding', name: 'Visual Calm', icon: '🌊', desc: 'Gentle moving shapes' }
  ]
};

// ─── STATE ───────────────────────────────────
const S = {
  anxBefore: 5, anxAfter: 5,
  situation: null, technique: null,
  feared: '', actual: '',
  exerciseRunning: false, paused: false
};

let timers = [];
let rafId = null;
let countdownId = null;
let remainingSec = 0;
let totalSec = 0;
let selfTalkTimer = null;

// ─── SOUND ENGINE (Nature Sounds via Web Audio API) ───
const Sound = {
  ctx: null, master: null, nodes: [], on: false, _scene: null, _timers: [],

  boot() {
    if (this.ctx) return;
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0;
      this.master.connect(this.ctx.destination);
    } catch(e) {}
  },

  resume() {
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  },

  toggle() {
    this.boot();
    this.resume();
    this.on = !this.on;
    if (this.on) {
      this.master.gain.linearRampToValueAtTime(0.25, this.ctx.currentTime + 0.8);
      this.play(this._scene || 'splash');
    } else {
      this.master.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 0.5);
      setTimeout(() => this.stop(), 600);
    }
    document.getElementById('sound-toggle').dataset.on = this.on ? '1' : '0';
  },

  stop() {
    this._timers.forEach(t => clearTimeout(t));
    this._timers = [];
    this.nodes.forEach(n => { try { n.stop(); } catch(e) {} try { n.disconnect(); } catch(e) {} });
    this.nodes = [];
  },

  // Brown noise buffer (warm, deep)
  brownNoise() {
    const sr = this.ctx.sampleRate;
    const buf = this.ctx.createBuffer(1, sr * 4, sr);
    const d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < d.length; i++) {
      const w = Math.random() * 2 - 1;
      d[i] = (last + 0.02 * w) / 1.02;
      last = d[i];
      d[i] *= 3.5;
    }
    const s = this.ctx.createBufferSource();
    s.buffer = buf; s.loop = true;
    return s;
  },

  // ── Soft Rain: quiet rumble + randomized water droplets ──
  softRain(out) {
    const n = this.brownNoise();
    const lp1 = this.ctx.createBiquadFilter();
    lp1.type = 'lowpass'; lp1.frequency.value = 350;
    const lp2 = this.ctx.createBiquadFilter();
    lp2.type = 'lowpass'; lp2.frequency.value = 600;
    const g = this.ctx.createGain(); g.gain.value = 0.04;
    n.connect(lp1); lp1.connect(lp2); lp2.connect(g); g.connect(out);
    n.start(); this.nodes.push(n);

    const self = this;
    let intensity = 0.5 + Math.random() * 0.5; // random starting intensity
    (function drops() {
      if (!self.on) return;
      // Randomly drift intensity — rain gets heavier/lighter over time
      intensity += (Math.random() - 0.5) * 0.15;
      intensity = Math.max(0.15, Math.min(1.0, intensity));
      // Sometimes skip a beat entirely (random silence)
      if (Math.random() < 0.08) {
        self._timers.push(setTimeout(drops, 800 + Math.random() * 1500));
        return;
      }
      const now = self.ctx.currentTime;
      const count = Math.floor((2 + Math.random() * 8) * intensity);
      for (let i = 0; i < count; i++) {
        const t = now + Math.random() * 0.8;
        const o = self.ctx.createOscillator();
        o.type = 'sine';
        o.frequency.value = 500 + Math.random() * 2200;
        const dlp = self.ctx.createBiquadFilter();
        dlp.type = 'lowpass';
        dlp.frequency.value = 1200 + Math.random() * 1200;
        const dg = self.ctx.createGain();
        const vol = (0.008 + Math.random() * 0.026) * intensity;
        dg.gain.setValueAtTime(vol, t);
        dg.gain.exponentialRampToValueAtTime(0.0001, t + 0.03 + Math.random() * 0.07);
        o.connect(dlp); dlp.connect(dg); dg.connect(out);
        o.start(t); o.stop(t + 0.15);
      }
      // Random timing between bursts
      self._timers.push(setTimeout(drops, 150 + Math.random() * 600));
    })();
  },

  // ── Gentle Ocean: slow waves with random rhythm ──
  gentleOcean(out) {
    const n = this.brownNoise();
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.value = 400;
    const og = this.ctx.createGain(); og.gain.value = 0.03;
    // Randomized wave speed — not a perfect sine
    const waveLfo = this.ctx.createOscillator();
    waveLfo.type = 'sine';
    waveLfo.frequency.value = 0.05 + Math.random() * 0.05; // 10-20s per wave, random
    const waveDepth = this.ctx.createGain();
    waveDepth.gain.value = 0.02 + Math.random() * 0.015;
    waveLfo.connect(waveDepth); waveDepth.connect(og.gain);
    waveLfo.start(); this.nodes.push(waveLfo);
    n.connect(lp); lp.connect(og); og.connect(out);
    n.start(); this.nodes.push(n);
    // Slowly drift wave speed over time
    const self = this;
    (function driftWave() {
      if (!self.on) return;
      waveLfo.frequency.linearRampToValueAtTime(
        0.04 + Math.random() * 0.06,
        self.ctx.currentTime + 8 + Math.random() * 12
      );
      self._timers.push(setTimeout(driftWave, 10000 + Math.random() * 15000));
    })();
  },

  // ── Crickets: direct to speakers, random trills with silences ──
  crickets() {
    const cricketMaster = this.ctx.createGain();
    cricketMaster.gain.value = 0.35;
    cricketMaster.connect(this.ctx.destination);
    this.nodes.push(cricketMaster);

    const self = this;
    // Random number of cricket voices (1-3)
    const voiceCount = 1 + Math.floor(Math.random() * 3);
    const baseFreqs = [3800, 4400, 5100];
    for (let vi = 0; vi < voiceCount; vi++) {
      const baseFreq = baseFreqs[vi] + Math.random() * 400 - 200;
      (function chirpSeq() {
        if (!self.on) return;
        // 20% chance of staying silent this round
        if (Math.random() < 0.2) {
          self._timers.push(setTimeout(chirpSeq, 3000 + Math.random() * 5000));
          return;
        }
        const now = self.ctx.currentTime + 0.05 + Math.random() * 0.3;
        const trillCount = 4 + Math.floor(Math.random() * 16); // 4-19 pips, very random
        const trillGap = 0.03 + Math.random() * 0.04; // 30-70ms, varies each time
        const thisVol = 0.3 + Math.random() * 0.4; // random volume per trill
        for (let c = 0; c < trillCount; c++) {
          const t = now + c * trillGap;
          const o = self.ctx.createOscillator();
          o.type = 'sine';
          o.frequency.value = baseFreq + Math.random() * 400 - 200;
          const env = self.ctx.createGain();
          env.gain.setValueAtTime(0, t);
          env.gain.linearRampToValueAtTime(thisVol, t + 0.006);
          env.gain.setValueAtTime(thisVol * 0.8, t + 0.022);
          env.gain.linearRampToValueAtTime(0, t + 0.036);
          o.connect(env); env.connect(cricketMaster);
          o.start(t); o.stop(t + 0.05);
        }
        // Wildly random gaps — sometimes quick, sometimes long pause
        const gap = Math.random() < 0.3
          ? 800 + Math.random() * 1500    // quick repeat
          : 2500 + Math.random() * 6000;  // longer wait
        self._timers.push(setTimeout(chirpSeq, gap));
      })();
    }
  },

  // ── Soft Birds: sporadic melodic chirps with random patterns ──
  softBirds() {
    const birdMaster = this.ctx.createGain();
    birdMaster.gain.value = 0.25;
    birdMaster.connect(this.ctx.destination);
    this.nodes.push(birdMaster);

    const self = this;
    const calls = [
      // Rising tweet
      function(ctx, t, out) {
        const base = 1500 + Math.random() * 800;
        const o = ctx.createOscillator(); o.type = 'sine';
        o.frequency.setValueAtTime(base, t);
        o.frequency.linearRampToValueAtTime(base + 400 + Math.random() * 800, t + 0.08 + Math.random() * 0.08);
        const dur = 0.12 + Math.random() * 0.1;
        const vol = 0.25 + Math.random() * 0.2;
        const env = ctx.createGain();
        env.gain.setValueAtTime(0, t);
        env.gain.linearRampToValueAtTime(vol, t + 0.015);
        env.gain.setValueAtTime(vol * 0.85, t + dur * 0.7);
        env.gain.linearRampToValueAtTime(0, t + dur);
        o.connect(env); env.connect(out);
        o.start(t); o.stop(t + dur + 0.02);
      },
      // Falling tweet
      function(ctx, t, out) {
        const base = 2400 + Math.random() * 800;
        const o = ctx.createOscillator(); o.type = 'sine';
        o.frequency.setValueAtTime(base, t);
        o.frequency.linearRampToValueAtTime(base - 600 - Math.random() * 600, t + 0.1 + Math.random() * 0.08);
        const dur = 0.14 + Math.random() * 0.1;
        const vol = 0.2 + Math.random() * 0.2;
        const env = ctx.createGain();
        env.gain.setValueAtTime(0, t);
        env.gain.linearRampToValueAtTime(vol, t + 0.01);
        env.gain.setValueAtTime(vol * 0.8, t + dur * 0.6);
        env.gain.linearRampToValueAtTime(0, t + dur);
        o.connect(env); env.connect(out);
        o.start(t); o.stop(t + dur + 0.02);
      },
      // Two-note (random interval)
      function(ctx, t, out) {
        const hi = 1800 + Math.random() * 1000;
        const gap = 0.1 + Math.random() * 0.12;
        [hi, hi * (0.65 + Math.random() * 0.2)].forEach((freq, i) => {
          const o = ctx.createOscillator(); o.type = 'sine';
          const st = t + i * gap;
          o.frequency.value = freq + Math.random() * 50;
          const dur = 0.08 + Math.random() * 0.08;
          const vol = 0.2 + Math.random() * 0.2;
          const env = ctx.createGain();
          env.gain.setValueAtTime(0, st);
          env.gain.linearRampToValueAtTime(vol, st + 0.01);
          env.gain.setValueAtTime(vol * 0.7, st + dur * 0.7);
          env.gain.linearRampToValueAtTime(0, st + dur);
          o.connect(env); env.connect(out);
          o.start(st); o.stop(st + dur + 0.02);
        });
      },
      // Warble
      function(ctx, t, out) {
        const base = 1800 + Math.random() * 1000;
        const o = ctx.createOscillator(); o.type = 'sine';
        o.frequency.value = base;
        const vib = ctx.createOscillator();
        vib.type = 'sine'; vib.frequency.value = 8 + Math.random() * 14;
        const vibD = ctx.createGain();
        vibD.gain.value = 100 + Math.random() * 200;
        vib.connect(vibD); vibD.connect(o.frequency);
        const dur = 0.18 + Math.random() * 0.2;
        const vol = 0.2 + Math.random() * 0.15;
        const env = ctx.createGain();
        env.gain.setValueAtTime(0, t);
        env.gain.linearRampToValueAtTime(vol, t + 0.02);
        env.gain.setValueAtTime(vol * 0.8, t + dur * 0.7);
        env.gain.linearRampToValueAtTime(0, t + dur);
        o.connect(env); env.connect(out);
        o.start(t); o.stop(t + dur + 0.02);
        vib.start(t); vib.stop(t + dur + 0.02);
      },
      // Three-note trill
      function(ctx, t, out) {
        const base = 2000 + Math.random() * 800;
        const notes = [base, base * 1.2, base * 0.9];
        notes.forEach((freq, i) => {
          const gap = 0.08 + Math.random() * 0.06;
          const o = ctx.createOscillator(); o.type = 'sine';
          const st = t + i * gap;
          o.frequency.value = freq + Math.random() * 80;
          const vol = 0.18 + Math.random() * 0.15;
          const env = ctx.createGain();
          env.gain.setValueAtTime(0, st);
          env.gain.linearRampToValueAtTime(vol, st + 0.01);
          env.gain.linearRampToValueAtTime(0, st + 0.07 + Math.random() * 0.04);
          o.connect(env); env.connect(out);
          o.start(st); o.stop(st + 0.12);
        });
      },
      // ── Morning song: long sustained note with gentle vibrato (koel/robin) ──
      function(ctx, t, out) {
        const base = 1400 + Math.random() * 600;
        const dur = 0.6 + Math.random() * 0.8; // 0.6-1.4s — long sustained
        const o = ctx.createOscillator(); o.type = 'sine';
        o.frequency.setValueAtTime(base, t);
        // Gentle pitch drift — rises slightly like a morning call
        o.frequency.linearRampToValueAtTime(base + 50 + Math.random() * 150, t + dur * 0.6);
        o.frequency.linearRampToValueAtTime(base + Math.random() * 80, t + dur);
        // Soft vibrato
        const vib = ctx.createOscillator(); vib.type = 'sine';
        vib.frequency.value = 4 + Math.random() * 3; // slow gentle wobble
        const vibD = ctx.createGain(); vibD.gain.value = 20 + Math.random() * 30;
        vib.connect(vibD); vibD.connect(o.frequency);
        const vol = 0.2 + Math.random() * 0.15;
        const env = ctx.createGain();
        env.gain.setValueAtTime(0, t);
        env.gain.linearRampToValueAtTime(vol, t + 0.04);       // soft attack
        env.gain.setValueAtTime(vol * 0.9, t + dur * 0.5);     // sustain
        env.gain.linearRampToValueAtTime(vol * 0.7, t + dur * 0.85);
        env.gain.linearRampToValueAtTime(0, t + dur);           // gentle fade
        o.connect(env); env.connect(out);
        o.start(t); o.stop(t + dur + 0.05);
        vib.start(t); vib.stop(t + dur + 0.05);
      },
      // ── Descending morning call: long note that slowly drops (cuckoo/dove) ──
      function(ctx, t, out) {
        const base = 2200 + Math.random() * 600;
        const dur = 0.5 + Math.random() * 0.7;
        const o = ctx.createOscillator(); o.type = 'sine';
        o.frequency.setValueAtTime(base, t);
        o.frequency.exponentialRampToValueAtTime(base * (0.6 + Math.random() * 0.15), t + dur);
        const vol = 0.18 + Math.random() * 0.15;
        const env = ctx.createGain();
        env.gain.setValueAtTime(0, t);
        env.gain.linearRampToValueAtTime(vol, t + 0.03);
        env.gain.setValueAtTime(vol * 0.85, t + dur * 0.4);
        env.gain.linearRampToValueAtTime(0, t + dur);
        o.connect(env); env.connect(out);
        o.start(t); o.stop(t + dur + 0.05);
      },
      // ── Two-tone morning song: long high, pause, long low (bulbul) ──
      function(ctx, t, out) {
        const hi = 1800 + Math.random() * 800;
        const lo = hi * (0.7 + Math.random() * 0.1);
        const pause = 0.15 + Math.random() * 0.2;
        [hi, lo].forEach((freq, i) => {
          const dur = 0.35 + Math.random() * 0.4;
          const st = i === 0 ? t : t + dur + pause;
          const o = ctx.createOscillator(); o.type = 'sine';
          o.frequency.value = freq;
          // Slight pitch bend within each note
          o.frequency.linearRampToValueAtTime(freq + (Math.random() - 0.3) * 60, st + dur);
          const vib = ctx.createOscillator(); vib.type = 'sine';
          vib.frequency.value = 3 + Math.random() * 4;
          const vibD = ctx.createGain(); vibD.gain.value = 15 + Math.random() * 25;
          vib.connect(vibD); vibD.connect(o.frequency);
          const vol = 0.18 + Math.random() * 0.12;
          const env = ctx.createGain();
          env.gain.setValueAtTime(0, st);
          env.gain.linearRampToValueAtTime(vol, st + 0.035);
          env.gain.setValueAtTime(vol * 0.85, st + dur * 0.6);
          env.gain.linearRampToValueAtTime(0, st + dur);
          o.connect(env); env.connect(out);
          o.start(st); o.stop(st + dur + 0.05);
          vib.start(st); vib.stop(st + dur + 0.05);
        });
      }
    ];

    (function birdCall() {
      if (!self.on) return;
      // 15% chance of skipping (random silence)
      if (Math.random() < 0.15) {
        self._timers.push(setTimeout(birdCall, 4000 + Math.random() * 8000));
        return;
      }
      const now = self.ctx.currentTime + 0.05 + Math.random() * 0.15;
      const call = calls[Math.floor(Math.random() * calls.length)];
      call(self.ctx, now, birdMaster);
      // Random chance of 1-2 follow-up calls
      const repeats = Math.random() < 0.4 ? 1 + Math.floor(Math.random() * 2) : 0;
      for (let r = 0; r < repeats; r++) {
        const delay = 0.3 + Math.random() * 0.6 + r * 0.5;
        const call2 = calls[Math.floor(Math.random() * calls.length)];
        call2(self.ctx, now + delay, birdMaster);
      }
      // Wildly random gap — 2s to 12s
      self._timers.push(setTimeout(birdCall, 2000 + Math.random() * 10000));
    })();
  },

  // ── Gentle Breeze: soft air movement with drifting speed ──
  gentleBreeze(out) {
    const n = this.brownNoise();
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 200 + Math.random() * 100;
    bp.Q.value = 0.1 + Math.random() * 0.1;
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.value = 350 + Math.random() * 100;
    const lfo = this.ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.015 + Math.random() * 0.025; // random sway speed
    const d = this.ctx.createGain();
    d.gain.value = 60 + Math.random() * 80;
    lfo.connect(d); d.connect(bp.frequency);
    lfo.start(); this.nodes.push(lfo);
    const g = this.ctx.createGain(); g.gain.value = 0.08;
    n.connect(bp); bp.connect(lp); lp.connect(g); g.connect(out);
    n.start(); this.nodes.push(n);
    // Drift breeze character over time
    const self = this;
    (function driftBreeze() {
      if (!self.on) return;
      const t = self.ctx.currentTime;
      lfo.frequency.linearRampToValueAtTime(0.01 + Math.random() * 0.04, t + 6 + Math.random() * 10);
      g.gain.linearRampToValueAtTime(0.04 + Math.random() * 0.1, t + 5 + Math.random() * 8);
      self._timers.push(setTimeout(driftBreeze, 8000 + Math.random() * 12000));
    })();
  },

  // ── Scene compositions — breeze on all, random layer presence ──
  play(scene) {
    this.stop();
    this._scene = scene;
    if (!this.ctx || !this.on) return;
    const g = this.ctx.createGain();
    g.gain.value = 1;
    g.connect(this.master);
    this.nodes.push(g);

    // Breeze on everything (very soft)
    this.gentleBreeze(g);

    switch(scene) {
      case 'splash': case 'checkin': case 'calm':
        this.softRain(g); this.gentleOcean(g); this.softBirds(); break;
      case 'breathing':
        this.softRain(g); this.gentleOcean(g); this.crickets(); this.softBirds(); break;
      case 'pmr':
        this.softRain(g); this.gentleOcean(g); this.softBirds(); break;
      case 'imagery':
        this.gentleOcean(g); this.crickets(); this.softBirds(); break;
      case 'grounding':
        this.softRain(g); this.crickets(); this.softBirds(); break;
      case 'exposure':
        this.softRain(g); this.gentleOcean(g); this.softBirds(); break;
      default:
        this.gentleOcean(g); this.crickets(); this.softBirds(); break;
    }
  }
};

// ─── LUMINOUS PARTICLES ─────────────────────
function initLuminous() {
  const c = document.getElementById('luminous-particles');
  for (let i = 0; i < 15; i++) {
    const p = document.createElement('div');
    p.className = 'lumi';
    const size = 2 + Math.random() * 4;
    Object.assign(p.style, {
      width: size + 'px', height: size + 'px',
      left: Math.random() * 100 + '%',
      bottom: (-5 + Math.random() * 10) + '%',
      animationDuration: (14 + Math.random() * 16) + 's',
      animationDelay: (Math.random() * 12) + 's'
    });
    c.appendChild(p);
  }
}

// ─── STORAGE ─────────────────────────────────
const STORE_KEY = 'stepin_data';

function loadData() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return { v: 1, sessions: [], streakDays: [], exposureProgress: {} };
}

function saveData(d) {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(d)); } catch (e) {}
}

function addSession(sit, before, after, technique) {
  const d = loadData();
  const today = new Date().toISOString().split('T')[0];
  d.sessions.push({ date: today, situation: sit, before, after, technique });
  if (!d.streakDays.includes(today)) d.streakDays.push(today);
  saveData(d);
}

function getStreak() {
  const d = loadData();
  const days = d.streakDays.sort().reverse();
  if (!days.length) return 0;
  let streak = 0;
  const today = new Date();
  for (let i = 0; i <= 60; i++) {
    const check = new Date(today);
    check.setDate(check.getDate() - i);
    const ds = check.toISOString().split('T')[0];
    if (days.includes(ds)) streak++;
    else if (i > 0) break;
  }
  return streak;
}

function getExpStep(sit) {
  const d = loadData();
  return (d.exposureProgress && d.exposureProgress[sit]) || 0;
}

function advanceExpStep(sit) {
  const d = loadData();
  if (!d.exposureProgress) d.exposureProgress = {};
  const ladder = EXPOSURE_LADDER[sit] || EXPOSURE_LADDER.other;
  const cur = d.exposureProgress[sit] || 0;
  if (cur < ladder.length - 1) d.exposureProgress[sit] = cur + 1;
  saveData(d);
}

// ─── NAVIGATION ──────────────────────────────
function go(id) {
  const cur = document.querySelector('.screen.active');
  const nxt = document.getElementById(id);
  if (!nxt || cur === nxt) return;
  if (cur) {
    cur.classList.remove('active');
    cur.classList.add('exit-left');
    setTimeout(() => cur.classList.remove('exit-left', 'enter-right', 'enter-left'), 500);
  }
  nxt.classList.remove('exit-left', 'exit-right', 'enter-left');
  nxt.classList.add('enter-right', 'active');
  setTimeout(() => nxt.classList.remove('enter-right'), 500);
  nxt.scrollTop = 0;
  onEnter(id);
}

function goBack(id) {
  const cur = document.querySelector('.screen.active');
  const nxt = document.getElementById(id);
  if (!nxt || cur === nxt) return;
  if (cur) {
    cur.classList.remove('active');
    cur.classList.add('exit-right');
    setTimeout(() => cur.classList.remove('exit-right', 'enter-right', 'enter-left'), 500);
  }
  nxt.classList.remove('exit-left', 'exit-right', 'enter-right');
  nxt.classList.add('enter-left', 'active');
  setTimeout(() => nxt.classList.remove('enter-left'), 500);
  nxt.scrollTop = 0;
  onEnter(id);
}

function onEnter(id) {
  // Scene-specific ambient sound
  const soundMap = {
    'screen-splash': 'splash', 'screen-checkin': 'checkin',
    'screen-calm': 'calm', 'screen-breathing': 'breathing',
    'screen-pmr': 'pmr', 'screen-imagery': 'imagery',
    'screen-grounding': 'grounding', 'screen-exposure': 'exposure',
    'screen-reflection': 'reflection', 'screen-complete': 'complete',
    'screen-progress': 'progress'
  };
  Sound.play(soundMap[id] || 'default');

  if (id === 'screen-calm') setupTechniqueScreen();
  if (id === 'screen-complete') {
    setTimeout(spawnHearts, 300);
    setTimeout(spawnConfetti, 100);
  }
  if (id === 'screen-progress') renderProgress();
  if (id === 'screen-exposure') setupExposure();
}

// ─── AMBIENT BACKGROUND ──────────────────────
function initAmbient() {
  const c = document.getElementById('ambient-bg');
  for (let i = 0; i < 6; i++) {
    const s = document.createElement('div');
    s.className = 'ambient-shape';
    const size = 40 + Math.random() * 80;
    Object.assign(s.style, {
      width: size + 'px', height: size + 'px',
      left: Math.random() * 100 + '%',
      top: Math.random() * 100 + '%',
      animationDuration: (18 + Math.random() * 22) + 's',
      animationDelay: (Math.random() * 10) + 's',
      opacity: 0.06 + Math.random() * 0.08
    });
    c.appendChild(s);
  }
}

// ─── TICK SLIDER ─────────────────────────────
function initSlider(sliderId, bubbleId, onChange) {
  const sl = document.getElementById(sliderId);
  const bb = document.getElementById(bubbleId);
  function update() {
    const v = parseInt(sl.value);
    const pct = v / 10;
    const w = sl.offsetWidth;
    const thumb = 22;
    const left = pct * (w - thumb) + thumb / 2;
    bb.style.left = left + 'px';
    bb.textContent = v;
    if (onChange) onChange(v);
  }
  sl.addEventListener('input', update);
  window.addEventListener('resize', update);
  requestAnimationFrame(update);
}

// ─── CHECK-IN ────────────────────────────────
function initCheckin() {
  document.querySelectorAll('.sit-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.sit-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      S.situation = btn.dataset.sit;
      document.getElementById('btn-start-calming').disabled = false;
    });
  });
}

function startCalming() {
  if (!S.situation) return;
  S.anxBefore = parseInt(document.getElementById('slider-before').value);
  go('screen-calm');
}

// ─── TECHNIQUE SELECTION ─────────────────────
function setupTechniqueScreen() {
  const sit = S.situation || 'other';
  const techs = SITUATION_TECHNIQUES[sit] || SITUATION_TECHNIQUES.other;
  const list = document.getElementById('tech-list');
  list.innerHTML = '';
  techs.forEach(t => {
    const btn = document.createElement('button');
    btn.className = 'tech-card';
    btn.onclick = () => pickTechnique(t.id);
    btn.innerHTML = '<div class="tech-icon">' + t.icon + '</div>' +
      '<div><div class="tech-title">' + t.name + '</div>' +
      '<div class="tech-sub">' + t.desc + '</div></div>';
    list.appendChild(btn);
  });
}

function pickTechnique(tech) {
  S.technique = tech;
  const map = { breathing: 'screen-breathing', pmr: 'screen-pmr', imagery: 'screen-imagery', grounding: 'screen-grounding' };
  go(map[tech]);
  setTimeout(() => startExercise(tech), 500);
}

// ─── EXERCISE ENGINE ─────────────────────────
function startExercise(tech) {
  stopExercise();
  S.exerciseRunning = true;
  S.paused = false;
  const sit = S.situation || 'other';

  if (tech === 'breathing') runBreathing(sit);
  else if (tech === 'pmr') runPMR(sit);
  else if (tech === 'imagery') runImagery(sit);
  else if (tech === 'grounding') runGrounding(sit);
}

function stopExercise() {
  S.exerciseRunning = false;
  S.paused = false;
  timers.forEach(t => clearTimeout(t));
  timers = [];
  if (countdownId) { clearInterval(countdownId); countdownId = null; }
  if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
  // reset orbs
  ['breath-orb', 'pmr-orb', 'img-orb'].forEach(id => {
    const el = document.getElementById(id);
    if (el) { el.className = 'orb'; el.style.animation = ''; el.style.animationPlayState = ''; }
  });
  // reset pause buttons to pause icon
  document.querySelectorAll('.btn-pause').forEach(btn => {
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>';
  });
}

function endExercise(dest) {
  stopExercise();
  goBack(dest);
}

function finishExercise() {
  stopExercise();
  showSelfTalk();
}

function togglePause() {
  S.paused = !S.paused;
  // Update all pause button icons
  document.querySelectorAll('.btn-pause').forEach(btn => {
    if (S.paused) {
      btn.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
    } else {
      btn.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>';
    }
  });
  // Pause/resume orb CSS animations
  const state = S.paused ? 'paused' : 'running';
  ['breath-orb', 'pmr-orb', 'img-orb'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.animationPlayState = state;
  });
}

// Wait until unpaused then run fn
function whenReady(fn) {
  if (!S.exerciseRunning) return;
  if (!S.paused) { fn(); return; }
  const t = setTimeout(() => whenReady(fn), 150);
  timers.push(t);
}

// Timer helper
function startTimer(elId, secs, onDone) {
  totalSec = secs;
  remainingSec = secs;
  const el = document.getElementById(elId);
  fmtTimer(el, remainingSec);
  countdownId = setInterval(() => {
    if (S.paused) return;
    remainingSec--;
    fmtTimer(el, remainingSec);
    if (remainingSec <= 0) {
      clearInterval(countdownId);
      countdownId = null;
      if (onDone) onDone();
    }
  }, 1000);
}

function fmtTimer(el, s) {
  const m = Math.floor(s / 60);
  el.textContent = m + ':' + String(s % 60).padStart(2, '0');
}

// ─── BREATHING ───────────────────────────────
function runBreathing(sit) {
  const orb = document.getElementById('breath-orb');
  const instr = document.getElementById('breath-instr');
  instr.textContent = EXERCISE_PROMPTS.breathing[sit] || EXERCISE_PROMPTS.breathing.other;

  startTimer('breath-timer', 180, () => {
    orb.className = 'orb';
    instr.textContent = 'Great work. Take a moment.';
    setTimeout(finishExercise, 1500);
  });

  function cycle() {
    if (!S.exerciseRunning) return;
    whenReady(() => {
      if (!S.exerciseRunning) return;
      orb.className = 'orb inhale';
      instr.textContent = 'Breathe in...';
      const t1 = setTimeout(() => {
        whenReady(() => {
          if (!S.exerciseRunning) return;
          orb.className = 'orb exhale';
          instr.textContent = 'Breathe out...';
        });
      }, 4000);
      timers.push(t1);
      const t2 = setTimeout(() => { if (S.exerciseRunning) cycle(); }, 10000);
      timers.push(t2);
    });
  }
  cycle();
}

// ─── PMR ─────────────────────────────────────
function runPMR(sit) {
  const orb = document.getElementById('pmr-orb');
  const instr = document.getElementById('pmr-instr');
  instr.textContent = EXERCISE_PROMPTS.pmr[sit] || EXERCISE_PROMPTS.pmr.other;

  startTimer('pmr-timer', 300, () => {
    orb.className = 'orb';
    instr.textContent = 'Fully relaxed. Enjoy this feeling.';
    setTimeout(finishExercise, 1500);
  });

  let idx = 0;
  function runPart() {
    if (idx >= PMR_PARTS.length || !S.exerciseRunning) {
      orb.className = 'orb';
      instr.textContent = 'Your whole body is calm and heavy.';
      return;
    }
    whenReady(() => {
      if (!S.exerciseRunning) return;
      const p = PMR_PARTS[idx];
      orb.className = 'orb tense';
      instr.textContent = `Tense: ${p.name} — ${p.tense}`;
      const t1 = setTimeout(() => {
        whenReady(() => {
          if (!S.exerciseRunning) return;
          orb.className = 'orb release';
          instr.textContent = `Release: ${p.name} — ${p.release}`;
        });
      }, 12000);
      timers.push(t1);
      const t2 = setTimeout(() => {
        idx++;
        if (S.exerciseRunning) runPart();
      }, 42000);
      timers.push(t2);
    });
  }
  // Initial delay
  const t0 = setTimeout(runPart, 2000);
  timers.push(t0);
}

// ─── IMAGERY ─────────────────────────────────
function runImagery(sit) {
  const orb = document.getElementById('img-orb');
  const instr = document.getElementById('img-instr');
  instr.textContent = EXERCISE_PROMPTS.imagery[sit] || EXERCISE_PROMPTS.imagery.other;

  // Spawn particles
  const pLayer = document.getElementById('img-particles');
  pLayer.innerHTML = '';
  for (let i = 0; i < 10; i++) {
    const p = document.createElement('div');
    p.className = 'imagery-particle';
    const pSize = (3 + Math.random() * 5) + 'px';
    Object.assign(p.style, {
      width: pSize,
      height: pSize,
      left: (10 + Math.random() * 80) + '%',
      top: (30 + Math.random() * 60) + '%',
      animationDelay: (Math.random() * 5) + 's',
      animationDuration: (4 + Math.random() * 4) + 's'
    });
    pLayer.appendChild(p);
  }

  startTimer('img-timer', 240, () => {
    instr.textContent = 'Welcome back. Carry this calm with you.';
    setTimeout(finishExercise, 1500);
  });

  const interval = 240000 / IMAGERY_PROMPTS.length;
  IMAGERY_PROMPTS.forEach((pr, i) => {
    const t = setTimeout(() => {
      whenReady(() => {
        if (!S.exerciseRunning) return;
        instr.style.opacity = 0;
        setTimeout(() => {
          instr.textContent = pr.t + ' — ' + pr.d;
          instr.style.opacity = 1;
        }, 300);
      });
    }, i * interval);
    timers.push(t);
  });
}

// ─── GROUNDING (Canvas) ─────────────────────
function runGrounding(sit) {
  const instr = document.getElementById('gnd-instr');
  instr.textContent = EXERCISE_PROMPTS.grounding[sit] || EXERCISE_PROMPTS.grounding.other;

  const canvas = document.getElementById('grounding-canvas');
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const size = 260;
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  canvas.style.width = size + 'px';
  canvas.style.height = size + 'px';
  ctx.scale(dpr, dpr);

  startTimer('gnd-timer', 180, () => {
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    instr.textContent = 'Grounded. You are present.';
    setTimeout(finishExercise, 1500);
  });

  const cx = size / 2, cy = size / 2;
  let t = 0;

  function draw() {
    if (!S.exerciseRunning) return;
    if (S.paused) { rafId = requestAnimationFrame(draw); return; }
    t += 0.007;
    ctx.clearRect(0, 0, size, size);

    for (let i = 0; i < 5; i++) {
      const off = (i / 5) * Math.PI * 2;
      const tt = t + off;
      const sc = 50 + i * 12;
      const x = cx + sc * Math.sin(tt);
      const y = cy + sc * 0.5 * Math.sin(tt * 2);
      const r = 10 + i * 4;
      const a = 0.12 + (i / 5) * 0.18;

      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(232,135,154,${a})`;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(x, y, r * 0.45, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,182,193,${a + 0.1})`;
      ctx.fill();
    }

    const pr = 16 + 6 * Math.sin(t * 1.5);
    ctx.beginPath();
    ctx.arc(cx, cy, pr, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,210,220,0.35)';
    ctx.fill();

    rafId = requestAnimationFrame(draw);
  }
  draw();
}

// ─── SELF-TALK OVERLAY ───────────────────────
function showSelfTalk() {
  const sit = S.situation || 'other';
  const pool = [...SELF_TALK.general, ...(SELF_TALK[sit] || [])];
  const msg = pool[Math.floor(Math.random() * pool.length)];
  document.getElementById('self-talk-text').textContent = msg;
  document.getElementById('self-talk-overlay').classList.add('show');
  selfTalkTimer = setTimeout(dismissSelfTalk, 8000);
}

function dismissSelfTalk() {
  if (selfTalkTimer) { clearTimeout(selfTalkTimer); selfTalkTimer = null; }
  document.getElementById('self-talk-overlay').classList.remove('show');
  setTimeout(() => go('screen-exposure'), 400);
}

// ─── EXPOSURE ────────────────────────────────
function setupExposure() {
  const sit = S.situation || 'other';
  const ladder = EXPOSURE_LADDER[sit] || EXPOSURE_LADDER.other;
  const step = Math.min(getExpStep(sit), ladder.length - 1);
  const item = ladder[step];

  document.getElementById('exp-step').innerHTML =
    item.prompt + (item.dur >= 60 ? ` for <strong>${Math.ceil(item.dur / 60)} minute${item.dur >= 120 ? 's' : ''}</strong>` : '');
  document.getElementById('exp-encourage').textContent = item.msg;
  document.getElementById('exp-bar').style.width = '0%';
  const btn = document.getElementById('btn-doing-it');
  btn.classList.remove('hidden');
  btn.textContent = "I'm doing it";
  btn.disabled = false;
  btn.onclick = startExposure;
}

let expInterval = null;
function startExposure() {
  const sit = S.situation || 'other';
  const ladder = EXPOSURE_LADDER[sit] || EXPOSURE_LADDER.other;
  const step = Math.min(getExpStep(sit), ladder.length - 1);
  const item = ladder[step];
  const dur = item.dur;
  let elapsed = 0;

  const bar = document.getElementById('exp-bar');
  const btn = document.getElementById('btn-doing-it');
  const enc = document.getElementById('exp-encourage');
  btn.textContent = 'Stay present...';
  btn.disabled = true;

  let encIdx = 0;
  expInterval = setInterval(() => {
    elapsed++;
    bar.style.width = (elapsed / dur * 100) + '%';

    if (elapsed % 15 === 0) {
      enc.style.opacity = 0;
      setTimeout(() => {
        enc.textContent = ENCOURAGEMENTS[encIdx % ENCOURAGEMENTS.length];
        enc.style.opacity = 1;
        encIdx++;
      }, 200);
    }

    if (elapsed >= dur) {
      clearInterval(expInterval);
      expInterval = null;
      btn.textContent = 'Continue';
      btn.disabled = false;
      btn.onclick = () => go('screen-reflection');
      enc.textContent = 'You made it. Incredible.';
    }
  }, 1000);
}

// ─── REFLECTION ──────────────────────────────
function submitReflection() {
  S.anxAfter = parseInt(document.getElementById('slider-after').value);
  S.feared = document.getElementById('in-feared').value;
  S.actual = document.getElementById('in-actual').value;

  // Save to localStorage
  addSession(S.situation, S.anxBefore, S.anxAfter, S.technique);

  // Advance exposure ladder if anxiety decreased
  if (S.anxAfter <= S.anxBefore) {
    advanceExpStep(S.situation || 'other');
  }

  // Update completion screen
  document.getElementById('sum-before').textContent = S.anxBefore;
  document.getElementById('sum-after').textContent = S.anxAfter;

  const diff = S.anxBefore - S.anxAfter;
  let msg;
  if (diff > 2) msg = 'Your anxiety dropped significantly. Facing situations, rather than avoiding them, reduces anxiety over time.';
  else if (diff > 0) msg = 'Even a small decrease matters. Each time you step in, you build evidence that you can handle more than anxiety tells you.';
  else if (diff === 0) msg = "Your anxiety stayed the same — and that's okay. The important thing is you stayed. Habituation takes time.";
  else msg = "Sometimes anxiety doesn't drop right away. What matters is you faced the situation. Courage isn't the absence of fear.";
  document.getElementById('cbt-msg').textContent = msg;

  const sitMsgs = {
    class: 'You stepped into class today.',
    call: 'You took that call.',
    meeting: 'You showed up to the meeting.',
    social: 'You went to the social event.',
    presenting: 'You presented today.',
    other: 'You faced your situation.'
  };
  document.getElementById('comp-msg').textContent =
    (sitMsgs[S.situation] || 'You stepped in today.') + ' That takes real courage.';

  go('screen-complete');
}

// ─── COMPLETION EFFECTS ──────────────────────
function spawnHearts() {
  const c = document.getElementById('hearts-burst');
  c.innerHTML = '';
  for (let i = 0; i < 12; i++) {
    const h = document.createElement('div');
    h.className = 'float-heart';
    h.textContent = ['❤', '🩷', '💕', '🤍'][i % 4];
    h.style.setProperty('--hx', (Math.random() * 140 - 70) + 'px');
    h.style.setProperty('--hy', (Math.random() * -120 - 20) + 'px');
    h.style.animationDelay = (i * 0.12) + 's';
    c.appendChild(h);
  }
}

function spawnConfetti() {
  const c = document.getElementById('confetti-layer');
  c.innerHTML = '';
  const colors = ['#FFB6C1', '#E8879A', '#FFD6E0', '#F4A0B0', '#D4708A', '#FFF0F5'];
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.className = 'confetti';
    Object.assign(p.style, {
      left: Math.random() * 100 + '%',
      background: colors[i % colors.length],
      animationDelay: (Math.random() * 1.5) + 's',
      animationDuration: (2 + Math.random() * 2) + 's',
      width: (4 + Math.random() * 6) + 'px',
      height: (4 + Math.random() * 6) + 'px',
      borderRadius: Math.random() > 0.5 ? '50%' : '2px'
    });
    c.appendChild(p);
  }
}

// ─── PROGRESS CHART ──────────────────────────
function renderProgress() {
  const d = loadData();
  const sessions = d.sessions.slice(-10); // last 10

  // Streak
  const streak = getStreak();
  document.getElementById('streak-num').textContent = streak;
  const iconsEl = document.getElementById('streak-icons');
  iconsEl.innerHTML = '';
  for (let i = 0; i < 7; i++) {
    const day = document.createElement('div');
    day.className = 'streak-day ' + (i < streak && i < 7 ? 'filled' : 'empty');
    day.textContent = i < streak ? '✓' : '';
    iconsEl.appendChild(day);
  }

  // Chart
  const canvas = document.getElementById('progress-chart');
  const rect = canvas.parentElement.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  canvas.style.width = rect.width + 'px';
  canvas.style.height = rect.height + 'px';
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  const W = rect.width, H = rect.height;
  const pad = { t: 15, r: 15, b: 25, l: 30 };
  const cw = W - pad.l - pad.r;
  const ch = H - pad.t - pad.b;

  // Grid
  ctx.strokeStyle = 'rgba(200,150,170,0.12)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 10; i += 2) {
    const y = pad.t + ch - (i / 10) * ch;
    ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(W - pad.r, y); ctx.stroke();
    ctx.fillStyle = '#C4A0B0';
    ctx.font = '10px Quicksand';
    ctx.textAlign = 'right';
    ctx.fillText(i, pad.l - 6, y + 3);
  }

  if (sessions.length < 2) {
    ctx.fillStyle = '#C4A0B0';
    ctx.font = '13px Quicksand';
    ctx.textAlign = 'center';
    ctx.fillText('Complete 2+ sessions to see your chart', W / 2, H / 2);
    return;
  }

  const n = sessions.length;
  const gap = cw / (n - 1);

  function drawLine(data, color) {
    ctx.beginPath();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.5;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    const pts = data.map((v, i) => ({
      x: pad.l + i * gap,
      y: pad.t + ch - (v / 10) * ch
    }));

    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) {
      const prev = pts[i - 1];
      const cur = pts[i];
      const cpx = (prev.x + cur.x) / 2;
      ctx.bezierCurveTo(cpx, prev.y, cpx, cur.y, cur.x, cur.y);
    }
    ctx.stroke();

    // Data points
    pts.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
      ctx.fillStyle = '#fff';
      ctx.fill();
    });
  }

  drawLine(sessions.map(s => s.before), '#D4708A');
  drawLine(sessions.map(s => s.after), '#FFB6C1');
}

// ─── RESET ───────────────────────────────────
function resetApp() {
  stopExercise();
  if (expInterval) { clearInterval(expInterval); expInterval = null; }

  S.anxBefore = 5; S.anxAfter = 5;
  S.situation = null; S.technique = null;
  S.feared = ''; S.actual = '';

  document.getElementById('slider-before').value = 5;
  document.getElementById('slider-after').value = 5;
  document.querySelectorAll('.sit-btn').forEach(b => b.classList.remove('selected'));
  document.getElementById('btn-start-calming').disabled = true;
  document.getElementById('in-feared').value = '';
  document.getElementById('in-actual').value = '';

  // Reset exposure button
  const btn = document.getElementById('btn-doing-it');
  btn.textContent = "I'm doing it";
  btn.disabled = false;
  btn.onclick = startExposure;
  document.getElementById('exp-bar').style.width = '0%';

  // Re-init slider bubbles
  requestAnimationFrame(() => {
    initSlider('slider-before', 'bubble-before', v => S.anxBefore = v);
    initSlider('slider-after', 'bubble-after', v => S.anxAfter = v);
  });

  go('screen-splash');
}

// ─── INIT ────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initAmbient();
  initLuminous();
  initCheckin();
  initSlider('slider-before', 'bubble-before', v => S.anxBefore = v);
  initSlider('slider-after', 'bubble-after', v => S.anxAfter = v);

  // Auto-enable sound on first user interaction
  Sound.boot();
  Sound.on = true;
  document.getElementById('sound-toggle').dataset.on = '1';
  function startAudioOnGesture() {
    Sound.resume();
    Sound.master.gain.linearRampToValueAtTime(0.25, Sound.ctx.currentTime + 0.5);
    Sound.play(Sound._scene || 'splash');
    document.removeEventListener('pointerdown', startAudioOnGesture);
    document.removeEventListener('keydown', startAudioOnGesture);
  }
  document.addEventListener('pointerdown', startAudioOnGesture, { once: true });
  document.addEventListener('keydown', startAudioOnGesture, { once: true });

  // Button ripple effect
  document.querySelectorAll('.btn-pill').forEach(btn => {
    btn.addEventListener('pointerdown', e => {
      const r = btn.getBoundingClientRect();
      btn.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
      btn.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
    });
  });
});
