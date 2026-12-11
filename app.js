const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  mainNav?.classList.toggle('open', !isOpen);
});

mainNav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
  menuToggle?.setAttribute('aria-label', 'Open navigation');
}));

const linkForm = document.querySelector('#link-form');
const linkInput = document.querySelector('#link-input');
const linkResult = document.querySelector('#link-result');

linkForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const raw = linkInput.value.trim();
  linkResult.className = 'tool-result';
  if (!raw) {
    linkResult.textContent = 'Paste a link first to check its visible structure.';
    linkResult.classList.add('warning');
    linkInput.focus();
    return;
  }
  let candidate = raw;
  if (!/^[a-zA-Z][a-zA-Z\d+.-]*:\/\//.test(candidate)) candidate = `https://${candidate}`;
  try {
    const url = new URL(candidate);
    const flags = [];
    if (url.protocol !== 'https:') flags.push('It does not use HTTPS.');
    if (url.username || url.password) flags.push('It contains unexpected sign-in details in the address.');
    if (/xn--/i.test(url.hostname)) flags.push('The domain uses encoded characters that can disguise its spelling.');
    if (/\d{1,3}(\.\d{1,3}){3}/.test(url.hostname)) flags.push('The address uses a raw IP address instead of a familiar domain.');
    if (url.hostname.split('.').length > 4) flags.push('The address has many subdomains; check the actual registered domain.');
    if (flags.length) {
      linkResult.textContent = `Review before opening: ${flags.join(' ')} A clean result cannot prove a link is safe.`;
      linkResult.classList.add('warning');
    } else {
      linkResult.textContent = `No basic structure warning found for ${url.hostname}. This is not a live scan and cannot confirm the link is safe.`;
    }
  } catch {
    linkResult.textContent = 'That does not look like a valid web address. Check it carefully and do not open unexpected links.';
    linkResult.classList.add('warning');
  }
});

const quizOptions = document.querySelector('#quiz-options');
const quizFeedback = document.querySelector('#quiz-feedback');
quizOptions?.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-answer]');
  if (!button) return;
  quizOptions.querySelectorAll('button').forEach((option) => option.classList.remove('selected-correct', 'selected-wrong'));
  if (button.dataset.answer === 'right') {
    button.classList.add('selected-correct');
    quizFeedback.textContent = 'Right idea. Verify through the courier’s official app or website; do not follow an unexpected payment link.';
  } else {
    button.classList.add('selected-wrong');
    quizFeedback.textContent = 'Pause first. Open the courier’s official app or type its known website address yourself.';
  }
});

const checklistInputs = [...document.querySelectorAll('.checklist-items input[type="checkbox"]')];
const progressLabel = document.querySelector('#progress-label');
const progressBar = document.querySelector('#progress-bar');
function updateProgress() {
  const complete = checklistInputs.filter((input) => input.checked).length;
  if (progressLabel) progressLabel.textContent = `${complete} of ${checklistInputs.length} complete`;
  if (progressBar) progressBar.style.width = `${checklistInputs.length ? complete / checklistInputs.length * 100 : 0}%`;
}
checklistInputs.forEach((input) => input.addEventListener('change', updateProgress));
