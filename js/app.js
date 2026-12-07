
// =========================================
// ELEMENTOS DA INTERFACE
// =========================================

const programCards = document.querySelectorAll(".program-card");

const programGrid = document.querySelector(".program-grid");

const intro = document.querySelector(".intro");

const programPage = document.getElementById("program-page");

const backButton = document.getElementById("back-button");

const selectedProgramTitle = document.getElementById(
  "selected-program-title"
);

const selectedProgramIcon = document.getElementById(
  "selected-program-icon"
);

// =========================================
// ABRIR PROGRAMA
// =========================================

programCards.forEach((card) => {
  card.addEventListener("click", () => {

    const programName = card.dataset.program;

    const programIcon =
      card.querySelector(".program-icon")?.textContent.trim() || "📁";

    selectedProgramTitle.textContent = programName;

    selectedProgramIcon.textContent = programIcon;

    programGrid.classList.add("hidden");

    intro.classList.add("hidden");

    programPage.classList.remove("hidden");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  });
});

// =========================================
// VOLTAR PARA A PÁGINA INICIAL
// =========================================

backButton.addEventListener("click", () => {

  programPage.classList.add("hidden");

  programGrid.classList.remove("hidden");

  intro.classList.remove("hidden");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});
