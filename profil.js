// Funkcja pobiera punkty z pamięci i wstawia je do wielkiego licznika
function zaladujProfil() {
    let punkty = localStorage.getItem('punkty_studenta') || 0;
    document.getElementById("licznik-punktow").innerText = punkty;
}

// Uruchom od razu przy wejściu na stronę
window.onload = zaladujProfil;