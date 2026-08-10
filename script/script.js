const progress = document.getElementById('progress');
const loader = document.getElementById('loader');
const mainScreen = document.getElementById('mainScreen');
const stepLabel = document.getElementById('stepLabel');
const pressStart = document.getElementById('pressStart');
const steps = [
  { label: 'BOOTING SYSTEM...', target: 15 },
  { label: 'LOADING CORE...', target: 25 },
  { label: 'INITIALIZING PROFILE...', target: 50 },
  { label: 'COMPILING SKILLS...', target: 75 },
  { label: 'PORTFOLIO ONLINE.', target: 100 }
];
let currentIndex = 0;
let value = 0;
let target = steps[0].target;
const totalDuration = 5000;
const startTime = Date.now();
let finished = false;

const updateStep = () => {
  if (currentIndex < steps.length) {
    stepLabel.textContent = steps[currentIndex].label;
  }
};

const showPressStart = () => {
  pressStart.classList.add('visible');
  finished = true;
};

const showMainScreen = () => {
  mainScreen.classList.add('visible');
  mainScreen.setAttribute('aria-hidden', 'false');
};

const hideLoader = () => {
  loader.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
  loader.style.opacity = '0';
  loader.style.transform = 'scale(0.98)';
  setTimeout(() => {
    loader.style.display = 'none';
    showMainScreen();
  }, 700);
};

const handleStart = (event) => {
  if (!finished) return;
  if (event.target !== pressStart && !pressStart.contains(event.target)) return;
  hideLoader();
  pressStart.removeEventListener('click', handleStart);
};

const skipToMain = window.location.hash === '#main';

if (skipToMain) {
  loader.style.display = 'none';
  showMainScreen();
} else {
  const stepProgress = () => {
    const elapsed = Date.now() - startTime;
    value = Math.min(100, (elapsed / totalDuration) * 100);
    progress.style.width = `${value}%`;

    if (value >= target) {
      currentIndex += 1;
      if (currentIndex >= steps.length) {
        clearInterval(interval);
        stepLabel.textContent = '';
        showPressStart();
        return;
      }

      target = steps[currentIndex].target;
      updateStep();
    }
  };

  updateStep();
  const interval = setInterval(stepProgress, 40);
  pressStart.addEventListener('click', handleStart);
}
