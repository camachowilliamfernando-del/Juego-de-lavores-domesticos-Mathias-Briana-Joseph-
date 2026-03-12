// ===== CONFIGURACIÓN AMPLIADA =====
const config = {
    limpieza: { 
        nombre: 'LIMPIEZA', 
        icono: '🧹',
        color: '#707070', 
        puntos: 10, 
        tBase: 40, 
        palabras: [
            'BARRER', 'TRAPEAR', 'POLVO', 'ORDENAR', 'DESINFECTAR', 'ASPIRAR', 
            'FREGAR', 'LIMPIAR', 'DESODORIZAR', 'CEPILLAR', 'RECoger', 'TIDY',
            'ESCOBAR', 'BOLIDO', 'TRAPO', 'DESENGRASAR', 'PULIR', 'LUSTRE',
            'BALDE', 'ESCoba', 'PAÑO', 'DETERGENTE', 'LEJÍA', 'AMONIACO'
        ]
    },
    cocina: { 
        nombre: 'COCINA', 
        icono: '👨‍🍳',
        color: '#000000', 
        puntos: 20, 
        tBase: 35, 
        palabras: [
            'GUISAR', 'PLATOS', 'HORNO', 'RECETA', 'CORTAR', 'MEZCLAR',
            'COCINAR', 'FREÍR', 'Hervir', 'HORNEAR', 'SALTEAR', 'MARINAR',
            'PICA', 'MESA', 'SARTÉN', 'OLLA', 'CUCHILLO', 'TABLA',
            'ESPECIAS', 'SALSA', 'POSTRE', 'ENSALADA', 'SOPA', 'GUISO',
            'INGREDIENTES', 'TEMPERATURA', 'MINUTOS', 'SABOR', 'TEXTURA'
        ]
    },
    lavanderia: { 
        nombre: 'LAVANDERÍA', 
        icono: '👕',
        color: '#c0c0c0', 
        puntos: 30, 
        tBase: 45, 
        palabras: [
            'PLANCHAR', 'SUAVIZANTE', 'TENDER', 'ROPA', 'LAVAR', 'DOBLAR',
            'CENTRIFUGAR', 'SECAR', 'PLEGAR', 'CLASIFICAR', 'MANCHAS', 'JABÓN',
            'DETERGENTE', 'LEJÍA', 'PERCHA', 'TENDEDERO', 'LAVADORA', 'SECADORA',
            'PLANCHA', 'TABLA', 'ALMIDÓN', 'PERCAL', 'ALGODÓN', 'SEDA',
            'LINO', 'LANA', 'SINTÉTICO', 'DELICADO', 'NORMAL', 'PESADO'
        ]
    },
    jardin: { 
        nombre: 'JARDÍN', 
        icono: '🌿',
        color: '#ffd700', 
        puntos: 50, 
        tBase: 50, 
        palabras: [
            'PODAR', 'REGAR', 'ABONO', 'FLORES', 'CORTAR', 'SEMBRAR',
            'PLANTAR', 'CAVAR', 'ESCARBAR', 'DESHERBAR', 'FUMIGAR', 'PODADORA',
            'MACETA', 'TIERRA', 'RIEGO', 'MANGUERA', 'ASPERSOR', 'GOTEO',
            'HORTALIZAS', 'FRUTALES', 'ARBOLES', 'SETOS', 'CÉSPED', 'JARDINERA',
            'INVERNADERO', 'ESTIÉRCOL', 'COMPOST', 'TUTORES', 'SEMILLAS'
        ]
    },
    organizacion: {
        nombre: 'ORGANIZACIÓN',
        icono: '📦',
        color: '#8b4513',
        puntos: 40,
        tBase: 42,
        palabras: [
            'CLASIFICAR', 'ETIQUETAR', 'ARCHIVAR', 'ORDEN', 'SISTEMA', 'MÉTODO',
            'CAJAS', 'ESTANTES', 'GAVETAS', 'ARMARIO', 'DESPENSA', 'BODEGA',
            'INVENTARIO', 'LISTA', 'CHECK', 'LIMPIEZA', 'MINIMALISMO', 'DECORAR',
            'GUARDAR', 'ALMACENAR', 'DISPONER', 'ARRGLAR', 'ACOMODAR', 'ORGANIZAR'
        ]
    },
    mantenimiento: {
        nombre: 'MANTENIMIENTO',
        icono: '🔧',
        color: '#4682b4',
        puntos: 60,
        tBase: 55,
        palabras: [
            'REPARAR', 'PINTAR', 'LIJAR', 'TALADRAR', 'ATORNILLAR', 'PEGAR',
            'MARTILLO', 'DESTORNILLADOR', 'LLAVE', 'TENAZAS', 'SIERRA', 'BROCHA',
            'CLAVO', 'TORNILLO', 'TUERCA', 'ARANDELA', 'TARUGA', 'ANCLAJE',
            'PERFORAR', 'MEDIR', 'NIVEL', 'PLomada', 'ESCUADRA', 'METRO',
            'MADERA', 'PLÁSTICO', 'METAL', 'CERÁMICA', 'CRISTAL', 'TELA'
        ]
    }
};

