// Attivazione e interazione pulsanti carne/bevande
document.querySelectorAll('.meat-checkbox').forEach(btn => {
    btn.addEventListener('click', () => {
        btn.classList.toggle('active');
    });
});

// Attivazione e interazione pulsanti dei gruppi (Veggie e Alcol)
document.querySelectorAll('.btn-group').forEach(group => {
    group.querySelectorAll('.btn-select').forEach(btn => {
        btn.addEventListener('click', () => {
            group.querySelectorAll('.btn-select').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
});

let currentTextForWA = "";

function calculateGrill() {
    const people = parseInt(document.getElementById('peopleInput').value);
    if (!people || people <= 0) {
        alert("Inserisci quante persone siete!");
        return;
    }

    const activeMeats = Array.from(document.querySelectorAll('.meat-checkbox.active')).map(b => b.getAttribute('data-type'));
    if (activeMeats.length === 0) {
        alert("Seleziona almeno un ingrediente o bevanda!");
        return;
    }

    const vegStatus = document.querySelector('#vegGroup .active').getAttribute('data-value');
    const alcLevel = document.querySelector('#alcGroup .active').getAttribute('data-value');

    const meatTypes = ["salsiccia", "costine", "pancetta", "coppa", "fiorentina", "spiedini", "pollo"];
    const vegTypes = ["zucchine", "melanzane", "peperoni", "cipolla"];
    
    const chosenMeats = activeMeats.filter(t => meatTypes.includes(t));
    const chosenVeg = activeMeats.filter(t => vegTypes.includes(t));
    const vuoleBruschette = activeMeats.includes("bruschette");
        // CALCOLO REALE PESO CARNE (Media reale di 450g totali a persona)
    let pesoCarnePerPersona = 450; 
    let realMeatEaters = people;
    if (vegStatus === "1") { realMeatEaters = Math.max(0, people - 1); }
    if (vegStatus === "2") { realMeatEaters = Math.max(0, people - 2); }
    
    let pesoCarneTotaleGrammi = chosenMeats.length > 0 ? (realMeatEaters * pesoCarnePerPersona) : 0;
    let grammiPerTaglio = chosenMeats.length > 0 ? (pesoCarneTotaleGrammi / chosenMeats.length) : 0;

    let htmlMacelleria = "";
    if (chosenMeats.length > 0) {
        htmlMacelleria += "<h3>🥩 Ciccia e Proteine </h3>";
    }
    
    currentTextForWA = `🔥 *SPESA CALCOLATA SU QUANTESALSICCE.IT* 🔥\n\nPer ${people} grigliatori selvaggi:\n`;
        if (chosenMeats.length > 0) {
        currentTextForWA += `\n🥩 *MACELLERIA:*\n`;
        
        const formatWeight = (grammi) => {
            if (grammi < 1000) {
                return `~${Math.round(grammi / 10) * 10} g`;
            } else {
                return `~${(grammi / 1000).toFixed(1)} kg`;
            }
        };

        chosenMeats.forEach(meat => {
            let label = "";
            let qtyString = formatWeight(grammiPerTaglio);

            if (meat === "salsiccia") { label = "Salsicce e Salamelle"; } 
            else if (meat === "costine") { label = "Costine / Puntine (🐖)"; } 
            else if (meat === "pancetta") { label = "Pancetta a fette spesse (🐖)"; } 
            else if (meat === "coppa") { label = "Coppa / Braciole di coppa (🐖)"; } 
            else if (meat === "fiorentina") { 
                label = "Fiorentina (🐂)"; 
                let grammiFiorentina = Math.max(800, grammiPerTaglio);
                qtyString = formatWeight(grammiFiorentina);
            } 
            else if (meat === "spiedini") { label = "Spiedini (🐂/🐏)"; } 
            else if (meat === "pollo") { label = "Ali / Cosce di Pollo (🐓)"; }

            htmlMacelleria += createRow(label, qtyString);
            currentTextForWA += `• ${label}: ${qtyString}\n`;
        });
    }



    // CALCOLO STIMA PESO VERDURE (150g a pezzo intero per la carbonella)
    let pesoVerdureTotaleGrammi = 0;
    let htmlVerdure = "";
    if (chosenVeg.length > 0) {
        htmlVerdure += "<h3>🥗 Erba e Contorni (Giusto per fare colore)</h3>";
        currentTextForWA += `\n🥗 *ORTOFRUTTA:*\n`;
        chosenVeg.forEach(veg => {
            let label = ""; let pezziVerdura = 0;
            if (veg === "zucchine") { label = "Zucchine medie"; pezziVerdura = Math.ceil(people * 0.4); } 
            else if (veg === "melanzane") { label = "Melanzane tonde"; pezziVerdura = Math.ceil(people * 0.2); } 
            else if (veg === "peperoni") { label = "Peperoni"; pezziVerdura = Math.ceil(people * 0.3); }
            else if (veg === "cipolla") { label = "Cipolle intere"; pezziVerdura = Math.ceil(people * 0.4); }

            pesoVerdureTotaleGrammi += (pezziVerdura * 150);
            let qtyString = `${pezziVerdura} pezzi`;
            htmlVerdure += createRow(label, qtyString);
            currentTextForWA += `• ${label}: ${qtyString}\n`;
        });
    }

    let veggieTomini = 0; let veggieBurger = 0;
    if (vegStatus === "1") { veggieTomini = 2; veggieBurger = 1; }
    if (vegStatus === "2") { veggieTomini = 4; veggieBurger = 2; }

    let htmlVeggie = "";
    if (veggieTomini > 0) {
        htmlVeggie += "<h3>🌱 Reparto Veggie (Il Grigliatore sta piangendo)</h3>";
        htmlVeggie += createRow("Tomini da piastra", `${veggieTomini} pezzi`);
        htmlVeggie += createRow("Burger Vegetali", `${veggieBurger} pezzi`);
        currentTextForWA += `\n🌱 *ZONA VEGGIE:*\n• Tomini: ${veggieTomini} pz\n• Burger Veg: ${veggieBurger} pz\n`;
    }
    // ALGORITMO SCIENTIFICO DELLA CARBONELLA 🪵
// Formula ottimizzata: 1 kg di carbone per ogni kg di cibo totale + 0.5 kg fissi di partenza
let pesoCiboTotaleKg = (pesoCarneTotaleGrammi + pesoVerdureTotaleGrammi + (veggieTomini * 100) + (veggieBurger * 100)) / 1000;
let kgCarbonellaNecessari = Math.ceil((pesoCiboTotaleKg * 1.0) + 0.5);

let consiglioSacchi = "";
if (kgCarbonellaNecessari <= 3) {
    consiglioSacchi = `${kgCarbonellaNecessari} kg (1 sacco piccolo da 2.5/3kg)`;
} else if (kgCarbonellaNecessari <= 5) {
    consiglioSacchi = `${kgCarbonellaNecessari} kg (1 sacco grande da 5kg)`;
} else {
    let numSacchiCinqueKg = Math.ceil(kgCarbonellaNecessari / 5);
    consiglioSacchi = `${kgCarbonellaNecessari} kg (Consigliati: ${numSacchiCinqueKg} sacchi da 5kg)`;
}


    // CALCOLO LIQUIDI & ALCOLOMETRO
    let birre = 0; let vino = 0; let amaro = 0; let analcolici = 0; let fraseAlcol = "";
    if (alcLevel === "astemi") { 
        analcolici = Math.ceil(people * 1.5); 
        fraseAlcol = "⚠️ Attenzione: Grigliata ad alto rischio di sobrietà. Siete davvero sicuri di quello che state facendo?"; 
    } else if (alcLevel === "standard") {
        birre = activeMeats.includes("drink_birra") ? (people * 3) : 0; 
        vino = activeMeats.includes("drink_vino") ? Math.ceil(people / 3) : 0; 
        amaro = activeMeats.includes("drink_amaro") ? Math.ceil(people / 6) : 0; 
        analcolici = Math.ceil(people * 0.5);
        fraseAlcol = "🍻 Livello Standard: Ottimo bilanciamento. Abbastanza allegri per ridere, abbastanza lucidi per non bruciare le costine.";
    } else if (alcLevel === "alpini") {
        birre = activeMeats.includes("drink_birra") ? (people * 6) : 0; 
        vino = activeMeats.includes("drink_vino") ? Math.ceil(people / 2) : 0; 
        amaro = activeMeats.includes("drink_amaro") ? Math.ceil(people / 4) : 0; 
        analcolici = activeMeats.includes("analcolici") ? (people * 1) : Math.ceil(people * 0.5);
        fraseAlcol = "🚨 PERICOLO: Selezionato livello Alpini! Domani mattina la chat del gruppo sarà piena di rimorsi, mal di testa e messaggi vocali incomprensibili.";
    }
    const acqua = people * 1; 

    // EXTRA E CARBOIDRATI
    const patatine = Math.ceil(people / 4); const salse = Math.ceil(people / 7); const paniniNormali = Math.round(people * 1.5); const fetteBruschetta = Math.round(people * 1.3); 
        let htmlBevande = "<h3>🍻 Idratazione</h3>";
    htmlBevande += `<p style="color: #FF9800; font-size:0.85rem; margin-top:-5px; font-style:italic;">${fraseAlcol}</p>`;
    currentTextForWA += `\n🍻 *BEVANDE:*\n`;
    if (birre > 0) { htmlBevande += createRow("Birre fresche (33cl)", `${birre} bottiglie`); currentTextForWA += `• Birre: ${birre}\n`; }
    if (vino > 0) { htmlBevande += createRow("Vino", `${vino} bottiglie`); currentTextForWA += `• Vino: ${vino} bott.\n`; }
    if (amaro > 0) { htmlBevande += createRow("Amaro", `${amaro} bottiglie`); currentTextForWA += `• Amaro/Gin: ${amaro} bott.\n`; }
    htmlBevande += createRow("Bibite analcoliche (🤬)", `${analcolici} Litri`);
    htmlBevande += createRow("Acqua per i superstiti", `${acqua} Litri`);
    currentTextForWA += `• Bibite: ${analcolici}L\n• Acqua: ${acqua}L\n`;
    // === 🪵 KIT DI SOPRAVVIVENZA (CON NOTA IGNORANTE) ===
    let htmlExtra = "<h3>🪵 Kit di Sopravvivenza del Grigliatore</h3>";
    htmlExtra += `<p style="color: #FF9800; font-size:0.85rem; margin-top:-5px; font-style:italic;">⚠️ NOTA DI SICUREZZA: Accendere il fuoco lontano dagli astemi, tenere la carbonella all'asciutto e le birre tassativamente a portata di mano.</p>`;
    htmlExtra += createRow("Carbonella / Carbone", consiglioSacchi);
    
    currentTextForWA += `\n🪵 *KIT DI SOPRAVVIVENZA:*\n⚠️ _Nota: Fuoco acceso, carne sulla griglia e birre tassativamente in ghiaccio._\n• Carbonella necessaria: ${consiglioSacchi}\n`;

    // === 🍞 SEZIONE ISOLATA CARBOIDRATI & CONDIMENTI ===
    htmlExtra += "<h3>🍞 Extra e Carbo</h3>";
    htmlExtra += createRow("Panini per la ciccia", `${paniniNormali} pezzi`);
    currentTextForWA += `\n🍞 *Extra e Carbo:*\n• Panini per imbottire: ${paniniNormali}\n`;

    if (vuoleBruschette) { 
        htmlExtra += createRow("Fette di Filone (per Bruschette)", `${fetteBruschetta} fette grandi`); 
        currentTextForWA += `• Fette per bruschette: ${fetteBruschetta}\n`; 
    }
    htmlExtra += createRow("Sacchetti di Patatine", `${patatine} conf.`); 
    htmlExtra += createRow("Salse (Maionese/Ketchup)", `${salse} tubetti`);
    currentTextForWA += `• Patatine: ${patatine}\n• Salse: ${salse}\n`;

    // Chiusura del messaggio finale per WhatsApp
    currentTextForWA += `\n🚨 *ATTENZIONE: Chi si tira indietro all'ultimo momento paga la spesa a tutti!* 🚨\n🛒 Calcolato su QuanteSalsicce.it`;



    // VERDRETTI GOLIARDICI AGGIORNATI
    let fraseVerdetto = "";
    if (chosenMeats.length === 0 && chosenVeg.length > 0) {
        fraseVerdetto = "🟢 LIVELLO IGNORANZA: 0% (Pranzo Salutista). Il barbecue sta piangendo, ma il vostro fegato ringrazia.";
    } else if (alcLevel === "astemi" && chosenMeats.length > 0) {
        fraseVerdetto = "🟡 LIVELLO IGNORANZA: 20% (Grigliata da Oratorio). Tanta carne ma zero alcol. Finirete a giocare a briscola alle tre del pomeriggio.";
    } else if (chosenMeats.length <= 2 && alcLevel === "standard") {
        fraseVerdetto = "🟠 LIVELLO IGNORANZA: 50% (Dilettanti della domenica). Grigliata classica senza troppe pretese. Ci si diverte ma senza finire sui libri di storia.";
    } else if (chosenMeats.length >= 4 && alcLevel === "standard") {
        fraseVerdetto = "🔴 LIVELLO IGNORANZA: 85% (Furia Carnivora). C'è un intero zoo sulla griglia. Alle 16:30 scatterà l'abbiocco violento sulla sedia di plastica.";
    } else if (chosenMeats.length >= 4 && alcLevel === "alpini") {
        fraseVerdetto = " 🌋 LIVELLO IGNORANZA: 100% (APOCALISSE DELLA BRACE). Livello Alpini attivo. Qualcuno stasera perderà il telefono e domani non si ricorderà nulla. Leggende.";
    } else {
        fraseVerdetto = "🔥 LIVELLO IGNORANZA: 70% Bilanciamento perfetto tra ignoranza e sopravvivenza. Sarà un successo.";
    }

    let htmlVerdetto = `<div style="background: rgba(255, 87, 34, 0.15); border: 1px dashed #FF5722; padding: 14px; border-radius: 8px; margin-top: 25px; text-align: center; font-weight: bold; color: #FFF; font-size: 0.95rem;">${fraseVerdetto}</div>`;

    document.getElementById('sectionsContainer').innerHTML = htmlMacelleria + htmlVerdure + htmlVeggie + htmlBevande + htmlExtra + htmlVerdetto;
    document.getElementById('resultsCard').style.display = 'block'; 
    document.getElementById('waBtn').style.display = 'block'; 
    document.getElementById('openPosterBtn').style.display = 'block';

    document.getElementById('resultsCard').scrollIntoView({ behavior: 'smooth' });
}

function createRow(name, qty) {
    return `<div class="item-row" onclick="this.classList.toggle('checked')"><span>${name} (<b>${qty}</b>)</span><div class="checkbox"></div></div>`;
}
function shareWhatsApp() {
    const people = document.getElementById('peopleInput').value || "10";
    
    // Intestazione principale del messaggio
    let testoWhatsApp = `🔥 *SPESA CALCOLATA SU QUANTESALSICCE.IT* 🔥\n\nEcco la spesa ufficiale per la nostra comitiva di ${people} grigliatori selvaggi:\n`;
    
    // Recuperiamo tutti i titoli di categoria e le righe della spesa generate a schermo
    const elementiScontrino = document.querySelectorAll('#sectionsContainer h3, .item-row');
    
    elementiScontrino.forEach(el => {
        if (el.tagName === 'H3') {
            // Se incontra un titolo (h3), lo formatta in MAIUSCOLO e in grassetto (*TITOLO*) per WhatsApp
            testoWhatsApp += `\n*${el.innerText.toUpperCase()}*\n`;
        } else {
            // Prende il testo reale dell'ingrediente, escludendo il quadratino grafico
            let testoRiga = el.querySelector('span') ? el.querySelector('span').innerText : el.innerText;
            testoWhatsApp += `${testoRiga.trim()}\n`;
        }
    });
    
    // Messaggio goliardico finale
    testoWhatsApp += `\n📝 *Nota:*la lista si basa sulle reali medie di consumo dei grigliatori italiani. \n`;
    testoWhatsApp += `\n🚨 *ATTENZIONE: Chi si tira indietro all'ultimo momento paga la spesa a tutti!* 🚨\n🛒 Calcolato su QuanteSalsicce.it`;

    // Il tuo metodo originale per aprire WhatsApp
    const base = "https" + ":" + "//" + "api" + "." + "whatsapp" + "." + "com" + "/send?text=";
    const url = base + encodeURIComponent(testoWhatsApp); 
    window.open(url, '_blank');
}
// === FUNZIONI GENERATORE LOCANDINA ===
function togglePosterBox() {
    const box = document.getElementById('posterBuilder');
    if (box.style.display === 'block') {
        box.style.display = 'none';
    } else {
        box.style.display = 'block';
        box.scrollIntoView({ behavior: 'smooth' });
    }
}
function generatePoster() {
    const canvas = document.getElementById('posterCanvas');
    const ctx = canvas.getContext('2d');

    // Forza le dimensioni esatte 1080x1080 così la barra arancione resta in fondo
    canvas.width = 1080;
    canvas.height = 1080;


    const title = (document.getElementById('evTitle').value || "GRIGLIATA SELVAGGIA").toUpperCase();
    const date = document.getElementById('evDate').value || "Data da definire sul gruppo";
    const place = document.getElementById('evPlace').value || "Dove si accende la brace";
    const rule = document.getElementById('evRule').value || "Chi si tira indietro paga la spesa a tutti!";

    const people = parseInt(document.getElementById('peopleInput').value) || 10;
    const alcLevel = document.querySelector('#alcGroup .active').getAttribute('data-value');

    // Sfondo e Cornici (1080x1080 - Formato perfetto per immagine gruppo WhatsApp)
    ctx.fillStyle = "#121214";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = "#FF5722";
    ctx.lineWidth = 22;
    ctx.strokeRect(30, 30, canvas.width - 60, canvas.height - 60);

    ctx.strokeStyle = "#FF9800";
    ctx.lineWidth = 4;
    ctx.strokeRect(54, 54, canvas.width - 108, canvas.height - 108);

    // Intestazione
    ctx.fillStyle = "#FF9800";
    ctx.font = "bold 32px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("🔥 INVITO UFFICIALE ALLA BRACE 🔥", canvas.width / 2, 125);

    // Titolo Evento
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "900 70px sans-serif";
    wrapPosterText(ctx, title, canvas.width / 2, 215, 920, 78);

    // Linea divisoria
    ctx.fillStyle = "#FF5722";
    ctx.fillRect(140, 330, canvas.width - 280, 5);

    // Box Info Evento (Solo Quando, Dove e Quanti siamo)
    ctx.fillStyle = "#1A1A1E";
    drawRoundRect(ctx, 90, 365, canvas.width - 180, 275, 22);

    ctx.textAlign = "left";
    ctx.fillStyle = "#FF9800";
    ctx.font = "bold 32px sans-serif";
    ctx.fillText("📅 QUANDO:", 135, 435);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "36px sans-serif";
    ctx.fillText(date, 345, 435);

    ctx.fillStyle = "#FF9800";
    ctx.font = "bold 32px sans-serif";
    ctx.fillText("📍 DOVE:", 135, 510);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "36px sans-serif";
    ctx.fillText(place, 305, 510);
        ctx.fillStyle = "#FF9800";
    ctx.font = "bold 32px sans-serif";
    ctx.fillText("👥 AMICI:", 135, 585);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "36px sans-serif";
    ctx.fillText(`${people} Amici confermati`, 330, 585);



    // Badge Livello Alcolico / Ignoranza
    let badgeColor = "#FF5722";
    let badgeTitle = "LIVELLO STANDARD 🍻";
    let badgeSub = "Abbastanza lucidi per non bruciare le costine";

    if (alcLevel === "astemi") {
        badgeColor = "#CA8A04";
        badgeTitle = "LIVELLO ASTEMI ⚠️";
        badgeSub = "Grigliata ad alto rischio di sobrietà";
    } else if (alcLevel === "alpini") {
        badgeColor = "#DC2626";
        badgeTitle = "LIVELLO ALPINI 🌋";
        badgeSub = "100% APOCALISSE DELLA BRACE";
    }

    ctx.fillStyle = badgeColor;
    drawRoundRect(ctx, 90, 670, canvas.width - 180, 145, 22);

    ctx.textAlign = "center";
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "900 48px sans-serif";
    ctx.fillText(badgeTitle, canvas.width / 2, 738);
    ctx.font = "bold 28px sans-serif";
    ctx.fillText(badgeSub, canvas.width / 2, 785);

    // Regola della serata
    ctx.fillStyle = "#FF9800";
    ctx.font = "bold 26px sans-serif";
    ctx.fillText("🚨 REGOLA DELLA SERATA 🚨", canvas.width / 2, 865);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "italic 30px sans-serif";
    ctx.fillText(`"${rule}"`, canvas.width / 2, 910);

    // Footer Brand
    ctx.fillStyle = "#FF5722";
    ctx.fillRect(0, 945, canvas.width, 135);
    ctx.fillStyle = "#121214";
    ctx.font = "900 40px sans-serif";
    ctx.fillText("Organizzato su QUANTESALSICCE.IT", canvas.width / 2, 1005);
    ctx.font = "bold 26px sans-serif";
    ctx.fillText("Tu metti gli amici, noi contiamo le salsicce.", canvas.width / 2, 1048);

    // Apertura automatica a schermo intero
    const dataUrl = canvas.toDataURL('image/png');
    canvas.style.display = "block";
    document.getElementById('dlPosterBtn').style.display = "block";
    document.getElementById('posterModalImg').src = dataUrl;
    document.getElementById('posterModal').style.display = 'flex';
}



async function downloadPoster() {
    const canvas = document.getElementById('posterCanvas');
    if (navigator.canShare && navigator.share) {
        canvas.toBlob(async (blob) => {
            const file = new File([blob], 'locandina-grigliata.png', { type: 'image/png' });
            if (navigator.canShare({ files: [file] })) {
                try {
                    await navigator.share({
                        files: [file],
                        title: 'Locandina Grigliata',
                        text: 'Ecco la locandina ufficiale calcolata su quantesalsicce.it! 🔥'
                    });
                    return;
                } catch (err) {}
            }
            triggerClassicDownload(canvas);
        }, 'image/png');
    } else {
        triggerClassicDownload(canvas);
    }
}

function triggerClassicDownload(canvas) {
    const link = document.createElement('a');
    link.download = 'locandina-quantesalsicce.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
}

function wrapPosterText(context, text, x, y, maxWidth, lineHeight) {
    const words = text.split(' ');
    let line = '';
    for (let n = 0; n < words.length; n++) {
        const testLine = line + words[n] + ' ';
        if (context.measureText(testLine).width > maxWidth && n > 0) {
            context.fillText(line, x, y);
            line = words[n] + ' ';
            y += lineHeight;
        } else {
            line = testLine;
        }
    }
    context.fillText(line, x, y);
}

function drawRoundRect(ctx, x, y, width, height, radius) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
    ctx.fill();
}
// === APERTURA E CHIUSURA POSTER A SCHERMO INTERO ===
function openPosterModal() {
    const src = document.getElementById('posterCanvas').toDataURL('image/png');
    document.getElementById('posterModalImg').src = src;
    document.getElementById('posterModal').style.display = 'flex';
}


function closePosterModal() {
    document.getElementById('posterModal').style.display = 'none';
}
// === GENERATORE NEVICATA ===
function startSnowfall() {
    const container = document.getElementById('snow-container');
    if (!container) return;

    const flakeCount = 35; // Numero ideale: si intravede bene senza appesantire
    for (let i = 0; i < flakeCount; i++) {
        const flake = document.createElement('div');
        flake.className = 'snowflake';
        
        const size = Math.random() * 4 + 2; // Dimensione tra 2px e 6px
        flake.style.width = `${size}px`;
        flake.style.height = `${size}px`;
        flake.style.left = `${Math.random() * 100}vw`;
        flake.style.opacity = (Math.random() * 0.35 + 0.15).toFixed(2); // Semi-trasparente
        flake.style.animationDuration = `${Math.random() * 6 + 6}s`; // Caduta lenta
        flake.style.animationDelay = `${Math.random() * 6}s`;
        
        container.appendChild(flake);
    }
}
startSnowfall();
