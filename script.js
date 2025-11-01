// script.js - Manual Traffic Signal Control (vanilla JS)

// Color names (order not used for auto cycle)
const COLORS = ['red', 'yellow', 'green'];

// Element references
const lights = {
  red: document.getElementById('light-red'),
  yellow: document.getElementById('light-yellow'),
  green: document.getElementById('light-green')
};

const buttons = {
  red: document.getElementById('btn-red'),
  yellow: document.getElementById('btn-yellow'),
  green: document.getElementById('btn-green')
};

const statusEl = document.getElementById('status');

// Helper to capitalize
function capitalize(s){ return s.charAt(0).toUpperCase() + s.slice(1); }

// Set active light and update UI
function setActive(color){
  if (!COLORS.includes(color)) return;
  // update lights
  COLORS.forEach(c => {
    const el = lights[c];
    if (!el) return;
    if (c === color){
      el.classList.add('active');
      el.setAttribute('aria-hidden', 'false');
    } else {
      el.classList.remove('active');
      el.setAttribute('aria-hidden', 'true');
    }
  });

  // update buttons
  Object.keys(buttons).forEach(k => {
    const btn = buttons[k];
    if (!btn) return;
    if (k === color) btn.classList.add('active');
    else btn.classList.remove('active');
  });

  // update status
  statusEl.textContent = `Status: ${capitalize(color)} Light Active`;
}

// Attach handlers (manual control only)
Object.keys(buttons).forEach(color => {
  const btn = buttons[color];
  btn.addEventListener('click', () => {
    setActive(color);
  });
});

// Initialize default (red)
setActive('red');
