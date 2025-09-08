const quotes = [
  "Practice makes perfect.",
  "Typing fast is fun and useful.",
  "Keep your eyes on the screen.",
  "Consistency is the key to success.",
  "It's a skateboarding penguin with a sunhat!",
  "I was offended by the suggestion that my baby brother was a jewel thief.",
  "She did a happy dance because all of the socks from the dryer matched.",
  "Last Friday I saw a spotted striped blue worm shake hands with a legless lizard.",
  "Jason didn’t understand why his parents wouldn’t let him sell his little sister at the garage sale.",
  "Behind the window was a reflection that only instilled fear.",
  "He ran out of money, so he had to stop playing poker.",
  "He fumbled in the darkness looking for the light switch, but when he finally found it there was someone already there.",
  "He was willing to find the depths of the rabbit hole in order to be with her.",
  "I come from a tribe of head-hunters, so I will never need a shrink.",
  "Edith could decide if she should paint her teeth or brush her nails.",
  "A glittering gem is not enough.",
  "Mary realized if her calculator had a history, it would be more embarrassing than her computer browser history.",
  "Jerry liked to look at paintings while eating garlic ice cream."
];

const quoteEl = document.getElementById('quote');
const inputEl = document.getElementById('input');
const wpmEl = document.getElementById('wpm');
const accuracyEl = document.getElementById('accuracy');

let quote = '';
let startTime;

function renderNewQuote() {
  quote = quotes[Math.floor(Math.random() * quotes.length)];
  quoteEl.innerHTML = '';
  quote.split('').forEach(char => {
    const span = document.createElement('span');
    span.innerText = char;
    quoteEl.appendChild(span);
  });
  inputEl.value = '';
  startTime = new Date();
}

inputEl.addEventListener('input', () => {
  const input = inputEl.value.split('');
  const spans = quoteEl.querySelectorAll('span');
  let correctCount = 0;
  let mistakeCount = 0;

  spans.forEach((charSpan, index) => {
    const typedChar = input[index];
    if (typedChar == null) {
      charSpan.classList.remove('correct', 'incorrect');
    } else if (typedChar === charSpan.innerText) {
      charSpan.classList.add('correct');
      charSpan.classList.remove('incorrect');
      correctCount++;
    } else {
      charSpan.classList.add('incorrect');
      charSpan.classList.remove('correct');
      mistakeCount++;
    }
  });

  if (input.length === quote.length) {
    const elapsedTime = (new Date() - startTime) / 1000 / 60; 
    const words = quote.split(' ').length;
    const wpm = Math.round(words / elapsedTime);
    const accuracy = Math.round((correctCount / quote.length) * 100);

    wpmEl.innerText = `WPM: ${wpm}`;
    accuracyEl.innerText = `Accuracy: ${accuracy}%`;

    setTimeout(renderNewQuote, 4000); 
  }
});

renderNewQuote();
