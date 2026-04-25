function zarejestrujUzytkownika() {
    const email = document.getElementById("nowy-email").value;
    const haslo = document.getElementById("nowe-haslo").value;
    const rola = document.getElementById("rola").value;

    // Podstawowa walidacja (czy pole nie jest puste i czy ma @)
    if (email === "" || !email.includes("@")) {
        alert("Wpisz poprawny adres e-mail!");
        return;
    }
    if (haslo.length < 3) {
        alert("Hasło musi mieć minimum 3 znaki!");
        return;
    }

    let bazaUzytkownikow = JSON.parse(localStorage.getItem('uzytkownicy')) || [];

    // Sprawdzamy, czy e-mail nie jest już w bazie
    const czyIstnieje = bazaUzytkownikow.find(u => u.email === email);
    if (czyIstnieje) {
        alert("Ten e-mail jest już zarejestrowany!");
        return;
    }

    bazaUzytkownikow.push({
        email: email,
        haslo: haslo,
        rola: rola
    });

    localStorage.setItem('uzytkownicy', JSON.stringify(bazaUzytkownikow));

    alert("Konto założone! Możesz się zalogować.");
    window.location.href = "logowanie.html";
}