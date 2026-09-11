const movies = [
    { title: "Thor: Ragnarok", year: "2017", genre: "Acción", rating: "7.9", image: "assets/thor-ragnarok-poster-hulk.avif", description: "Thor debe enfrentarse a una nueva amenaza mientras intenta salvar Asgard de la destrucción." },
    { title: "Daredevil: Born Again", year: "2025", genre: "Acción", rating: "8.4", image: "assets/daredevil-born-again-poster.avif", description: "Matt Murdock vuelve a las calles para defender Hell's Kitchen cuando todo cambia." },
    { title: "Capitán América", year: "2025", genre: "Acción", rating: "6.0", image: "assets/Captain-America-Brave-New-World-Poster.webp", description: "Sam Wilson asume el legado del Capitán América en una misión que pondrá a prueba sus convicciones." },
    { title: "Una película de Minecraft", year: "2025", genre: "Aventura", rating: "6.0", image: "assets/minecraft_poster.jpeg", description: "Cuatro visitantes inesperados descubren un mundo cúbico lleno de posibilidades y peligros." },
    { title: "Invincible", year: "2025", genre: "Acción", rating: "8.7", image: "assets/invincible s4_poster.jpg", description: "Mark Grayson intenta proteger a quienes ama mientras aprende el verdadero precio de ser un héroe." },
    { title: "Moonfall", year: "2022", genre: "Ciencia ficción", rating: "5.1", image: "assets/moonfall_poster.jpeg", description: "Una fuerza misteriosa saca a la Luna de su órbita y amenaza con cambiar la vida en la Tierra." },
    { title: "Tiburón", year: "1975", genre: "Aventura", rating: "8.1", image: "assets/jaws_poster.jpeg", description: "Un sheriff, un biólogo y un marinero se unen para enfrentar a un depredador legendario." },
    { title: "John Wick", year: "2014", genre: "Acción", rating: "7.4", image: "assets/jonkwick_poster.jpeg", description: "Un antiguo asesino regresa a su pasado cuando alguien amenaza lo único que le quedaba." },
    { title: "Deadpool & Wolverine", year: "2024", genre: "Acción", rating: "7.6", image: "assets/deadpoolxwolverine_poster.jpeg", description: "Dos héroes imposibles unen fuerzas en una aventura multiversal llena de humor y caos." },
    { title: "Dune: Parte Dos", year: "2024", genre: "Ciencia ficción", rating: "8.6", image: "assets/dune_poster.jpeg", description: "Paul Atreides se une a Chani y los Fremen en el camino hacia la venganza y el destino." }
];

const $ = (selector) => document.querySelector(selector);
const menuToggle = $(".menu-toggle");
const nav = $(".main-nav");
if (menuToggle && nav) menuToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".current-year").forEach((element) => { element.textContent = new Date().getFullYear(); });

const grid = $("#movie-grid");
if (grid) {
    const searchInput = $("#search-input");
    const resultsCount = $("#results-count");
    const emptyState = $("#empty-state");
    let activeFilter = "all";
    const favorites = JSON.parse(localStorage.getItem("pelisarian-favorites") || "[]");

    const renderMovies = () => {
        const search = searchInput.value.trim().toLowerCase();
        const visible = movies.filter((movie) => (activeFilter === "all" || movie.genre === activeFilter) && movie.title.toLowerCase().includes(search));
        grid.innerHTML = visible.map((movie) => {
            const index = movies.indexOf(movie);
            const favorite = favorites.includes(index);
            return `<article class="movie-card" data-index="${index}" tabindex="0" aria-label="Ver detalles de ${movie.title}">
                <div class="poster-wrap"><img src="${movie.image}" alt="Póster de ${movie.title}" loading="lazy"><button class="favorite ${favorite ? "active" : ""}" data-favorite="${index}" type="button" aria-label="${favorite ? "Quitar de favoritas" : "Añadir a favoritas"}">${favorite ? "★" : "☆"}</button><div class="movie-overlay"><span>Ver detalles&nbsp; →</span></div></div>
                <h3>${movie.title}</h3><span class="movie-meta">${movie.year} · ${movie.genre} · ★ ${movie.rating}</span>
            </article>`;
        }).join("");
        resultsCount.textContent = `${visible.length} ${visible.length === 1 ? "título" : "títulos"}`;
        emptyState.hidden = visible.length !== 0;
    };
    document.querySelectorAll(".filter-button").forEach((button) => button.addEventListener("click", () => {
        document.querySelector(".filter-button.active").classList.remove("active"); button.classList.add("active"); activeFilter = button.dataset.filter; renderMovies();
    }));
    searchInput.addEventListener("input", renderMovies);
    grid.addEventListener("click", (event) => {
        const favoriteButton = event.target.closest("[data-favorite]");
        if (favoriteButton) {
            const index = Number(favoriteButton.dataset.favorite);
            const position = favorites.indexOf(index);
            position === -1 ? favorites.push(index) : favorites.splice(position, 1);
            localStorage.setItem("pelisarian-favorites", JSON.stringify(favorites)); renderMovies(); return;
        }
        const card = event.target.closest(".movie-card");
        if (card) openMovie(movies[Number(card.dataset.index)]);
    });
    renderMovies();
}

function openMovie(movie) {
    const dialog = $("#movie-dialog");
    if (!dialog) return;
    const query = encodeURIComponent(`${movie.title} ${movie.year} tráiler oficial`);
    const embedSrc = `https://www.youtube.com/embed?listType=search&list=${query}&autoplay=0`;
    $("#dialog-content").innerHTML = `<div class="dialog-inner"><img src="${movie.image}" alt="Póster de ${movie.title}"><div><p class="eyebrow">${movie.genre} · ${movie.year}</p><h2>${movie.title}</h2><p>${movie.description}</p><strong>★ ${movie.rating} / 10</strong></div></div><div class="trailer-embed"><iframe src="${embedSrc}" title="Tráiler de ${movie.title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>`;
    dialog.showModal();
}
$(".dialog-close")?.addEventListener("click", () => $("#movie-dialog").close());
$("#movie-dialog")?.addEventListener("click", (event) => { if (event.target.id === "movie-dialog") event.target.close(); });
$("#help-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    $("#form-status").textContent = "¡Mensaje recibido! Te responderemos muy pronto.";
    event.target.reset();
});
