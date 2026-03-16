export default function handler(req, res) {
    // Header gegen Caching
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');

    const user = req.query.user || 'Der User';
    
    // Zufällige Prozentzahl von 0 bis 100
    const percent = Math.floor(Math.random() * 101);

    let message = "";

    const flags = {
        low: [ // 0-20% (Fast heilig)
            "So wenig? Bestimm DC Mod.",
            "Ein Engel ohne Flügel. Fast schon langweilig.",
            "Deine einzige Redflag ist, dass du keine hast. Suspekt.",
            "Lüge."
        ],
        mid: [ // 21-50% (Normaler Wahnsinn)
            "Glaubst du an Horoskope? Weil schon bisschen eklig.",
            "Ganz stabil, aber dein Browserverlauf sagt was anderes.",
            "Du musst benutzte Taschentücher im Schrank haben..",
            "Man kann mit dir arbeiten, solange man keine Erwartungen hat."
        ],
        high: [ // 51-80% (Vorsicht geboten)
            "Renn! Wer dich dated, braucht danach eine Therapie Flat.",
            "Du riechst nach Stress und gelöschten Chats.",
            "Dein toxisches Level ist höher als die Stromrechnung im Winter.",
            "Sogar dein Schatten hat Angst vor deinen Entscheidungen."
        ],
        extreme: [ // 81-100% (Absoluter Endgegner)
            "Herzlichen Glückwunsch, du bist das Endlevel der Toxizität. Chernobyl ist nichts gegen dich.",
            "Wenn du den Raum betrittst, gehen die Rauchmelder an.",
            "Dein Name steht im Duden direkt neben 'wegrennen'.",
            "Du bist so eine große Redflag, man kann dich vom Weltraum aus sehen."
        ]
    };

    if (percent <= 20) message = flags.low[Math.floor(Math.random() * flags.low.length)];
    else if (percent <= 50) message = flags.mid[Math.floor(Math.random() * flags.mid.length)];
    else if (percent <= 80) message = flags.high[Math.floor(Math.random() * flags.high.length)];
    else message = flags.extreme[Math.floor(Math.random() * flags.extreme.length)];

    res.status(200).send(`[Redflag-Check] ${user} ist zu ${percent}% eine Redflag. 🚩 ${message}`);
}
