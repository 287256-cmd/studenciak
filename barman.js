function wyswietlZamowienia() {
    const kontener = document.getElementById("ekran-zamowien");
    // Pobieramy zamówienia z LocalStorage
    const zamowienia = JSON.parse(localStorage.getItem('zamowienia')) || [];

    kontener.innerHTML = ""; // Czyścimy ekran

    // Filtrujemy tylko te, które nie są jeszcze "Wydane"
    const aktywne = zamowienia.filter(z => z.status !== "Wydane");

    if (aktywne.length === 0) {
        kontener.innerHTML = "<h2>Brak nowych zamówień 😴</h2>";
        return;
    }

    aktywne.forEach(z => {
        // Tworzymy listę produktów w tekście
        const listaProduktow = z.produkty.map(p => p.nazwa).join(", ");

        kontener.innerHTML += `
            <div style="background: white; color: black; padding: 20px; border-radius: 15px; width: 300px; box-shadow: 0 4px 15px rgba(0,0,0,0.5);">
                <h3 style="margin-top: 0;">Zamówienie #${z.id}</h3>
                <p><strong>Produkty:</strong> ${listaProduktow}</p>
                <p><strong>Suma:</strong> ${z.suma} zł</p>
                <p><strong>Status:</strong> <span style="color: blue;">${z.status}</span></p>
                <button onclick="wydajZamowienie(${z.id})" style="width: 100%; background: #4CAF50; color: white;">WYDAJ (Dolicz punkty)</button>
            </div>
        `;
    });
}

function wydajZamowienie(id) {
    let zamowienia = JSON.parse(localStorage.getItem('zamowienia')) || [];
    
    // Znajdujemy konkretne zamówienie
    const index = zamowienia.findIndex(z => z.id === id);
    
    if (index !== -1) {
        // Obliczamy punkty: 1 punkt za każde pełne 10 zł
        const punkty = Math.floor(zamowienia[index].suma / 10);
        
        // Zmieniamy status
        zamowienia[index].status = "Wydane";
        
        // Zapisujemy zmiany
        localStorage.setItem('zamowienia', JSON.stringify(zamowienia));
        
        // Symulacja dodania punktów studentowi (zapisujemy w osobnej tabeli punktów)
        let punktyLojalnosciowe = parseInt(localStorage.getItem('punkty_studenta')) || 0;
        punktyLojalnosciowe += punkty;
        localStorage.setItem('punkty_studenta', punktyLojalnosciowe);

        alert(`Zamówienie wydane! Dopisano ${punkty} pkt lojalnościowych.`);
        wyswietlZamowienia(); // Odświeżamy widok
    }
}

// Odświeżaj listę co 5 sekund, żeby barman widział nowe zamówienia bez klikania F5
setInterval(wyswietlZamowienia, 5000);
window.onload = wyswietlZamowienia;