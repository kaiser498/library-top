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

const myLibrary = [
  {
    title: "Common Sense",
    author: "Thomas Paine",
    pages: "128 pages",
    readStatus: "Read",
    uniqueId: "f4a39805-3f9e-4fc1-9795-0367d3cfddff",
  },
  {
    title: "Harry Potter and the Sorcerer's Stone",
    author: "J. K. Rowling",
    pages: "309 pages",
    readStatus: "Not Read",
    uniqueId: "01ca4bd3-b6f5-4b71-a9d2-80bbfd11506e",
  },
];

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
const table = document.querySelector("table");
const tBody = document.querySelector("tbody");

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

  updateTable();

  dialog.close();
  bookTitle.value = "";
  bookAuthor.value = "";
  bookPage.value = "";
  bookReadStatusNoBtn.checked = true;
});

function updateTable() {
  tBody.replaceChildren();
  myLibrary.forEach((book) => {
    const tableRow = document.createElement("tr");
    const tDataSN = document.createElement("td");
    const tDataTitle = document.createElement("td");
    const tDataAuthor = document.createElement("td");
    const tDataPages = document.createElement("td");
    const tDataStatus = document.createElement("td");

    const toggleReadStatus = document.createElement("button");
    toggleReadStatus.setAttribute("type", "button");
    toggleReadStatus.id = book.uniqueId;
    toggleReadStatus.classList.toggle("read-status-button");

    tDataSN.textContent = table.rows.length;
    tDataTitle.textContent = book["title"];
    tDataAuthor.textContent = book["author"];
    tDataPages.textContent = book["pages"];
    toggleReadStatus.textContent = book["readStatus"];

    tDataStatus.append(toggleReadStatus);

    tableRow.append(
      tDataSN,
      tDataTitle,
      tDataAuthor,
      tDataPages,
      tDataStatus,
    );

    if (tDataStatus.textContent == "Read") {
      tableRow.classList.toggle("book-read-row");
    } else if (tDataStatus.textContent == "Not Read") {
      tableRow.classList.toggle("book-not-read-row");
    }

    tBody.append(tableRow);
    table.append(tBody);
  });
}

updateTable();

// myLibrary.findIndex(book=> book.uniqueId == "fafe678c-a58c-4d99-967b-5e8c7ed77680") it gets obj index from array that matches uniqueId
// myLibrary.splice(myLibrary.findIndex(book=> book.uniqueId == "fafe678c-a58c-4d99-967b-5e8c7ed77680"),1) removes obj from given index from array

Book.prototype.changeReadStatus = function () {
  this.readStatus = "Read" ? "Not Read" : "Read";
  return this.readStatus;
};

const readStatusBtns = document.querySelectorAll(".read-status-button");

readStatusBtns.forEach((readStatusBtn) => {
  readStatusBtn.addEventListener("click", () => {
    const getUniqueId = readStatusBtn.id;
    const indexToChange = myLibrary.findIndex(
      (book) => book.uniqueId == getUniqueId,
    );
    myLibrary[indexToChange].changeReadStatus;
  });
});
