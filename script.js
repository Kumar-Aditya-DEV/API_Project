const container = document.getElementById('news-container');

const apiKey = 'd468300b668be381d6b5a5168c565016';

const url = `https://gnews.io/api/v4/search?q=example&lang=en&country=us&max=10&apikey=${apiKey}`;

async function fetchNews() {
    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        container.innerHTML = '';

        if (data.articles) {
            data.articles.forEach(article => createNewsCard(article));
        } else {
            container.innerHTML = "<h2 style='color:white; text-align:center;'>No articles found.</h2>";
        }

    } catch (error) {
        console.error("Error fetching news:", error);
        container.innerHTML = `
            <div style='color:white; text-align:center; padding-top: 50%;'>
                <h2>Oops! Something went wrong.</h2>
                <p>Check the console (F12) for details.</p>
            </div>
        `;
    }
}

function createNewsCard(article) {
    if (!article.image) return;

    const card = document.createElement('div');
    card.className = 'news-card';

    card.style.backgroundImage = `url(${article.image})`;

    card.innerHTML = `
        <div class="overlay">
            <h2 class="news-title">${article.title}</h2>
            <p class="news-desc">${article.description || 'No description available.'}</p>
            <a href="${article.url}" target="_blank" class="read-more-btn">Read More</a>
        </div>
    `;

    container.appendChild(card);
}

fetchNews();
