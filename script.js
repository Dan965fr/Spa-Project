import { NEWSAPI_KEY, API_URL } from './env.js';

const app = document.getElementById("app");
let newsData = [];

// fetch חדשות
async function fetchNews() {
  try {
    const res = await fetch(`${API_URL}?country=us&apiKey=${NEWSAPI_KEY}`);
    const data = await res.json();
    newsData = data.articles.map((a, i) => ({
      id: i,
      title: a.title,
      author: a.author || "Unknown",
      description: a.description || "",
      content: a.content || "",
      image: a.urlToImage || "https://images.squarespace-cdn.com/content/v1/5f7f4e5bbc83941ad6477e0f/1619116228554-O1LNDYMZPHCUL6TMWBT3/Undefinedlogo.jpg?format=1500w"
    }));
    localStorage.setItem("newsData", JSON.stringify(newsData));
    navigate("home");
  } catch (err) {
    app.innerHTML = `<p>Failed to load news </p>`;
  }
}

// פונקציה ליצירת כפתורי ניווט אחידים
function createNavButtons(showBack = false) {
  const navDiv = document.createElement("div");
  navDiv.className = "nav";

  if(showBack){
    const backBtn = document.createElement("button");
    backBtn.innerText = "⬅ Home";
    backBtn.addEventListener("click", () => navigate("home"));
    navDiv.appendChild(backBtn);
  }

  const createBtn = document.createElement("button");
  createBtn.innerText = "Create News";
  createBtn.addEventListener("click", () => navigate("create"));
  navDiv.appendChild(createBtn);

  app.appendChild(navDiv);
}

// ניווט SPA
function navigate(page, id = null) {
  app.innerHTML = "";
  if(page === "home") renderHome();
  if(page === "details") renderDetails(id);
  if(page === "create") renderCreate();
}

// דף ראשי
function renderHome() {
  const title = document.createElement("h1");
  title.innerText = " News";
  app.appendChild(title);

  createNavButtons(false); 

  const container = document.createElement("div");
  container.className = "cards";

  newsData.forEach(story => {
    const card = document.createElement("div");
    card.className = "card";

    const img = document.createElement("img");
    img.src = story.image;

    const h3 = document.createElement("h3");
    h3.innerText = story.title;

    const p = document.createElement("p");
    p.innerText = "Author: " + story.author;

    card.append(img, h3, p);
    card.addEventListener("click", () => navigate("details", story.id));
    container.appendChild(card);
  });

  app.appendChild(container);
}

// דף מורחב
function renderDetails(id) {
  const story = newsData.find(n => n.id === id);
  if(!story) return navigate("home");

  createNavButtons(true); 

  const container = document.createElement("div");
  container.className = "detail-container";

  const textDiv = document.createElement("div");
  textDiv.className = "detail-text";

  const h2 = document.createElement("h2");
  h2.innerText = story.title;

  const img = document.createElement("img");
  img.src = story.image;

  const desc = document.createElement("p");
  desc.innerText = story.description;

  const content = document.createElement("p");
  content.innerText = story.content; 

  textDiv.append(h2, img, desc, content);

  const chartDiv = document.createElement("div");
  chartDiv.className = "chart";
  chartDiv.innerText = "+2500";

  container.append(textDiv, chartDiv);
  app.appendChild(container);
}

// דף יצירה
function renderCreate() {
  createNavButtons(true); 

  const h2 = document.createElement("h2");
  h2.innerText = "Create News";
  app.appendChild(h2);

  const form = document.createElement("form");

  const titleInput = document.createElement("input"); titleInput.placeholder = "Title";
  const authorInput = document.createElement("input"); authorInput.placeholder = "Author";
  const descInput = document.createElement("input"); descInput.placeholder = "Short Description";
  const contentInput = document.createElement("textarea"); contentInput.placeholder = "Full Content";
  const imgInput = document.createElement("input"); imgInput.placeholder = "Image URL";

  const submitBtn = document.createElement("button");
  submitBtn.type = "submit"; submitBtn.innerText = "Save";

  form.append(titleInput, authorInput, descInput, contentInput, imgInput, submitBtn);

  form.addEventListener("submit", e => {
    e.preventDefault();
    const newStory = {
      id: newsData.length + 1,
      title: titleInput.value,
      author: authorInput.value,
      description: descInput.value,
      content: contentInput.value,
      image: imgInput.value || "https://via.placeholder.com/250"
    };
    newsData.unshift(newStory);
    localStorage.setItem("newsData", JSON.stringify(newsData));
    navigate("home");
  });

  app.appendChild(form);
}

// פונקציה לטעינת חדשות
function loadNews() {
  const savedNews = localStorage.getItem("newsData");
  if (savedNews) {
    newsData = JSON.parse(savedNews);
    navigate("home");
  } else {
    fetchNews();
  }
}

// הפעלה ראשונית
loadNews();








