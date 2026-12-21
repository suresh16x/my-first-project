const facts = [
  "AI systems learn patterns from data.",
  "Game engines can simulate light, physics, and collisions.",
  "A website can respond to clicks using JavaScript."
];

const button = document.querySelector("#factButton");
const fact = document.querySelector("#fact");
let nextFact = 0;

button.addEventListener("click", () => {
  fact.textContent = facts[nextFact];
  nextFact = (nextFact + 1) % facts.length;
});
