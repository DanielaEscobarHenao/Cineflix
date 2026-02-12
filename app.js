//----- variables globales -----//
let USUARIOS = {
    admin: "admin123",
    user: "1234",
    demo: "demo"
};
let usuarioActual = null;
let peliculasGlobales = [];
let peliculaEnEdicion = null;


//----- INICIALIZACIÓN DE LA APP -----//
document.addEventListener("DOMContentLoaded", () => {
    inicializarApp(); //Cargar aplicación //
    eventos();//Cargar eventos//
});

function inicializarApp() {

    // Cargar usuarios registrados en localStorage
    cargarUsuariosRegistrados();

    // Verificar si hay un usuario logueado en el almacenamiento local
    let userLogged = localStorage.getItem("usuarioLogueado");
    if (userLogged) {
        usuarioActual = JSON.parse(userLogged);
        mostrarDashboard();
    }

    // Cargar datos de ejemplo la primera vez//
    if (!localStorage.getItem("peliculas")) {
        cargarDatosEjemplo();
     }
    
}

function cargarUsuariosRegistrados() {
    // Obtener usuarios registrados de localStorage y agregarlos a la variable USUARIOS

    let usuariosRegistrados = JSON.parse(localStorage.getItem("usuariosRegistrados")) || {};
    if (usuariosRegistrados) {
        Object.assign(USUARIOS, usuariosRegistrados);
}
}

//----- EVENTOS DEL USUARIO-----//
function eventos ()
{
    // Boton login
    document.querySelector("#formLogin").addEventListener("submit", login);
    // Boton logout
    document.querySelector("#btnSalir").addEventListener("click", logout);
    //Botn register
    document.querySelector("#formRegister").addEventListener("submit", register);
    //Botón guardar
   document.querySelector("#btnGuardarPelicula").addEventListener("click", guardarPelicula);


   // Filtro de películas y buscador
    const inputBuscar = document.querySelector("#inputBuscar");
    const selectGenero = document.querySelector("#selectGenero");
    if (inputBuscar) inputBuscar.addEventListener("input", filtrarPeliculas);
    if (selectGenero) selectGenero.addEventListener("change", filtrarPeliculas);
   
}
   


function login(e){
    e.preventDefault();
    let user = document.querySelector("#inputUser").value;
    let password = document.querySelector("#inputPassword").value;

    if (USUARIOS[user] && USUARIOS[user] === password) {
        usuarioActual = user;
        localStorage.setItem("usuarioLogueado", JSON.stringify(user));
        mostrarDashboard();
        document.querySelector("#formLogin").reset ();

    } else {
        alert("Usuario o contraseña incorrectos");
}
}

function mostrarDashboard() {
 document.querySelector("#loginSection").style.display = "none"; 
 document.querySelector("#btnEntrar").style.display = "none";
 document.querySelector("#mainContent").style.display = "block";
 document.querySelector("#btnSalir").style.display = "block";
 document.querySelector(".userLogged").textContent = usuarioActual;
 //Cargar películas 
 cargarPeliculas();
}

function mostrarLogin() {
    document.querySelector("#loginSection").style.display = "flex";
    document.querySelector("#btnEntrar").style.display = "block";
    document.querySelector("#mainContent").style.display = "none";
     document.querySelector("#btnSalir").style.display = "none";
}

function logout() {
    let confirmar = confirm("¿Deseas cerrar sesión?");
    if (confirmar) {
        usuarioActual = null;
        localStorage.removeItem("usuarioLogueado");
        mostrarLogin();
        document.querySelector("#formLogin").reset();
    }
}

