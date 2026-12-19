
const languages = ["hu", "en", "de"];
const languageNames = ["HU", "EN", "DE"];

const translations = {
    hu: {
        home: "Főoldal",
        games: "Játékok",
        news: "Hírek",
        slogan: "Tippek, trükkök és titkok minden játékhoz",
        explore: "JÁTÉKOK FELFEDEZÉSE",
        search: "Keress egy játékot...",
        gameTitle: "JÁTÉKOK",
        newsTitle: "FRISS GAMING HÍREK",
        newsDescription: "A világ legújabb gaming hírei egy helyen",
        guide: "NEXTLEVEL GAMING ÚTMUTATÓ",
        beginner: "KEZDŐ ÚTMUTATÓ",
        advanced: "HALADÓ TIPPEK",
        pro: "PROFI TECHNIKÁK",
        mistakes: "GYAKORI HIBÁK",
        close: "BEZÁRÁS ✕",
        noResults: "Nincs találat!"
    },
    en: {
        home: "Home",
        games: "Games",
        news: "News",
        slogan: "Tips, tricks and secrets for every game",
        explore: "EXPLORE GAMES",
        search: "Search for a game...",
        gameTitle: "GAMES",
        newsTitle: "LATEST GAMING NEWS",
        newsDescription: "The latest gaming news from around the world",
        guide: "NEXTLEVEL GAMING GUIDE",
        beginner: "BEGINNER GUIDE",
        advanced: "ADVANCED TIPS",
        pro: "PRO TECHNIQUES",
        mistakes: "COMMON MISTAKES",
        close: "CLOSE ✕",
        noResults: "No results found!"
    },
    de: {
        home: "Startseite",
        games: "Spiele",
        news: "Nachrichten",
        slogan: "Tipps, Tricks und Geheimnisse für jedes Spiel",
        explore: "SPIELE ENTDECKEN",
        search: "Spiel suchen...",
        gameTitle: "SPIELE",
        newsTitle: "AKTUELLE GAMING-NEWS",
        newsDescription: "Die neuesten Gaming-Nachrichten aus aller Welt",
        guide: "NEXTLEVEL GAMING ANLEITUNG",
        beginner: "ANFÄNGER-ANLEITUNG",
        advanced: "FORTGESCHRITTENE TIPPS",
        pro: "PROFI-TECHNIKEN",
        mistakes: "HÄUFIGE FEHLER",
        close: "SCHLIESSEN ✕",
        noResults: "Keine Ergebnisse gefunden!"
    }
};

function tip(hu, en, de) {
    return { hu, en, de };
}

