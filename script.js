const messages = [
  "You're one of those people I'll always be glad I met.",
  "I hope you know that you make my ordinary days feel a little less ordinary.",
  "Sometimes, I wish you could see yourself through my eyes, just to understand how special you are to me.",
  "If I could keep one moment on repeat, I'd probably choose one where I'm with you.",
  "You've made your way into so many little corners of my thoughts.",
  "You're a beautiful coincidence I wouldn't trade for anything.",
  "If you ever have a bad day, remember that someone out here is always wishing you the best.",
  "If I could go back to the day we met, I'd tell myself that someone very special was about to walk into my life.",
  "Among all the turns life could have taken, I'm glad one of them led me to you.",
  "If life gave me a thousand different beginnings, I'd still hope our paths would meet in every one.",
  "There are still entire worlds to explore, and I hope we get lost in a few of them together.",
  "If I could choose one constant in every changing chapter, it would be you.",
  "Two different bodies, but one soul.",
  "If my heart had a favorite place, I think it would be wherever you are.",
  "You're my favorite thought in the middle of an ordinary day."
];

const noteText = document.getElementById('note-text');
const noteCount = document.getElementById('note-count');
const anotherButton = document.getElementById('another-note');
let shuffledOrder = [];
let position = 0;
let lastMessage = -1;

function shuffle(array) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function startNewCycle() {
  shuffledOrder = shuffle(messages.map((_, index) => index));
  if (shuffledOrder.length > 1 && shuffledOrder[0] === lastMessage) {
    [shuffledOrder[0], shuffledOrder[1]] = [shuffledOrder[1], shuffledOrder[0]];
  }
  position = 0;
}

function showNextMessage() {
  if (position >= shuffledOrder.length) startNewCycle();
  const messageIndex = shuffledOrder[position];
  lastMessage = messageIndex;
  noteText.classList.add('changing');
  window.setTimeout(() => {
    noteText.textContent = messages[messageIndex];
    noteCount.textContent = `NOTE ${String(position + 1).padStart(2, '0')} / 15`;
    noteText.classList.remove('changing');
    position++;
  }, 160);
}

// Every page visit starts with a fresh shuffled order. Notes repeat after all 15 have appeared.
startNewCycle();
showNextMessage();
anotherButton.addEventListener('click', showNextMessage);
