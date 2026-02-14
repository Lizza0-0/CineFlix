//============== VARIABLES GLOBALES ==============//
let USUARIOS = {
    admin: "admin123",
    usuario: "1234",
    demo: "demo"
};
let usuarioActual = null;
let peliculasGlobales = [];
let peliculaEnEdiccion = null;

//============== INICIALIZACION DE LA APP ==============//
document.addEventListener("DOMContentLoaded", () => {
    inicializarApp();
    eventos(); //Cargar eventos 
});

function inicializarApp() {
    //Cargar usuarios registrados desde localStorage 
    cargarUsuariosRegistrados();

    // Verificar si el usuario esta loggeado
    let userLogged = localStorage.getItem("usuariologueado");
    if (userLogged) {
        usuarioActual = JSON.parse(userLogged);
        mostrarDashboard();
    }

    //Cargar datos de peliculas de ejemplo la primera vez
    if (!localStorage.getItem("peliculas")) {
        cargarDatosEjemplo();
    }
}

function cargarUsuariosRegistrados() {
    //Obtener usuarios del local storage y agregarlo a la variable USUARIOS
    let usuariosRegistrados = JSON.parse(localStorage.getItem("usuariosRegistrados"));
    if (usuariosRegistrados) {
        Object.assign(USUARIOS, usuariosRegistrados);
    }
}

//============== EVENTOS DEL USUARIO ==============//
function eventos() {
    //boton login
    document.querySelector("#formLogin").addEventListener("submit", login);
    //boton logout
    document.querySelector("#btnSalir").addEventListener("click", logout);
    //boton register
    document.querySelector("#formRegister").addEventListener("submit", register);
    //boton guardar 
    document.querySelector("#btnGuardarPelicula").addEventListener("click", guardarPelicula);
    
    // ========== NUEVO: EVENTOS DE BÚSQUEDA Y FILTRADO ==========
    // Event listener para el buscador de películas
    document.querySelector("#inputBuscar").addEventListener("input", filtrarPeliculas);
    
    // Event listener para el selector de género
    document.querySelector("#selectGenero").addEventListener("change", filtrarPeliculas);
}

function login(e) {
    e.preventDefault();
    let user = document.querySelector("#inputUser").value;
    let password = document.querySelector("#inputPassword").value;

    if (USUARIOS[user] && USUARIOS[user] === password) {
        usuarioActual = user;
        localStorage.setItem("usuariologueado", JSON.stringify(user));
        mostrarDashboard();
        document.querySelector("#formLogin").reset();
    } else {
        alert("El usuario o contraseña no son validos");
    }
}

function mostrarDashboard() {
    document.querySelector("#loginSection").style.display = "none";
    document.querySelector("#btnEntrar").style.display = "none";
    document.querySelector("#dashboard").style.display = "block";
    document.querySelector("#btnSalir").style.display = "block";
    document.querySelector(".userLogged").textContent = usuarioActual;
    //Cargar peliculas
    cargarPeliculas();
}

function mostrarLogin() {
    document.querySelector("#loginSection").style.display = "flex";
    document.querySelector("#btnEntrar").style.display = "block";
    document.querySelector("#dashboard").style.display = "none";
    document.querySelector("#btnSalir").style.display = "none";
}

function logout() {
    let confirmar = confirm("¿Deseas cerrar sesión?");
    if (confirmar) {
        usuarioActual = null;
        localStorage.removeItem("usuariologueado");
        mostrarLogin();
        document.querySelector("#formLogin").reset();
    }
}

