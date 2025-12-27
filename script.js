/* ===== DONUTS ===== */
function filtrer(type) {
    const donuts = document.querySelectorAll('.donut');

    donuts.forEach(donut => {
        if (type === 'all' || donut.classList.contains(type)) {
            donut.style.display = 'block';
        } else {
            donut.style.display = 'none';
        }
    });
}

/* ===== COOKIES ===== */
function filtrerCookies(type) {
    const cookies = document.querySelectorAll('.cookie');

    cookies.forEach(cookie => {
        if (type === 'all' || cookie.classList.contains(type)) {
            cookie.style.display = 'block';
        } else {
            cookie.style.display = 'none';
        }
    });
}
/* ===== MACARONS ===== */
function filtrerMacarons(type) {
    const macarons = document.querySelectorAll('.macaron');

    macarons.forEach(macaron => {
        if (type === 'all' || macaron.classList.contains(type)) {
            macaron.style.display = 'block';
        } else {
            macaron.style.display = 'none';
        }
    });
}

/* ===== PANIER (commun) ===== */
function ajouterPanier(nom, prix) {
    alert(nom + " ajouté au panier (" + prix + " DH)");
}
