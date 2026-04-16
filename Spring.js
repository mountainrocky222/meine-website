function zeigeNachricht() {
    alert("  ")
    alert(" 🌷 Der Frühling ist da! ")
}

function karteKlick(element) {
    element.style.bckground = "#ffd3b6";
    element.style.transform = "scale(1.0)";
    element.classList.toggle("active");
}

function toggleMode() {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("mode", "dark");
    } else {
        localStorage.setItem("mode", "light");
    }
}



document.addEventListener("click", function (e) {
    let kreis = document.createElement("div");

    kreis.style.position = "fixed";
    kreis.style.left = e.clientX + "px";
    kreis.style.top = e.clientY + "px";
    kreis.style.width = "20px";
    kreis.style.height = "20px";
    kreis.style.background = "#ff8fa3";
    kreis.style.borderRadius = "50%";
    kreis.style.pointerEvents = "none";
    kreis.style.opacity = "0.7";
    kreis.style.transition = "0.6s";

    document.body.appendChild(kreis);

    setTimeout(() => {
        kreis.style.transform = "scale(4)";
        kreis.style.opacity = "0";
    }, 10);

    setTimeout(() => {
        kreis.remove();
    }, 600);
});

document.addEventListener("mousemove", (e) => {
    let x = (window.innerWidth / 2 - e.clientX) / 50;
    let y = (window.innerHeight / 2 - e.clientY) / 50;

    document.querySelector(".hero").style.transform =
        "translate(" + x + "px, " + y + "px)";
});

function wechselTheme(theme) {
    document.body.className = theme;
    localStorage.setItem("theme", theme);
}

// Beim Laden merken
window.onload = function () {
    let gespeichertesTheme = localStorage.getItem("theme");
    if (gespeichertesTheme) {
        document.body.className = gespeichertesTheme;
    }

    let mode = localStorage.getItem("mode");
    let theme = localStorage.getItem("theme");

    if (mode === "dark") {
        document.body.classList.add("dark-mode");
    }
    if (theme) {
        document.body.classList.add(theme);
    }

}

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
});

document.querySelectorAll(".hidden").forEach(el => observer.observe(el));


/*
fetch("https://opendata.dwd.de/climate_environment/health/alerts/s31fg.json", {
    method: "GET"
})
    .then(response => response.json())
    .then(data => console.log(data));s
 */
