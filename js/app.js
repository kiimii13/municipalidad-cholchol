/* ===================================================== */
/* VARIABLES GLOBALES */
/* ===================================================== */

const contactForm = document.getElementById("contactForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const messageError = document.getElementById("messageError");

const formSuccessMessage = document.getElementById("formSuccessMessage");

const loadMoreBtn = document.getElementById("loadMoreBtn");
const newsContainer = document.getElementById("newsContainer");

const navbar = document.querySelector(".navbar");


/* ===================================================== */
/* EVENTO 1 */
/* VALIDACION NOMBRE EN TIEMPO REAL */
/* ===================================================== */

nameInput.addEventListener("input", () => {

    if (nameInput.value.trim() === "") {

        nameError.textContent = "Ingrese su nombre";
        nameInput.style.borderColor = "#dc3545";

    } else {

        nameError.textContent = "";
        nameInput.style.borderColor = "#198754";

    }

});


/* ===================================================== */
/* EVENTO 2 */
/* VALIDACION EMAIL EN TIEMPO REAL */
/* ===================================================== */

emailInput.addEventListener("input", () => {

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailInput.value.trim() === "") {

        emailError.textContent = "Ingrese su correo electrónico";
        emailInput.style.borderColor = "#dc3545";

    } else if (!emailPattern.test(emailInput.value)) {

        emailError.textContent = "Ingrese un correo válido";
        emailInput.style.borderColor = "#dc3545";

    } else {

        emailError.textContent = "";
        emailInput.style.borderColor = "#198754";

    }

});


/* ===================================================== */
/* EVENTO 3 */
/* VALIDACION MENSAJE EN TIEMPO REAL */
/* ===================================================== */

messageInput.addEventListener("input", () => {

    if (messageInput.value.trim() === "") {

        messageError.textContent = "Ingrese un mensaje";
        messageInput.style.borderColor = "#dc3545";

    } else {

        messageError.textContent = "";
        messageInput.style.borderColor = "#198754";

    }

});


/* ===================================================== */
/* EVENTO 4 */
/* ENVIO FORMULARIO */
/* ===================================================== */

contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    let formIsValid = true;


    /* VALIDAR NOMBRE */

    if (nameInput.value.trim() === "") {

        nameError.textContent = "El nombre es obligatorio";
        nameInput.style.borderColor = "#dc3545";

        formIsValid = false;

    }


    /* VALIDAR EMAIL */

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(emailInput.value)) {

        emailError.textContent = "Correo electrónico inválido";
        emailInput.style.borderColor = "#dc3545";

        formIsValid = false;

    }


    /* VALIDAR MENSAJE */

    if (messageInput.value.trim() === "") {

        messageError.textContent = "El mensaje es obligatorio";
        messageInput.style.borderColor = "#dc3545";

        formIsValid = false;

    }


    /* SI TODO ESTA CORRECTO */

    if (formIsValid) {

        formSuccessMessage.textContent =
            "Mensaje enviado correctamente";

        formSuccessMessage.style.color = "#198754";


        /* LIMPIAR FORMULARIO */

        contactForm.reset();

        nameInput.style.borderColor = "#ced4da";
        emailInput.style.borderColor = "#ced4da";
        messageInput.style.borderColor = "#ced4da";

    }

});


/* ===================================================== */
/* EVENTO 5 */
/* CARGAR MAS NOTICIAS */
/* ===================================================== */

loadMoreBtn.addEventListener("click", () => {

    /* CREAR CONTENIDO */

    const newNews = `

        <div class="col-lg-4 col-md-6">

            <article class="news-card h-100">

                <img src="https://picsum.photos/600/400?random=8"
                     class="img-fluid"
                     alt="Nueva noticia">

                <div class="news-content">

                    <span class="news-date">
                        10 Mayo 2026
                    </span>

                    <h3>
                        Nuevos proyectos comunitarios
                    </h3>

                    <p>
                        La municipalidad anunció nuevas iniciativas
                        para mejorar espacios públicos.
                    </p>

                    <a href="#" class="btn btn-outline-primary">
                        Leer más
                    </a>

                </div>

            </article>

        </div>

    `;


    /* AGREGAR AL DOM */

    newsContainer.innerHTML += newNews;


    /* CAMBIAR TEXTO BOTON */

    loadMoreBtn.textContent = "Más noticias cargadas";


});


/* ===================================================== */
/* EVENTO 6 */
/* CAMBIO NAVBAR AL HACER SCROLL */
/* ===================================================== */

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.classList.add("shadow");

    } else {

        navbar.classList.remove("shadow");

    }

});


/* ===================================================== */
/* EVENTO 7 */
/* EFECTO HOVER DINAMICO EN CARDS */
/* ===================================================== */

const accessCards = document.querySelectorAll(".access-card");


accessCards.forEach((card) => {

    card.addEventListener("mouseover", () => {

        card.style.backgroundColor = "#f8fbff";

    });


    card.addEventListener("mouseout", () => {

        card.style.backgroundColor = "#ffffff";

    });

});


/* ===================================================== */
/* EVENTO 8 */
/* SCROLL SUAVE BOTON HERO */
/* ===================================================== */

const heroButton = document.querySelector(".hero-buttons .btn-primary");


heroButton.addEventListener("click", (event) => {

    event.preventDefault();

    const targetSection = document.querySelector("#tramites");

    targetSection.scrollIntoView({

        behavior: "smooth"

    });

});