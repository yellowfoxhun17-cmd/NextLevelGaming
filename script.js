
const games = [
    {
        name: "Roblox",
        description: "Ismerd meg a Roblox rejtettebb lehetőségeit és funkcióit!",
        beginner: [
            "A Discover oldalon ne csak a népszerű játékokat nézd. Használj konkrét keresőkifejezéseket, például simulator, tycoon vagy horror, így könnyebben találsz új játékokat.",
            "A játék adatlapján ellenőrizd a frissítések dátumát és a készítő profilját. Így könnyebben felismerheted az elhagyott játékokat.",
            "Ha egy játék lassan fut, próbáld meg külön csökkenteni a grafikai minőséget, és figyeld meg, melyik beállítás javít leginkább a teljesítményen."
        ],
        advanced: [
            "Ha Roblox Studio-ban fejlesztesz, használj külön ModuleScript fájlokat az ismétlődő rendszerekhez. Így könnyebb lesz a projektet bővíteni.",
            "A játékod tesztelésekor próbáld ki a többjátékos módot is a Studio szerveres tesztelésével. Egyedül sok hálózati hiba rejtve maradhat.",
            "A RemoteEvent használatakor a fontos adatokat mindig a szerver ellenőrizze, ne bízz meg automatikusan a játékos kliensében."
        ],
        pro: [
            "A játék teljesítményének javításához használj MicroProfiler eszközt, és keresd meg, melyik folyamat okozza a képkockaidő megugrását.",
            "Nagyobb pályák esetén használj StreamingEnabled beállítást, hogy ne kelljen minden területet egyszerre betölteni.",
            "Készíts külön tesztkörnyezetet a frissítésekhez, így az új funkciók nem rontják el a működő játékot."
        ],
        mistakes: [
            "Ne add meg a jelszavadat ingyen Robuxot ígérő oldalaknak.",
            "Ne telepíts ismeretlen programokat csak azért, mert valaki Roblox csalást ígér.",
            "Ne hagyd ellenőrzés nélkül a játékod szerveroldali eseményeit."
        ]
    },
    {
        name: "Fortnite",
        description: "Fejleszd a játékérzékedet és a döntéseidet!",
        beginner: [
            "Leszállás előtt nézd meg a Battle Bus útvonalát. Olyan helyet válassz, ahol van időd felszerelést gyűjteni, mielőtt más játékosokkal találkoznál.",
            "Ne csak a ritka felszerelést keresd. Egy jól használható gyógyító tárgy vagy mobilitási eszköz sokszor többet ér.",
            "A beállításokban külön ellenőrizd az építéshez, szerkesztéshez és célzáshoz tartozó érzékenységet."
        ],
        advanced: [
            "Építős módban ne próbálj minden helyzetben magasabbra építeni. A falak és rámpák kombinálásával biztonságosabban tarthatod a pozíciódat.",
            "Szerkesztés után ne mindig azonnal támadj. Nézd meg, hogy az ellenfél milyen szögből láthat téged.",
            "A zóna szélén haladva figyeld a következő kör helyét, és kerüld el a felesleges, hosszú nyílt terepen történő áthaladást."
        ],
        pro: [
            "A replay módban vizsgáld meg a saját meccseidet. Keresd meg, mikor vesztettél pozíciót vagy használtál el feleslegesen egy tárgyat.",
            "Gyakorold külön a box fight, piece control és edit course feladatokat, ne csak teljes meccseket játssz.",
            "A végjátékban az erőforrásaidat és a mozgási lehetőségeidet is tervezd meg előre."
        ],
        mistakes: [
            "Ne kezdj harcba közvetlenül a zóna előtt, ha nincs időd visszaérni.",
            "Ne használj minden gyógyító tárgyat az első sérülés után.",
            "Ne másold le vakon más játékosok érzékenységi beállításait."
        ]
    },
    {
        name: "Minecraft",
        description: "Használd ki a Minecraft világának mélyebb rendszereit!",
        beginner: [
            "A falusi kereskedésnél a könyvtáros falusiak kínálata különösen hasznos lehet. A kereskedés előtt nézd meg, milyen varázskönyvet kínálnak.",
            "A bányászatnál jegyezd fel a koordinátáidat, és használj külön ládákat az ércek, építőanyagok és felszerelések tárolására.",
            "A Netherben készíts útvonaljelöléseket. A jelölt portálok és koordináták később rengeteg időt takarítanak meg."
        ],
        advanced: [
            "A vasfarmok működésénél fontos a falusiak, ágyak és munkaterületek megfelelő elrendezése. A pontos működés verziónként eltérhet.",
            "A redstone rendszereknél használj ismétlőket a jelek késleltetésére, és építs kisebb tesztáramköröket a teljes szerkezet előtt.",
            "Az enchantolásnál kombináld az üllőt és a varázskönyveket. Figyeld a javítási költséget, mert túl sok kombinálás után a művelet túl drága lehet."
        ],
        pro: [
            "A chunkhatárok ismerete segíthet a farmok és redstone rendszerek pontos elhelyezésében.",
            "A villager trading hall tervezésénél különítsd el a munkaterületeket, hogy a falusiak ne vegyék fel egymás munkaállomásait.",
            "Nagyobb automata farmoknál mérd fel a szerkezet teljesítményigényét, mert sok entitás jelentősen csökkentheti az FPS-t."
        ],
        mistakes: [
            "Ne hagyd figyelmen kívül a koordinátákat a Netherben.",
            "Ne építs nagy farmot előzetes tesztelés nélkül.",
            "Ne kombinálj össze-vissza minden varázslatot az üllőn."
        ]
    },
    {
        name: "GTA V",
        description: "Ismerd meg Los Santos lehetőségeit és rejtett részleteit!",
        beginner: [
            "A térképen jelöld meg a gyakran látogatott helyeket, például a garázsokat és a küldetések kiindulópontjait.",
            "A karakterek között váltva különböző képességeket használhatsz. Ismerd meg, melyik karakter milyen helyzetben előnyös.",
            "A járművek kezelhetősége eltérő. Próbáld ki őket egy nyugodtabb útszakaszon, mielőtt küldetésben használnád."
        ],
        advanced: [
            "A Los Santos Customs műhelyben a fejlesztéseknél ne csak a végsebességet nézd. A fékezés és a tapadás is sokat számít.",
            "A küldetések előtt ellenőrizd a célkitűzéseket, mert bizonyos feladatoknál az idő és a választott megközelítés is számíthat.",
            "A térképen található ingatlanok és vállalkozások eltérő lehetőségeket kínálnak. Vásárlás előtt nézd meg a hozzájuk tartozó funkciókat."
        ],
        pro: [
            "A járművek tesztelésénél ugyanazon az útvonalon hasonlítsd össze a gyorsulást, a fékezést és a kanyarodást.",
            "A küldetések újrajátszásával gyakorolhatod a kihívások teljesítését anélkül, hogy új mentést kezdenél.",
            "A rejtett gyűjthető tárgyak felkutatásához készíts saját térképes listát, és jelöld, mely területeket ellenőrizted már."
        ],
        mistakes: [
            "Ne költs minden pénzt azonnal egyetlen járműre.",
            "Ne hagyd figyelmen kívül a járművek kezelhetőségét.",
            "Ne felejtsd el ellenőrizni a küldetés követelményeit."
        ]
    },
    {
        name: "Counter-Strike 2",
        description: "Tanulj meg tudatosabban mozogni és játszani a pályákon!",
        beginner: [
            "A crosshair placement lényege, hogy a célkeresztedet már előre arra a magasságra és szögre állítod, ahol az ellenfél megjelenhet. Így kevesebbet kell korrigálnod.",
            "Mozgás közben a lövések pontatlanabbak. Állj meg röviden a lövés előtt, és gyakorold a counter-strafing technikát.",
            "Tanuld meg a minimap jelzéseit. A csapattársak helyzete és a megjelölt ellenfelek információt adhatnak a következő döntésedhez."
        ],
        advanced: [
            "A pre-aim során a gyakori ellenfélpozíciókra előre állítod a célkeresztet, így a sarok ellenőrzése gyorsabb lehet.",
            "A smoke, flash és molotov használatát ne véletlenszerűen gyakorold. Tanulj meg néhány konkrét dobást minden gyakran játszott pályán.",
            "A spray pattern gyakorlásakor figyeld meg a fegyver visszarúgásának mintáját, majd külön gyakorold a rövidebb sorozatokat is."
        ],
        pro: [
            "A demók elemzésénél ne csak a hibás lövéseket nézd. Vizsgáld meg azt is, milyen információ alapján választottál pozíciót.",
            "A gazdaságot csapatként kezeld. A közös vásárlás és a következő körre félretett pénz gyakran fontosabb az egyéni felszerelésnél.",
            "Tanulj meg különböző szögeket tartani, és ne ismételd ugyanazt a pozíciót minden körben."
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
            "Válassz ki egy ügynököt, és először annak képességeit tanuld meg. Ne próbálj egyszerre minden karakterrel játszani.",
            "A gyakorlópályán teszteld, mennyi idő alatt tudod pontosan használni az elsődleges képességeidet.",
            "A kör elején figyeld meg, milyen információt adnak a csapattársaid. Ne indulj el egyedül anélkül, hogy tudnád, merre mozog a csapat."
        ],
        advanced: [
            "A crosshair placement során tartsd a célkeresztet az ellenfél várható fejmagasságában, és igazítsd a pálya szögeihez.",
            "A képességeket kombináld. Egy füst és egy felderítő képesség együtt több lehetőséget adhat a terület megszerzésére.",
            "Tanulj meg néhány konkrét line-upot a választott ügynöködhöz, de mindig ellenőrizd, hogy az adott pályán és frissítésben még működnek-e."
        ],
        pro: [
            "A VOD elemzés során jegyezd fel, mikor használtál el képességet információ nélkül, és mikor maradtál túl sokáig egy helyen.",
            "A gazdasági döntéseknél számolj a következő körrel is. Egy közös csapatvásárlás sokszor jobb, mint az egyéni felszerelés.",
            "A védekező oldalon változtasd a pozícióidat és az időzítést, hogy ne válj kiszámíthatóvá."
        ],
        mistakes: [
            "Ne használd el az összes képességedet a kör első pillanatában.",
            "Ne hagyd figyelmen kívül a csapattársaid információit.",
            "Ne válassz ügynököt kizárólag a népszerűsége alapján."
        ]
    },
    {
        name: "Call of Duty",
        description: "Fejleszd a felszerelésedet és a pályaismeretedet!",
        beginner: [
            "A fegyverek összehasonlításakor nézd meg a kezelhetőséget, a visszarúgást és az újratöltési időt is, ne csak a sebzést.",
            "Állítsd be a minimap méretét és a kezelőszerveket úgy, hogy játék közben könnyen elérd a fontos információkat.",
            "Tanuld meg a pályák fő útvonalait, és figyeld meg, hol találkoznak leggyakrabban a csapatok."
        ],
        advanced: [
            "A loadoutot a játékmódhoz igazítsd. Egy objektívaközpontú módban más felszerelés lehet hasznos, mint egy nagyobb pályás játékmódban.",
            "A mozgás közben figyelj a fedezékek közötti távolságra. A nyílt területeken töltött idő növeli a kiszolgáltatottságot.",
            "A killcam és a meccs utáni statisztikák alapján keresd meg, melyik útvonalon veszítesz rendszeresen pozíciót."
        ],
        pro: [
            "Készíts külön loadoutokat eltérő pályaméretekhez, és hasonlítsd össze őket több mérkőzésen.",
            "A célpontközpontú játékmódokban figyeld a respawnokat és az objektív állapotát, ne csak az egyéni eredményre koncentrálj.",
            "A beállításaidat egyszerre csak kis lépésekben módosítsd, hogy tudd, melyik változtatás segített."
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
            "A passzolás előtt nézd meg, merre mozognak a játékosaid. Ne csak a labdához legközelebb álló játékost keresd.",
            "Védekezésnél ne rohanj ki minden labdás játékosra. Tartsd a pozíciódat, és próbáld lezárni a passzsávokat.",
            "A játékosok erősségei alapján válassz posztot és felállást. A gyors szélső és a jól passzoló középpályás eltérő feladatot kap."
        ],
        advanced: [
            "A labdajáratásnál használd a harmadik emberes passzokat: az első játékos továbbpasszol, a második visszajátssza vagy továbbítja a labdát a befutó társának.",
            "A védekezésnél figyeld a játékosok közötti távolságot. Ha túl nagy rés marad a középpálya és a védelem között, könnyen átjátszhatóvá válik a csapat.",
            "A taktikai utasításokat a saját játékstílusodhoz igazítsd, és ne másolj le automatikusan egy népszerű felállást."
        ],
        pro: [
            "A mérkőzés visszajátszásában figyeld meg, honnan kaptad a legtöbb helyzetet. Ez segíthet a védekezési hibák felismerésében.",
            "A támadásépítés során váltogasd a rövid passzokat, a szélső játékot és a mélységi indításokat, hogy ne válj kiszámíthatóvá.",
            "A csapatutasításokat a mérkőzés állásához igazítsd. Vezetésnél más kockázatvállalás lehet indokolt, mint hátrányban."
        ],
        mistakes: [
            "Ne húzd ki feleslegesen a védőidet a pozíciójukból.",
            "Ne próbálj minden támadást egyetlen gyors passzal befejezni.",
            "Ne válassz felállást kizárólag azért, mert más játékosok használják."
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