function register(e) {
    e.preventDefault();
    let nombre = document.querySelector("#inputNombre").value.trim();
    let email = document.querySelector("#inputEmail").value.trim();
    let usuario = document.querySelector("#inputUserReg").value.trim();
    let password = document.querySelector("#inputPasswordReg").value.trim();
    let confirmPassword = document.querySelector("#inputConfirmPassword").value.trim();

    //Validaciones de longitud primero
    if (usuario.length < 4) {
        alert("El nombre de usuario debe tener al menos 4 caracteres");
        return;
    }

    if (password.length < 6) {
        alert("La contraseña debe tener al menos 6 caracteres");
        return;
    }

    if (password !== confirmPassword) {
        alert("Las contraseñas no coinciden");
        return;
    }

    //Validaciones de campos completos
    if (nombre && email && usuario && password && confirmPassword) {
        if (USUARIOS[usuario]) {
            //Verificar si el usuario ya existe
            alert("El nombre de usuario ya existe, por favor elige otro");
            return;
        }

        USUARIOS[usuario] = password; // Agregar usuario a la lista 
        //Guardar en localStorage
        let usuariosRegistrados = JSON.parse(localStorage.getItem("usuariosRegistrados")) || {};
        usuariosRegistrados[usuario] = password;
        localStorage.setItem("usuariosRegistrados", JSON.stringify(usuariosRegistrados));

        //Exito
        alert("Usuario " + usuario + " registrado con éxito, inicia sesion");

        //Limpiar formulario
        document.querySelector("#formRegister").reset();
        document.querySelector("#login-tab").click();
    } else {
        alert("Por favor completa todos los campos");
        return;
    }
}

//============== PELICULAS DE EJEMPLO ==============//
function cargarDatosEjemplo() {
    let peliculasEjemplo = [
        {
            id: 1,
            titulo: "Inception",
            genero: "Ciencia Ficción",
            director: "Christopher Nolan",
            ano: 2010,
            calificacion: 8.8,
            descripcion: "Un ladrón que roba secretos a través del uso de la tecnología de compartir sueños es dado la tarea inversa de plantar una idea en la mente de un CEO.",
            imagen: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_FMjpg_UX1000_.jpg"
        },
        {
            id: 2,
            titulo: "The Dark Knight",
            genero: "Acción",
            director: "Christopher Nolan",
            ano: 2008,
            calificacion: 9.0,
            descripcion: "Batman enfrenta a un villano llamado el Joker, quien busca destruir Gotham City.",
            imagen: "https://play-lh.googleusercontent.com/auIs5tjWlLYaFPGClZOJ7m5YVbnX6uBvz0X02r8TkwFKdzE53ww2MqWSS9gU0YNqoYwvpg",
            fecha: new Date()
        },
        {
            id: 3,
            titulo: "Forrest Gump",
            genero: "Drama",
            director: "Robert Zemeckis",
            ano: 1994,
            calificacion: 8.8,
            descripcion: "La historia de un hombre con un coeficiente intelectual bajo que presencia y a veces influye en algunos de los eventos más importantes de la historia de Estados Unidos en el siglo XX.",
            imagen: "https://m.media-amazon.com/images/M/MV5BNDYwNzVjMTItZmU5YS00YjQ5LTljYjgtMjY2NDVmYWMyNWFmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
            fecha: new Date()
        }
    ];

    //Guardar en localStorage
    localStorage.setItem("peliculas", JSON.stringify(peliculasEjemplo));
}

//============== Cargar peliculas de ejemplo ==============//
function cargarPeliculas() {
    let peliculas = localStorage.getItem("peliculas");
    peliculasGlobales = peliculas ? JSON.parse(peliculas) : [];

    //Mostrar en el grid las peliculas
    renderizarGrid(peliculasGlobales);
    renderizarSlider();
}