// ===== VARIABLES DEL JUEGO =====
let score = 0;
let streak = 0;
let lives = 3;
let hints = 3;
let timeBoosts = 2;
let skips = 1;
let difficulty = 'normal';
let gameMode = 'classic';
let currentArea = null;
let selectedWord = '';
let guessedLetters = [];
let incorrectGuesses = 0;
let maxErrors = 6;
let timeLeft = 0;
let maxTime = 0;
let timerInterval;
let completedAreas = [];
let isGameActive = false;

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
    generateStars();
});

function generateStars() {
    const starsContainer = document.getElementById('stars');
    // Las estrellas ya están definidas en CSS, pero podemos añadir más dinámicamente
    for (let i = 0; i < 50; i++) {
        const star = document.createElement('div');
        star.style.position = 'absolute';
        star.style.width = Math.random() * 3 + 'px';
        star.style.height = star.style.width;
        star.style.background = 'white';
        star.style.borderRadius = '50%';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.opacity = Math.random();
        star.style.animation = `twinkle ${Math.random() * 3 + 2}s infinite`;
        starsContainer.appendChild(star);
    }
}

function setupEventListeners() {
    // Dificultad
    document.querySelectorAll('.diff-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.diff-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            difficulty = btn.dataset.diff;
        });
    });

    // Modo de juego
    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            gameMode = btn.dataset.mode;
        });
    });

    // Botón iniciar
    document.getElementById('start-button').addEventListener('click', showAreaSelection);
}

// ===== NAVEGACIÓN =====
function showStartScreen() {
    document.getElementById('area-screen').classList.add('hidden');
    document.getElementById('start-screen').classList.remove('hidden');
    document.getElementById('game-screen').classList.add('hidden');
    resetGame();
}

function showAreaSelection() {
    document.getElementById('start-screen').classList.add('hidden');
    document.getElementById('area-screen').classList.remove('hidden');
    renderAreas();
}

function renderAreas() {
    const grid = document.getElementById('areas-grid');
    grid.innerHTML = '';
    
    Object.entries(config).forEach(([key, area], index) => {
        const isLocked = index > 0 && !completedAreas.includes(Object.keys(config)[index - 1]);
        const isCompleted = completedAreas.includes(key);
        
        const div = document.createElement('div');
        div.className = `area-option ${isLocked ? 'locked' : ''}`;
        div.innerHTML = `
            <div class="area-icon">${isCompleted ? '✓' : area.icono}</div>
            <div class="area-name">${area.nombre}</div>
            <div class="area-points">${area.puntos} pts</div>
        `;
        
        if (!isLocked) {
            div.addEventListener('click', () => startGame(key));
        }
        
        grid.appendChild(div);
    });
}

// ===== INICIAR JUEGO =====
function startGame(areaKey) {
    currentArea = areaKey;
    const settings = config[areaKey];
    
    // Aplicar dificultad
    let timeModifier = 1;
    if (difficulty === 'easy') timeModifier = 1.4;
    if (difficulty === 'hard') timeModifier = 0.7;
    
    maxTime = Math.floor(settings.tBase * timeModifier);
    timeLeft = maxTime;
    
    // Seleccionar palabra aleatoria
    selectedWord = settings.palabras[Math.floor(Math.random() * settings.palabras.length)];
    guessedLetters = [];
    incorrectGuesses = 0;
    isGameActive = true;
    
    // Actualizar UI
    document.getElementById('area-screen').classList.add('hidden');
    document.getElementById('game-screen').classList.remove('hidden');
    document.getElementById('current-area-name').textContent = settings.nombre;
    
    updateProgress();
    updateLives();
    updatePowerUps();
    renderWord();
    renderKeyboard();
    updateHangman();
    startTimer();
    hideMessage();
    
    // Resetear botón
    document.getElementById('reset-button').classList.add('hidden');
}

