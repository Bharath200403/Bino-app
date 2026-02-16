const whatsappNumber = "YOUR_WHATSAPP_NUMBER";

const trending = [
  "Best laptop under ₹50k",
  "AI tools for students",
  "Startup ideas with zero investment",
  "iPhone 15 offers",
  "Government schemes for youth"
];

const questions = [
  {
    question: "Best budget phone under ₹15,000?",
    answer: "Redmi Note 13 offers best value currently.",
    time: "2 mins ago",
    category: "Electronics"
  },
  {
    question: "Side income ideas for students?",
    answer: "Freelancing, content creation, tutoring online.",
    time: "5 mins ago",
    category: "Career"
  },
  {
    question: "Cheap flights to Dubai?",
    answer: "Check Skyscanner and book 6 weeks early.",
    time: "8 mins ago",
    category: "Travel"
  }
];

const suggestions = [
  "Find me a startup idea",
  "Best coding laptop under ₹60k",
  "Scholarships I can apply for",
  "Business ideas in India"
];

// Load trending
const trendingList = document.getElementById("trendingList");
trending.forEach(item => {
  const li = document.createElement("li");
  li.textContent = item;
  trendingList.appendChild(li);
});

// Load questions
const container = document.getElementById("questionsContainer");
questions.forEach(q => {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <strong>🔍 ${q.question}</strong>
    <p>⚡ ${q.answer}</p>
    <small>🕒 ${q.time} | 📌 ${q.category}</small>
  `;
  container.appendChild(card);
});

// Load suggestions
const suggestionDiv = document.getElementById("suggestions");
suggestions.forEach(text => {
  const btn = document.createElement("button");
  btn.textContent = text;
  btn.onclick = () => {
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hi Bino, " + text)}`;
    window.open(url, "_blank");
  };
  suggestionDiv.appendChild(btn);
});

// Default WhatsApp button
document.getElementById("whatsappBtn").href =
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hi Bino")}`;
