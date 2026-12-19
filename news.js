
const newsList = document.getElementById("newsList");
const newsStatus = document.getElementById("newsStatus");
const languageButton = document.getElementById("language");

const texts = {
    hu: {
        loading: "Friss hírek betöltése...",
        error: "Most nem sikerült betölteni a híreket. Próbáld újra később.",
        updated: "Utolsó frissítés: ",
        read: "TELJES HÍR →"
    },
    en: {
        loading: "Loading latest news...",
        error: "Could not load news right now. Please try again later.",
        updated: "Last updated: ",
        read: "READ FULL STORY →"
    },
    de: {
        loading: "Aktuelle Nachrichten werden geladen...",
        error: "Nachrichten konnten gerade nicht geladen werden. Bitte später erneut versuchen.",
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

function updateNewsLanguage() {
    const lang = getLanguage();
    const t = texts[lang];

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

function renderNews() {
    const lang = getLanguage();
    const t = texts[lang];

    newsList.innerHTML = "";

    currentNews.slice(0, 15).forEach(news => {
        const card = document.createElement("article");
        card.className = "news-card";

        const source = document.createElement("span");
        source.className = "news-source";
        source.textContent = news.source || "GAMING NEWS";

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

async function loadNews() {
    loading = true;
    updateNewsLanguage();

    try {
        const response = await fetch(
            "https://api.rss2json.com/v1/api.json?rss_url=https://www.ign.com/rss"
        );

        if (!response.ok) {
            throw new Error("News loading failed");
        }

        const data = await response.json();

        if (!data.items || data.items.length === 0) {
            throw new Error("No news available");
        }

        currentNews = data.items.map(item => ({
            title: item.title,
            description: item.description
                ? item.description.replace(/<[^>]*>/g, "").trim()
                : "",
            link: item.link,
            date: item.pubDate,
            source: "IGN"
        }));

        lastUpdated = new Date();
        loading = false;
        updateNewsLanguage();

    } catch (error) {
        console.error("News error:", error);
        currentNews = [];
        loading = false;
        updateNewsLanguage();
    }
}

languageButton?.addEventListener("click", () => {
    setTimeout(updateNewsLanguage, 0);
});

loadNews();

setInterval(loadNews, 30 * 60 * 1000);
