
const games = [
    {
        name: "Roblox",
        description: "Ismerd meg a Roblox rejtettebb lehetőségeit és funkcióit!",
        beginner: [
            "A Discover oldalon ne csak a népszerű játékokat nézd. Használj konkrét keresőkifejezéseket, például simulator, tycoon vagy horror.",
            "A játék adatlapján ellenőrizd a frissítések dátumát és a készítő profilját.",
            "Ha egy játék lassan fut, próbáld meg csökkenteni a grafikai minőséget."
        ],
        advanced: [
            "Ha Roblox Studio-ban fejlesztesz, használj külön ModuleScript fájlokat.",
            "A játékodat többjátékos módban is teszteld.",
            "A RemoteEvent használatakor a fontos adatokat mindig a szerver ellenőrizze."
        ],
        pro: [
            "A teljesítmény javításához használj MicroProfiler eszközt.",
            "Nagyobb pályák esetén használd a StreamingEnabled beállítást.",
            "Készíts külön tesztkörnyezetet a frissítésekhez."
        ],
        mistakes: [
            "Ne add meg a jelszavadat ingyen Robuxot ígérő oldalaknak.",
            "Ne telepíts ismeretlen csalóprogramokat.",
            "Ne hagyd ellenőrzés nélkül a szerveroldali eseményeket."
        ]
    },
    {
        name: "Fortnite",
        description: "Fejleszd a játékérzékedet és a döntéseidet!",
        beginner: [
            "Leszállás előtt nézd meg a Battle Bus útvonalát.",
            "Ne csak a ritka felszerelést keresd. A gyógyító tárgyak is fontosak.",
            "A beállításokban ellenőrizd az érzékenységet."
        ],
        advanced: [
            "Építős módban kombináld a falakat és rámpákat.",
            "Szerkesztés után figyeld meg, hogy az ellenfél milyen szögből láthat.",
            "A zóna szélén figyeld a következő kör helyét."
        ],
        pro: [
            "Replay módban elemezd a saját meccseidet.",
            "Gyakorold külön a box fight és edit course feladatokat.",
            "A végjátékban tervezd meg előre az erőforrásaidat."
        ],
        mistakes: [
            "Ne kezdj harcba közvetlenül a zóna előtt.",
            "Ne használj minden gyógyító tárgyat az első sérülés után.",
            "Ne másold le vakon más játékosok beállításait."
        ]
    },
    {
        name: "Minecraft",
        description: "Használd ki a Minecraft világának mélyebb rendszereit!",
        beginner: [
            "A falusi kereskedésnél ellenőrizd a könyvtárosok kínálatát.",
            "Jegyezd fel a koordinátáidat a bányászatnál.",
            "A Netherben készíts útvonaljelöléseket."
        ],
        advanced: [
            "A vasfarmoknál figyelj a falusiak, ágyak és munkaterületek elrendezésére.",
            "A redstone rendszereknél készíts kisebb tesztáramköröket.",
            "Az enchantolásnál figyeld az üllő javítási költségét."
        ],
        pro: [
            "A chunkhatárok ismerete segíthet a farmok elhelyezésében.",
            "A villager trading hall tervezésénél különítsd el a munkaterületeket.",
            "Nagyobb farmoknál figyeld a teljesítményigényt."
        ],
        mistakes: [
            "Ne hagyd figyelmen kívül a koordinátákat a Netherben.",
            "Ne építs nagy farmot előzetes tesztelés nélkül.",
            "Ne kombinálj össze-vissza minden varázslatot."
        ]
    },
    {
        name: "GTA V",
        description: "Ismerd meg Los Santos lehetőségeit és rejtett részleteit!",
        beginner: [
            "A térképen jelöld meg a gyakran látogatott helyeket.",
            "A karakterek között váltva különböző képességeket használhatsz.",
            "Próbáld ki a járműveket egy nyugodtabb útszakaszon."
        ],
        advanced: [
            "A Los Santos Customs műhelyben a fékezést és tapadást is figyeld.",
            "A küldetések előtt ellenőrizd a célkitűzéseket.",
            "Vásárlás előtt nézd meg az ingatlanok funkcióit."
        ],
        pro: [
            "Ugyanazon az útvonalon hasonlítsd össze a járműveket.",
            "A küldetések újrajátszásával gyakorolhatod a kihívásokat.",
            "Készíts saját listát a rejtett gyűjthető tárgyakról."
        ],
        mistakes: [
            "Ne költs minden pénzt egyetlen járműre.",
            "Ne hagyd figyelmen kívül a járművek kezelhetőségét.",
            "Ne felejtsd el ellenőrizni a küldetés követelményeit."
        ]
    },
    {
        name: "Counter-Strike 2",
        description: "Tanulj meg tudatosabban mozogni és játszani a pályákon!",
        beginner: [
            "A célkeresztedet tartsd az ellenfél várható magasságában.",
            "Állj meg röviden a lövés előtt.",
            "Tanuld meg a minimap jelzéseit."
        ],
        advanced: [
            "A pre-aim segítségével előre célozhatsz a gyakori ellenfélpozíciókra.",
            "Gyakorold a gránátok használatát a pályákon.",
            "Ismerd meg a fegyverek visszarúgási mintáját."
        ],
        pro: [
            "A demók elemzésénél vizsgáld meg a pozícióválasztásaidat.",
            "A gazdaságot csapatként kezeld.",
            "Tanulj meg különböző szögeket tartani."
        ],
        mistakes: [
            "Ne mozogj folyamatosan lövés közben.",
            "Ne dobd el a gránátjaidat előre megtervezett cél nélkül.",
            "Ne hagyd figyelmen kívül a csapat pénzügyi helyzetét."
        ]
    },
    {
        name: "Valorant",
        description: "Építs tudatos stratégiát az ügynököd képességeire!",
        beginner: [
            "Válassz ki egy ügynököt, és először annak képességeit tanuld meg.",
            "A gyakorlópályán teszteld a képességeidet.",
            "Figyeld meg a csapattársaid információit."
        ],
        advanced: [
            "Tartsd a célkeresztet az ellenfél várható fejmagasságában.",
            "Kombináld az ügynökök képességeit.",
            "Tanulj meg néhány line-upot a választott ügynöködhöz."
        ],
        pro: [
            "A VOD elemzés során keresd meg a hibás döntéseket.",
            "A gazdasági döntéseknél számolj a következő körrel is.",
            "Változtasd a pozícióidat, hogy ne válj kiszámíthatóvá."
        ],
        mistakes: [
            "Ne használd el az összes képességedet a kör elején.",
            "Ne hagyd figyelmen kívül a csapattársaid információit.",
            "Ne válassz ügynököt kizárólag a népszerűsége alapján."
        ]
    },
    {
        name: "Call of Duty",
        description: "Fejleszd a felszerelésedet és a pályaismeretedet!",
        beginner: [
            "A fegyvereknél nézd meg a kezelhetőséget és a visszarúgást is.",
            "Állítsd be a minimap méretét és a kezelőszerveket.",
            "Tanuld meg a pályák fő útvonalait."
        ],
        advanced: [
            "A loadoutot igazítsd a játékmódhoz.",
            "Figyelj a fedezékek közötti távolságra.",
            "A meccs utáni statisztikákból keresd meg a hibáidat."
        ],
        pro: [
            "Készíts külön loadoutokat eltérő pályaméretekhez.",
            "Figyeld az objektív állapotát.",
            "Egyszerre csak kis lépésekben módosítsd a beállításaidat."
        ],
        mistakes: [
            "Ne használj minden pályán ugyanazt a felszerelést.",
            "Ne hagyd figyelmen kívül az objektív feladatait.",
            "Ne változtass egyszerre minden érzékenységi beállításon."
        ]
    },
    {
        name: "EA SPORTS FC",
        description: "Építs hatékony támadásokat és stabil védekezést!",
        beginner: [
            "Passzolás előtt nézd meg, merre mozognak a játékosaid.",
            "Védekezésnél próbáld lezárni a passzsávokat.",
            "A játékosok erősségei alapján válassz posztot és felállást."
        ],
        advanced: [
            "Használd a harmadik emberes passzokat.",
            "Figyeld a játékosok közötti távolságot.",
            "A taktikai utasításokat igazítsd a saját játékstílusodhoz."
        ],
        pro: [
            "A visszajátszásban figyeld meg, honnan kaptad a legtöbb helyzetet.",
            "Váltogasd a rövid passzokat és a mélységi indításokat.",
            "A csapatutasításokat igazítsd a mérkőzés állásához."
        ],
        mistakes: [
            "Ne húzd ki feleslegesen a védőidet a pozíciójukból.",
            "Ne próbálj minden támadást egyetlen gyors passzal befejezni.",
            "Ne válassz felállást kizárólag azért, mert mások használják."
        ]
    },
    {
        name: "GTA 6",
        description: "Fedezd fel Leonida világát, Vice City utcáit és a GTA VI újdonságait!",
        beginner: [
            "Ismerkedj meg a térképpel, és figyeld meg a különböző városrészeket és helyszíneket.",
            "Próbáld ki a két főszereplő, Jason és Lucia történetszálait.",
            "Fedezd fel a melléktevékenységeket is, ne csak a fő küldetésekre koncentrálj."
        ],
        advanced: [
            "Figyeld meg a karakterek közötti váltás lehetőségeit és a történet alakulását.",
            "Próbáld ki a különböző járműveket, és ismerd meg a kezelhetőségüket.",
            "Fedezd fel a világ rejtett helyszíneit és apró részleteit."
        ],
        pro: [
            "A küldetések során figyeld meg, hogyan változnak a lehetőségek a választásaid alapján.",
            "Készíts saját térképes listát a felfedezett érdekes helyekről.",
            "Hasonlítsd össze a járműveket különböző útviszonyok között."
        ],
        mistakes: [
            "Ne siess végig a történeten, ha a nyitott világot is fel szeretnéd fedezni.",
            "Ne hagyd figyelmen kívül a melléktevékenységeket.",
            "Ne felejtsd el rendszeresen menteni a játékállásodat."
        ]
    }
];

