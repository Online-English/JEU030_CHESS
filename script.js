// =========================================================================
// --- BASE DE DONNÉES ÉCHIQUÉENNE (140 Mots des Échecs sur 7 Niveaux) ---
// =========================================================================
const chessData = [
    // NIVEAU 1 : Les Pièces du Jeu & l'Échiquier (20 mots)
    { en: "Pawn", fr: "Pion", emoji: "♟️", level: 1 },
    { en: "Knight", fr: "Cavalier", emoji: "♞", level: 1 },
    { en: "Bishop", fr: "Fou", emoji: "♝", level: 1 },
    { en: "Rook", fr: "Tour", emoji: "♜", level: 1 },
    { en: "Queen", fr: "Dame / Reine", emoji: "♛", level: 1 },
    { en: "King", fr: "Roi", emoji: "♚", level: 1 },
    { en: "Chessboard", fr: "Échiquier", emoji: "🔲", level: 1 },
    { en: "Square", fr: "Case (de l'échiquier)", emoji: "⬜", level: 1 },
    { en: "White", fr: "Les Blancs / Cases blanches", emoji: "🏳️", level: 1 },
    { en: "Black", fr: "Les Noirs / Cases noires", emoji: "🏴", level: 1 },
    { en: "Piece", fr: "Pièce", emoji: "🧩", level: 1 },
    { en: "Set", fr: "Jeu d'échecs (Le matériel)", emoji: "📦", level: 1 },
    { en: "Board", fr: "Plateau / Échiquier seul", emoji: "🔲", level: 1 },
    { en: "Dark square", fr: "Case noire", emoji: "⬛", level: 1 },
    { en: "Light square", fr: "Case blanche", emoji: "⬜", level: 1 },
    { en: "Opponent", fr: "Adversaire", emoji: "⚔️", level: 1 },
    { en: "Player", fr: "Joueur / Joueuse", emoji: "🧑‍💻", level: 1 },
    { en: "Turn", fr: "Trait / Tour de jeu", emoji: "🔄", level: 1 },
    { en: "Initial position", fr: "Position initiale", emoji: "📍", level: 1 },
    { en: "Color", fr: "Couleur", emoji: "🎨", level: 1 },

    // NIVEAU 2 : Déplacements, Lignes & Directions (20 mots)
    { en: "Move", fr: "Coup / Déplacement", emoji: "➡️", level: 2 },
    { en: "Rank", fr: "Rangée / Ligne horizontale", emoji: "➖", level: 2 },
    { en: "File", fr: "Colonne (Ligne verticale)", emoji: "↕️", level: 2 },
    { en: "Diagonal", fr: "Diagonale", emoji: "↗️", level: 2 },
    { en: "Capture", fr: "Prendre / Capturer", emoji: "💥", level: 2 },
    { en: "Take", fr: "Prendre (Argot de jeu)", emoji: "⚔️", level: 2 },
    { en: "Forward", fr: "En avant", emoji: "⬆️", level: 2 },
    { en: "Backward", fr: "En arrière", emoji: "⬇️", level: 2 },
    { en: "Sideways", fr: "Latéralement", emoji: "↔️", level: 2 },
    { en: "L-shape", fr: "Déplacement en L (Cavalier)", emoji: "♞", level: 2 },
    { en: "Legal move", fr: "Coup légal", emoji: "🟢", level: 2 },
    { en: "Illegal move", fr: "Coup illégal", emoji: "❌", level: 2 },
    { en: "Square control", fr: "Contrôle d'une case", emoji: "🎯", level: 2 },
    { en: "Attack", fr: "Attaquer / Attaque", emoji: "⚔️", level: 2 },
    { en: "Defend", fr: "Défendre / Protection", emoji: "🛡️", level: 2 },
    { en: "Protect", fr: "Protéger (Une pièce)", emoji: "🛡️", level: 2 },
    { en: "Clearance", fr: "Dégagement de ligne", emoji: "💨", level: 2 },
    { en: "Advance", fr: "Avancée (De pion)", emoji: "📈", level: 2 },
    { en: "Retreat", fr: "Retraite (De pièce)", emoji: "📉", level: 2 },
    { en: "Target", fr: "Cible", emoji: "🎯", level: 2 },

    // NIVEAU 3 : Les Règles Principales & États du Roi (20 mots)
    { en: "Check", fr: "Échec au Roi", emoji: "⚡", level: 3 },
    { en: "Checkmate", fr: "Échec et Mat", emoji: "💀", level: 3 },
    { en: "Stalemate", fr: "Pat / Match nul par étouffement", emoji: "🪤", level: 3 },
    { en: "Castling", fr: "Roque / Roquer", emoji: "🏰", level: 3 },
    { en: "King-side rooking", fr: "Petit roque", emoji: "🏰", level: 3 },
    { en: "Queen-side rooking", fr: "Grand roque", emoji: "🏰", level: 3 },
    { en: "Promotion", fr: "Promotion du pion", emoji: "👑", level: 3 },
    { en: "En passant", fr: "Prise en passant", emoji: "🏃", level: 3 },
    { en: "Draw", fr: "Match nul", emoji: "🤝", level: 3 },
    { en: "Resign", fr: "Abandonner", emoji: "🏳️", level: 3 },
    { en: "Rule", fr: "Règle du jeu", emoji: "📜", level: 3 },
    { en: "Touch-move rule", fr: "Règle de la pièce touchée", emoji: "✋", level: 3 },
    { en: "Fifty-move rule", fr: "Règle des 50 coups", emoji: "🔢", level: 3 },
    { en: "Threefold repetition", fr: "Nul par triple répétition", emoji: "🔄", level: 3 },
    { en: "Perpetual check", fr: "Échec perpétuel", emoji: "🔄", level: 3 },
    { en: "Insufficient material", fr: "Matériel insuffisant", emoji: "📉", level: 3 },
    { en: "Illegal position", fr: "Position impossible", emoji: "❌", level: 3 },
    { en: "Mated", fr: "Maté (Être mat)", emoji: "💀", level: 3 },
    { en: "Under-promotion", fr: "Sous-promotion", emoji: "♟️", level: 3 },
    { en: "Agreement", fr: "Nul par accord", emoji: "🤝", level: 3 },

    // NIVEAU 4 : Structures de Pions & Phases de Jeu (20 mots)
    { en: "Opening", fr: "Ouverture", emoji: "⛩️", level: 4 },
    { en: "Middlegame", fr: "Milieu de partie", emoji: "⚙️", level: 4 },
    { en: "Endgame", fr: "Finale / Fin de partie", emoji: "⏳", level: 4 },
    { en: "Pawn structure", fr: "Structure de pions", emoji: "📊", level: 4 },
    { en: "Passed pawn", fr: "Pion passé", emoji: "🏃", level: 4 },
    { en: "Isolated pawn", fr: "Pion isolé", emoji: "🧍", level: 4 },
    { en: "Doubled pawns", fr: "Pions doublés", emoji: "🥞", level: 4 },
    { en: "Backward pawn", fr: "Pion arriéré", emoji: "📉", level: 4 },
    { en: "Pawn chain", fr: "Chaîne de pions", emoji: "🪢", level: 4 },
    { en: "Center", fr: "Le centre du plateau", emoji: "🎯", level: 4 },
    { en: "Flank", fr: "Flanc / Côté de l'échiquier", emoji: "↔️", level: 4 },
    { en: "King-side", fr: "Aile Roi", emoji: "♚", level: 4 },
    { en: "Queen-side", fr: "Aile Dame", emoji: "♛", level: 4 },
    { en: "Development", fr: "Développement des pièces", emoji: "🚀", level: 4 },
    { en: "Space advantage", fr: "Avantage d'espace", emoji: "🌌", level: 4 },
    { en: "Tempo", fr: "Tempo / Gain de temps", emoji: "⏱️", level: 4 },
    { en: "Time control", fr: "Cadence de temps", emoji: "⏱️", level: 4 },
    { en: "Material advantage", fr: "Avantage matériel", emoji: "📊", level: 4 },
    { en: "Pawn storm", fr: "Marée de pions", emoji: "🌊", level: 4 },
    { en: "Hanging pawns", fr: "Pions pendants", emoji: "〰️", level: 4 },

    // NIVEAU 5 : Tactiques & Motifs d'Attaque (20 mots)
    { en: "Fork", fr: "Fourchette tactique", emoji: "🍴", level: 5 },
    { en: "Pin", fr: "Clouage / Clouer", emoji: "📍", level: 5 },
    { en: "Skewer", fr: "Enfilade", emoji: "🍢", level: 5 },
    { en: "Discovered attack", fr: "Attaque à la découverte", emoji: "👁️‍🗨️", level: 5 },
    { en: "Double check", fr: "Double échec", emoji: "⚡", level: 5 },
    { en: "Sacrifice", fr: "Sacrifice de pièce", emoji: "🩸", level: 5 },
    { en: "Blunder", fr: "Gaffe / Erreur critique", emoji: "❌", level: 5 },
    { en: "Mistake", fr: "Inexactitude / Faute", emoji: "⚠️", level: 5 },
    { en: "Inaccuracy", fr: "Imprécision", emoji: "📉", level: 5 },
    { en: "Smothered mate", fr: "Mat étouffé", emoji: "🪤", level: 5 },
    { en: "Back-rank mate", fr: "Mat du couloir", emoji: "🛗", level: 5 },
    { en: "Combination", fr: "Combinaison tactique", emoji: "🧩", level: 5 },
    { en: "Exchange sacrifice", fr: "Sacrifice de qualité", emoji: "🔁", level: 5 },
    { en: "Deflection", fr: "Déviation tactique", emoji: "🔀", level: 5 },
    { en: "Decoy", fr: "Leurre / Attraction", emoji: "🎭", level: 5 },
    { en: "Overloaded piece", fr: "Pièce surchargée", emoji: "⚖️", level: 5 },
    { en: "Interference", fr: "Interception tactique", emoji: "📡", level: 5 },
    { en: "X-ray attack", fr: "Attaque aux rayons X", emoji: "🩻", level: 5 },
    { en: "Zugzwang", fr: "Zugzwang (Obligation de jouer)", emoji: "⚙️", level: 5 },
    { en: "Tactics", fr: "Tactique", emoji: "🔬", level: 5 },

    // NIVEAU 6 : Théorie des Ouvertures & Stratégies (20 mots)
    { en: "Gambit", fr: "Gambit", emoji: "🎲", level: 6 },
    { en: "Line", fr: "Variante / Ligne théorique", emoji: "〰️", level: 6 },
    { en: "Variation", fr: "Variante d'ouverture", emoji: "🔄", level: 6 },
    { en: "Defense opening", fr: "Défense (Ouverture des Noirs)", emoji: "🛡️", level: 6 },
    { en: "Main line", fr: "Ligne principale", emoji: "🛣️", level: 6 },
    { en: "Novelty", fr: "Nouveauté théorique", emoji: "✨", level: 6 },
    { en: "Fianchetto", fr: "Fianchetto (Fou sur la grande diagonale)", emoji: "📐", level: 6 },
    { en: "Castling rights", fr: "Droit au roque", emoji: "🏰", level: 6 },
    { en: "Strategy", fr: "Stratégie", emoji: "📋", level: 6 },
    { en: "Weakness", fr: "Faiblesse structurelle", emoji: "📉", level: 6 },
    { en: "Outpost", fr: "Avant-poste (Pour une pièce)", emoji: "🏹", level: 6 },
    { en: "Open file", fr: "Colonne ouverte", emoji: "↔️", level: 6 },
    { en: "Half-open file", fr: "Colonne semi-ouverte", emoji: "➖", level: 6 },
    { en: "Maneuver", fr: "Manœuvre stratégique", emoji: "⚙️", level: 6 },
    { en: "Plan", fr: "Plan stratégique", emoji: "📝", level: 6 },
    { en: "Positional play", fr: "Jeu positionnel", emoji: "🧘", level: 6 },
    { en: "King safety", fr: "Sécurité du Roi", emoji: "🧱", level: 6 },
    { en: "Blunder check", fr: "Vérification des gaffes", emoji: "🔍", level: 6 },
    { en: "Theory", fr: "Théorie des ouvertures", emoji: "📖", level: 6 },
    { en: "Preparation", fr: "Préparation à la maison", emoji: "🏠", level: 6 },

    // NIVEAU 7 : Analyse Avancée, Pendule & Compétition (20 mots)
    { en: "Chess clock", fr: "Pendule d'échecs", emoji: "⏱️", level: 7 },
    { en: "Blitz", fr: "Partie Blitz (Rapide 3 à 5 min)", emoji: "⚡", level: 7 },
    { en: "Bullet", fr: "Partie Bullet (Ultra-rapide 1 min)", emoji: "🚀", level: 7 },
    { en: "Rapid", fr: "Partie semi-rapide (10 à 30 min)", emoji: "⏱️", level: 7 },
    { en: "Classical", fr: "Partie classique (Cadence longue)", emoji: "⏳", level: 7 },
    { en: "Time trouble", fr: "Le zeitnot / Crise de temps", emoji: "😰", level: 7 },
    { en: "Flag", fr: "Le drapeau de la pendule (Tomber au temps)", emoji: "🚩", level: 7 },
    { en: "ELO rating", fr: "Classement ELO", emoji: "📊", level: 7 },
    { en: "Grandmaster", fr: "Grand Maître International (GMI)", emoji: "👑", level: 7 },
    { en: "FIDE", fr: "FIDE (Fédération Internationale des Échecs)", emoji: "🌍", level: 7 },
    { en: "Engine analysis", fr: "Analyse par ordinateur / Moteur", emoji: "🖥️", level: 7 },
    { en: "Evaluation", fr: "Évaluation de l'ordinateur (+1.5, -0.8)", emoji: "📊", level: 7 },
    { en: "Tournament", fr: "Tournoi", emoji: "🏆", level: 7 },
    { en: "Match game", fr: "Partie de compétition", emoji: "⚔️", level: 7 },
    { en: "Score sheet", fr: "Feuille de partie / Notation", emoji: "📄", level: 7 },
    { en: "Notation", fr: "Notation algébrique", emoji: "🔢", level: 7 },
    { en: "Analysis", fr: "Analyse post-mortem", emoji: "🔬", level: 7 },
    { en: "Blunder check", fr: "Calcul des variantes tactiques", emoji: "🧠", level: 7 },
    { en: "Arbitre", fr: "Arbitre de tournoi", emoji: "🧑‍⚖️", level: 7 },
    { en: "Title", fr: "Titre international (Maitres/GMI)", emoji: "🎖️", level: 7 }
];

