// MASTER JS CORRIGÉ – VERSION FINALE BEU

const COLORS = ['red', 'green', 'blue', 'yellow', 'orange', 'purple'];

const palette = document.getElementById('palette');
const currentRow = document.getElementById('current-row');
const history = document.getElementById('history');
const feedback = document.getElementById('feedback');
const message = document.getElementById('message');

const btnValidate = document.getElementById('btn-validate');
const btnClear = document.getElementById('btn-clear');
const btnRestart = document.getElementById('btn-restart');

let secret = [];
let currentColors = [];
let tries = 0;

// ----------------------------------------
// PALETTE
// ----------------------------------------
function createPalette() {
  palette.innerHTML = "";
  COLORS.forEach(color => {
    const div = document.createElement('div');
    div.className = 'color-btn';
    div.style.backgroundColor = color;

    div.addEventListener('click', function () {
      if (currentColors.length < 4 && !currentColors.includes(color)) {
        currentColors.push(color);
        div.classList.add("disabled");
        refreshCurrentRow();
      }
    });

    palette.appendChild(div);
  });
}

// ----------------------------------------
// BARRE EN COURS
// ----------------------------------------
function createCurrentRow() {
  currentRow.innerHTML = '';
  for (let i = 0; i < 4; i++) {
    const s = document.createElement('div');
    s.className = 'slot';
    currentRow.appendChild(s);
  }
}

function refreshCurrentRow() {
  const slots = currentRow.querySelectorAll('.slot');
  slots.forEach((slot, index) => {
    if (currentColors[index]) {
      slot.style.backgroundColor = currentColors[index];
      slot.style.border = '2px solid #333';
    } else {
      slot.style.backgroundColor = 'white';
      slot.style.border = '2px dashed #999';
    }
  });
}

// ----------------------------------------
// SECRET SANS DOUBLONS
// ----------------------------------------
function generateSecret() {
  secret = [...COLORS]
    .sort(() => Math.random() - 0.5)
    .slice(0, 4);

  console.log("secret =", secret);
}

// ----------------------------------------
// CLEAR
// ----------------------------------------
btnClear.addEventListener('click', function () {
  currentColors = [];
  refreshCurrentRow();
  resetPaletteButtons();
});

// ----------------------------------------
// RESTART
// ----------------------------------------
btnRestart.addEventListener('click', function () {
  tries = 0;
  message.textContent = "";
  currentColors = [];
  history.innerHTML = "";
  feedback.innerHTML = "";
  createPalette();
  refreshCurrentRow();
  generateSecret();
});

// ----------------------------------------
// VALIDATION
// ----------------------------------------
btnValidate.addEventListener('click', function () {
  if (currentColors.length !== 4) return;

  tries++;

  addToHistory(currentColors);

  const res = checkColors(currentColors, secret);
  addFeedback(res.black, res.white);

  if (res.black === 4) {
    message.textContent = "🎉 Bravo ! Tu as trouvé la combinaison !";
  } else if (tries >= 10) {
    message.textContent = "❌ Perdu ! La combinaison était : " + secret.join(", ");
  }

  currentColors = [];
  refreshCurrentRow();
  resetPaletteButtons();
});

// ----------------------------------------
// HISTORIQUE
// ----------------------------------------
function addToHistory(colors) {
  const row = document.createElement('div');
  row.className = 'history-row';

  colors.forEach(col => {
    const h = document.createElement('div');
    h.className = 'history-slot';
    h.style.backgroundColor = col;
    row.appendChild(h);
  });

  history.appendChild(row);
}

// ----------------------------------------
// FEEDBACK
// ----------------------------------------
function addFeedback(black, white) {
  const fb = document.createElement('div');
  fb.className = 'feedback-row';

  for (let i = 0; i < black; i++) {
    const d = document.createElement('div');
    d.className = 'fb-pin black';
    fb.appendChild(d);
  }
  for (let i = 0; i < white; i++) {
    const d = document.createElement('div');
    d.className = 'fb-pin white';
    fb.appendChild(d);
  }

  feedback.appendChild(fb);
}

// ----------------------------------------
// ALGO OFFICIEL MASTERMIND
// ----------------------------------------
function checkColors(guess, secret) {
  let black = 0;
  let white = 0;

  const secretCopy = [...secret];
  const guessCopy = [...guess];

  // 1) Comptage des noirs
  for (let i = 0; i < 4; i++) {
    if (guessCopy[i] === secretCopy[i]) {
      black++;
      secretCopy[i] = guessCopy[i] = null;
    }
  }

  // 2) Comptage des blancs
  for (let i = 0; i < 4; i++) {
    if (guessCopy[i] && secretCopy.includes(guessCopy[i])) {
      white++;
      secretCopy[secretCopy.indexOf(guessCopy[i])] = null;
    }
  }

  return { black, white };
}

// ----------------------------------------

function resetPaletteButtons() {
  document.querySelectorAll(".color-btn").forEach(btn => {
    btn.classList.remove("disabled");
  });
}

// ----------------------------------------
createPalette();
createCurrentRow();
generateSecret();