// ===== TEMPORIZADOR =====
function startTimer() {
    clearInterval(timerInterval);
    updateTimerDisplay();
    
    timerInterval = setInterval(() => {
        if (!isGameActive) return;
        
        timeLeft--;
        updateTimerDisplay();
        
        if (timeLeft <= 0) {
            endGame(false, "TIEMPO AGOTADO");
        }
    }, 1000);
}

function updateTimerDisplay() {
    const percentage = (timeLeft / maxTime) * 100;
    const fill = document.getElementById('timer-fill');
    const text = document.getElementById('timer-text');
    
    fill.style.width = `${percentage}%`;
    text.textContent = `${timeLeft}s`;
    
    // Cambiar color según tiempo
    if (percentage < 20) {
        fill.style.background = 'linear-gradient(90deg, #c0392b, #e74c3c)';
        fill.style.boxShadow = '0 0 10px rgba(192, 57, 43, 0.5)';
    } else if (percentage < 50) {
        fill.style.background = 'linear-gradient(90deg, #f39c12, #f1c40f)';
    } else {
        fill.style.background = 'linear-gradient(90deg, #d4af37, #f4e5c2)';
    }
}

// ===== RENDERIZADO =====
function renderWord() {
    const display = document.getElementById('word-display');
    display.innerHTML = '';
    
    selectedWord.split('').forEach((letter, index) => {
        const span = document.createElement('span');
        span.classList.add('letter');
        
        if (guessedLetters.includes(letter)) {
            span.textContent = letter;
            span.classList.add('revealed');
        }
        
        display.appendChild(span);
    });
}

function updateHangman() {
    document.querySelectorAll('.hangman-part').forEach((part, index) => {
        if (index < incorrectGuesses) {
            part.classList.add('visible');
        } else {
            part.classList.remove('visible');
        }
    });
}

function renderKeyboard() {
    const keyboard = document.getElementById('keyboard');
    keyboard.innerHTML = '';
    const letters = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";
    
    letters.split('').forEach(letter => {
        const btn = document.createElement('button');
        btn.className = 'key';
        btn.textContent = letter;
        btn.dataset.letter = letter;
        btn.addEventListener('click', () => handleGuess(letter, btn));
        keyboard.appendChild(btn);
    });
    
    // Soporte teclado físico
    document.addEventListener('keydown', handlePhysicalKey);
}

function handlePhysicalKey(e) {
    if (!isGameActive) return;
    const letter = e.key.toUpperCase();
    if (!/^[A-ZÑ]$/.test(letter)) return;
    
    const btn = document.querySelector(`.key[data-letter="${letter}"]`);
    if (btn && !btn.disabled) {
        handleGuess(letter, btn);
    }
}

// ===== LÓGICA DEL JUEGO =====
function handleGuess(letter, btn) {
    if (!isGameActive || btn.disabled) return;
    
    btn.disabled = true;
    
    if (selectedWord.includes(letter)) {
        // Acierto
        guessedLetters.push(letter);
        btn.classList.add('correct');
        renderWord();
        
        // Verificar victoria
        const isComplete = !document.querySelector('.letter:not(.revealed)');
        if (isComplete) {
            handleWin();
        }
    } else {
        // Error
        incorrectGuesses++;
        btn.classList.add('wrong');
        updateHangman();
        updateLives();
        
        if (incorrectGuesses >= maxErrors) {
            endGame(false, "CASA EN DESORDEN");
        }
    }
}

function handleWin() {
    const settings = config[currentArea];
    const timeBonus = Math.floor(timeLeft * 0.5);
    const difficultyMultiplier = difficulty === 'easy' ? 0.8 : difficulty === 'hard' ? 1.5 : 1;
    const totalPoints = Math.floor((settings.puntos + timeBonus) * difficultyMultiplier);
    
    score += totalPoints;
    streak++;
    
    // Actualizar UI
    document.querySelector('.score-value').textContent = score;
    document.getElementById('streak-display').textContent = streak;
    
    // Marcar área como completada
    if (!completedAreas.includes(currentArea)) {
        completedAreas.push(currentArea);
    }
    
    // Bonus de ayudas cada 3 rachas
    if (streak % 3 === 0) {
        hints++;
        timeBoosts++;
        showMessage("¡RACHA x" + streak + "! +AYUDAS", "success");
    }
    
    endGame(true, "¡TAREA COMPLETADA!");
}

function endGame(win, message) {
    isGameActive = false;
    clearInterval(timerInterval);
    document.removeEventListener('keydown', handlePhysicalKey);
    
    showMessage(message, win ? "success" : "error");
    
    // Mostrar modal de resultado
    setTimeout(() => {
        showResultModal(win, message);
    }, 1000);
}

