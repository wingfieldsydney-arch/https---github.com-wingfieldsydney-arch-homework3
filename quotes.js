const quotes = [
  {
    "q": "No act of kindness, no matter how small, is ever wasted.",
    "a": "Aesop"
  },
  {
    "q": "Kindness is one thing you can't give away. It always comes back.",
    "a": "George Skolsky"
  },
  {
    "q": "A warm smile is the universal language of kindness.",
    "a": "William Arthur Ward"
  },
  {
    "q": "Kindness begins with the understanding that we all struggle.",
    "a": "Charles Glassman"
  },
  {
    "q": "Carry out a random act of kindness, with no expectation of reward.",
    "a": "Princess Diana"
  },
  {
    "q": "Be kind whenever possible. It is always possible.",
    "a": "Dalai Lama"
  },
  {
    "q": "Kind words can be short and easy to speak, but their echoes are truly endless.",
    "a": "Mother Teresa"
  },
  {
    "q": "What wisdom can you find that is greater than kindness?",
    "a": "Jean-Jacques Rousseau"
  },
  {
    "q": "Wherever there is a human being, there is an opportunity for kindness.",
    "a": "Seneca"
  },
  {
    "q": "Unexpected kindness is the most powerful, least costly, and most underrated agent of human change.",
    "a": "Bob Kerrey"
  }
];

const container = document.getElementById("quotes-container");

for (let i = 0; i < quotes.length; i++) {
  const card = document.createElement("div");
  card.classList.add("quote-card");

  const quoteText = document.createElement("p");
  quoteText.textContent = `"${quotes[i].q}"`;

  const authorText = document.createElement("p");
  authorText.classList.add("author");
  authorText.textContent = `– ${quotes[i].a}`;

  card.appendChild(quoteText);
  card.appendChild(authorText);

  container.appendChild(card);
}