// --- ÉTATS GÉNÉRAUX & STATISTIQUES ---
let currentStreak = 0, maxStreak = 0, totalPoints = 0;
let highScores = { quiz: 0, speak: 0, timeattack: 0 };
let favoriteComponents = [];
let errorHistory = []; 
let unlockedBadges = []; 
let audioSpeed = 1.0;
let filterOnlyFavs = false;
let searchDirection = 'EN_FR';
let globalAudioCtx = null; 
let selectedVocabularyLevel = 1; 

// --- CONFIGURATION DES BADGES TACTIQUES ---
const badgesDatabase = [
    { id: "first_perfect", title: "Coup d'Éclat ! 🎯", desc: "Un perfect de 10/10 en Analyse. Zéro blunder tactique.", icon: "♟️", color: "bg-amber-500 shadow-[0_4px_10px_rgba(245,158,11,0.4)]" },
    { id: "streak_15", title: "Maître du Mat ! 🔥", desc: "Série légendaire de 15 variantes d'analyse calculées sans faute.", icon: "🔥", color: "bg-red-500 shadow-[0_4px_10px_rgba(239,68,68,0.4)]" },
    { id: "time_20", title: "Vitesse Bullet 🕒", desc: "20 ordres stabilisés sous haute contrainte chrono !", icon: "🚀", color: "bg-cyan-500 shadow-[0_4px_10px_rgba(6,182,212,0.4)]" },
    { id: "polyglotte", title: "Grand Maître International 🦾", desc: "Tu as ouvert l'accès aux stratégies complexes du niveau 7.", icon: "🔑", color: "bg-purple-500 shadow-[0_4px_10px_rgba(168,85,247,0.4)]" }
];

