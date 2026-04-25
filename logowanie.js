function sprawdzLogowanie() {
    const emailInput = document.getElementById("email").value;
    const hasloInput = document.getElementById("haslo").value;
    const blad = document.getElementById("blad-logowania");

    let bazaUzytkownikow = JSON.parse(localStorage.getItem('uzytkownicy')) || [];
    const uzytkownik = bazaUzytkownikow.find(u => u.email === emailInput && u.haslo === hasloInput);

    if (uzytkownik) {
        blad.style.display = "none";
        
        // Zapisujemy, że ten konkretny gość wszedł do systemu
        localStorage.setItem('zalogowanyUzytkownik', JSON.stringify(uzytkownik));

        // Jeśli to klient, wraca na główną (zobaczy przycisk Wyloguj)
        if (uzytkownik.rola === "klient") {
            window.location.href = "index.html";
        } else if (uzytkownik.rola === "pracownik") {
            window.location.href = "barman.html";
        }
    } else {
        // Pokazuje błąd tylko, gdy dane są złe
        blad.style.display = "block";
    }
}