function register(e){
    e.preventDefault();
    let nombre = document.querySelector("#inputNombre").value.trim();
    let email= document.querySelector("#inputEmail").value.trim();
    let usuario = document.querySelector("#inputUserReg").value.trim();
    let password = document.querySelector("#inputPasswordReg").value.trim();
    let confirmPassword = document.querySelector("#inputConfirmPassword").value.trim();

 //Validaciones

 if ( nombre && email && usuario && password && confirmPassword ) {
    //verificar si el usuario ya existe

    if (USUARIOS[usuario]) {
    alert("El nombre de usuario ya existe, por favor elige otro");
    return;
 }

    USUARIOS[usuario] = password; //Agregar usuario a la lista
    //Guardar en localStorage
    let usuariosRegistrados = JSON.parse(localStorage.getItem("usuariosRegistrados")) || {};
    usuariosRegistrados[usuario] = password;
    localStorage.setItem("usuariosRegistrados", JSON.stringify(usuariosRegistrados));

    //éxito
    alert("Registro exitoso, puedes iniciar sesión");

    //limpiar el formulario de registro//
    
    document.querySelector("#formRegister").reset();
    document.querySelector("#login-tab").click(); 

    
    } else {
    alert("Por favor, completa todos los campos");
    return;

} 

if (usuario.length < 6) {
    alert("El nombre de usuario debe tener al menos 6 caracteres");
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
 

}

//----- PELICULAS DE EJEMPLO -----//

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
            imagen: "https://www.nolanfans.com/images/posters/inception/p4xfull.jpg",
            fecha: new Date (),
        },

            {
            id: 2, 
            titulo: "La ladrona de libros",
            genero: "Ciencia Ficción",
            director: "Brian Percival",
            ano: 2013, 
            calificacion: 10,
            descripcion: "narra la inspiradora historia de una animosa y valerosa jovencita llamada Liesel, que transforma las vidas de todas las personas de su entorno cuando la envían a vivir con una familia de acogida en la Alemania de la II Guerra Mundial.",
            imagen: "https://www.lahiguera.net/cinemania/pelicula/6485/la_ladrona_de_libros-cartel-5338.jpg",
            fecha: new Date (),
        }

        ];

        // Guardar en localStorage //
        localStorage.setItem("peliculas", JSON.stringify(peliculasEjemplo));
    }
     
    //----- Cargar peliculas de ejemplo -----//
    function cargarPeliculas() {
        let pelicuas = localStorage.getItem("peliculas");
        peliculasGlobales = pelicuas ? JSON.parse(pelicuas) : [];
        //--Mostrar en el grid las películas--//
        renderizarGrid(peliculasGlobales);
        renderizarSlider();
        
    }

    //----- Renderizar peliculas -----//

    function renderizarGrid ( pelis ) {
        let grid = document.querySelector("#gridPeliculas");
        let sinResultados = document.querySelector("#sinResultados");

        if (pelis.length === 0) {
            grid.innerHTML = "";
            sinResultados.style.display = "block";
            return;
        }

        sinResultados.style.display = "none";
        grid.innerHTML = pelis.map( p =>   
        `
        <div class="col-md-6 col-lg-4 col-xl-3">
            <div class="movie-card">
                <img src="${p.imagen}" class="movie-image" onerror="this.src='https://as2.ftcdn.net/jpg/05/97/1000_F_597479556_7bbQ7t4Z8k3xbA1oHFHVdzIizWK1PdOo.jpg'">
                <div class="movie-content">
                <h5 class="movie-title">${p.titulo}</h5>
                <span class="movie-genero">${p.genero}</span>
                <div class="movie-meta"><b> ${p.ano}</b> - ${p.director} </div>
                <div class="movie-rating">⭐ ${p.calificacion}/10</div>
                <div class="movie-description">${p.descripcion}</div>
                <div class="movie-actions">
                    <button class="btn  btn-info" onclick="verDetalles(${p.id})">Ver Detalles</button>
                    <button class="btn  btn-warning" onclick="editarPelicula(${p.id})">Editar</button>
                    <button class="btn  btn-danger" onclick="eliminarPelicula(${p.id})">Eliminar</button>
                </div>
                </div>
                </div>
            </div>
            `
        ).join("");    

 }

       //----- Agregar o editar películas -----//
       function guardarPelicula() {
        //Obtener datos del formulario
        let titulo = document.querySelector("#inputTitulo").value.trim();
        let genero = document.querySelector("#inputGenero").value.trim();
        let director = document.querySelector("#inputDirector").value.trim();
        let ano = document.querySelector("#inputAno").value.trim();
        let calificacion = document.querySelector("#inputCalificacion").value.trim();
        let descripcion = document.querySelector("#inputDescripcion").value.trim();
        let imagen = document.querySelector("#inputImagen").value.trim();

        //Validar si estamos editando o agregando
        if (peliculaEnEdicion) {
            //Editar película existente
            //Buscar la película en el array de película
            let index = peliculasGlobales.findIndex(p => p.id === peliculaEnEdicion.id);
            //Si se encuentra, guardar en localstorage
            if( index  !== -1) 
            {
                peliculasGlobales[index] = {
                    ...peliculasGlobales[index],//Copiar información de película
                    titulo, genero, director, ano, calificacion, descripcion, imagen,
                    fecha: new Date() //Actualizar fecha de edición
                };
                alert("Pelicula actualizada con éxito");
            }

            } else {
            //Agregando una nueva película
            //Crear objeto para guardar los datos de la nueva película
            let nuevaPelicula = {
                id: Date.now(),
                titulo, genero, director, ano, calificacion, descripcion, imagen,
                 fecha: new Date()
        }  //Agregar a la lista global y guardar en localStorage
        peliculasGlobales.unshift(nuevaPelicula);
        alert("Pelicula agregada con éxito");   
    
    
    } 
     //Agregar película al localStorage
        localStorage.setItem("peliculas", JSON.stringify(peliculasGlobales));
        peliculaEnEdicion = null;
        //Limpiar variable de edición   
        //Cargar películas en el dashboard
        cargarPeliculas();


    //Cerrar o esconder el modal
    bootstrap.Modal.getInstance(document.querySelector("#modalPelicula")).hide();

    //Borrar los datos del modal
    document.querySelector("#formPelicula").reset();
}


    
function editarPelicula(id) {
    //Encontrar la película para editarla
    let pelicula = peliculasGlobales.find(p => p.id === id);

    //Si se encontraron, llenamos el formualario
    if (pelicula) {
        peliculaEnEdicion = pelicula; //Actualizar la variable global

        document.querySelector("#inputTitulo").value = pelicula.titulo;
        document.querySelector("#inputGenero").value = pelicula.genero;
        document.querySelector("#inputDirector").value = pelicula.director;
        document.querySelector("#inputAno").value = pelicula.ano;
        document.querySelector("#inputCalificacion").value = pelicula.calificacion;
        document.querySelector("#inputDescripcion").value = pelicula.descripcion;
        document.querySelector("#inputImagen").value = pelicula.imagen;
        document.querySelector("#modalTitulo").textContent = "Editar Película";

        //Mostrar el modal
        let modal = new bootstrap.Modal(document.querySelector("#modalPelicula"));
        modal.show();
        }
    }
    
    
    //Eliminar película
    function eliminarPelicula( id ) {
        //Conformar si desea eliminar película
        let confirmar = confirm("¿Deseas eliminar esta película?");
        if (confirmar) {
            //Filtrar la película que no coincida el id
            peliculasGlobales = peliculasGlobales.filter(p => p.id !== id);
            //Guardar las películas restantes en localStorage
            localStorage.setItem("peliculas", JSON.stringify(peliculasGlobales));
            //Actualizar el dashboard
            cargarPeliculas();
            //Mostrar comnfirmación de eliminación
             alert("Se ha eliminado correctamente");
        }
    }

    //Ver detalles
    function  verDetalles(id) {
        //Encontrar la película para mostrar detalles
        let pelicula = peliculasGlobales.find(p => p.id === id);
        //Si se encuentra
        if (pelicula) {
            //Llenar el modal con los detalles de la película
            document.querySelector("#detallesTitulo").textContent = pelicula.titulo;
            document.querySelector("#detallesGenero").textContent = `Género: ${pelicula.genero}`;
            document.querySelector("#detallesDirector").textContent = `Director: ${pelicula.director}`;
            document.querySelector("#detallesAno").textContent = `Año: ${pelicula.ano}`;
            document.querySelector("#detallesCalificacion").textContent = `Calificación: ⭐ ${pelicula.calificacion}/10`;
            document.querySelector("#detallesDescripcion").textContent = pelicula.descripcion;
            document.querySelector("#detallesImagen").src = pelicula.imagen;

        //Mostrar el modal
        let modal = new bootstrap.Modal(document.querySelector("#modalDetalles"));
        modal.show();
    }
    }

    //Función para renderizar slider
    function renderizarSlider(listaPeliculas = peliculasGlobales) {
        let carrusel = document.querySelector("#carouselMovies");
        carrusel.innerHTML = "";
        //Mostrar películas recientes
        let recientes = listaPeliculas.slice(0, 5);
        recientes.forEach(p => {
            let card = document.createElement("div");
            card.className = "slider-movie-card";
            card.innerHTML = `
            <img src="${p.imagen}"onerror="this.src='https://as2.ftcdn.net/jpg/05/97/1000_F_597479556_7bbQ7t4Z8k3xbA1oHFHVdzIizWK1PdOo.jpg'">
            <div class="slider-movie-info">
            <h6>${p.titulo}</h6>
            <small class="text-muted">${p.ano} </small>
            </div>
            `;
            card.addEventListener("click", () => verDetalles(p.id));
            carrusel.appendChild(card);

        })   
     }

    //Movimiento del scroll
    function scrollSlider(direccion){
        let slider = document.querySelector("#carouselMovies");
        let scroll = 200;
        slider.scrollBy({
            left: direccion * scroll,
            behavior: "smooth"
            }
        )
    }

    function filtrarPeliculas() {
    let q = (document.querySelector("#inputBuscar")?.value || "").toLowerCase().trim();
    let genero = document.querySelector("#selectGenero")?.value || "";
    let filtradas = peliculasGlobales.filter(p => {
        let text = `${p.titulo} ${p.director} ${p.descripcion}`.toLowerCase();
        let matchesQ = !q || text.includes(q);
        let matchesGenero = !genero || p.genero === genero;
        return matchesQ && matchesGenero;
    });
    renderizarGrid(filtradas);
    renderizarSlider(filtradas);
}