function getNextExerciseWord() {
    const currentLevelWords = chessData.filter(f => f.level === parseInt(selectedVocabularyLevel));
    const currentLevelErrors = errorHistory.filter(err => err.level === parseInt(selectedVocabularyLevel));
    if (currentLevelErrors.length > 0 && Math.random() < 0.35) {
        return currentLevelErrors[Math.floor(Math.random() * currentLevelErrors.length)];
    }
    return currentLevelWords[Math.floor(Math.random() * currentLevelWords.length)];
}

function checkAndUnlockBadge(badgeId) {
    if (!unlockedBadges.includes(badgeId)) {
        unlockedBadges.push(badgeId);
        localStorage.setItem('oe_unlocked_badges_chess', JSON.stringify(unlockedBadges));
        triggerConfetti();
        if(typeof renderBadgesUI === 'function') renderBadgesUI();
    }
}

// --- GESTION INTERACTIVE DU DARK MODE ---
function toggleDarkMode() {
    const html = document.documentElement;
    const icon = document.getElementById('theme-icon');
    if (html.classList.contains('dark')) {
        html.classList.remove('dark');
        if (icon) icon.className = "fa-solid fa-chess-board text-brandOrange";
    } else {
        html.classList.add('dark');
        if (icon) icon.className = "fa-solid fa-chess-board text-brandGreen";
    }
}

