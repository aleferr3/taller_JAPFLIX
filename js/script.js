const url = "https://japceibal.github.io/japflix_api/movies-data.json";
let peliculas = [];

function puntuacionEstrellas(voteAverage) {
    let estrellas = '';
    let puntaje = voteAverage/2;

    for(let i=1; i <= 5; i++) {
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
       

document.addEventListener("DOMContentLoaded", () =>{
    fetch(url)
    .then(response => response.json())
    .then(data => {
        peliculas = data;
        console.log(data)
    })
    .catch(error => {
        console.error('Error al cargar películas:', error);
    });

const btnBuscar = document.getElementById('btnBuscar');
const inputBuscar = document.getElementById('inputBuscar');

btnBuscar.addEventListener('click', () => {
    const busquedaDeUsuario = inputBuscar.value;
    
    if (busquedaDeUsuario.trim() === "") {
        return;
    }

    const peliculasFiltradas = peliculas.filter(pelicula =>{
        const busqueda = busquedaDeUsuario.toLowerCase();

        return pelicula.title.toLowerCase().includes(busqueda) || // toLowerCase convierte todo en minúsuculas //
                   (pelicula.tagline && pelicula.tagline.toLowerCase().includes(busqueda)) || // primero verifica que existe peliculas.tagline para luego utilizarlo //
                   pelicula.overview.toLowerCase().includes(busqueda) ||
                   pelicula.genres.some(genre => genre.name.toLowerCase().includes(busqueda));
    });

    const lista = document.getElementById('lista');
        lista.innerHTML = '';

        peliculasFiltradas.forEach(pelicula => {
            const li = document.createElement('li');
            li.className = 'list-group-item bg-dark text-white';
            
            li.innerHTML = '<h5>' + pelicula.title + '</h5>' +
               '<p>' + (pelicula.tagline || '') + '</p>' +
               '<div>' + puntuacionEstrellas(pelicula.vote_average) + '</div>';
            
            lista.appendChild(li);
        });
    });

});