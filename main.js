let news = [];
let likes = {};
let shown = new Set();

async function loadData() {
  try {
    const response = await fetch("news.json");
    if (!response.ok) {
      console.error("bruh")
      return
    }
    const dat = await response.json();
    const data = [...dat];
    return data
  } catch (error) {
    console.error(error);
  }
}

function main(newsD) {
    console.log("data loaded")
    console.log(newsD)
    news = newsD
    const loadBtn = document.getElementById("loadBtn");
    loadBtn.addEventListener("click", loadArticles);
    const loadBtn2 = document.getElementById("loadBtn2");
    loadBtn2.addEventListener("click", loadNewArticles);
    loadArticles()
    
}

function loadArticles() {
    console.log(news)
    const container = document.getElementById("main-page");
    let candidates = news.filter(article => !shown.has(article.id));
    console.log(candidates)
    
    if (candidates.length === 0) {
        candidates = [...news]; 
        shown.clear(); 
    }
    candidates.sort((a, b) => getScore(b) - getScore(a));

    const picks = candidates.slice(0, 5);

    picks.forEach(article => {
        shown.add(article.id);
        const artE = createArticleHTML(article);
        container.appendChild(artE);
    });
}

function loadNewArticles() {
    console.log(news)
    const container = document.getElementById("main-page");
    let candidates = news.filter(article => !shown.has(article.id));
    console.log(candidates)
    
    if (candidates.length === 0) {
        candidates = [...news]; 
        shown.clear(); 
    }
    candidates.sort((a, b) => getScore(a) - getScore(b));

    const picks = candidates.slice(0, 5);

    picks.forEach(article => {
        shown.add(article.id);
        const artE = createArticleHTML(article);
        container.appendChild(artE);
    });
}

function getScore(article) {
    if (!article.tags || article.tags.length === 0) {
        return Math.random() * 5;
    }
    let totalScore = 0;
    article.tags.forEach(tag => {
        if (likes[tag]) {
            totalScore += likes[tag] * 10;
        }
    });

    let normalizedScore = totalScore / article.tags.length;
    return normalizedScore + (Math.random() * 5); 
}

function createArticleHTML(article) {
    const card = document.createElement("div");
    card.className = "card";
    
    card.innerHTML = `
        <p>${article.creator}</p>
        <p>${article.content || 'No description available.'}</p>
        <div class="tags">${article.tags.map(t => `<span class="tag">#${t}</span>`).join(' ')}</div>
        <div class="like">Нравится</div>
    `;

    const likeBtn = card.querySelector(".like");
    likeBtn.addEventListener("click", () => {
        likeBtn.classList.toggle("liked");
        
        article.tags.forEach(tag => {
            if (!likes[tag]) likes[tag] = 0;
            likes[tag] += likeBtn.classList.contains("liked") ? 1 : -1;
        });
        
        console.log("Current user interests:", likes);
    });
    return card;
}
loadData().then(data => {
    if (data) main(data); 
});