document.addEventListener("DOMContentLoaded", () => {
  // --- Mobile Menu Logic ---
  const headers = document.querySelectorAll("header");
  headers.forEach((header) => {
    const nav = header.querySelector("nav");
    if (!nav) return;

    // Container holding the navigation and CTA
    const flexContainer = nav.parentElement;

    // Create mobile menu button if it doesn't exist
    if (!header.querySelector(".mobile-menu-btn")) {
      const mobileBtn = document.createElement("button");
      mobileBtn.className =
        "mobile-menu-btn md:hidden p-2 text-slate-600 dark:text-slate-300 ml-4";
      mobileBtn.innerHTML =
        '<span class="material-symbols-outlined">menu</span>';

      // Add mobile menu button to the flex container
      if (flexContainer) {
        flexContainer.appendChild(mobileBtn);
      }

      // Also create a mobile nav overlay
      const mobileNav = document.createElement("div");
      mobileNav.className =
        "fixed inset-0 z-[100] bg-white dark:bg-slate-900 hidden flex-col p-6 items-center justify-center gap-8";

      // Clone links
      const links = nav.querySelectorAll("a");
      links.forEach((link) => {
        const clonedLink = link.cloneNode(true);
        clonedLink.className =
          "text-xl font-bold text-slate-900 dark:text-white hover:text-primary";
        mobileNav.appendChild(clonedLink);
      });

      // Close button
      const closeBtn = document.createElement("button");
      closeBtn.className =
        "absolute top-6 right-6 p-2 text-slate-600 dark:text-slate-300";
      closeBtn.innerHTML =
        '<span class="material-symbols-outlined text-3xl">close</span>';
      mobileNav.appendChild(closeBtn);

      document.body.appendChild(mobileNav);

      mobileBtn.addEventListener("click", () => {
        mobileNav.classList.remove("hidden");
        mobileNav.classList.add("flex");
        document.body.style.overflow = "hidden";
      });

      closeBtn.addEventListener("click", () => {
        mobileNav.classList.add("hidden");
        mobileNav.classList.remove("flex");
        document.body.style.overflow = "";
      });

      // Close when clicking a link
      mobileNav.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
          closeBtn.click();
        });
      });
    }
  });

  // --- Dynamic Calendar logic for reserva.html ---
  const calendarGrid = document.getElementById("calendar-grid");
  if (calendarGrid) {
    const monthYearText = document.getElementById("calendar-month-year");
    const prevMonthBtn = document.getElementById("prev-month");
    const nextMonthBtn = document.getElementById("next-month");
    const selectedDateText = document.getElementById("selected-date-text");

    let currentDate = new Date();
    // Default selected date to tomorrow to always have an available date during tests
    let selectedDate = new Date();
    selectedDate.setDate(selectedDate.getDate() + 1);

    const months = [
      "Enero",
      "Febrero",
      "Marzo",
      "Abril",
      "Mayo",
      "Junio",
      "Julio",
      "Agosto",
      "Septiembre",
      "Octubre",
      "Noviembre",
      "Diciembre",
    ];

    function renderCalendar() {
      // Clear previous days but keep the 7 day headers
      const dayHeaders = Array.from(calendarGrid.children).slice(0, 7);
      calendarGrid.innerHTML = "";
      dayHeaders.forEach((header) => calendarGrid.appendChild(header));

      const year = currentDate.getFullYear();
      const month = currentDate.getMonth();

      monthYearText.textContent = `${months[month]} ${year}`;

      const firstDayOfMonth = new Date(year, month, 1).getDay();
      const daysInMonth = new Date(year, month + 1, 0).getDate();

      const today = new Date();
      today.setHours(0, 0, 0, 0);

      // Empty slots for previous month
      for (let i = 0; i < firstDayOfMonth; i++) {
        const emptyDiv = document.createElement("div");
        emptyDiv.className = "h-12";
        calendarGrid.appendChild(emptyDiv);
      }

      // Days of the current month
      for (let day = 1; day <= daysInMonth; day++) {
        const dateOfButton = new Date(year, month, day);
        dateOfButton.setHours(0, 0, 0, 0);

        const button = document.createElement("button");
        button.type = "button";

        let isPast = dateOfButton < today;

        if (isPast) {
          button.className =
            "h-12 flex items-center justify-center rounded-lg text-slate-400 cursor-not-allowed";
          button.disabled = true;
        } else {
          // Check if selected
          let isSelected =
            selectedDate &&
            selectedDate.getDate() === day &&
            selectedDate.getMonth() === month &&
            selectedDate.getFullYear() === year;

          if (isSelected) {
            button.className =
              "h-12 flex items-center justify-center rounded-lg bg-primary text-white font-bold shadow-lg shadow-primary/30 transition-all";
          } else {
            button.className =
              "h-12 flex items-center justify-center rounded-lg text-slate-900 dark:text-slate-200 hover:bg-primary/10 transition-colors";
          }

          button.addEventListener("click", (e) => {
            e.preventDefault();
            selectedDate = new Date(year, month, day);
            renderCalendar(); // Re-render to update classes
          });
        }
        button.textContent = day;
        calendarGrid.appendChild(button);
      }

      // Default text update on initial load
      if (
        selectedDate &&
        selectedDate.getMonth() === month &&
        selectedDate.getFullYear() === year
      ) {
        selectedDateText.textContent = `Horarios Disponibles para el ${selectedDate.getDate()} de ${months[selectedDate.getMonth()].substring(0, 3)}.`;
      } else {
        selectedDateText.textContent = `Seleccione un día del mes`;
      }
    }

    // Initialize
    renderCalendar();

    // Event listeners for month navigation
    prevMonthBtn.addEventListener("click", (e) => {
      e.preventDefault();
      currentDate.setMonth(currentDate.getMonth() - 1);
      renderCalendar();
    });

    nextMonthBtn.addEventListener("click", (e) => {
      e.preventDefault();
      currentDate.setMonth(currentDate.getMonth() + 1);
      renderCalendar();
    });
  }

  // --- Time slots logic for reserva.html ---
  const timeButtons = document.querySelectorAll(".grid-cols-3 button");
  timeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      timeButtons.forEach((b) => {
        b.className =
          "py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium hover:border-primary hover:text-primary transition-all";
      });
      btn.className =
        "py-2 border border-primary bg-primary/10 text-primary rounded-lg text-sm font-bold";
    });
  });

  // --- Form submission mockup for reserva.html ---
  const form = document.querySelector("form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      // Basic validation check
      const inputs = form.querySelectorAll("input[required], select[required]");
      let valid = true;
      inputs.forEach((input) => {
        if (!input.value) valid = false;
      });

      const btn = form.querySelector('button[type="submit"]');
      const originalText = btn.innerHTML;

      btn.innerHTML =
        '<span class="material-symbols-outlined animate-spin">sync</span> Procesando...';
      btn.disabled = true;

      setTimeout(() => {
        alert(
          "¡Reserva confirmada con éxito! Recibirás un SMS pronto con los detalles.",
        );
        btn.innerHTML = originalText;
        btn.disabled = false;
        form.reset();
      }, 1000);
    });
  }

  // --- Scroll Entrance Animations ---
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.15,
  };

  const scrollObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll(".animate-on-scroll").forEach((el) => {
    scrollObserver.observe(el);
  });
});
