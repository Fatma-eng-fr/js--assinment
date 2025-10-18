    const quotes = [
  { text: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky" },
  { text: "The best revenge is massive success.", author: "--Frank Sinatra" },
  { text: "I have not failed. I’ve just found 10,000 ways that won’t work.", author: "Thomas Edison" },
  { text: "If you want to lift yourself up, lift up someone else.", author: "Booker T. Washington" },
  { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
  { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" },
  { text: "In the middle of every difficulty lies opportunity.", author: "Albert Einstein" }
];

const quoteEl = document.getElementById("quote");
const authorEl = document.getElementById("author");
const btn = document.getElementById("new-quote");

let currentIndex = 0;

function showQuote(index) {
  const q = quotes[index];
  quoteEl.textContent = q.text;
  authorEl.textContent = q.author;
}

btn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % quotes.length;
  showQuote(currentIndex);
});

showQuote(currentIndex);