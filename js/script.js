document.addEventListener("DOMContentLoaded", () => {
  // --- Contenedores Principales de cada "Página" ---
  const loginPage = document.getElementById("login-page");
  const homePage = document.getElementById("home-page");
  const laptopsPage = document.getElementById("laptops-page");
  const computadoresPage = document.getElementById("computadores-page");
  const salasPage = document.getElementById("salas-page");
  const perfilPage = document.getElementById("perfil-page");
  const reservasPage = document.getElementById("reservas-page");

  // Array con todas las páginas
  const allPages = [
    loginPage,
    homePage,
    laptopsPage,
    computadoresPage,
    salasPage,
    perfilPage,
    reservasPage,
  ].filter((page) => page !== null);

  // --- Elementos de la página de Login ---
  const initialView = document.getElementById("initial-view");
  const loginView = document.getElementById("login-view");
  const showLoginBtn = document.getElementById("show-login-btn");
  const backArrow = document.getElementById("back-arrow");
  const accederBtn = document.getElementById("acceder-btn");

  // --- Elementos de Navegación ---
  const navLinks = document.querySelectorAll(".nav-link");

  // --- Elementos del Menú de Perfil ---
  const profileToggles = document.querySelectorAll(".user-profile");
  const logoutBtns = document.querySelectorAll(".logout-btn");

  // ---Función para ocultar todas las páginas principales---
  const hideAllPages = () => {
    allPages.forEach((page) => {
      page.classList.add("hidden");
    });
  };

  // --- Lógica de Navegación del Menú Principal ---
  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const targetId = link.getAttribute("data-target");
      const targetPage = document.getElementById(targetId);

      if (targetPage) {
        hideAllPages();
        targetPage.classList.remove("hidden");
      }
    });
  });

  // --- Lógica específica de la Página de Login ---
  if (showLoginBtn) {
    showLoginBtn.addEventListener("click", () => {
      initialView.classList.add("hidden");
      loginView.classList.remove("hidden");
    });
  }

  if (backArrow) {
    backArrow.addEventListener("click", (event) => {
      event.preventDefault();
      initialView.classList.remove("hidden");
      loginView.classList.add("hidden");
    });
  }

  if (accederBtn) {
    accederBtn.addEventListener("click", () => {
      hideAllPages();
      if (homePage) homePage.classList.remove("hidden");
    });
  }

  // --- LÓGICA DEL MENÚ DE PERFIL ---

  // Función para cerrar todos los menús desplegables
  const closeAllDropdowns = () => {
    document.querySelectorAll(".profile-dropdown").forEach((menu) => {
      menu.classList.add("hidden");
    });
  };

  // Muestra/oculta el menú correspondiente al perfil al hacer click
  profileToggles.forEach((toggle) => {
    toggle.addEventListener("click", (event) => {
      event.stopPropagation();
      const currentMenu = toggle.querySelector(".profile-dropdown");

      // Si el menú actual ya está abierto, lo cerramos. Si no, cerramos los demás y abrimos éste.
      if (currentMenu.classList.contains("hidden")) {
        closeAllDropdowns();
        currentMenu.classList.remove("hidden");
      } else {
        closeAllDropdowns();
      }
    });
  });

  // Cierra cualquier menú abierto si se hace clic en cualquier otro lugar de la página
  document.addEventListener("click", () => {
    closeAllDropdowns();
  });

  // Lógica para TODOS los botones "Cerrar sesión"
  logoutBtns.forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.preventDefault();

      hideAllPages();

      if (loginPage) {
        loginPage.classList.remove("hidden");

        if (initialView && loginView) {
          initialView.classList.remove("hidden");
          loginView.classList.add("hidden");
        }
      }
    });
  });

  // --- LÓGICA PARA EL BOTÓN DE RESERVAR ---

  // Seleccionamos TODOS los botones de reservar de todas las páginas
  const allReserveBtns = document.querySelectorAll(".reserve-btn");

  // A cada botón le añadimos un escuchador de eventos
  allReserveBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Solo mostramos la alerta si el botón está habilitado
      if (!btn.disabled) {
        alert("¡Reserva realizada con éxito!");
        // Ocultamos todas las páginas
        hideAllPages();
        // Mostramos la página de reservas
        reservasPage.classList.remove("hidden");
      }
    });
  });

  // --- LÓGICA PARA EL HEADER INTELIGENTE (OCULTAR AL HACER SCROLL) ---

  // Guardamos la última posición del scroll para poder compararla
  let lastScrollY = window.scrollY;
  // Seleccionamos TODOS los headers de todas las páginas
  const allMainHeaders = document.querySelectorAll(".main-header");

  // "Escuchamos" cada vez que el usuario hace scroll
  window.addEventListener("scroll", () => {
    const currentScrollY = window.scrollY;

    // Si la posición actual es mayor que la anterior, estamos bajando
    if (currentScrollY > lastScrollY) {
      // Scrolleando hacia abajo: ocultamos los headers
      allMainHeaders.forEach((header) => header.classList.add("header-hidden"));
    } else {
      // Scrolleando hacia arriba: mostramos los headers
      allMainHeaders.forEach((header) =>
        header.classList.remove("header-hidden")
      );
    }

    // Actualizamos la última posición del scroll
    lastScrollY = currentScrollY;
  });

  // Iteramos sobre cada PÁGINA de reserva para aplicar la lógica
  document
    .querySelectorAll("#laptops-page, #computadores-page, #salas-page")
    .forEach((page) => {
      // 1. OBTENEMOS LOS ELEMENTOS DENTRO DE LA PÁGINA ACTUAL
      const steps = page.querySelectorAll(".process-step");
      const reserveBtn = page.querySelector(".reserve-btn");

      if (steps.length === 0 || !reserveBtn) return;

      // 2. FUNCIÓN PARA ACTUALIZAR EL ESTADO DE LOS PASOS
      const updateStepStatus = () => {
        let isNextStepEnabled = true; // Variable para saber si el siguiente paso debe activarse

        steps.forEach((step, index) => {
          // Decidimos si el paso actual debe estar habilitado
          if (isNextStepEnabled) {
            step.classList.remove("is-disabled");
            step
              .querySelectorAll("input")
              .forEach((input) => (input.disabled = false));
          } else {
            step.classList.add("is-disabled");
            step
              .querySelectorAll("input")
              .forEach((input) => (input.disabled = true));
          }

          // Verificamos si el paso actual ya se completó para decidir sobre el siguiente
          let isCurrentStepCompleted = false;
          step.querySelectorAll("input").forEach((input) => {
            if (
              (input.type === "radio" && input.checked) ||
              (input.type === "text" && input.value !== "")
            ) {
              isCurrentStepCompleted = true;
            }
          });

          // Si el paso actual no se ha completado, el siguiente no se debe habilitar
          if (!isCurrentStepCompleted) {
            isNextStepEnabled = false;
          }
        });

        // El botón de reservar se activa solo si el último paso está completo
        reserveBtn.disabled = !isNextStepEnabled;
      };

      // 3. AÑADIMOS EVENT LISTENERS A LOS INPUTS DE TIPO RADIO
      page.querySelectorAll('input[type="radio"]').forEach((radio) => {
        radio.addEventListener("change", updateStepStatus);
      });

      // 4. CONFIGURAMOS FLATPICKR PARA LA FECHA Y HORA
      const datePickerInput = page.querySelector(".date-picker");
      const timePickerInput = page.querySelector(".time-picker");

      if (datePickerInput && timePickerInput) {
        const timePicker = flatpickr(timePickerInput, {
          enableTime: true,
          noCalendar: true,
          dateFormat: "h:i K",
          minTime: "06:10",
          maxTime: "20:30",
          minuteIncrement: 10,
          onChange: updateStepStatus, // Llama a la función al cambiar la hora
        });

        flatpickr(datePickerInput, {
          minDate: new Date().fp_incr(1),
          dateFormat: "d-m-Y",
          onChange: function () {
            updateStepStatus(); // Llama a la función al cambiar la fecha
            timePicker.open(); // Abrimos el selector de hora
          },
        });
      }

      // 5. ESTADO INICIAL: LLAMAMOS A LA FUNCIÓN AL PRINCIPIO
      updateStepStatus();
    });
});
