const greetings = [
  "Beautiful soul",
  "Foxy friend",
  "Creative spirit",
  "Strong heart",
  "Dream builder"
];

const affirmations = [
  "you are allowed to rest",
  "your story matters",
  "you are stronger than you think",
  "you are growing at your own pace",
  "you are allowed to start again"
];

const actions = [
  "drink water and breathe",
  "take one small step forward",
  "pause before you overthink",
  "write down one thing you are grateful for",
  "give yourself grace today"
];

function getRandomItem(array) {
  const randomIndex = Math.floor(Math.random() * array.length);
  return array[randomIndex];
}

function generateMessage() {
  const greeting = getRandomItem(greetings);
  const affirmation = getRandomItem(affirmations);
  const action = getRandomItem(actions);

  return `${greeting}, ${affirmation}. Your next step is to ${action}.`;
}

console.log(generateMessage());