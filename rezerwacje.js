const obiekty = [
    // LOŻE (REZERWOWALNE)
    { id: "Loża 1", top: 20, left: 15, szer: 130, wys: 110, typ: 'loza', cena: 50 },
    { id: "Loża 2", top: 145, left: 15, szer: 130, wys: 110, typ: 'loza', cena: 50 },
    { id: "Loża 3", top: 270, left: 15, szer: 130, wys: 110, typ: 'loza', cena: 50 },

    // STOLIKI (OGÓLNODOSTĘPNE - BRAK MOŻLIWOŚCI REZERWACJI)
    { id: "Stolik 4", top: 40, left: 230, szer: 70, wys: 70, typ: 'kwadrat' },
    { id: "Stolik 5", top: 165, left: 210, szer: 70, wys: 70, typ: 'kwadrat' },
    { id: "Stolik 6", top: 45, left: 360, szer: 80, wys: 80, typ: 'okragly' },
    { id: "Stolik 7", top: 170, left: 375, szer: 80, wys: 80, typ: 'okragly' },
    { id: "Stolik 8", top: 285, left: 240, szer: 150, wys: 90, typ: 'duzy' },

    // BAR (OGÓLNODOSTĘPNY)
    { id: "Bar 1", top: 40, left: 535, szer: 35, wys: 35, typ: 'okragly' },
    { id: "Bar 2", top: 90, left: 535, szer: 35, wys: 35, typ: 'okragly' },
    { id: "Bar 3", top: 140, left: 535, szer: 35, wys: 35, typ: 'okragly' },
    { id: "Bar 4", top: 190, left: 535, szer: 35, wys: 35, typ: 'okragly' },
    { id: "Bar 5", top: 240, left: 535, szer: 35, wys: 35, typ: 'okragly' },
    { id: "Bar 6", top: 290, left: 535, szer: 35, wys: 35, typ: 'okragly' }
];

let wybranyObiekt = null;

function rysujMape() {
    const sala = document.getElementById("sala-barowa");
    let zajete = JSON.parse(localStorage.getItem('zajete_stoliki')) || ["Loża 2"];

    sala.innerHTML = `
        <div class="dekoracja-lada-bar">BAR</div>
        <div class="dekoracja-sciana-wc">WC / ZAPLECZE</div>
        <div style="position:absolute; bottom:10px; left:50%; transform:translateX(-50%); color:#999; font-size:12px;">WEJŚCIE</div>
    `;

    obiekty.forEach(obj => {
        const div = document.createElement("div");
        div.classList.add("stolik");
        if (obj.typ === 'okragly') div.classList.add("okragly");
        
        div.style.top = obj.top + "px";
        div.style.left = obj.left + "px";
        div.style.width = obj.szer + "px";
        div.style.height = obj.wys + "px";
        div.innerText = obj.id;

        // LOGIKA: REZERWACJA TYLKO DLA LÓŻ
        if (obj.typ === 'loza') {
            const czyZajeta = zajete.includes(obj.id);
            if (czyZajeta) {
                div.classList.add("zajety");
            } else {
                div.classList.add("wolny");
                if (wybranyObiekt && wybranyObiekt.id === obj.id) div.classList.add("wybrany");
                div.onclick = () => wybierz(obj);
            }
        } else {
            // STOLIKI SĄ ZAWSZE DOSTĘPNE (SZARE/BRĄZOWE)
            div.classList.add("ogolnodostepny");
            div.title = "Stolik ogólnodostępny - nie wymaga rezerwacji";
        }
        
        sala.appendChild(div);
    });
}

function wybierz(obj) {
    wybranyObiekt = obj;
    document.getElementById("wybrane-info").innerHTML = `
        <p style="margin:0"><b>Wybrano lożę:</b> ${obj.id}</p>
        <p style="margin:5px 0; color:#ff9800; font-weight:bold;">Opłata rezerwacyjna: ${obj.cena},00 zł</p>
    `;
    document.getElementById("cena-suma").innerText = `${obj.cena},00 zł`;
    rysujMape();
}

function finalizujRezerwacje() {
    // Strażnik logowania
    const uzytkownik = localStorage.getItem('zalogowanyUzytkownik');

    if (!uzytkownik) {
        alert("⚠️ Musisz być zalogowany, aby zarezerwować lożę!");
        window.location.href = "logowanie.html";
        return;
    }

    if (!wybranyObiekt) return alert("Najpierw kliknij lożę na mapie!");
    
    let koszyk = JSON.parse(localStorage.getItem('koszyk')) || [];
    
    // Sprawdzenie czy loża już jest w koszyku
    if (koszyk.find(item => item.nazwa === wybranyObiekt.id)) {
        alert("Ta loża jest już w Twoim koszyku!");
        return;
    }

    const data = document.getElementById('data-rez').value;
    const godzina = document.getElementById('godzina-rez').value;

    koszyk.push({ 
        nazwa: wybranyObiekt.id, 
        cena: wybranyObiekt.cena, 
        typ: 'rezerwacja',
        data: data,
        godzina: godzina
    });

    localStorage.setItem('koszyk', JSON.stringify(koszyk));
    alert("🚀 Loża " + wybranyObiekt.id + " została dodana do Twojego koszyka!");
    window.location.href = "koszyk.html";
}

window.onload = rysujMape;