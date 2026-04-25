// 1. NASZA SYMULOWANA BAZA DANYCH (Lista produktów z ERD)
const produkty = [
    { id: 1, nazwa: "Piwo Jasne 0.5l", cena: 12 },
    { id: 2, nazwa: "Piwo Ciemne 0.5l", cena: 14 },
    { id: 3, nazwa: "Burger Studenta", cena: 25 },
    { id: 4, nazwa: "Frytki zakręcone", cena: 12 }
];

// Pusty koszyk na start
let koszyk = [];

// 2. FUNKCJA: Rysowanie produktów na stronie
function wyswietlMenu() {
    const lista = document.getElementById("lista-produktow");
    if (!lista) return; // Zabezpieczenie

    lista.innerHTML = ""; // Czyścimy listę

    produkty.forEach(produkt => {
        // Tworzymy kafelek dla każdego produktu
        lista.innerHTML += `
            <div style="background: #333; margin-bottom: 10px; padding: 15px; border-radius: 8px;">
                <h3 style="margin: 0;">${produkt.nazwa}</h3>
                <p style="color: #ff9800; margin: 5px 0;">${produkt.cena} zł</p>
                <button onclick="dodajDoKoszyka(${produkt.id})" style="padding: 5px 15px; width: auto;">Dodaj</button>
            </div>
        `;
    });
}

// 3. FUNKCJA: Dodawanie do koszyka
function dodajDoKoszyka(id_produktu) {
    const wybranyProdukt = produkty.find(p => p.id === id_produktu);
    koszyk.push(wybranyProdukt);
    aktualizujKoszyk();
}

// 4. FUNKCJA: Odświeżanie wyglądu koszyka
function aktualizujKoszyk() {
    const zawartosc = document.getElementById("zawartosc-koszyka");
    const poleSuma = document.getElementById("suma-koszyka");
    
    zawartosc.innerHTML = ""; // Czyścimy koszyk przed narysowaniem na nowo
    let sumaKwota = 0;

    if (koszyk.length === 0) {
        zawartosc.innerHTML = "<li>Koszyk jest pusty</li>";
    }

    koszyk.forEach(produkt => {
        zawartosc.innerHTML += `<li style="margin-bottom: 5px;">🍺 ${produkt.nazwa} - <b>${produkt.cena} zł</b></li>`;
        sumaKwota += produkt.cena;
    });

    poleSuma.innerText = sumaKwota;
}

// 5. FUNKCJA: Składanie zamówienia (Zapis do LocalStorage)
function zlozZamowienie() {
    if (koszyk.length === 0) {
        alert("Musisz coś dodać do koszyka, zanim zamówisz!");
        return;
    }

    // Pobieramy stare zamówienia z pamięci przeglądarki (lub tworzymy nową, pustą listę)
    let wszystkieZamowienia = JSON.parse(localStorage.getItem('zamowienia')) || [];

    // Tworzymy obiekt nowego zamówienia
    const noweZamowienie = {
        id: Math.floor(Math.random() * 10000), // Losowy numer zamówienia
        produkty: koszyk,
        suma: koszyk.reduce((suma, p) => suma + p.cena, 0),
        status: "Opłacone"
    };

    // Dodajemy do bazy i zapisujemy z powrotem do LocalStorage
    wszystkieZamowienia.push(noweZamowienie);
    localStorage.setItem('zamowienia', JSON.stringify(wszystkieZamowienia));

    alert("Super! Zamówienie nr " + noweZamowienie.id + " zostało opłacone i trafiło do barmana.");
    
    // Czyścimy koszyk po zakupie
    koszyk = [];
    aktualizujKoszyk();
}

// Uruchom wyświetlanie menu od razu po załadowaniu strony
window.onload = wyswietlMenu;