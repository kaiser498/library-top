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

const myLibrary = [];

function Book(title, author, pages, readStatus, uniqueId) {
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.readStatus = readStatus;
  this.uniqueId = uniqueId;
}

function addBookToLibrary(title, author, pages, readStatus, uniqueId) {
  let newBook = new Book(title, author, pages, readStatus, uniqueId);
  myLibrary.push(newBook);
}

const form = document.querySelector("form");
const dialog = document.querySelector("dialog");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const bookTitle = document.querySelector("#book-title");
  const bookAuthor = document.querySelector("#book-author");
  const bookPage = document.querySelector("#book-page-count");
  const bookReadStatusBtn = document.querySelector(
    "input[type='radio']:checked",
  );
  const uniqueId = crypto.randomUUID();

  const bookReadStatusNoBtn = document.querySelector(
    "input[type='radio'][value='not-read']",
  );

  let bookReadStatus = "";

  if (bookReadStatusBtn.value == "read") {
    bookReadStatus = "Read";
  } else if (bookReadStatusBtn.value == "not-read") {
    bookReadStatus = "Not Read";
  }

  addBookToLibrary(
    bookTitle.value,
    bookAuthor.value,
    `${bookPage.value} pages`,
    bookReadStatus,
    uniqueId,
  );

  dialog.close();
  bookTitle.value = "";
  bookAuthor.value = "";
  bookPage.value = "";
  bookReadStatusNoBtn.checked = true;
});
