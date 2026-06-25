/**
 * OpenAI Sense — companion app prototype
 * Screen router and light interactivity for capstone screenshots
 */

const SCREENS = {
  onboarding: 'screen-onboarding',
  dashboard: 'screen-dashboard',
  chat: 'screen-chat',
  memory: 'screen-memory',
  settings: 'screen-settings',
};

let onboardingStep = 0;
const ONBOARDING_STEPS = 3;

function showScreen(screenKey) {
  const screenId = SCREENS[screenKey];
  if (!screenId) return;

  document.querySelectorAll('.screen').forEach((el) => el.classList.remove('active'));
  document.getElementById(screenId)?.classList.add('active');

  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.screen === screenKey);
  });

  const bottomNav = document.getElementById('bottom-nav');
  if (bottomNav) {
    bottomNav.classList.toggle('hidden', screenKey === 'onboarding');
  }
}

function nextOnboardingStep() {
  onboardingStep += 1;

  const steps = document.querySelectorAll('.onboarding-step');
  const dots = document.querySelectorAll('.step-dot');

  steps.forEach((step, i) => {
    step.style.display = i === onboardingStep ? 'flex' : 'none';
  });

  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === onboardingStep);
  });

  if (onboardingStep >= ONBOARDING_STEPS - 1) {
    const btn = document.getElementById('onboarding-next');
    if (btn) btn.textContent = 'Get started';
  }

  if (onboardingStep >= ONBOARDING_STEPS) {
    showScreen('dashboard');
    onboardingStep = 0;
    resetOnboarding();
  }
}

function resetOnboarding() {
  const steps = document.querySelectorAll('.onboarding-step');
  const dots = document.querySelectorAll('.step-dot');
  steps.forEach((step, i) => {
    step.style.display = i === 0 ? 'flex' : 'none';
  });
  dots.forEach((dot, i) => dot.classList.toggle('active', i === 0));
  const btn = document.getElementById('onboarding-next');
  if (btn) btn.textContent = 'Continue';
}

function toggleSetting(el) {
  el.classList.toggle('on');
}

function sendChatMessage() {
  const input = document.getElementById('chat-input');
  const container = document.getElementById('chat-messages');
  if (!input || !container || !input.value.trim()) return;

  const text = input.value.trim();
  const userMsg = document.createElement('div');
  userMsg.className = 'message user';
  userMsg.innerHTML = `${escapeHtml(text)}<div class="time">Just now</div>`;
  container.appendChild(userMsg);

  input.value = '';

  setTimeout(() => {
    const reply = document.createElement('div');
    reply.className = 'message assistant';
    reply.innerHTML =
      'I pulled context from your Q3 planning meeting yesterday. The three action items were: finalize roadmap, align with design on Sense prototypes, and schedule enterprise pilot kickoff.<div class="time">Sense</div>';
    container.appendChild(reply);
    container.scrollTop = container.scrollHeight;
  }, 600);

  container.scrollTop = container.scrollHeight;
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function initNav() {
  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.addEventListener('click', () => showScreen(btn.dataset.screen));
  });

  const nextBtn = document.getElementById('onboarding-next');
  if (nextBtn) nextBtn.addEventListener('click', nextOnboardingStep);

  const skipBtn = document.getElementById('onboarding-skip');
  if (skipBtn) skipBtn.addEventListener('click', () => showScreen('dashboard'));

  document.querySelectorAll('.toggle').forEach((toggle) => {
    toggle.addEventListener('click', () => toggleSetting(toggle));
  });

  const sendBtn = document.getElementById('send-btn');
  if (sendBtn) sendBtn.addEventListener('click', sendChatMessage);

  const chatInput = document.getElementById('chat-input');
  if (chatInput) {
    chatInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') sendChatMessage();
    });
  }

  document.querySelectorAll('.list-item[data-goto]').forEach((item) => {
    item.addEventListener('click', () => showScreen(item.dataset.goto));
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  showScreen('onboarding');
});