// --- MODULE AUDIO SYNC ---
let preferredVoice = null;
function initVoices() {
    if (!('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    if (voices.length === 0) return;
    let bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en') && (voice.name.includes('Google') || voice.name.includes('Natural') || voice.name.includes('Neural') || voice.name.includes('Premium')));
    if (!bestVoice) bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en') && !voice.name.includes('Desktop'));
    if (!bestVoice) bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en'));
    if (bestVoice) preferredVoice = bestVoice;
}
if ('speechSynthesis' in window) {
    if (window.speechSynthesis.onvoiceschanged !== undefined) window.speechSynthesis.onvoiceschanged = initVoices;
    initVoices();
}

function setAudioSpeed(speed) {
    audioSpeed = speed;
    const btnNormal = document.getElementById('speed-normal');
    const btnSlow = document.getElementById('speed-slow');
    if (btnNormal && btnSlow) {
        if (speed === 1.0) {
            btnNormal.className = "px-3 py-1.5 bg-brandBlue text-white rounded-lg font-black shadow-sm border border-brandGreen";
            btnSlow.className = "px-3 py-1.5 bg-gray-900 text-gray-300 rounded-lg flex items-center gap-1 hover:bg-gray-800 font-bold border border-white/10";
        } else {
            btnNormal.className = "px-3 py-1.5 bg-gray-900 text-gray-300 rounded-lg font-bold hover:bg-gray-800 border border-white/10";
            btnSlow.className = "px-3 py-1.5 bg-brandBlue text-white rounded-lg flex items-center gap-1 font-black shadow-sm border border-brandGreen";
        }
    }
}

function playAudio(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = audioSpeed;
        if (!preferredVoice) initVoices();
        if (preferredVoice) utterance.voice = preferredVoice;
        window.speechSynthesis.speak(utterance);
    } else {
        const encodedText = encodeURIComponent(text.toLowerCase());
        const audioUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=en&client=tw-ob&q=${encodedText}`;
        const audio = new Audio(audioUrl);
        audio.playbackRate = audioSpeed;
        audio.play().catch(e => console.log("Audio failure:", e));
    }
}

function playSoundEffect(type) {
    if (!window.AudioContext && !window.webkitAudioContext) return;
    if (!globalAudioCtx) globalAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (globalAudioCtx.state === 'suspended') globalAudioCtx.resume();
    const osc = globalAudioCtx.createOscillator();
    const gain = globalAudioCtx.createGain();
    osc.connect(gain); gain.connect(globalAudioCtx.destination);
    if (type === 'success') {
        osc.frequency.setValueAtTime(587.33, globalAudioCtx.currentTime); 
        osc.frequency.setValueAtTime(880.00, globalAudioCtx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.08, globalAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, globalAudioCtx.currentTime + 0.3);
        osc.start(); osc.stop(globalAudioCtx.currentTime + 0.3);
    } else if (type === 'fail') {
        osc.frequency.setValueAtTime(220.00, globalAudioCtx.currentTime);
        osc.frequency.setValueAtTime(130.81, globalAudioCtx.currentTime + 0.12);
        gain.gain.setValueAtTime(0.12, globalAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, globalAudioCtx.currentTime + 0.4);
        osc.start(); osc.stop(globalAudioCtx.currentTime + 0.4);
    }
}

function triggerConfetti() {
    for (let i = 0; i < 40; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = ['#FF0066', '#00F3FF', '#6C5CE7', '#FFD166'][Math.floor(Math.random() * 4)];
        confetti.style.transform = `scale(${Math.random() * 0.8 + 0.5})`;
        confetti.style.animationDelay = Math.random() * 1.2 + 's';
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 4000);
    }
}

// --- CONFIGURATION DU REGISTRE DES BLUNDERS ---
function registerError(compObj) {
    if (!errorHistory.some(f => f.en === compObj.en)) {
        errorHistory.push(compObj);
        localStorage.setItem('oe_error_history_chess', JSON.stringify(errorHistory));
    }
}
function removeError(englishName) {
    errorHistory = errorHistory.filter(f => f.en !== englishName);
    localStorage.setItem('oe_error_history_chess', JSON.stringify(errorHistory));
}

function getUserPlayerLevel() {
    return Math.floor(totalPoints / 150) + 1;
}

// --- TITRES ET GRADES RATING ---
function updateLevelAndTitle() {
    const pLevel = getUserPlayerLevel();
    const levelEl = document.getElementById('user-level');
    const titleEl = document.getElementById('user-title');
    if (levelEl) levelEl.innerText = pLevel;

    let title = "Débutant du Blitz ♟️";
    if (pLevel >= 3) title = "Joueur de Club Ambitieux 🔲";
    if (pLevel >= 6) title = "Candidat Maître National 🧠";
    if (pLevel >= 5) checkAndUnlockBadge("polyglotte"); 
    if (pLevel >= 9) title = "Maître International FIDE 🚀";
    if (pLevel >= 12) title = "Super Grand Maître 🏢";
    if (pLevel >= 15) title = "Champion du Monde G.O.A.T 🌍";

    if (titleEl) titleEl.innerText = title;
    if (typeof updateLevelLockUI === 'function') updateLevelLockUI();
}

function resetStats() {
    if (confirm("Confirmer la purge complète de l'EEPROM et la perte de ton classement ELO et historique ?")) {
        const keysToRemove = ['oe_total_points_chess', 'oe_high_quiz_chess', 'oe_high_speak_chess', 'oe_high_timeattack_chess', 'oe_max_streak_chess', 'oe_fav_chess', 'oe_error_history_chess', 'oe_unlocked_badges_chess'];
        keysToRemove.forEach(key => localStorage.removeItem(key));
        totalPoints = 0; highScores = { quiz: 0, speak: 0, timeattack: 0 }; maxStreak = 0; currentStreak = 0; errorHistory = []; unlockedBadges = []; favoriteComponents = [];
        document.getElementById('total-points').innerText = totalPoints;
        document.getElementById('streak-count').innerText = currentStreak;
        document.getElementById('stat-high-quiz').innerText = 0;
        document.getElementById('stat-high-speak').innerText = 0;
        document.getElementById('stat-high-timeattack').innerText = 0;
        document.getElementById('stat-max-streak').innerText = 0;
        updateLevelAndTitle();
        if (typeof renderDict === 'function') renderDict();
        if (typeof updateFlashcard === 'function') updateFlashcard();
        if (typeof renderBadgesUI === 'function') renderBadgesUI();
        if (typeof renderErrorHistory === 'function') renderErrorHistory();
        alert("Matrice théorique effacée. Pendule réinitialisée.");
    }
}

function saveStats() {
    localStorage.setItem('oe_total_points_chess', totalPoints);
    localStorage.setItem('oe_high_quiz_chess', highScores.quiz);
    localStorage.setItem('oe_high_speak_chess', highScores.speak); 
    localStorage.setItem('oe_high_timeattack_chess', highScores.timeattack);
    localStorage.setItem('oe_max_streak_chess', maxStreak);
}

function loadStats() {
    totalPoints = parseInt(localStorage.getItem('oe_total_points_chess')) || 0;
    highScores.quiz = parseInt(localStorage.getItem('oe_high_quiz_chess')) || 0;
    highScores.speak = parseInt(localStorage.getItem('oe_high_speak_chess')) || 0; 
    highScores.timeattack = parseInt(localStorage.getItem('oe_high_timeattack_chess')) || 0;
    maxStreak = parseInt(localStorage.getItem('oe_max_streak_chess')) || 0;
    favoriteComponents = JSON.parse(localStorage.getItem('oe_fav_chess')) || [];
    errorHistory = JSON.parse(localStorage.getItem('oe_error_history_chess')) || [];
    unlockedBadges = JSON.parse(localStorage.getItem('oe_unlocked_badges_chess')) || [];
    
    document.documentElement.classList.add('dark');
    
    const totalPointsEl = document.getElementById('total-points');
    if (totalPointsEl) totalPointsEl.innerText = totalPoints;
    updateLevelAndTitle();
}