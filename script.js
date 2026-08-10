/* ========================================================
   NOVELA GRÁFICA - MIGUEL
   Lógica principal
   ======================================================== */

// ============ CONFIGURACIÓN PERSONALIZABLE ============

// Nombres aceptados (todas las variantes de mayúsculas)
const ACCEPTED_NAME = "miguel";

// Datos que "escribe" la máquina en la pantalla de carga
const LOADING_LINES = [
  "> Iniciando protocolo de carga de consciencia...",
  "> Estableciendo conexión neuronal... OK",
  "> Escaneando identidad: MIGUEL",
  "> Cargando perfil de usuario...",
  ">   · Madre: María Eugenia (jajaj)",
  ">   · Padre: Carlos Álvaro (jajaj)",
  ">   · Hermana: Carmen (jajaj)",
  ">   · Ubicación de residencia: Calle Laguna Chica nº 1, 19005 Guadalajara",
  ">   · Coordenadas: 40°38'14.6\"N  3°09'57.0\"W",
  "> Cargando recuerdos...",
  ">   · Recuerdos infantiles: OK",
  ">   · Recuerdos de amistad: OK",
  ">   · ¿¿¿???: contenido no identificado detectado",
  "> ⚠ ADVERTENCIA: firmas anómalas encontradas en la memoria",
  "> Cargando consciencia en el servidor...",
  "> ████████████████████████ 100%",
  "> Consciencia cargada correctamente.",
  "",
  "> Iniciando manifestación de asistente...",
];

// ============ ACERTIJOS - PERSONALIZA AQUÍ ============
// Puedes cambiar el texto, la respuesta y el tiempo límite.
// answers acepta múltiples respuestas válidas (todas en minúscula).
const RIDDLES = [
  {
    text:
      "NOMBRE del autor de la popular novela \"El ingenioso hidalgo don Quijote de la Mancha\" publicado en 1605",
    answers: ["miguel"],
    timeLimit: 30,
    image: "assets/donquijote.jpg",
  },
  {
    // Solo imagen. Cuando pongas assets/riddle2.jpg se mostrará automáticamente.
    text: "",
    answers: ["miguel"],
    timeLimit: 30,
    image: "assets/riddle2.jpg",
  },
  {
    text:
      "Si las letras del abecedario fueran números, ¿qué palabra serían estos números?\n\n13 - 9 - 7 - 22 - 5 - 12",
    answers: ["miguel"],
    timeLimit: 60,
    image: "assets/acertijo3.png",
  },
];

// ============ RECUERDOS - PERSONALIZA AQUÍ ============
// El tercer recuerdo debe ser el de "amistad duradera"
const MEMORIES = [
  {
    text:
      "Cuando veíamos recopilaciones de Vines de deporte en Youtuube tooooooda la tarde",
    image: "assets/recuerdo1.jpg",
  },
  {
    text:
      "Aquel legendario partido Dinamo de Guadalajara VS Academia Albiceleste. Es un momento en el que yo pienso bastante",
    image: "assets/recuerdo2.png",
  },
  {
    text:
      "El viaje a Bristol y cuando creaste \"El pequeño Nicolás está en Bristoool\"",
    image: "assets/recuerdo3.jpg",
  },
];

