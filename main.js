console.log('Happy developing ✨')

async function searchHelp() {
    const query = document.querySelector("#query").value.trim();
    const resultsDiv = document.querySelector("#results");
    resultsDiv.textContent = "";

    if (!query) {
        const errorP = document.createElement("p");
        errorP.style.color = "red";
        errorP.textContent = "Indtast et spil eller problem først";
        resultsDiv.appendChild(errorP);
        return;
    }

    const tips = {
        "dark souls boss": "Prøv at lære bossens angrebsmønstre og brug skjold til at blokere.",
        "minecraft diamonds": "Grav mellem lag 5-12 for at finde diamanter til armor og våben.",
        "nba 2k26": "Gå efter det mest nyttige skills i både forsvar og angreb.",
        "cs2": "Lav en opvarmningsrutine og øv dit utility i mellem dine games."
    };

    const key = query.toLowerCase();
    const tip = tips[key];

    const p = document.createElement("p");
    const strong = document.createElement("strong");
    strong.textContent = "Tip: ";
    p.appendChild(strong);

    if (tip) {
        p.appendChild(document.createTextNode(tip));
    } else {
        // 🔥 AI fallback
        try {
            const resp = await fetch("/ai-helper", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ query })
            });
            const data = await resp.json();
            p.appendChild(document.createTextNode(data.answer));
        } catch (err) {
            p.appendChild(document.createTextNode("Fejl ved hentning af AI-tip."));
        }
    }

    resultsDiv.appendChild(p);
}