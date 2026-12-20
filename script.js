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

Book.prototype.changeReadStatus = function () {
  this.readStatus = this.readStatus == "Read" ? "Not Read" : "Read";
  return this.readStatus;
};

function addBookToLibrary(title, author, pages, readStatus, uniqueId) {
  let newBook = new Book(title, author, pages, readStatus, uniqueId);
  myLibrary.push(newBook);
}

const addBookForm = document.querySelector(".add-book-form");
const bookAddDialogBtn = document.querySelector("#book-add");
const table = document.querySelector("table");
const tBody = document.querySelector("tbody");

addBookForm.addEventListener("submit", (event) => {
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
    bookPage.value,
    bookReadStatus,
    uniqueId,
  );

  updateTable();

  bookAddDialogBtn.close();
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

    const tDataCheckBox = document.createElement("td");
    const checkBox = document.createElement("input");
    checkBox.type = "checkbox";
    checkBox.name = "select_one_book";
    checkBox.classList.toggle("select-one-book");
    tDataCheckBox.append(checkBox);

    const toggleReadStatusBtn = document.createElement("button");
    toggleReadStatusBtn.setAttribute("type", "button");
    toggleReadStatusBtn.id = book.uniqueId;
    toggleReadStatusBtn.classList.toggle("read-status-button");

    tDataSN.textContent = table.rows.length;
    tDataTitle.textContent = book["title"];
    tDataAuthor.textContent = book["author"];
    tDataPages.textContent = book["pages"];
    toggleReadStatusBtn.textContent = book["readStatus"];

    tDataStatus.append(toggleReadStatusBtn);

    tableRow.append(
      tDataCheckBox,
      tDataSN,
      tDataTitle,
      tDataAuthor,
      tDataPages,
      tDataStatus,
    );

    if (tDataStatus.textContent == "Read") {
      tableRow.classList.toggle("book-read-row");
      toggleReadStatusBtn.classList.toggle("book-read-button");
    } else if (tDataStatus.textContent == "Not Read") {
      tableRow.classList.toggle("book-not-read-row");
      toggleReadStatusBtn.classList.toggle("book-not-read-button");
    }

    tBody.append(tableRow);
    table.append(tBody);
  });
}

addBookToLibrary(
  "Common Sense",
  "Thomas Paine",
  128,
  "Read",
  crypto.randomUUID(),
);

addBookToLibrary(
  "Harry Potter and the Sorcerer's Stone",
  "J. K. Rowling",
  309,
  "Not Read",
  crypto.randomUUID(),
);

updateTable();

function addGlobalEventListener(
  type,
  selector,
  callback,
  parent = document,
) {
  parent.addEventListener(type, (e) => {
    if (e.target.closest(selector)) {
      callback(e);
    }
  });
}

table.addEventListener("click", (event) => {
  const targetElement = event.target.closest(".read-status-button");

  if (targetElement) {
    const getUniqueId = targetElement.id;
    const indexToChange = myLibrary.findIndex(
      (book) => book.uniqueId == getUniqueId,
    );
    myLibrary[indexToChange].changeReadStatus();
    updateTable();
  }
});

const selectAllCheckBox = document.querySelector("#select-all");
const selectOneBookNodeList =
  document.querySelectorAll(".select-one-book");
const bookDelDialogBtn = document.querySelector(".book-del-btn");

selectAllCheckBox.addEventListener("click", () => {
  if (selectAllCheckBox.checked == true) {
    selectOneBookNodeList.forEach((checkBox) => {
      checkBox.checked = true;
    });
    bookDelDialogBtn.disabled = false;
  } else if (selectAllCheckBox.checked == false) {
    selectOneBookNodeList.forEach((checkBox) => {
      checkBox.checked = false;
    });
    bookDelDialogBtn.disabled = true;
  }
});

selectOneBookNodeList.forEach((checkBox) => {
  checkBox.addEventListener("click", () => {
    if (
      [...selectOneBookNodeList].every(
        (checkBox) => checkBox.checked == true,
      )
    ) {
      selectAllCheckBox.checked = true;
    } else {
      selectAllCheckBox.checked = false;
    }

    if (
      [...selectOneBookNodeList].filter(
        (checkBox) => checkBox.checked == true,
      )
    ) {
      bookDelDialogBtn.disabled = false;
    }

    if (
      [...selectOneBookNodeList].every(
        (checkBox) => checkBox.checked == false,
      )
    ) {
      bookDelDialogBtn.disabled = true;
    }
  });
});

const bookDelBtn = document.querySelector(".book-delete-button");
const bookDelDialog = document.querySelector("#book-del");

bookDelBtn.addEventListener("click", () => {
  const getCheckbox = document.querySelectorAll(".select-one-book");
  const getCheckedBox = [...getCheckbox].filter(
    (checkBox) => checkBox.checked == true,
  );

  const getSelectedBookId = getCheckedBox.map(
    (selectedBook) =>
      selectedBook.closest("td").closest("tr").querySelector("button").id,
  );

  getSelectedBookId.forEach((id) => {
    const indexToDelete = myLibrary.findIndex(
      (book) => book.uniqueId == id,
    );

    if (typeof indexToDelete === "number" && indexToDelete >= 0) {
      myLibrary.splice(indexToDelete, 1);
    }
  });

  updateTable();

  bookDelDialog.close();

  selectAllCheckBox.checked = false;

  // bookDelDialogBtn.disabled = true;
});
