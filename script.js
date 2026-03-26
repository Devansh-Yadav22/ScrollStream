const container = document.getElementById("container");
const toast = document.getElementById("toast");
const toggle = document.getElementById("toggle");

const texts = [
"Build something people actually use.",
"Consistency beats motivation.",
"Your future is built by what you do today.",
"Stop scrolling. Start creating.",
"Small progress is still progress.",
"Discipline > Talent",
];

let loading = false;

function showToast(msg) {
toast.innerText = msg;
toast.classList.add("show");
setTimeout(() => toast.classList.remove("show"), 1200);
}

function loadCards() {
if (loading) return;
loading = true;

setTimeout(() => {
for (let i = 0; i < 3; i++) {
const card = document.createElement("div");
card.className = "card";


  const img = document.createElement("img");
  img.src =
    "https://picsum.photos/900/700?random=" +
    Math.floor(Math.random() * 1000);

  const overlay = document.createElement("div");
  overlay.className = "overlay";

  const text = document.createElement("div");
  text.className = "content-text";

  const r = Math.floor(Math.random() * texts.length);
  text.innerText = texts[r];

  const actions = document.createElement("div");
  actions.className = "actions";

  const like = document.createElement("span");
  like.className = "btn";
  like.innerText = "🤍";
  like.onclick = () => {
    like.classList.toggle("liked");
    like.innerText = like.classList.contains("liked") ? "❤️" : "🤍";
  };

  const copy = document.createElement("span");
  copy.className = "btn";
  copy.innerText = "📋";
  copy.onclick = () => {
    navigator.clipboard.writeText(text.innerText);
    showToast("Copied!");
  };

  actions.appendChild(like);
  actions.appendChild(copy);

  card.appendChild(img);
  card.appendChild(overlay);
  card.appendChild(text);
  card.appendChild(actions);

  container.appendChild(card);
}

loading = false;

if (document.body.scrollHeight <= window.innerHeight) {
  loadCards();
}


}, 600);
}

loadCards();

window.addEventListener("scroll", () => {
if (
window.innerHeight + window.scrollY >=
document.body.scrollHeight - 120
) {
loadCards();
}
});

toggle.onclick = () => {
document.body.classList.toggle("light");
};
