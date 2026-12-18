
const newsList = document.getElementById("newsList");
const newsStatus = document.getElementById("newsStatus");

const feeds = [
    {
        name: "IGN",
        url: "https://www.ign.com/rss/v2/articles/feed"
    },
    {
        name: "PC Gamer",
        url: "https://www.pcgamer.com/feeds.xml"
    },
    {
        name: "Eurogamer",
        url: "https://www.eurogamer.net/feed"
    }
];

function getText(element, selector) {
    return element.querySelector(selector)?.textContent?.trim() || "";
}

async function loadFeed(feed) {
    const response = await fetch(
        "https://proxy.cors.dev/" + feed.url
    );

    if (!response.ok) {
        throw new Error("A hírforrás nem elérhető");
    }

    const xmlText = await response.text();
    const xml = new DOMParser().parseFromString(
        xmlText,
        "text/xml"
    );

    const entries = [
        ...xml.querySelectorAll("item"),
        ...xml.querySelectorAll("entry")
    ];

    return entries.map(item => {
        const linkElement = item.querySelector("link");
        const link = linkElement?.getAttribute("href")
            || linkElement?.textContent?.trim()
            || "";

        const description =
            getText(item, "description") ||
            getText(item, "summary") ||
            getText(item, "content");

        return {
            title: getText(item, "title"),
            link,
            date:
                getText(item, "pubDate") ||
                getText(item, "published") ||
                getText(item, "updated"),
            description: description.replace(/<[^>]*>/g, ""),
            source: feed.name
        };
    });
}

function createNewsCard(news) {
    const card = document.createElement("article");
    card.className = "news-card";

    const source = document.createElement("span");
    source.className = "news-source";
    source.textContent = news.source;

    const title = document.createElement("h3");
    title.textContent = news.title || "Gaming hír";

    const description = document.createElement("p");
    description.textContent =
        news.description.slice(0, 180) || "Olvasd el az eredeti hírt.";

    const date = document.createElement("small");
    const parsedDate = new Date(news.date);

    date.textContent = Number.isNaN(parsedDate.getTime())
        ? ""
        : parsedDate.toLocaleDateString("hu-HU");

    const link = document.createElement("a");
    link.href = news.link;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "TELJES HÍR →";

    card.append(source, title, description, date, link);

    return card;
}

async function loadNews() {
    newsStatus.textContent = "Friss hírek betöltése...";

    const results = await Promise.allSettled(
        feeds.map(loadFeed)
    );

    const news = results
        .filter(result => result.status === "fulfilled")
        .flatMap(result => result.value)
        .filter(item => item.title && item.link);

    news.sort((a, b) =>
        new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    newsList.replaceChildren();

    news.slice(0, 15).forEach(item => {
        newsList.appendChild(createNewsCard(item));
    });

    if (news.length === 0) {
        newsStatus.textContent =
            "Most nem sikerült betölteni a híreket. Próbáld újra később.";
        return;
    }

    newsStatus.textContent =
        "Friss hírek · Utolsó frissítés: " +
        new Date().toLocaleTimeString("hu-HU");
}

loadNews();
setInterval(loadNews, 30 * 60 * 1000);