const games = [
    {
        name: "Roblox",
        description: tip(
            "Ismerd meg a Roblox rejtettebb lehetőségeit és funkcióit!",
            "Discover Roblox's hidden features and possibilities!",
            "Entdecke die versteckten Funktionen und Möglichkeiten von Roblox!"
        ),
        beginner: [
            tip("A Discover oldalon használj konkrét keresőkifejezéseket, például simulator, tycoon vagy horror.", "Use specific search terms on the Discover page, such as simulator, tycoon or horror.", "Verwende auf der Discover-Seite konkrete Suchbegriffe wie Simulator, Tycoon oder Horror."),
            tip("A játék adatlapján ellenőrizd a frissítések dátumát és a készítő profilját.", "Check the update date and creator's profile on the game page.", "Überprüfe auf der Spielseite das Aktualisierungsdatum und das Profil des Entwicklers."),
            tip("Ha egy játék lassan fut, próbáld meg csökkenteni a grafikai minőséget.", "If a game runs slowly, try lowering the graphics quality.", "Wenn ein Spiel langsam läuft, reduziere die Grafikqualität.")
        ],
        advanced: [
            tip("Ha Roblox Studio-ban fejlesztesz, használj külön ModuleScript fájlokat.", "If you develop in Roblox Studio, use separate ModuleScript files.", "Wenn du in Roblox Studio entwickelst, verwende separate ModuleScript-Dateien."),
            tip("A játékodat többjátékos módban is teszteld.", "Test your game in multiplayer mode as well.", "Teste dein Spiel auch im Mehrspielermodus."),
            tip("A RemoteEvent használatakor a fontos adatokat mindig a szerver ellenőrizze.", "When using RemoteEvents, always let the server validate important data.", "Bei RemoteEvents sollte der Server wichtige Daten immer überprüfen.")
        ],
        pro: [
            tip("A teljesítmény javításához használj MicroProfiler eszközt.", "Use the MicroProfiler to improve performance.", "Verwende den MicroProfiler, um die Leistung zu verbessern."),
            tip("Nagyobb pályák esetén használd a StreamingEnabled beállítást.", "Use StreamingEnabled for larger maps.", "Verwende StreamingEnabled bei größeren Karten."),
            tip("Készíts külön tesztkörnyezetet a frissítésekhez.", "Create a separate testing environment for updates.", "Erstelle eine separate Testumgebung für Updates.")
        ],
        mistakes: [
            tip("Ne add meg a jelszavadat ingyen Robuxot ígérő oldalaknak.", "Never give your password to websites promising free Robux.", "Gib dein Passwort niemals auf Webseiten ein, die kostenlose Robux versprechen."),
            tip("Ne telepíts ismeretlen csalóprogramokat.", "Do not install unknown cheating programs.", "Installiere keine unbekannten Cheat-Programme."),
            tip("Ne hagyd ellenőrzés nélkül a szerveroldali eseményeket.", "Never leave server-side events without validation.", "Lass serverseitige Ereignisse niemals ungeprüft.")
        ]
    },
    {
        name: "Fortnite",
        description: tip(
            "Fejleszd a játékérzékedet és a döntéseidet!",
            "Improve your game sense and decision-making!",
            "Verbessere dein Spielgefühl und deine Entscheidungen!"
        ),
        beginner: [
            tip("Leszállás előtt nézd meg a Battle Bus útvonalát.", "Check the Battle Bus route before landing.", "Überprüfe vor der Landung die Route des Battle Busses."),
            tip("Ne csak a ritka felszerelést keresd. A gyógyító tárgyak is fontosak.", "Do not only look for rare loot. Healing items are important too.", "Suche nicht nur nach seltener Ausrüstung. Heilgegenstände sind ebenfalls wichtig."),
            tip("A beállításokban ellenőrizd az érzékenységet.", "Check your sensitivity settings.", "Überprüfe deine Empfindlichkeitseinstellungen.")
        ],
        advanced: [
            tip("Építős módban kombináld a falakat és rámpákat.", "Combine walls and ramps in Build Mode.", "Kombiniere im Baumodus Wände und Rampen."),
            tip("Szerkesztés után figyeld meg, hogy az ellenfél milyen szögből láthat.", "After editing, check which angles your opponent can see.", "Achte nach dem Bearbeiten darauf, aus welchem Winkel dein Gegner dich sehen kann."),
            tip("A zóna szélén figyeld a következő kör helyét.", "Watch the next zone while moving near the edge of the current one.", "Behalte die nächste Zone im Blick, wenn du dich am Rand bewegst.")
        ],
        pro: [
            tip("Replay módban elemezd a saját meccseidet.", "Analyze your matches in Replay Mode.", "Analysiere deine Matches im Replay-Modus."),
            tip("Gyakorold külön a box fight és edit course feladatokat.", "Practice box fights and edit courses separately.", "Übe Box-Fights und Edit-Kurse getrennt."),
            tip("A végjátékban tervezd meg előre az erőforrásaidat.", "Plan your resources ahead of time in the endgame.", "Plane deine Ressourcen im Endgame im Voraus.")
        ],
        mistakes: [
            tip("Ne kezdj harcba közvetlenül a zóna előtt.", "Avoid starting a fight right before the zone moves.", "Beginne keinen Kampf direkt vor dem Zonenwechsel."),
            tip("Ne használj minden gyógyító tárgyat az első sérülés után.", "Do not use every healing item after the first bit of damage.", "Verbrauche nicht alle Heilgegenstände nach dem ersten Schaden."),
            tip("Ne másold le vakon más játékosok beállításait.", "Do not blindly copy other players' settings.", "Kopiere nicht blind die Einstellungen anderer Spieler.")
        ]
    },
    {
        name: "Minecraft",
        description: tip(
            "Használd ki a Minecraft világának mélyebb rendszereit!",
            "Make the most of Minecraft's deeper game systems!",
            "Nutze die tieferen Spielsysteme von Minecraft!"
        ),
        beginner: [
            tip("A falusi kereskedésnél ellenőrizd a könyvtárosok kínálatát.", "Check the librarians' offers when trading with villagers.", "Überprüfe beim Handel mit Dorfbewohnern die Angebote der Bibliothekare."),
            tip("Jegyezd fel a koordinátáidat a bányászatnál.", "Keep track of your coordinates while mining.", "Notiere dir beim Bergbau deine Koordinaten."),
            tip("A Netherben készíts útvonaljelöléseket.", "Create route markers in the Nether.", "Erstelle Wegmarkierungen im Nether.")
        ],
        advanced: [
            tip("A vasfarmoknál figyelj a falusiak, ágyak és munkaterületek elrendezésére.", "Pay attention to the layout of villagers, beds and workstations in iron farms.", "Achte bei Eisenfarmen auf die Anordnung von Dorfbewohnern, Betten und Arbeitsplätzen."),
            tip("A redstone rendszereknél készíts kisebb tesztáramköröket.", "Build small test circuits when working with redstone systems.", "Baue kleine Testschaltungen, wenn du mit Redstone-Systemen arbeitest."),
            tip("Az enchantolásnál figyeld az üllő javítási költségét.", "Watch the anvil cost when combining enchanted items.", "Achte beim Verzaubern auf die Kosten am Amboss.")
        ],
        pro: [
            tip("A chunkhatárok ismerete segíthet a farmok elhelyezésében.", "Knowing chunk borders can help with farm placement.", "Kenntnisse über Chunk-Grenzen können beim Platzieren von Farmen helfen."),
            tip("A villager trading hall tervezésénél különítsd el a munkaterületeket.", "Separate workstations when designing a villager trading hall.", "Trenne die Arbeitsplätze bei der Planung einer Villager-Handelshalle."),
            tip("Nagyobb farmoknál figyeld a teljesítményigényt.", "Monitor performance requirements for larger farms.", "Achte bei größeren Farmen auf den Leistungsbedarf.")
        ],
        mistakes: [
            tip("Ne hagyd figyelmen kívül a koordinátákat a Netherben.", "Do not ignore coordinates in the Nether.", "Ignoriere die Koordinaten im Nether nicht."),
            tip("Ne építs nagy farmot előzetes tesztelés nélkül.", "Do not build a large farm without testing it first.", "Baue keine große Farm ohne vorherige Tests."),
            tip("Ne kombinálj össze-vissza minden varázslatot.", "Do not combine enchantments randomly.", "Kombiniere Verzauberungen nicht wahllos.")
        ]
    },
    {
        name: "GTA V",
        description: tip(
            "Ismerd meg Los Santos lehetőségeit és rejtett részleteit!",
            "Discover the opportunities and hidden details of Los Santos!",
            "Entdecke die Möglichkeiten und versteckten Details von Los Santos!"
        ),
        beginner: [
            tip("A térképen jelöld meg a gyakran látogatott helyeket.", "Mark frequently visited places on the map.", "Markiere häufig besuchte Orte auf der Karte."),
            tip("A karakterek között váltva különböző képességeket használhatsz.", "Switching characters allows you to use different abilities.", "Durch den Charakterwechsel kannst du verschiedene Fähigkeiten nutzen."),
            tip("Próbáld ki a járműveket egy nyugodtabb útszakaszon.", "Try vehicles on a quieter stretch of road.", "Teste Fahrzeuge auf einer ruhigeren Straße.")
        ],
        advanced: [
            tip("A Los Santos Customs műhelyben a fékezést és tapadást is figyeld.", "At Los Santos Customs, pay attention to braking and traction too.", "Achte bei Los Santos Customs auch auf Bremsen und Haftung."),
            tip("A küldetések előtt ellenőrizd a célkitűzéseket.", "Check the objectives before starting missions.", "Überprüfe vor Missionen die Ziele."),
            tip("Vásárlás előtt nézd meg az ingatlanok funkcióit.", "Check property features before buying.", "Prüfe vor dem Kauf die Funktionen von Immobilien.")
        ],
        pro: [
            tip("Ugyanazon az útvonalon hasonlítsd össze a járműveket.", "Compare vehicles on the same route.", "Vergleiche Fahrzeuge auf derselben Strecke."),
            tip("A küldetések újrajátszásával gyakorolhatod a kihívásokat.", "Replay missions to practice challenges.", "Spiele Missionen erneut, um Herausforderungen zu üben."),
            tip("Készíts saját listát a rejtett gyűjthető tárgyakról.", "Create your own list of hidden collectibles.", "Erstelle deine eigene Liste versteckter Sammelobjekte.")
        ],
        mistakes: [
            tip("Ne költs minden pénzt egyetlen járműre.", "Do not spend all your money on a single vehicle.", "Gib nicht dein ganzes Geld für ein einziges Fahrzeug aus."),
            tip("Ne hagyd figyelmen kívül a járművek kezelhetőségét.", "Do not ignore vehicle handling.", "Ignoriere das Fahrverhalten der Fahrzeuge nicht."),
            tip("Ne felejtsd el ellenőrizni a küldetés követelményeit.", "Do not forget to check mission requirements.", "Vergiss nicht, die Missionsanforderungen zu überprüfen.")
        ]
    },
    {
        name: "Counter-Strike 2",
        description: tip(
            "Tanulj meg tudatosabban mozogni és játszani a pályákon!",
            "Learn to move and play more thoughtfully on the maps!",
            "Lerne, dich auf den Karten bewusster zu bewegen und zu spielen!"
        ),
        beginner: [
            tip("A célkeresztedet tartsd az ellenfél várható magasságában.", "Keep your crosshair at the expected enemy height.", "Halte dein Fadenkreuz auf der erwarteten Höhe des Gegners."),
            tip("Állj meg röviden a lövés előtt.", "Briefly stop before shooting.", "Halte vor dem Schießen kurz an."),
            tip("Tanuld meg a minimap jelzéseit.", "Learn the minimap indicators.", "Lerne die Anzeigen der Minikarte kennen.")
        ],
        advanced: [
            tip("A pre-aim segítségével előre célozhatsz a gyakori ellenfélpozíciókra.", "Use pre-aim to prepare your crosshair for common enemy positions.", "Nutze Pre-Aim, um dein Fadenkreuz auf häufige Gegnerpositionen auszurichten."),
            tip("Gyakorold a gránátok használatát a pályákon.", "Practice using grenades on the maps.", "Übe den Einsatz von Granaten auf den Karten."),
            tip("Ismerd meg a fegyverek visszarúgási mintáját.", "Learn the recoil patterns of weapons.", "Lerne die Rückstoßmuster der Waffen kennen.")
        ],
        pro: [
            tip("A demók elemzésénél vizsgáld meg a pozícióválasztásaidat.", "Review your positioning when analyzing demos.", "Überprüfe deine Positionswahl bei der Demo-Analyse."),
            tip("A gazdaságot csapatként kezeld.", "Manage the economy as a team.", "Verwalte die Wirtschaft als Team."),
            tip("Tanulj meg különböző szögeket tartani.", "Learn to hold different angles.", "Lerne, verschiedene Winkel zu halten.")
        ],
        mistakes: [
            tip("Ne mozogj folyamatosan lövés közben.", "Do not keep moving while shooting.", "Bewege dich beim Schießen nicht ständig."),
            tip("Ne dobd el a gránátjaidat előre megtervezett cél nélkül.", "Do not throw grenades without a planned purpose.", "Wirf deine Granaten nicht ohne geplantes Ziel."),
            tip("Ne hagyd figyelmen kívül a csapat pénzügyi helyzetét.", "Do not ignore your team's economy.", "Ignoriere die Wirtschaftslage deines Teams nicht.")
        ]
    },
    {
        name: "Valorant",
        description: tip(
            "Építs tudatos stratégiát az ügynököd képességeire!",
            "Build a thoughtful strategy around your agent's abilities!",
            "Entwickle eine durchdachte Strategie mit den Fähigkeiten deines Agenten!"
        ),
        beginner: [
            tip("Válassz ki egy ügynököt, és először annak képességeit tanuld meg.", "Choose one agent and learn their abilities first.", "Wähle einen Agenten und lerne zuerst seine Fähigkeiten."),
            tip("A gyakorlópályán teszteld a képességeidet.", "Test your abilities in the practice range.", "Teste deine Fähigkeiten im Übungsbereich."),
            tip("Figyeld meg a csapattársaid információit.", "Pay attention to information from your teammates.", "Achte auf die Informationen deiner Teammitglieder.")
        ],
        advanced: [
            tip("Tartsd a célkeresztet az ellenfél várható fejmagasságában.", "Keep your crosshair at the expected enemy head level.", "Halte dein Fadenkreuz auf der erwarteten Kopfhöhe des Gegners."),
            tip("Kombináld az ügynökök képességeit.", "Combine agent abilities.", "Kombiniere die Fähigkeiten der Agenten."),
            tip("Tanulj meg néhány line-upot a választott ügynöködhöz.", "Learn a few line-ups for your chosen agent.", "Lerne einige Line-ups für deinen gewählten Agenten.")
        ],
        pro: [
            tip("A VOD elemzés során keresd meg a hibás döntéseket.", "Look for poor decisions when reviewing VODs.", "Suche bei der VOD-Analyse nach Fehlentscheidungen."),
            tip("A gazdasági döntéseknél számolj a következő körrel is.", "Consider the next round when making economy decisions.", "Berücksichtige bei Wirtschaftsentscheidungen auch die nächste Runde."),
            tip("Változtasd a pozícióidat, hogy ne válj kiszámíthatóvá.", "Change your positions to avoid becoming predictable.", "Wechsle deine Positionen, damit du nicht berechenbar wirst.")
        ],
        mistakes: [
            tip("Ne használd el az összes képességedet a kör elején.", "Do not use all your abilities at the start of the round.", "Verbrauche nicht alle Fähigkeiten zu Beginn der Runde."),
            tip("Ne hagyd figyelmen kívül a csapattársaid információit.", "Do not ignore information from your teammates.", "Ignoriere die Informationen deiner Teammitglieder nicht."),
            tip("Ne válassz ügynököt kizárólag a népszerűsége alapján.", "Do not choose an agent based only on popularity.", "Wähle keinen Agenten nur aufgrund seiner Beliebtheit.")
        ]
    },
    {
        name: "Call of Duty",
        description: tip(
            "Fejleszd a felszerelésedet és a pályaismeretedet!",
            "Improve your loadout and map knowledge!",
            "Verbessere deine Ausrüstung und Kartenkenntnisse!"
        ),
        beginner: [
            tip("A fegyvereknél nézd meg a kezelhetőséget és a visszarúgást is.", "Check weapon handling and recoil too.", "Achte bei Waffen auch auf Handhabung und Rückstoß."),
            tip("Állítsd be a minimap méretét és a kezelőszerveket.", "Adjust the minimap size and controls.", "Passe die Größe der Minikarte und die Steuerung an."),
            tip("Tanuld meg a pályák fő útvonalait.", "Learn the main routes on the maps.", "Lerne die wichtigsten Wege auf den Karten kennen.")
        ],
        advanced: [
            tip("A loadoutot igazítsd a játékmódhoz.", "Adjust your loadout to the game mode.", "Passe deine Ausrüstung an den Spielmodus an."),
            tip("Figyelj a fedezékek közötti távolságra.", "Pay attention to the distance between cover positions.", "Achte auf die Abstände zwischen Deckungen."),
            tip("A meccs utáni statisztikákból keresd meg a hibáidat.", "Use post-match statistics to identify your mistakes.", "Finde mithilfe der Statistiken nach dem Match deine Fehler.")
        ],
        pro: [
            tip("Készíts külön loadoutokat eltérő pályaméretekhez.", "Create separate loadouts for different map sizes.", "Erstelle separate Ausrüstungen für verschiedene Kartengrößen."),
            tip("Figyeld az objektív állapotát.", "Keep track of the objective status.", "Behalte den Status des Missionsziels im Auge."),
            tip("Egyszerre csak kis lépésekben módosítsd a beállításaidat.", "Change your settings in small steps.", "Ändere deine Einstellungen nur in kleinen Schritten.")
        ],
        mistakes: [
            tip("Ne használj minden pályán ugyanazt a felszerelést.", "Do not use the same loadout on every map.", "Verwende nicht auf jeder Karte dieselbe Ausrüstung."),
            tip("Ne hagyd figyelmen kívül az objektív feladatait.", "Do not ignore objective tasks.", "Ignoriere die Missionsziele nicht."),
            tip("Ne változtass egyszerre minden érzékenységi beállításon.", "Do not change all sensitivity settings at once.", "Ändere nicht alle Empfindlichkeitseinstellungen gleichzeitig.")
        ]
    },
    {
        name: "EA SPORTS FC",
        description: tip(
            "Építs hatékony támadásokat és stabil védekezést!",
            "Build effective attacks and solid defensive play!",
            "Baue effektive Angriffe und eine stabile Verteidigung auf!"
        ),
        beginner: [
            tip("Passzolás előtt nézd meg, merre mozognak a játékosaid.", "Check your players' movement before passing.", "Achte vor einem Pass auf die Bewegung deiner Spieler."),
            tip("Védekezésnél próbáld lezárni a passzsávokat.", "Try to close passing lanes when defending.", "Versuche beim Verteidigen, Passwege zu schließen."),
            tip("A játékosok erősségei alapján válassz posztot és felállást.", "Choose positions and formations based on player strengths.", "Wähle Positionen und Formationen nach den Stärken deiner Spieler.")
        ],
        advanced: [
            tip("Használd a harmadik emberes passzokat.", "Use third-man passing combinations.", "Nutze Passkombinationen mit dem dritten Spieler."),
            tip("Figyeld a játékosok közötti távolságot.", "Watch the distance between your players.", "Achte auf die Abstände zwischen deinen Spielern."),
            tip("A taktikai utasításokat igazítsd a saját játékstílusodhoz.", "Adjust tactical instructions to your playstyle.", "Passe die taktischen Anweisungen deinem Spielstil an.")
        ],
        pro: [
            tip("A visszajátszásban figyeld meg, honnan kaptad a legtöbb helyzetet.", "Review where most chances against you came from.", "Analysiere in der Wiederholung, woher die meisten Chancen gegen dich kamen."),
            tip("Váltogasd a rövid passzokat és a mélységi indításokat.", "Mix short passes with through balls.", "Kombiniere kurze Pässe mit Steilpässen."),
            tip("A csapatutasításokat igazítsd a mérkőzés állásához.", "Adjust team instructions to the match situation.", "Passe die Teamanweisungen an den Spielstand an.")
        ],
        mistakes: [
            tip("Ne húzd ki feleslegesen a védőidet a pozíciójukból.", "Do not pull your defenders out of position unnecessarily.", "Ziehe deine Verteidiger nicht unnötig aus ihrer Position."),
            tip("Ne próbálj minden támadást egyetlen gyors passzal befejezni.", "Do not try to finish every attack with one quick pass.", "Versuche nicht, jeden Angriff mit einem einzigen schnellen Pass abzuschließen."),
            tip("Ne válassz felállást kizárólag azért, mert mások használják.", "Do not choose a formation just because others use it.", "Wähle keine Formation nur deshalb, weil andere sie verwenden.")
        ]
    },
    {
        name: "GTA 6",
        description: tip(
            "Fedezd fel Leonida világát, Vice City utcáit és a GTA VI újdonságait!",
            "Explore Leonida, the streets of Vice City and the new features of GTA VI!",
            "Entdecke Leonida, die Straßen von Vice City und die neuen Funktionen von GTA VI!"
        ),
        beginner: [
            tip("Ismerkedj meg a térképpel, és figyeld meg a különböző városrészeket és helyszíneket.", "Get familiar with the map and explore its different districts and locations.", "Mache dich mit der Karte vertraut und erkunde die verschiedenen Stadtteile und Orte."),
            tip("Próbáld ki a két főszereplő, Jason és Lucia történetszálait.", "Explore the storylines of the two main characters, Jason and Lucia.", "Entdecke die Handlungsstränge der beiden Hauptfiguren Jason und Lucia."),
            tip("Fedezd fel a melléktevékenységeket is, ne csak a fő küldetésekre koncentrálj.", "Explore side activities instead of focusing only on main missions.", "Entdecke auch Nebenaktivitäten und konzentriere dich nicht nur auf die Hauptmissionen.")
        ],
        advanced: [
            tip("Figyeld meg a karakterek közötti váltás lehetőségeit és a történet alakulását.", "Pay attention to character switching and how the story develops.", "Achte auf die Möglichkeiten des Charakterwechsels und die Entwicklung der Geschichte."),
            tip("Próbáld ki a különböző járműveket, és ismerd meg a kezelhetőségüket.", "Try different vehicles and learn how they handle.", "Probiere verschiedene Fahrzeuge aus und lerne ihr Fahrverhalten kennen."),
            tip("Fedezd fel a világ rejtett helyszíneit és apró részleteit.", "Explore hidden locations and small details throughout the world.", "Entdecke versteckte Orte und kleine Details in der Spielwelt.")
        ],
        pro: [
            tip("A küldetések során figyeld meg, hogyan változnak a lehetőségek a választásaid alapján.", "During missions, observe how your choices affect the available options.", "Beobachte während der Missionen, wie deine Entscheidungen die Möglichkeiten beeinflussen."),
            tip("Készíts saját térképes listát a felfedezett érdekes helyekről.", "Create your own map list of interesting places you discover.", "Erstelle eine eigene Kartenliste mit interessanten Orten, die du entdeckst."),
            tip("Hasonlítsd össze a járműveket különböző útviszonyok között.", "Compare vehicles under different road conditions.", "Vergleiche Fahrzeuge unter verschiedenen Straßenbedingungen.")
        ],
        mistakes: [
            tip("Ne siess végig a történeten, ha a nyitott világot is fel szeretnéd fedezni.", "Do not rush through the story if you want to explore the open world too.", "Hetze nicht durch die Geschichte, wenn du auch die offene Welt erkunden möchtest."),
            tip("Ne hagyd figyelmen kívül a melléktevékenységeket.", "Do not ignore side activities.", "Ignoriere die Nebenaktivitäten nicht."),
            tip("Ne felejtsd el rendszeresen menteni a játékállásodat.", "Remember to save your progress regularly.", "Vergiss nicht, deinen Spielfortschritt regelmäßig zu speichern.")
        ]
    }
];

