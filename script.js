const pageCountInput = document.querySelector("#book-page-count");
pageCountInput.addEventListener("invalid", () => {
  if (pageCountInput.validity.patternMismatch) {
    pageCountInput.setCustomValidity(
      "Please enter page count of the book.",
    );
  }
});

pageCountInput.addEventListener("input", () => {
  pageCountInput.setCustomValidity("");
});
