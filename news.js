
const newsList = document.getElementById("newsList");
const newsStatus = document.getElementById("newsStatus");
const languageButton = document.getElementById("language");

const feeds = [
    {
        name: "IGN",
        url: "https://www.ign.com/rss/v2/articles/feed"
    },
    {
        name: "PC Gamer",
        url: "https://www.pcgamer.com/rss/"
    }
];

const texts = {
    hu: {
        loading: "Friss hírek betöltése...",
        error: "Nem sikerült betölteni a híreket.",
        updated: "Utolsó frissítés: ",
        read: "TELJES HÍR →"
    },
    en: {
        loading: "Loading latest news...",
        error: "Could not load the news.",
        updated: "Last updated: ",
        read: "READ FULL STORY →"
    },
    de: {
        loading: "Aktuelle Nachrichten werden geladen...",
        error: "Nachrichten konnten nicht geladen werden.",
        updated: "Zuletzt aktualisiert: ",
        read: "GANZE MELDUNG →"
    }
};

let currentNews = [];
let lastUpdated = null;
let loading = true;

function getLanguage() {
    const lang = localStorage.getItem("nextlevel-language") || "hu";
    return texts[lang] ? lang : "hu";
}

function getLocale() {
    return {
        hu: "hu-HU",
        en: "en-GB",
        de: "de-DE"
    }[getLanguage()];
}

function cleanDescription(html) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html || "", "text/html");
    return doc.body.textContent.trim();
}

function renderNews() {
    const t = texts[getLanguage()];
    newsList.innerHTML = "";

    currentNews.slice(0, 15).forEach(news => {
        const card = document.createElement("article");
        card.className = "news-card";

        const source = document.createElement("span");
        source.className = "news-source";
        source.textContent = news.source;

        const title = document.createElement("h3");
        title.textContent = news.title;

        const description = document.createElement("p");
        description.textContent = news.description;

        const date = document.createElement("small");
        date.textContent = news.date
            ? new Date(news.date).toLocaleDateString(getLocale())
            : "";

        const link = document.createElement("a");
        link.href = news.link;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = t.read;

        card.append(source, title, description, date, link);
        newsList.appendChild(card);
    });
}

function updateNewsLanguage() {
    const t = texts[getLanguage()];

    if (loading) {
        newsStatus.textContent = t.loading;
    } else if (currentNews.length === 0) {
        newsStatus.textContent = t.error;
    } else {
        newsStatus.textContent =
            t.updated + lastUpdated.toLocaleTimeString(getLocale());
    }

    renderNews();
}

async function loadFeed(feed) {
    const url =
        "https://api.rss2json.com/v1/api.json?rss_url=" +
        encodeURIComponent(feed.url);

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(feed.name + " failed");
    }

    const data = await response.json();

    if (data.status !== "ok" || !data.items) {
        throw new Error(feed.name + " returned no news");
    }

    return data.items.map(item => ({
        title: item.title,
        description: cleanDescription(
            item.description || item.content
        ),
        link: item.link,
        date: item.pubDate,
        source: feed.name
    }));
}

async function loadNews() {
    loading = true;
    updateNewsLanguage();

    const results = await Promise.allSettled(
        feeds.map(loadFeed)
    );

    currentNews = results
        .filter(result => result.status === "fulfilled")
        .flatMap(result => result.value)
        .filter(news => news.title && news.link)
        .sort((a, b) =>
            new Date(b.date) - new Date(a.date)
        );

    lastUpdated = new Date();
    loading = false;
    updateNewsLanguage();

    if (currentNews.length === 0) {
        console.error("One or more news feeds could not be loaded.");
    }
}

languageButton?.addEventListener("click", () => {
    setTimeout(updateNewsLanguage, 0);
});

loadNews();

setInterval(loadNews, 30 * 60 * 1000);