const gameList = document.getElementById("gameList");
const search = document.getElementById("search");
const languageButton = document.getElementById("language");

const detailArea = document.createElement("div");
detailArea.id = "gameDetails";
gameList.after(detailArea);

let currentLanguage = localStorage.getItem("nextlevel-language") || "hu";

if (!languages.includes(currentLanguage)) {
    currentLanguage = "hu";
}

function getLanguageText(item) {
    return item[currentLanguage];
}

function createSection(title, items) {
    return `
        <section class="guide-section">
            <h3>${title}</h3>
            <ol>
                ${items.map(item => `<li>${getLanguageText(item)}</li>`).join("")}
            </ol>
        </section>
    `;
}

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
        gameList.textContent = translations[currentLanguage].noResults;
    }
}

function showDetails(game) {
    const text = translations[currentLanguage];

    detailArea.innerHTML = `
        <div class="detail-card">
            <button class="close-button" id="closeDetails">${text.close}</button>
            <p class="tag">${text.guide}</p>
            <h2>${game.name}</h2>
            <p>${getLanguageText(game.description)}</p>

            ${createSection(text.beginner, game.beginner)}
            ${createSection(text.advanced, game.advanced)}
            ${createSection(text.pro, game.pro)}
            ${createSection(text.mistakes, game.mistakes)}
        </div>
    `;

    document.getElementById("closeDetails").addEventListener("click", () => {
        detailArea.innerHTML = "";
    });

    detailArea.scrollIntoView({ behavior: "smooth" });
}

function updateLanguage() {
    const text = translations[currentLanguage];

    document.documentElement.lang = currentLanguage;

    const navLinks = document.querySelectorAll("header nav a");
    navLinks[0].textContent = text.home;
    navLinks[1].textContent = text.games;
    navLinks[2].textContent = text.news;

    document.querySelector(".hero > p:nth-of-type(2)").textContent = text.slogan;
    document.querySelector(".main-button").textContent = text.explore;

    document.querySelector("#games h2").textContent = text.gameTitle;
    search.placeholder = text.search;

    document.querySelector("#news h2").textContent = text.newsTitle;
    document.querySelector("#news > p").textContent = text.newsDescription;

    languageButton.textContent = "LANGUAGE: " + languageNames[languages.indexOf(currentLanguage)];

    localStorage.setItem("nextlevel-language", currentLanguage);

    showGames(search.value);

    detailArea.innerHTML = "";
}

languageButton.addEventListener("click", () => {
    const currentIndex = languages.indexOf(currentLanguage);
    currentLanguage = languages[(currentIndex + 1) % languages.length];
    updateLanguage();
});

search.addEventListener("input", () => {
    detailArea.innerHTML = "";
    showGames(search.value);
});

showGames();
updateLanguage();