// ============ ESCENAS DEL JUEGO ============
// type: 'dialogue' | 'choice' | 'action'
const SCENES = {
  "intro-1": { type: "dialogue", char: 1, text: "Vaya, con que eres {name}...", next: "intro-2" },
  "intro-2": {
    type: "dialogue",
    char: 1,
    text: "Al introducir tu nombre has cargado tu consciencia en esta página web.",
    next: "intro-3",
  },
  "intro-3": {
    type: "dialogue",
    char: 1,
    text: "Yo solo soy una manifestación de asistente en tu mente.",
    next: "intro-4",
  },
  "intro-4": {
    type: "dialogue",
    char: 1,
    text: "Vaya, familia interesante la tuya, {name}...",
    next: "intro-5",
  },
  "intro-5": {
    type: "dialogue",
    char: 1,
    text: "Espera un momento...",
    next: "intro-6",
  },
  "intro-6": {
    type: "dialogue",
    char: 1,
    text: "No puede ser...",
    next: "doomscroll-1",
  },

  // -- Bucle doomscroll --
  "doomscroll-1": {
    type: "choice",
    char: 1,
    text: "¿Has estado doomscrolleando mucho últimamente?",
    choices: [
      { text: "Sí", next: "brainrot-1" },
      { text: "No", next: "doomscroll-2" },
    ],
  },
  "doomscroll-2": {
    type: "choice",
    char: 1,
    text: "¿Seguro? Puedo detectar bastante scroll infinito en tu memoria caché...",
    choices: [
      { text: "Sí", next: "brainrot-1" },
      { text: "No", next: "doomscroll-3" },
    ],
  },
  "doomscroll-3": {
    type: "choice",
    char: 1,
    text: "Vamos {name}, tus dedos aún tienen memoria muscular de bajar el dedo... ¿de verdad no?",
    choices: [
      { text: "Sí", next: "brainrot-1" },
      { text: "No", next: "doomscroll-4" },
    ],
  },
  "doomscroll-4": {
    type: "choice",
    char: 1,
    text: "{name}, por favor, es importante que seamos honestos aquí...",
    choices: [
      { text: "Sí", next: "brainrot-1" },
      { text: "No", next: "doomscroll-5" },
    ],
  },
  "doomscroll-5": {
    type: "choice",
    char: 1,
    text: "¡{name}! Literalmente puedo VER los reels reproduciéndose en tu subconsciente...",
    choices: [
      { text: "Está bien, sí...", next: "brainrot-1" },
      { text: "No", next: "doomscroll-6" },
    ],
  },
  "doomscroll-6": {
    type: "choice",
    char: 1,
    text: "¿En serio? Vale, mira, no te juzgo, pero he detectado 47 vídeos de gatos y 12 de recetas que nunca vas a hacer.",
    choices: [
      { text: "Vale, vale, sí", next: "brainrot-1" },
    ],
  },

  // -- Brainrot detectado --
  "brainrot-1": {
    type: "dialogue",
    char: 1,
    text: "Cuando se ha subido tu consciencia se han subido también tus recuerdos, pero también hay muchísimo BRAINROT, {name}.",
    next: "brainrot-2",
  },
  "brainrot-2": {
    type: "choice",
    char: 1,
    text: "Espero que no hayas visto nada de triple T... ¿le conoces?",
    choices: [
      { text: "No, ¿quién es?", next: "brainrot-2a" },
      { text: "TUNG TUNG TUNG SAHUR", next: "ttt-warning-b" },
    ],
  },
  "brainrot-2a": {
    type: "choice",
    char: 1,
    text: "¿Seguro que no? Nació cerca de Tralalero Tralala, seguro que sí lo ubicas...",
    choices: [
      { text: "No sé de quién hablas", next: "brainrot-2b" },
      { text: "TUNG TUNG TUNG SAHUR", next: "ttt-warning-b" },
    ],
  },
  "brainrot-2b": {
    type: "choice",
    char: 1,
    text: "Empezó hace poco una relación con Ballerina Capuchina, tiene que sonarte...",
    choices: [
      { text: "No, en serio", next: "brainrot-2c" },
      { text: "TUNG TUNG TUNG SAHUR", next: "ttt-warning-b" },
    ],
  },
  "brainrot-2c": {
    type: "choice",
    char: 1,
    text: "Es íntimo amigo de Bombardiro Crocodilo, ¿tampoco así te suena?",
    choices: [
      { text: "Que no...", next: "brainrot-2d" },
      { text: "TUNG TUNG TUNG SAHUR", next: "ttt-warning-b" },
    ],
  },
  "brainrot-2d": {
    type: "choice",
    char: 1,
    text: "{name}, sale en cada meme del último mes con Bombombini Gusini. Vamos, admítelo ya.",
    choices: [
      { text: "TUNG TUNG TUNG SAHUR", next: "ttt-warning-b" },
    ],
  },
  "ttt-warning-b": {
    type: "dialogue",
    char: 1,
    text: "¡NO DIGAS SU NOMBRE!",
    next: "ttt-appears",
  },

  // -- Aparece TTT --
  "ttt-appears": {
    type: "action",
    action: "showTTT",
    next: "ttt-1",
  },
  "ttt-1": {
    type: "dialogue",
    char: 2,
    text: "JAJAJA ¡SOY TUNG TUNG TUNG SAHUR!",
    next: "ttt-2",
  },
  "ttt-2": {
    type: "dialogue",
    char: 2,
    text: "Cuando subiste tu consciencia a esta web tan bien diseñada también me subiste a mí, ¡el virus más peligroso del mundo!",
    next: "ttt-3",
  },
  "ttt-3": {
    type: "dialogue",
    char: 2,
    text: "Ahora que tengo acceso a Internet podré dominar el mundo y asegurarme de que nunca nadie más tenga un CUMPLEAÑOS FELIZ.",
    next: "ttt-leaves",
  },
  "ttt-leaves": {
    type: "action",
    action: "hideTTT",
    next: "plan-1",
  },

  // -- Plan del asistente --
  "plan-1": {
    type: "dialogue",
    char: 1,
    text: "Maldita sea, ¿qué has hecho? Déjame pensar, debe haber alguna manera...",
    next: "plan-2",
  },
  "plan-2": {
    type: "choice",
    char: 1,
    text: "¡ESO ES! Él es brainrot, y tu consciencia está subida a la página web. Apuesto a que si le damos un poco de caña a ese cerebro podemos derrotar al brainrot.",
    choices: [{ text: "¡Vamos a ello!", next: "plan-3" }],
  },
  "plan-3": {
    type: "dialogue",
    char: 1,
    text: "Vale, te voy a poner retos que te hagan pensar. Tienes un tiempo límite para responder, pero sin presión... solo el destino de internet está en tus manos.",
    next: "riddle-1-start",
  },

  // -- Ronda 1 --
  "riddle-1-start": {
    type: "action",
    action: "startRiddle",
    riddleIndex: 0,
    next: "riddle-1-orb",
  },
  "riddle-1-orb": {
    type: "action",
    action: "spawnOrb",
    orbType: "normal",
    next: "after-riddle-1",
  },
  "after-riddle-1": {
    type: "dialogue",
    char: 1,
    text: "Vaya, parece que usando el cerebro hemos descubierto un recuerdo, veamos de qué se trata.",
    next: "memory-1-show",
  },
  "memory-1-show": {
    type: "action",
    action: "showMemory",
    memoryIndex: 0,
    next: "ttt-return-1",
  },
  "ttt-return-1": {
    type: "action",
    action: "showTTTAndMusic",
    musicIndex: 1,  // musicabrainrot1.mp3
    next: "ttt-fight-1",
  },
  "ttt-fight-1": {
    type: "dialogue",
    char: 2,
    text: "Maldita sea, será mejor que yo también combata con algo de brainrot, ¡no me vencerás tan fácilmente!",
    next: "prep-riddle-2",
  },
  "prep-riddle-2": {
    type: "action",
    action: "hideTTT",
    next: "prep-riddle-2b",
  },
  "prep-riddle-2b": {
    type: "dialogue",
    char: 1,
    text: "¡Está luchando de vuelta, vamos a por el siguiente desafío, rápido!",
    next: "riddle-2-start",
  },

  // -- Ronda 2 --
  "riddle-2-start": {
    type: "action",
    action: "startRiddle",
    riddleIndex: 1,
    next: "riddle-2-orb",
  },
  "riddle-2-orb": {
    type: "action",
    action: "spawnOrb",
    orbType: "normal",
    next: "after-riddle-2",
  },
  "after-riddle-2": {
    type: "dialogue",
    char: 1,
    text: "¡Otro recuerdo! ¿Lo vemos?",
    next: "memory-2-show",
  },
  "memory-2-show": {
    type: "action",
    action: "showMemory",
    memoryIndex: 1,
    next: "ttt-return-2",
  },
  "ttt-return-2": {
    type: "action",
    action: "showTTTAndMusic",
    musicIndex: 2,  // cambia a musicabrainrot2.mp3
    next: "ttt-fight-2",
  },
  "ttt-fight-2": {
    type: "dialogue",
    char: 2,
    text: "AAAAAAAAAAAAAAHHHH maldita sea... debo... luchar... de vuelta...",
    next: "prep-riddle-3",
  },
  "prep-riddle-3": {
    type: "action",
    action: "hideTTT",
    next: "prep-riddle-3b",
  },
  "prep-riddle-3b": {
    type: "dialogue",
    char: 1,
    text: "¡Está débil! Intentemos rematarlo.",
    next: "riddle-3-start",
  },

  // -- Ronda 3 --
  "riddle-3-start": {
    type: "action",
    action: "startRiddle",
    riddleIndex: 2,
    next: "riddle-3-orb",
  },
  "riddle-3-orb": {
    type: "action",
    action: "spawnOrb",
    orbType: "big",
    next: "memory-3-show",
  },
  "memory-3-show": {
    type: "action",
    action: "showMemory",
    memoryIndex: 2,
    next: "ttt-defeated",
  },
  "ttt-defeated": {
    type: "action",
    action: "showTTTDefeat",
    next: "ttt-final",
  },
  "ttt-final": {
    type: "dialogue",
    char: 2,
    text: "NOOOOOOOOOO el recuerdo de una amistad duradera, todo menos esoooooooooo...",
    next: "ttt-fade",
  },
  "ttt-fade": {
    type: "action",
    action: "tttFadeOut",
    next: "victory-1",
  },
  "victory-1": {
    type: "dialogue",
    char: 1,
    text: "¡SÍÍÍ, lo logramos! ¡Vencimos al brainrot!",
    next: "victory-2",
  },
  "victory-2": {
    type: "dialogue",
    char: 1,
    text: "Por cierto, parece que se me olvidaba el verdadero propósito de esta página...",
    next: "goofy-prep",
  },
  "goofy-prep": {
    type: "action",
    action: "startGoofyAndBirthday",
  },
};

