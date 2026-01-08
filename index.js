const CDN_BASE = 'https://static.arasaac.org/pictograms/';

// Load data and initialize
async function init() {
  try {
    const response = await fetch('pictograms.json');
    const data = await response.json();

    renderBoard(data);
  } catch (error) {
    console.error('Error loading pictograms:', error);
  }
}

function renderBoard(data) {
  const categories = [
    { key: 'emotions', grid: 'emotions-grid', cls: 'emotion-card' },
    { key: 'people', grid: 'people-grid', cls: 'people-card' },
    { key: 'activities', grid: 'activities-grid', cls: 'activity-card' },
    { key: 'animals', grid: 'animals-grid', cls: 'animal-card' }
  ];

  categories.forEach(cat => {
    const grid = document.getElementById(cat.grid);
    if (!grid) return;

    const items = data[cat.key];

    Object.entries(items).forEach(([name, value]) => {
      const id = typeof value === 'object' ? value.id : value;
      const sound = typeof value === 'object' ? value.sound : null;
      const card = createCard(name, id, cat.cls, sound);
      grid.appendChild(card);
    });
  });
}

function createCard(name, id, className, soundUrl = null) {
  const card = document.createElement('div');
  card.className = `pictogram-card ${className}`;

  const imgUrl = `${CDN_BASE}${id}/${id}_300.png`;

  card.innerHTML = `
    <img src="${imgUrl}" alt="${name}" loading="lazy">
    <span>${name}</span>
  `;

  card.addEventListener('click', () => {
    addToPhrase(name, imgUrl);
    if (soundUrl) {
      playSound(soundUrl);
    }
    speak(name);
  });

  return card;
}

const phraseDisplay = document.getElementById('phrase-display');

function addToPhrase(name, imgUrl) {
  const item = document.createElement('div');
  item.className = 'selected-item';
  item.innerHTML = `
    <img src="${imgUrl}" alt="${name}">
    <span style="font-size: 0.75rem; font-weight: 600;">${name}</span>
  `;

  // Clear phrase on long click or click if needed?
  // For now, let's just append.
  phraseDisplay.appendChild(item);

  // Auto-scroll to end
  phraseDisplay.scrollLeft = phraseDisplay.scrollWidth;
}

function speak(text) {
  if ('speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-ES';
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  }
}

function playSound(url) {
  const audio = new Audio(url);
  audio.play().catch(e => console.error('Error playing sound:', e));
}

document.addEventListener('DOMContentLoaded', init);