const gameList = document.getElementById("gameList");
const search = document.getElementById("search");

const detailArea = document.createElement("div");
detailArea.id = "gameDetails";
gameList.after(detailArea);

function showGames(filter = "") {
    gameList.innerHTML = "";

    const filtered = games.filter(game =>
        game.name.toLowerCase().includes(filter.toLowerCase())
    );

    filtered.forEach(game => {
        const card = document.createElement("div");
        card.className = "game-card";
        card.textContent = game.name;

        card.addEventListener("click", () => showDetails(game));

        gameList.appendChild(card);
    });

    if (filtered.length === 0) {
        gameList.textContent = "Nincs találat!";
    }
}

function createSection(title, items) {
    return `
        <section class="guide-section">
            <h3>${title}</h3>
            <ol>
                ${items.map(item => `<li>${item}</li>`).join("")}
            </ol>
        </section>
    `;
}

function showDetails(game) {
    detailArea.innerHTML = `
        <div class="detail-card">
            <button class="close-button" id="closeDetails">BEZÁRÁS ✕</button>
            <p class="tag">NEXTLEVEL GAMING ÚTMUTATÓ</p>
            <h2>${game.name}</h2>
            <p>${game.description}</p>

            ${createSection("KEZDŐ ÚTMUTATÓ", game.beginner)}
            ${createSection("HALADÓ TIPPEK", game.advanced)}
            ${createSection("PROFI TECHNIKÁK", game.pro)}
            ${createSection("GYAKORI HIBÁK", game.mistakes)}
        </div>
    `;

    document.getElementById("closeDetails").addEventListener("click", () => {
        detailArea.innerHTML = "";
    });

    detailArea.scrollIntoView({ behavior: "smooth" });
}

search.addEventListener("input", () => {
    detailArea.innerHTML = "";
    showGames(search.value);
});

showGames();