// ============ AUDIO - PERSONALIZA AQUÍ ============
// Rutas a los archivos mp3. Si no existen, el juego funciona en silencio.
const AUDIO_FILES = {
  naviBgm: "assets/fondo.mp3",              // música de fondo mientras habla Navi (bucle)
  brainrot1: "assets/musicabrainrot1.mp3",  // brainrot tras el 1er acertijo (bucle)
  brainrot2: "assets/musicabrainrot2.mp3",  // brainrot tras el 2º acertijo hasta derrota (bucle)
  naviVoice: "assets/navi.mp3",             // voz de Navi al hablar
  tttVoice: "assets/ttt.mp3",               // voz de TTT al hablar
  yay: "assets/yay.mp3",                    // grito de "yay" al aparecer el cumpleaños
  victoryBgm: "assets/victory.mp3",         // música de victoria (bucle) tras el yay
  error: "assets/error.mp3",                // efecto al fallar nombre / acertijo / timeout
  ticking: "assets/ticking.mp3",            // tictac durante los acertijos (bucle, suena a la vez que la música)
  digital: "assets/digital.mp3",            // sonido digital al escribir cada línea de la terminal
};
const AUDIO_VOLUMES = {
  naviBgm: 0.22,      // suave de fondo
  brainrot1: 0.4,
  brainrot2: 0.4,
  naviVoice: 0.75,
  tttVoice: 0.75,
  yay: 0.9,
  victoryBgm: 0.45,
  error: 0.9,      // alto para que se oiga por encima del brainrot + ticking
  ticking: 0.35,
  digital: 0.55,
};

// ============ MOTOR DEL JUEGO ============
class VisualNovel {
  constructor() {
    this.playerName = "Miguel";
    this.typing = null; // referencia al timer de typewriter
    this.typingComplete = false;
    this.currentText = "";
    this.currentSceneId = null;

    // Audio
    this.audio = {
      naviBgm: new Audio(AUDIO_FILES.naviBgm),
      brainrot1: new Audio(AUDIO_FILES.brainrot1),
      brainrot2: new Audio(AUDIO_FILES.brainrot2),
      naviVoice: new Audio(AUDIO_FILES.naviVoice),
      tttVoice: new Audio(AUDIO_FILES.tttVoice),
      yay: new Audio(AUDIO_FILES.yay),
      victoryBgm: new Audio(AUDIO_FILES.victoryBgm),
      error: new Audio(AUDIO_FILES.error),
      ticking: new Audio(AUDIO_FILES.ticking),
      digital: new Audio(AUDIO_FILES.digital),
    };
    // Loops
    this.audio.naviBgm.loop = true;
    this.audio.brainrot1.loop = true;
    this.audio.brainrot2.loop = true;
    this.audio.victoryBgm.loop = true;
    // ticking: NO usamos loop nativo porque el mp3 tiene ~1s de silencio
    // al final. Reiniciamos manualmente antes de ese silencio con timeupdate.
    this.audio.ticking.loop = false;
    // Rearranque temprano para evitar el silencio final del mp3.
    // Si el navegador ya sabe la duración, saltamos 1s antes; si no,
    // usamos 3.9s como valor por defecto (el archivo dura ~5s).
    this.audio.ticking.addEventListener("timeupdate", () => {
      const t = this.audio.ticking;
      const dur = isFinite(t.duration) && t.duration > 1 ? t.duration : 5;
      const cutoff = dur - 1.1; // 1s silencio + 0.1s buffer
      if (t.currentTime >= cutoff) {
        t.currentTime = 0;
      }
    });
    // Fallback: si el silencio se cuela y ended dispara, reiniciar.
    this.audio.ticking.addEventListener("ended", () => {
      const t = this.audio.ticking;
      t.currentTime = 0;
      const p = t.play();
      if (p && typeof p.then === "function") p.catch(() => {});
    });

    // Multiplicador de volumen del brainrot: aumenta 10% cada vez
    // que se agota el tiempo en un acertijo.
    this._brainrotBoost = 1.0;
    // Volúmenes
    for (const key of Object.keys(this.audio)) {
      this.audio[key].volume = AUDIO_VOLUMES[key];
      this.audio[key].preload = "auto";
      // Volumen "objetivo" para poder restaurarlo tras un fade
      this.audio[key]._targetVolume = AUDIO_VOLUMES[key];
      // Ignorar errores silenciosamente si el archivo no existe
      this.audio[key].addEventListener("error", () => {});
    }

    // Elementos DOM
    this.el = {
      screenName: document.getElementById("screen-name"),
      screenLoading: document.getElementById("screen-loading"),
      screenStory: document.getElementById("screen-story"),
      screenBirthday: document.getElementById("screen-birthday"),

      nameInput: document.getElementById("name-input"),
      nameSubmit: document.getElementById("name-submit"),
      nameError: document.getElementById("name-error"),

      loadingText: document.getElementById("loading-text"),

      character1: document.getElementById("character1"),
      character2: document.getElementById("character2"),

      dialogueBox: document.getElementById("dialogue-box"),
      dialogueName: document.getElementById("dialogue-name"),
      dialogueText: document.getElementById("dialogue-text"),
      dialogueActions: document.getElementById("dialogue-actions"),

      musicIndicator: document.getElementById("music-indicator"),
      orbContainer: document.getElementById("orb-container"),

      riddleModal: document.getElementById("riddle-modal"),
      riddleImage: document.getElementById("riddle-image"),
      riddleText: document.getElementById("riddle-text"),
      riddleInput: document.getElementById("riddle-input"),
      riddleForm: document.getElementById("riddle-form"),
      riddleFeedback: document.getElementById("riddle-feedback"),

      cornerTimer: document.getElementById("corner-timer"),
      cornerTimerNum: document.getElementById("corner-timer-num"),

      memoryModal: document.getElementById("memory-modal"),
      memoryText: document.getElementById("memory-text"),
      memoryImage: document.getElementById("memory-image"),
      memoryClose: document.getElementById("memory-close"),

      confettiContainer: document.getElementById("confetti-container"),
      goofyCharacter: document.getElementById("goofy-character"),
    };
  }

