const url = "https://japceibal.github.io/japflix_api/movies-data.json";
let peliculas = [];

function puntuacionEstrellas(voteAverage) {
  let estrellas = "";
  let puntaje = voteAverage / 2;

  for (let i = 1; i <= 5; i++) {
    if (puntaje >= i) {
      estrellas += '<i class="bi bi-star-fill text-warning"></i>'; // Íconos de estrellas de boostrap con el color definido //
    } else if (puntaje >= i - 0.5) {
      estrellas += '<i class="bi bi-star-half text-warning"></i>';
    } else {
      estrellas += '<i class="bi bi-star text-warning"></i>';
    }
  }
  return estrellas;
}

function mostrarDetalles(pelicula) {
  document.getElementById("detallesPelicula").style.display = "block";

  document.getElementById("tituloPelicula").textContent = pelicula.title;
  document.getElementById("overviewPelicula").textContent = pelicula.overview;

  // Géneros
  const generosTexto = pelicula.genres.map((genre) => genre.name).join(" - ");
  document.getElementById("generosPelicula").textContent = generosTexto;

  // Botón de más
  const year = pelicula.release_date
    ? pelicula.release_date.split("-")[0]
    : "N/A";
  document.getElementById("yearPelicula").textContent = "Year: " + year;
  document.getElementById("runtimePelicula").textContent =
    "Runtime: " + pelicula.runtime + " mins";
  document.getElementById("budgetPelicula").textContent =
    "Budget: $" + pelicula.budget;
  document.getElementById("revenuePelicula").textContent =
    "Revenue: $" + pelicula.revenue;
}

document.addEventListener("DOMContentLoaded", () => {
  fetch(url)
    .then((response) => response.json())
    .then((data) => {
      peliculas = data;
      console.log(data);
    })
    .catch((error) => {
      console.error("Error al cargar películas:", error);
    });

  const btnBuscar = document.getElementById("btnBuscar");
  const inputBuscar = document.getElementById("inputBuscar");

  btnBuscar.addEventListener("click", () => {
    const busquedaDeUsuario = inputBuscar.value;

    if (busquedaDeUsuario.trim() === "") {
      return;
    }

    const peliculasFiltradas = peliculas.filter((pelicula) => {
      const busqueda = busquedaDeUsuario.toLowerCase();

      return (
        pelicula.title.toLowerCase().includes(busqueda) || // toLowerCase convierte todo en minúsuculas //
        (pelicula.tagline &&
          pelicula.tagline.toLowerCase().includes(busqueda)) || // primero verifica que existe peliculas.tagline para luego utilizarlo //
        pelicula.overview.toLowerCase().includes(busqueda) ||
        pelicula.genres.some((genre) =>
          genre.name.toLowerCase().includes(busqueda)
        )
      );
    });

    const lista = document.getElementById("lista");
    lista.innerHTML = "";

    peliculasFiltradas.forEach((pelicula) => {
      const li = document.createElement("li");
      li.className = "list-group-item bg-dark text-white";

      li.style.cursor = 'pointer';
      li.innerHTML =
        "<h5>" +
        pelicula.title +
        "</h5>" +
        "<p>" +
        (pelicula.tagline || "") +
        "</p>" +
        "<div>" +
        puntuacionEstrellas(pelicula.vote_average) +
        "</div>";

      lista.appendChild(li);

      li.addEventListener("click", () => {
        mostrarDetalles(pelicula);
      });
    });
  });

  document.getElementById("btnCerrar").addEventListener("click", () => {
    document.getElementById("detallesPelicula").style.display = "none";
  });

  document.getElementById("btnMore").addEventListener("click", () => {
    const infoAdicional = document.getElementById("infoAdicional");
    if (infoAdicional.style.display === "none") {
      infoAdicional.style.display = "block";
    } else {
      infoAdicional.style.display = "none";
    }
  });
});
