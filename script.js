const apiKey = "e0bd8b8d71584cccbf4a4c9d2439202e"; 
const apiUrl = `https://newsapi.org/v2/top-headlines?country=us&apiKey=${apiKey}`;
const url = `https://api.allorigins.win/get?url=${encodeURIComponent(apiUrl)}`;

async function fetchNews() {
  try {
    const response = await fetch(url);
    const dataWrapper = await response.json();
    const data = JSON.parse(dataWrapper.contents);

    let newsContainer = document.getElementById("news");
    newsContainer.innerHTML = "";

    data.articles.forEach(article => {
      let card = document.createElement("div");
      card.className = "news-card";

      card.innerHTML = `
        <img src="${article.urlToImage || 'https://via.placeholder.com/300'}" alt="News Image">
        <h2>${article.title}</h2>
        <p><strong>Channel:</strong> ${article.source.name}</p>
        <p><strong>Date:</strong> ${new Date(article.publishedAt).toLocaleDateString()}</p>
        <p>${article.description || ""}</p>
        <a href="${article.url}" target="_blank">Read More</a>
      `;
      newsContainer.appendChild(card);
    });
  } catch (error) {
    console.error("Error fetching news:", error);
  }
}

fetchNews();