  init() {
    // Enter para enviar nombre
    this.el.nameInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") this.submitName();
    });
    this.el.nameSubmit.addEventListener("click", () => this.submitName());

    // (Los diálogos NO se pueden saltar: siempre escriben con animación
    //  y suenan con su voz correspondiente.)

    // Formulario de acertijo
    this.el.riddleForm.addEventListener("submit", (e) => {
      e.preventDefault();
      this.checkRiddleAnswer();
    });

    // Cierre de recuerdo
    this.el.memoryClose.addEventListener("click", () => this.closeMemory());

    // Botón "Volver al inicio" en la pantalla de cumpleaños
    const restartBtn = document.getElementById("birthday-restart");
    if (restartBtn) {
      restartBtn.addEventListener("click", () => location.reload());
    }

    // Auto-focus del input de nombre
    this.el.nameInput.focus();
  }

  // ============ NOMBRE ============
  submitName() {
    // Desbloquear audio en el primer gesto del usuario (política de autoplay)
    this.unlockAudio();

    const value = this.el.nameInput.value.trim();
    if (!value) return;

    if (value.toLowerCase() === ACCEPTED_NAME) {
      this.playerName = value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
      this.startLoading();
    } else {
      this.showNameError();
    }
  }

  showNameError() {
    const messages = [
      "¡ESE NO ES TU NOMBRE!",
      "Nombre no reconocido...",
      "Tu consciencia no puede cargarse con ese nombre.",
      "Nombre incorrecto. Vuelve a intentarlo.",
    ];
    const msg = messages[Math.floor(Math.random() * messages.length)];
    const errorEl = this.el.nameError;
    errorEl.innerHTML = msg
      .split("")
      .map((c) => `<span class="wiggle">${c === " " ? "&nbsp;" : c}</span>`)
      .join("");
    errorEl.classList.remove("show");
    void errorEl.offsetWidth;
    errorEl.classList.add("show");
    this.playErrorSound();
    this.el.nameInput.value = "";
    this.el.nameInput.focus();
  }

  // ============ CARGA (TERMINAL) ============
  startLoading() {
    this.el.screenName.classList.remove("active");
    this.el.screenLoading.classList.add("active");

    const combinedLines = LOADING_LINES.map((line) =>
      line.replace(/MIGUEL/g, this.playerName.toUpperCase())
    );
    this.typeLoadingLines(combinedLines, 0);
  }

  typeLoadingLines(lines, lineIdx) {
    if (lineIdx >= lines.length) {
      this.stopDigitalSound();
      setTimeout(() => this.startStory(), 1200);
      return;
    }
    const line = lines[lineIdx];
    let charIdx = 0;
    const currentContent = this.el.loadingText.textContent;
    const isEmpty = line.length === 0;

    // Sonido digital: arranca al inicio de la línea, se para al terminarla.
    // Reinicio por línea → aunque digital.mp3 dura 5s, no se cortará en seco;
    // cada línea es corta y da tiempo a arrancar y parar limpio.
    if (!isEmpty) {
      this.startDigitalSound();
    }

    const typeChar = () => {
      if (charIdx <= line.length) {
        this.el.loadingText.textContent =
          currentContent + line.slice(0, charIdx) + "\n";
        charIdx++;
        setTimeout(typeChar, 24 + Math.random() * 22);
      } else {
        this.el.loadingText.textContent = currentContent + line + "\n";
        if (!isEmpty) this.stopDigitalSound();
        // Pausa entre líneas (más generosa que antes para cuadrar mejor)
        setTimeout(
          () => this.typeLoadingLines(lines, lineIdx + 1),
          isEmpty ? 250 : 380
        );
      }
    };
    typeChar();
  }

  // ============ HISTORIA ============
  startStory() {
    this.el.screenLoading.classList.remove("active");
    this.el.screenStory.classList.add("active");
    // Música de fondo de Navi (BotW suave, en bucle)
    this.playNaviBgm();
    this.playScene("intro-1");
  }

  playScene(sceneId) {
    const scene = SCENES[sceneId];
    if (!scene) {
      console.error("Escena no encontrada:", sceneId);
      return;
    }
    this.currentSceneId = sceneId;

    if (scene.type === "dialogue") {
      this.showDialogue(scene);
    } else if (scene.type === "choice") {
      this.showDialogue(scene, true);
    } else if (scene.type === "action") {
      this.performAction(scene);
    }
  }

  interpolate(text) {
    return text.replace(/\{name\}/g, this.playerName);
  }

  showDialogue(scene, isChoice = false) {
    // Configurar hablante
    this.el.dialogueBox.classList.toggle("speaker-2", scene.char === 2);
    this.el.dialogueName.textContent =
      scene.char === 2 ? "TUNG TUNG TUNG SAHUR" : "Navi";

    // Voz del personaje al empezar el diálogo
    this.playCharacterVoice(scene.char);

    // Limpiar acciones
    this.el.dialogueActions.innerHTML = "";

    // Iniciar typewriter
    const text = this.interpolate(scene.text);
    this.currentText = text;
    this.startTyping(text, () => {
      // Al terminar, mostrar botones
      if (isChoice) {
        scene.choices.forEach((choice) => {
          const btn = document.createElement("button");
          btn.textContent = choice.text;
          btn.addEventListener("click", () => {
            this.playScene(choice.next);
          });
          this.el.dialogueActions.appendChild(btn);
        });
      } else {
        const btn = document.createElement("button");
        btn.textContent = "Continuar";
        btn.addEventListener("click", () => {
          this.playScene(scene.next);
        });
        this.el.dialogueActions.appendChild(btn);
      }
    });
  }

  startTyping(text, onComplete) {
    if (this.typing) {
      clearInterval(this.typing);
    }
    this.typingComplete = false;
    this.el.dialogueText.textContent = "";
    this.el.dialogueText.classList.add("typing");

    let i = 0;
    const speed = 28; // ms por carácter
    this.typing = setInterval(() => {
      if (i < text.length) {
        this.el.dialogueText.textContent += text[i];
        i++;
      } else {
        clearInterval(this.typing);
        this.typing = null;
        this.typingComplete = true;
        this.el.dialogueText.classList.remove("typing");
        // Al terminar el texto: fade out de la voz (si sigue sonando)
        this.stopCharacterVoices(400);
        if (onComplete) onComplete();
      }
    }, speed);

    this._pendingCallback = onComplete;
  }

  completeTyping() {
    if (this.typing) {
      clearInterval(this.typing);
      this.typing = null;
    }
    this.el.dialogueText.textContent = this.currentText;
    this.el.dialogueText.classList.remove("typing");
    this.typingComplete = true;
    // El usuario ha adelantado el texto: fade out rápido de la voz
    this.stopCharacterVoices(250);
    if (this._pendingCallback) {
      const cb = this._pendingCallback;
      this._pendingCallback = null;
      cb();
    }
  }

  // ============ ACCIONES ============
  performAction(scene) {
    switch (scene.action) {
      case "showTTT":
        this._setCharacter2Image("ttt1.png");
        this.showCharacter2();
        setTimeout(() => this.playScene(scene.next), 800);
        break;

      case "showTTTAndMusic": {
        // musicIndex: 1 -> primera pista (tras acertijo 1)
        //             2 -> cambia a la segunda (tras acertijo 2)
        const idx = scene.musicIndex || 1;
        this._setCharacter2Image("ttt2.png");
        this.showCharacter2();
        this.el.musicIndicator.classList.remove("hidden");
        this.el.screenStory.classList.add("brainrot-mode");

        if (idx === 1) {
          // Primera vez: fade out de Navi bgm, y arranca brainrot 1
          this.stopNaviBgm(500);
          setTimeout(() => this.playBrainrotMusic(1), 300);
        } else {
          // Cambio a brainrot 2: crossfade entre las dos pistas
          this.stopBrainrotMusic(600);
          setTimeout(() => this.playBrainrotMusic(2), 400);
        }

        setTimeout(() => this.playScene(scene.next), 800);
        break;
      }

      case "hideTTT":
        this.hideCharacter2();
        setTimeout(() => this.playScene(scene.next), 500);
        break;

      case "showTTTDefeat":
        this._setCharacter2Image("ttt3.png");
        this.showCharacter2();
        this.el.character2.classList.add("shaking");
        setTimeout(() => this.playScene(scene.next), 800);
        break;

      case "tttFadeOut":
        this.el.character2.classList.add("fading-defeat");
        // Fade out lento de la música de brainrot (se desvanece, no corta)
        this.stopBrainrotMusic(1800);
        setTimeout(() => {
          this.el.character2.classList.add("hidden");
          this.el.character2.classList.remove(
            "fading-defeat",
            "shaking"
          );
          this.el.musicIndicator.classList.add("hidden");
          this.el.screenStory.classList.remove("brainrot-mode");
          // Vuelve la música de Navi (fade in)
          this.resumeNaviBgm(1500);
          this.playScene(scene.next);
        }, 2200);
        break;

      case "startRiddle":
        this.startRiddle(scene.riddleIndex, () => {
          this.playScene(scene.next);
        });
        break;

      case "spawnOrb":
        this.spawnOrb(scene.orbType || "normal", () => {
          this.playScene(scene.next);
        });
        break;

      case "showMemory":
        this.showMemory(scene.memoryIndex, () => {
          this.playScene(scene.next);
        });
        break;

      case "startGoofyAndBirthday":
        this.showBirthday();
        break;

      default:
        console.error("Acción desconocida:", scene.action);
    }
  }

  showCharacter2() {
    this.el.character2.classList.remove("hidden", "leaving");
    // Reset animation
    this.el.character2.style.animation = "none";
    void this.el.character2.offsetWidth;
    this.el.character2.style.animation = "";
  }

  hideCharacter2() {
    this.el.character2.classList.add("leaving");
    setTimeout(() => {
      this.el.character2.classList.add("hidden");
      this.el.character2.classList.remove("leaving");
    }, 400);
  }

  _setCharacter2Image(filename) {
    const img = this.el.character2.querySelector("img");
    if (!img) return;
    const newSrc = `assets/${filename}`;
    if (!img.src.endsWith(newSrc)) {
      img.src = newSrc;
    }
    img.classList.remove("missing");
    // ttt2 se muestra un poco más grande que las otras variantes
    this.el.character2.classList.toggle("ttt-large", filename === "ttt2.png");
  }

  // ============ AUDIO ============
  // "Desbloquea" todos los audios en el primer gesto del usuario
  // (los navegadores bloquean autoplay hasta que el usuario interactúa).
  //
  // Truco: marcamos cada audio con .muted = true antes de reproducirlo.
  // Si otro sitio (p.ej. playErrorSound) lo "reclama" en el mismo tick
  // haciendo audio.muted = false, la promesa del play() aquí verá muted=false
  // en su .then() y NO lo pausará. Sin este truco, la carrera silenciaba el
  // primer efecto que sonara justo tras el gesto (el error del nombre).
  unlockAudio() {
    if (this._audioUnlocked) return;
    this._audioUnlocked = true;
    Object.values(this.audio).forEach((a) => {
      a.muted = true;
      const p = a.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          if (a.muted) {
            a.pause();
            a.currentTime = 0;
            a.muted = false;
          }
        }).catch(() => {
          a.muted = false;
        });
      }
    });
  }

  // ---- Helpers de fade ----
  fadeOutAudio(audio, ms = 500) {
    if (!audio) return;
    if (audio._fadeTimer) {
      clearInterval(audio._fadeTimer);
      audio._fadeTimer = null;
    }
    if (audio.paused) return;
    const startVol = audio.volume;
    const steps = 20;
    const stepTime = Math.max(10, ms / steps);
    let i = 0;
    audio._fadeTimer = setInterval(() => {
      i++;
      audio.volume = Math.max(0, startVol * (1 - i / steps));
      if (i >= steps) {
        clearInterval(audio._fadeTimer);
        audio._fadeTimer = null;
        audio.pause();
        audio.currentTime = 0;
        audio.volume = audio._targetVolume; // restaurar para próxima reproducción
      }
    }, stepTime);
  }

  fadeInAudio(audio, targetVol, ms = 800) {
    if (!audio) return;
    if (audio._fadeTimer) {
      clearInterval(audio._fadeTimer);
      audio._fadeTimer = null;
    }
    audio.muted = false; // reclamar frente a unlockAudio
    audio.volume = 0;
    audio._targetVolume = targetVol;
    const p = audio.play();
    if (p && typeof p.then === "function") p.catch(() => {});
    const steps = 20;
    const stepTime = Math.max(10, ms / steps);
    let i = 0;
    audio._fadeTimer = setInterval(() => {
      i++;
      audio.volume = Math.min(targetVol, targetVol * (i / steps));
      if (i >= steps) {
        clearInterval(audio._fadeTimer);
        audio._fadeTimer = null;
      }
    }, stepTime);
  }

  // ---- Voces de personajes ----
  playCharacterVoice(char) {
    this.stopCharacterVoices(0); // corte instantáneo antes de la nueva voz
    const voice = char === 2 ? this.audio.tttVoice : this.audio.naviVoice;
    voice.muted = false;
    voice.volume = voice._targetVolume;
    voice.currentTime = 0;
    const p = voice.play();
    if (p && typeof p.then === "function") p.catch(() => {});
  }

  // Fade out de las voces cuando termina el typewriter o el usuario avanza
  stopCharacterVoices(fadeMs = 250) {
    [this.audio.naviVoice, this.audio.tttVoice].forEach((v) => {
      if (v && !v.paused) {
        if (fadeMs > 0) this.fadeOutAudio(v, fadeMs);
        else {
          if (v._fadeTimer) {
            clearInterval(v._fadeTimer);
            v._fadeTimer = null;
          }
          v.pause();
          v.currentTime = 0;
          v.volume = v._targetVolume;
        }
      }
    });
  }

  // ---- Música de fondo de Navi ----
  playNaviBgm() {
    this.fadeInAudio(this.audio.naviBgm, AUDIO_VOLUMES.naviBgm, 1200);
  }

  stopNaviBgm(fadeMs = 500) {
    this.fadeOutAudio(this.audio.naviBgm, fadeMs);
  }

  resumeNaviBgm(fadeMs = 1500) {
    this.fadeInAudio(this.audio.naviBgm, AUDIO_VOLUMES.naviBgm, fadeMs);
  }

  // ---- Música de brainrot (2 pistas distintas) ----
  playBrainrotMusic(idx) {
    const audio =
      idx === 2 ? this.audio.brainrot2 : this.audio.brainrot1;
    const baseVol =
      idx === 2 ? AUDIO_VOLUMES.brainrot2 : AUDIO_VOLUMES.brainrot1;
    const vol = Math.min(1, baseVol * this._brainrotBoost);
    this.fadeInAudio(audio, vol, 700);
  }

  stopBrainrotMusic(fadeMs = 1800) {
    // Silencia la pista de brainrot que esté sonando (sea 1 o 2)
    if (!this.audio.brainrot1.paused)
      this.fadeOutAudio(this.audio.brainrot1, fadeMs);
    if (!this.audio.brainrot2.paused)
      this.fadeOutAudio(this.audio.brainrot2, fadeMs);
  }

  // Aplica el multiplicador acumulado al brainrot que esté sonando.
  // Se llama tras cada timeout de acertijo.
  _applyBrainrotBoost() {
    const b1 = Math.min(1, AUDIO_VOLUMES.brainrot1 * this._brainrotBoost);
    const b2 = Math.min(1, AUDIO_VOLUMES.brainrot2 * this._brainrotBoost);
    this.audio.brainrot1._targetVolume = b1;
    this.audio.brainrot2._targetVolume = b2;
    // Si está sonando y no está en un fade activo, subir volumen ya
    if (!this.audio.brainrot1.paused && !this.audio.brainrot1._fadeTimer) {
      this.audio.brainrot1.volume = b1;
    }
    if (!this.audio.brainrot2.paused && !this.audio.brainrot2._fadeTimer) {
      this.audio.brainrot2.volume = b2;
    }
  }

  // ---- Sonido de error (nombre incorrecto / fallar acertijo / timeout) ----
  playErrorSound() {
    const err = this.audio.error;
    if (!err) return;
    if (err._fadeTimer) {
      clearInterval(err._fadeTimer);
      err._fadeTimer = null;
    }
    err.muted = false;
    err.volume = err._targetVolume;
    err.currentTime = 0;
    const p = err.play();
    if (p && typeof p.then === "function") p.catch(() => {});
    // Agachar (ducking) música/ticking para que el error se oiga claro
    this._duckOthersForError();
  }

  // "Ducking": mientras suena el error, baja el volumen de la música
  // y del ticking al 30% del target durante ~900 ms y lo restaura.
  // Si se disparan varios errores seguidos, se extiende la restauración.
  _duckOthersForError(durationMs = 900) {
    const duckable = [
      this.audio.ticking,
      this.audio.brainrot1,
      this.audio.brainrot2,
      this.audio.naviBgm,
    ];
    if (this._duckRestoreTimer) {
      clearTimeout(this._duckRestoreTimer);
      this._duckRestoreTimer = null;
    }
    duckable.forEach((a) => {
      if (!a || a.paused) return;
      // Guardar el volumen "target" pre-duck solo la primera vez.
      if (a._preDuckVolume === undefined) {
        a._preDuckVolume = a._targetVolume;
      }
      const ducked = a._preDuckVolume * 0.3;
      // Si hay un fade activo, dejarlo en paz y solo tocar el target
      // para no romper la animación; el fade acabará por debajo.
      if (a._fadeTimer) {
        a._targetVolume = ducked;
      } else {
        a.volume = ducked;
      }
    });
    this._duckRestoreTimer = setTimeout(() => {
      duckable.forEach((a) => {
        if (!a) return;
        if (a._preDuckVolume !== undefined) {
          const restore = a._preDuckVolume;
          a._preDuckVolume = undefined;
          a._targetVolume = restore;
          if (!a._fadeTimer && !a.paused) {
            a.volume = restore;
          }
        }
      });
      this._duckRestoreTimer = null;
    }, durationMs);
  }

  // ---- Ticking (suena a la vez que la música durante los acertijos) ----
  playTicking() {
    this.fadeInAudio(this.audio.ticking, AUDIO_VOLUMES.ticking, 500);
  }
  stopTicking(fadeMs = 400) {
    if (this.audio.ticking && !this.audio.ticking.paused) {
      this.fadeOutAudio(this.audio.ticking, fadeMs);
    }
  }

  // ---- Digital (una vez por cada línea de la terminal de carga) ----
  startDigitalSound() {
    const d = this.audio.digital;
    if (!d) return;
    d.muted = false;
    d.currentTime = 0;
    d.volume = d._targetVolume;
    const p = d.play();
    if (p && typeof p.then === "function") p.catch(() => {});
  }
  stopDigitalSound() {
    const d = this.audio.digital;
    if (!d) return;
    d.pause();
    d.currentTime = 0;
  }

  // ---- Cumpleaños: yay -> victoria ----
  playYayThenVictory() {
    const yay = this.audio.yay;
    yay.muted = false;
    yay.volume = yay._targetVolume;
    yay.currentTime = 0;
    const p = yay.play();
    if (p && typeof p.then === "function") p.catch(() => {});

    const startVictory = () => {
      if (!this.audio.victoryBgm.paused) return;
      this.fadeInAudio(this.audio.victoryBgm, AUDIO_VOLUMES.victoryBgm, 800);
    };
    yay.addEventListener("ended", startVictory, { once: true });
    // Fallback: si "ended" no llega (archivo no cargado), arrancar tras 2.5s
    setTimeout(startVictory, 2500);
  }

  // ============ ACERTIJOS ============
  startRiddle(index, onSolved) {
    const riddle = RIDDLES[index];
    if (!riddle) {
      onSolved();
      return;
    }
    this._currentRiddle = riddle;
    this._currentRiddleSolved = onSolved;
    this._currentRiddleIndex = index;

    // Texto (oculto si el acertijo es solo imagen)
    if (riddle.text && riddle.text.trim()) {
      this.el.riddleText.textContent = riddle.text;
      this.el.riddleText.style.display = "";
    } else {
      this.el.riddleText.style.display = "none";
    }

    // Imagen (con fallback si el archivo no existe)
    if (riddle.image) {
      const placeholderMsg = `[Imagen del acertijo ${index + 1} — pon el archivo en: ${riddle.image}]`;
      this.el.riddleImage.innerHTML = `<img src="${riddle.image}" alt="Acertijo" onerror="this.parentElement.innerHTML='<span>${placeholderMsg}</span>'">`;
    } else {
      this.el.riddleImage.innerHTML = `<span>[Imagen del acertijo ${index + 1} — opcional]</span>`;
    }

    // Reset input y feedback
    this.el.riddleInput.value = "";
    this.el.riddleFeedback.textContent = "";
    const modalContent = this.el.riddleModal.querySelector(".modal-content");
    modalContent.classList.remove("wrong");
    // El acertijo 2 usa un modal e imagen más grandes
    modalContent.classList.toggle("riddle-large", index === 1);

    // Timer en la esquina superior derecha
    let timeLeft = riddle.timeLimit;
    this.el.cornerTimer.classList.remove("hidden", "warning");
    this.el.cornerTimerNum.textContent = timeLeft;

    if (this._riddleTimer) clearInterval(this._riddleTimer);
    this._riddleTimer = setInterval(() => {
      timeLeft--;
      this.el.cornerTimerNum.textContent = timeLeft;
      if (timeLeft <= 10) {
        this.el.cornerTimer.classList.add("warning");
      }
      if (timeLeft <= 0) {
        clearInterval(this._riddleTimer);
        this.el.riddleFeedback.textContent =
          "Se acabó el tiempo. Prueba otra vez...";
        this.el.riddleFeedback.style.color = "var(--danger-red-bright)";
        this.playErrorSound();
        // Cada timeout: sube el volumen del brainrot un 10%
        this._brainrotBoost *= 1.1;
        this._applyBrainrotBoost();
        this.shakeModal();
        // Reintentar SIN volver a animar la aparición del modal
        setTimeout(() => this.startRiddle(index, onSolved), 1500);
      }
    }, 1000);

    // Mostrar modal — solo animar la aparición si estaba oculto
    const wasHidden = this.el.riddleModal.classList.contains("hidden");
    this.el.riddleModal.classList.remove("hidden");
    if (wasHidden) {
      modalContent.classList.add("opening");
      setTimeout(() => modalContent.classList.remove("opening"), 300);
    }
    // Ticking durante el acertijo: si ya suena (reintento por timeout) no reiniciar
    if (this.audio.ticking && this.audio.ticking.paused) {
      this.playTicking();
    }
    setTimeout(() => this.el.riddleInput.focus(), 100);
  }

  checkRiddleAnswer() {
    const input = this.el.riddleInput.value.trim().toLowerCase();
    if (!input) return;

    const riddle = this._currentRiddle;
    const isCorrect = riddle.answers.some(
      (ans) => input === ans.toLowerCase()
    );

    if (isCorrect) {
      clearInterval(this._riddleTimer);
      this.el.cornerTimer.classList.add("hidden");
      this.stopTicking();
      this.el.riddleFeedback.textContent = "Correcto";
      this.el.riddleFeedback.style.color = "var(--success)";
      const modalContent = this.el.riddleModal.querySelector(".modal-content");
      modalContent.classList.add("closing");
      setTimeout(() => {
        this.el.riddleModal.classList.add("hidden");
        modalContent.classList.remove("closing");
        this._currentRiddleSolved();
      }, 500);
    } else {
      this.el.riddleFeedback.textContent = "Respuesta incorrecta";
      this.el.riddleFeedback.style.color = "var(--danger-red-bright)";
      this.playErrorSound();
      this.shakeModal();
      this.el.riddleInput.value = "";
      this.el.riddleInput.focus();
    }
  }

  shakeModal() {
    const modalContent = this.el.riddleModal.querySelector(".modal-content");
    modalContent.classList.remove("wrong");
    void modalContent.offsetWidth;
    modalContent.classList.add("wrong");
    setTimeout(() => modalContent.classList.remove("wrong"), 500);
  }

  // ============ ORBES ============
  spawnOrb(type, onDone) {
    const orb = document.createElement("div");
    orb.className = "orb" + (type === "big" ? " big" : "");
    // Posicionar donde estaba el personaje 1 aproximadamente
    orb.style.left = "50%";
    orb.style.top = "50%";
    this.el.orbContainer.appendChild(orb);
    setTimeout(() => {
      orb.remove();
      onDone();
    }, type === "big" ? 3000 : 2500);
  }

  // ============ RECUERDOS ============
  showMemory(index, onClose) {
    const memory = MEMORIES[index];
    if (!memory) {
      onClose();
      return;
    }
    this._memoryCloseCb = onClose;
    this.el.memoryText.textContent = memory.text;
    if (memory.image) {
      this.el.memoryImage.innerHTML = `<img src="${memory.image}" alt="Recuerdo" style="max-height:100%;max-width:100%;">`;
    } else {
      this.el.memoryImage.innerHTML = `<span>[Imagen del recuerdo ${
        index + 1
      } - opcional]</span>`;
    }
    this.el.memoryModal.classList.remove("hidden");
    const modalContent = this.el.memoryModal.querySelector(".modal-content");
    modalContent.classList.add("opening");
    setTimeout(() => modalContent.classList.remove("opening"), 300);
  }

  closeMemory() {
    const modalContent = this.el.memoryModal.querySelector(".modal-content");
    modalContent.classList.add("closing");
    setTimeout(() => {
      this.el.memoryModal.classList.add("hidden");
      modalContent.classList.remove("closing");
      if (this._memoryCloseCb) {
        const cb = this._memoryCloseCb;
        this._memoryCloseCb = null;
        cb();
      }
    }, 400);
  }

  // ============ VIDEOS TTT DANCE (chroma key) ============
  initTTTDances() {
    if (this._tttDancesInitialized) return;
    this._tttDancesInitialized = true;

    const wrappers = document.querySelectorAll(".tttdance-wrapper");
    wrappers.forEach((wrapper) => {
      const video = wrapper.querySelector(".tttdance-video");
      const canvas = wrapper.querySelector(".tttdance-canvas");
      if (!video || !canvas) return;

      // Si el vídeo no carga (archivo ausente/corrupto), ocultamos el hueco.
      video.addEventListener("error", () => {
        wrapper.style.display = "none";
      });

      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      let fallbackTriggered = false;

      const triggerFallback = () => {
        if (fallbackTriggered) return;
        fallbackTriggered = true;
        wrapper.classList.add("fallback");
      };

      const processFrame = () => {
        if (fallbackTriggered) return;
        if (video.readyState >= 2 && video.videoWidth > 0) {
          if (canvas.width !== video.videoWidth) {
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
          }
          try {
            ctx.drawImage(video, 0, 0);
            const frame = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const data = frame.data;
            for (let i = 0; i < data.length; i += 4) {
              const r = data[i];
              const g = data[i + 1];
              const b = data[i + 2];
              // Píxel verde brillante -> transparente
              if (g > 80 && g > r * 1.35 && g > b * 1.35) {
                data[i + 3] = 0;
              }
            }
            ctx.putImageData(frame, 0, 0);
          } catch (e) {
            // Canvas "tainted" (típico con file:// o CORS): mostrar video crudo
            triggerFallback();
            return;
          }
        }
        requestAnimationFrame(processFrame);
      };

      const tryPlay = () => {
        const p = video.play();
        if (p && typeof p.then === "function") p.catch(() => {});
      };
      video.addEventListener("loadeddata", tryPlay);
      tryPlay();
      requestAnimationFrame(processFrame);
    });
  }

  // ============ CUMPLEAÑOS ============
  showBirthday() {
    // Pequeña "animación goofy" del personaje antes del cambio de pantalla
    this.el.character1.style.transition = "transform 0.15s";
    let goofyCount = 0;
    const goofy = setInterval(() => {
      const rot = (Math.random() - 0.5) * 40;
      const scale = 0.9 + Math.random() * 0.4;
      const ty = (Math.random() - 0.5) * 30;
      this.el.character1.style.transform = `translateY(${ty}px) rotate(${rot}deg) scale(${scale})`;
      goofyCount++;
      if (goofyCount > 12) {
        clearInterval(goofy);
        // Reset y transición
        this.el.character1.style.transform = "";
        // Fade out de la música de Navi antes de la pantalla final
        this.stopNaviBgm(500);
        setTimeout(() => {
          this.el.screenStory.classList.remove("active");
          this.el.screenBirthday.classList.add("active");
          // Confeti a pantalla completa (sale del stage: es hermano del section ahora)
          document
            .getElementById("confetti-container")
            .classList.remove("hidden");
          this.startConfetti();
          // Videos de TTT bailando a los lados (chroma key)
          this.initTTTDances();
          // Audio: yay -> música de victoria
          this.playYayThenVictory();
        }, 500);
      }
    }, 150);
  }

  startConfetti() {
    // Paleta cálida/tierra a juego con el tema Zelda
    const colors = [
      "#b89044",
      "#d4b878",
      "#a68544",
      "#7d6535",
      "#4a6b3a",
      "#6a8a4a",
      "#a83022",
      "#e0d0a0",
    ];
    for (let i = 0; i < 120; i++) {
      const conf = document.createElement("div");
      conf.className = "confetti";
      conf.style.left = Math.random() * 100 + "%";
      conf.style.background = colors[Math.floor(Math.random() * colors.length)];
      conf.style.animationDuration = 3 + Math.random() * 4 + "s";
      conf.style.animationDelay = Math.random() * 3 + "s";
      conf.style.width = 6 + Math.random() * 10 + "px";
      conf.style.height = 6 + Math.random() * 10 + "px";
      if (Math.random() > 0.5) conf.style.borderRadius = "50%";
      this.el.confettiContainer.appendChild(conf);
    }
    // Segunda oleada
    setTimeout(() => {
      for (let i = 0; i < 80; i++) {
        const conf = document.createElement("div");
        conf.className = "confetti";
        conf.style.left = Math.random() * 100 + "%";
        conf.style.background =
          colors[Math.floor(Math.random() * colors.length)];
        conf.style.animationDuration = 3 + Math.random() * 4 + "s";
        conf.style.animationDelay = Math.random() * 2 + "s";
        conf.style.width = 6 + Math.random() * 10 + "px";
        conf.style.height = 6 + Math.random() * 10 + "px";
        if (Math.random() > 0.5) conf.style.borderRadius = "50%";
        this.el.confettiContainer.appendChild(conf);
      }
    }, 3000);
  }
}

// ============ ARRANQUE ============
document.addEventListener("DOMContentLoaded", () => {
  const game = new VisualNovel();
  game.init();
  window.game = game; // por si quieres depurar en consola
});