//============== Renderizar peliculas ==============//
function renderizarGrid(pelis) {
    let grid = document.querySelector("#gridPeliculas");
    let sinResultados = document.querySelector("#sinResultados");

    if (pelis.length === 0) {
        grid.innerHTML = "";
        sinResultados.style.display = "block";
        return;
    }

    sinResultados.style.display = "none";
    grid.innerHTML = pelis.map(p =>
        `
            <div class="movie-card">
                <img src="${p.imagen}" class="movie-image" alt="${p.titulo}" onerror="this.src = 'https://t4.ftcdn.net/jpg/06/57/37/01/360_F_657370150_pdNeG5pjI976ZasVbKN9VqH1rfoykdYU.jpg'">
                <div class="movie-content">
                    <h5 class="movie-title">${p.titulo}</h5>
                    <span class="movie-genero">${p.genero}</span>
                    <div class="movie-meta">${p.ano} - ${p.director}</div>
                    <div class="movie-rating">⭐${p.calificacion}/10</div>
                    <div class="movie-description">${p.descripcion}</div>
                    <div class="movie-actions">
                        <button class="btn btn-info btn-sm" onclick="verDetalles(${p.id})">
                            <i class="bi bi-eye"></i> Ver
                        </button>
                        <button class="btn btn-warning btn-sm" onclick="editarPelicula(${p.id})">
                            <i class="bi bi-pencil"></i> Editar
                        </button>
                        <button class="btn btn-danger btn-sm" onclick="eliminarPelicula(${p.id})">
                            <i class="bi bi-trash"></i> Eliminar
                        </button>
                    </div>
                </div>
            </div>
        `
    ).join("");
}

//============== NUEVA FUNCIÓN: FILTRAR PELÍCULAS ==============//
/**
 * Filtra las películas según el texto de búsqueda y el género seleccionado
 * Obtiene los valores de los inputs, filtra el array de películas y renderiza los resultados
 */
function filtrarPeliculas() {
    // Obtener valores de los filtros
    let textoBusqueda = document.querySelector("#inputBuscar").value.toLowerCase().trim();
    let generoSeleccionado = document.querySelector("#selectGenero").value;

    // Filtrar películas desde localStorage
    let peliculasFiltradas = peliculasGlobales.filter(pelicula => {
        // Filtro por texto de búsqueda (título)
        let coincideTitulo = pelicula.titulo.toLowerCase().includes(textoBusqueda);

        // Filtro por género
        let coincideGenero = generoSeleccionado === "" || pelicula.genero === generoSeleccionado;

        // Retornar solo si cumple ambas condiciones
        return coincideTitulo && coincideGenero;
    });

    // Renderizar las películas filtradas
    renderizarGrid(peliculasFiltradas);
}

//============== Agregar o editar pelicula ==============//
function guardarPelicula() {
    //Obtener los datos del formulario
    let titulo = document.querySelector("#inputTitulo").value;
    let genero = document.querySelector("#inputGenero").value;
    let director = document.querySelector("#inputDirector").value;
    let ano = document.querySelector("#inputAno").value;
    let calificacion = document.querySelector("#inputCalificacion").value;
    let descripcion = document.querySelector("#inputDescripcion").value;
    let imagen = document.querySelector("#inputImagen").value;

    //Validar si estamos editando o agregando una nueva pelicula
    if (peliculaEnEdiccion) {
        //editando pelicula
        //buscar pelicula en el array de peliculas
        let index = peliculasGlobales.findIndex((p) => p.id === peliculaEnEdiccion.id);
        //Si si encontro pelicula se guarda en el local storage
        if (index !== -1) {
            peliculasGlobales[index] = {
                ...peliculasGlobales[index], // copiar informacion de pelicula
                titulo, genero, director, ano, calificacion, descripcion, imagen
            }
            alert("Pelicula actualizada con éxito");
        }
    } else {
        //agregando nueva pelicula
        //crear objeto para guardar los datos de la nueva pelicula
        let nuevaPelicula = {
            id: Date.now(),
            titulo, genero, director, ano, calificacion, descripcion, imagen,
            fecha: new Date()
        }
        //Agregar pelicula a lista de peliculas
        peliculasGlobales.unshift(nuevaPelicula);
        alert("Pelicula agregada con éxito");
    }
    
    //Agregar pelicula en localStorage
    localStorage.setItem("peliculas", JSON.stringify(peliculasGlobales));
    
    //Limpiar variable de edición
    peliculaEnEdiccion = null;
    
    //Cargar pelicula en el dashboard
    cargarPeliculas();

    //cerrar o esconder modal
    bootstrap.Modal.getInstance(document.querySelector("#modalAdd")).hide();
    
    //borrar los datos del modal
    document.querySelector("#formPelicula").reset();
    
    //Restaurar título del modal
    document.querySelector("#modalAddLabel").textContent = "Agregar Película";
}