function showResultModal(win, title) {
    const modal = document.getElementById('result-modal');
    const icon = document.getElementById('result-icon');
    const titleEl = document.getElementById('result-title');
    const stats = document.getElementById('result-stats');
    
    icon.textContent = win ? '🏆' : '💔';
    titleEl.textContent = title;
    titleEl.className = win ? 'success' : 'error';
    
    const settings = config[currentArea];
    const timeBonus = win ? Math.floor(timeLeft * 0.5) : 0;
    const totalEarned = win ? settings.puntos + timeBonus : 0;
    
    stats.innerHTML = `
        <div class="stat-box">
            <span class="stat-box-label">PUNTOS GANADOS</span>
            <span class="stat-box-value" style="color: ${win ? '#d4af37' : '#888'}">+${totalEarned}</span>
        </div>
        <div class="stat-box">
            <span class="stat-box-label">TIEMPO RESTANTE</span>
            <span class="stat-box-value">${timeLeft}s</span>
        </div>
        <div class="stat-box">
            <span class="stat-box-label">ERRORES</span>
            <span class="stat-box-value" style="color: ${incorrectGuesses > 3 ? '#c0392b' : '#27ae60'}">${incorrectGuesses}/6</span>
        </div>
    `;
    
    modal.classList.remove('hidden');
}

// ===== POWER-UPS =====
function useHint() {
    if (hints <= 0 || !isGameActive) return;
    
    const unrevealed = selectedWord.split('').filter(l => !guessedLetters.includes(l));
    if (unrevealed.length === 0) return;
    
    const randomLetter = unrevealed[Math.floor(Math.random() * unrevealed.length)];
    const btn = document.querySelector(`.key[data-letter="${randomLetter}"]`);
    
    hints--;
    updatePowerUps();
    handleGuess(randomLetter, btn);
}

function addTime() {
    if (timeBoosts <= 0 || !isGameActive) return;
    
    timeLeft = Math.min(timeLeft + 15, maxTime);
    timeBoosts--;
    updatePowerUps();
    updateTimerDisplay();
    
    // Efecto visual
    const timerContainer = document.querySelector('.timer-container');
    timerContainer.style.animation = 'glow 0.5s ease';
    setTimeout(() => timerContainer.style.animation = '', 500);
}

function skipWord() {
    if (skips <= 0 || !isGameActive) return;
    
    skips--;
    updatePowerUps();
    endGame(false, "TAREA SALTADA");
}

function updatePowerUps() {
    document.getElementById('hints-count').textContent = hints;
    document.getElementById('time-boosts').textContent = timeBoosts;
    document.getElementById('skips-count').textContent = skips;
    
    document.getElementById('hint-btn').disabled = hints === 0;
    document.getElementById('time-btn').disabled = timeBoosts === 0;
    document.getElementById('skip-btn').disabled = skips === 0;
}

// ===== UTILIDADES =====
function updateLives() {
    const lives = document.querySelectorAll('.life');
    lives.forEach((life, index) => {
        if (index < (maxErrors - incorrectGuesses)) {
            life.classList.remove('lost');
        } else {
            life.classList.add('lost');
        }
    });
}

function updateProgress() {
    const progress = ((completedAreas.length + 1) / Object.keys(config).length) * 100;
    document.getElementById('level-progress').style.width = `${progress}%`;
    document.getElementById('progress-text').textContent = `ÁREA ${completedAreas.length + 1} DE ${Object.keys(config).length}`;
}

function showMessage(text, type = "") {
    const msg = document.getElementById('message');
    msg.textContent = text;
    msg.className = `message show ${type}`;
    
    setTimeout(() => {
        if (msg.textContent === text) {
            msg.classList.remove('show');
        }
    }, 3000);
}

function hideMessage() {
    document.getElementById('message').classList.remove('show');
}

function nextLevel() {
    document.getElementById('result-modal').classList.add('hidden');
    
    if (completedAreas.length === Object.keys(config).length) {
        // Victoria total
        showMessage("¡JORNADA COMPLETADA! Puntuación final: " + score, "success");
        setTimeout(returnToMenu, 3000);
    } else {
        showAreaSelection();
    }
}

function returnToMenu() {
    document.getElementById('result-modal').classList.add('hidden');
    document.getElementById('game-screen').classList.add('hidden');
    showStartScreen();
}

function resetGame() {
    score = 0;
    streak = 0;
    lives = 3;
    hints = 3;
    timeBoosts = 2;
    skips = 1;
    completedAreas = [];
    document.querySelector('.score-value').textContent = '0';
    document.getElementById('streak-display').textContent = '0';
}