function editarPelicula(id) {
    //Encontrar la pelicula para editarla
    let pelicula = peliculasGlobales.find((p) => p.id === id);

    //Si se encontro pelicula, llenamos el formulario
    if (pelicula) {
        peliculaEnEdiccion = pelicula; // Actualizar la variable global
        //Llenar los campos del formulario
        document.querySelector("#inputTitulo").value = pelicula.titulo;
        document.querySelector("#inputGenero").value = pelicula.genero;
        document.querySelector("#inputDirector").value = pelicula.director;
        document.querySelector("#inputAno").value = pelicula.ano;
        document.querySelector("#inputCalificacion").value = pelicula.calificacion;
        document.querySelector("#inputDescripcion").value = pelicula.descripcion;
        document.querySelector("#inputImagen").value = pelicula.imagen;
        document.querySelector("#modalAddLabel").textContent = "Editar Película";

        //Mostrar modal
        let modal = new bootstrap.Modal(document.querySelector("#modalAdd"));
        modal.show();
    }
}

//eliminar pelicula
function eliminarPelicula(id) {
    //confirmar si desea eliminar la pelicula
    let confirmar = confirm("¿Deseas eliminar esta película?");
    if (confirmar) {
        //Buscar o filtrar las peliculas que no tengan el id
        peliculasGlobales = peliculasGlobales.filter((p) => p.id !== id);
        //guardar las peliculas en el localStorage
        localStorage.setItem("peliculas", JSON.stringify(peliculasGlobales));
        //actualizar el dashboard
        cargarPeliculas();
        //mostrar confirmacion de eliminacion
        alert("Pelicula eliminada con éxito");
    }
}

//ver detalles de la pelicula
function verDetalles(id) {
    //encontrar la pelicula para mostrar sus detalles
    let pelicula = peliculasGlobales.find((p) => p.id === id);

    //Si la encontro
    if (pelicula) {
        document.querySelector("#detallesTitulo").textContent = pelicula.titulo;
        document.querySelector("#detallesGenero").textContent = pelicula.genero;
        document.querySelector("#detallesDirector").textContent = pelicula.director;
        document.querySelector("#detallesAno").textContent = pelicula.ano;
        document.querySelector("#detallesCalificacion").textContent = pelicula.calificacion;
        document.querySelector("#detallesDescripcion").textContent = pelicula.descripcion;
        document.querySelector("#detallesImagen").src = pelicula.imagen;

        //Mostrar modal
        let modal = new bootstrap.Modal(document.querySelector("#modalDetalles"));
        modal.show();
    }
}

//Funcion para renderizar slider
function renderizarSlider() {
    let carousel = document.querySelector("#carouselMovies");
    carousel.innerHTML = "";
    //mostrar peliculas recientes
    let recientes = peliculasGlobales.slice(0, 5);
    recientes.forEach(p => {
        let card = document.createElement("div");
        card.className = "slider-movie-card";
        card.innerHTML =
            `
                <img src="${p.imagen}" alt="${p.titulo}" onerror="this.src = 'https://t4.ftcdn.net/jpg/06/57/37/01/360_F_657370150_pdNeG5pjI976ZasVbKN9VqH1rfoykdYU.jpg'">
                <div class="slider-movie-info">
                    <h6>${p.titulo}</h6>
                    <small class="text-muted">${p.ano}</small>
                </div>
            `;
        card.addEventListener("click", () => verDetalles(p.id));
        carousel.appendChild(card);
    });
}

//Movimiento de scroll
function scrollSlider(direccion) {
    let slider = document.querySelector("#carouselMovies");
    let scroll = 200;
    slider.scrollBy({
        left: direccion * scroll,
        behavior: "smooth"
    });
}
    